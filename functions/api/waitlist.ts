import { VALID_AMBA_ZONES } from "../../src/data/ambaZones";

interface WaitlistEnv {
  WAITLIST_DB?: D1Database;
  WAITLIST_RATE_LIMIT?: KVNamespace;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
}

interface WaitlistPayload {
  zone?: unknown;
  email?: unknown;
  turnstile_token?: unknown;
  utm_source?: unknown;
}

interface TurnstileVerifyResponse {
  success: boolean;
  "error-codes"?: string[];
}

const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_SECONDS = 600; // 10 minutes
const MAX_EMAIL_LENGTH = 254;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const UTM_CLEAN_REGEX = /[^a-zA-Z0-9._-]/g;

// In-isolate fallback rate limiter used only when WAITLIST_RATE_LIMIT KV is not bound.
const memoryRateBuckets = new Map<string, { count: number; expiresAt: number }>();

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

async function hashRateLimitKey(rawIp: string, bucket: number): Promise<string> {
  const input = new TextEncoder().encode(`waitlist:rl:${bucket}:${rawIp}`);
  const digest = await crypto.subtle.digest("SHA-256", input);
  const hex = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `rl:${bucket}:${hex.slice(0, 32)}`;
}

async function isRateLimited(request: Request, env: WaitlistEnv): Promise<boolean> {
  const clientIp =
    request.headers.get("CF-Connecting-IP") ??
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ??
    "unknown";

  const nowSeconds = Math.floor(Date.now() / 1000);
  const bucket = Math.floor(nowSeconds / RATE_LIMIT_WINDOW_SECONDS);
  const key = await hashRateLimitKey(clientIp, bucket);

  if (env.WAITLIST_RATE_LIMIT) {
    const rawCount = await env.WAITLIST_RATE_LIMIT.get(key);
    const current = rawCount ? Number.parseInt(rawCount, 10) : 0;
    if (Number.isFinite(current) && current >= RATE_LIMIT_MAX_REQUESTS) {
      return true;
    }
    const nextCount = (Number.isFinite(current) ? current : 0) + 1;
    await env.WAITLIST_RATE_LIMIT.put(key, String(nextCount), {
      expirationTtl: RATE_LIMIT_WINDOW_SECONDS + 60,
    });
    return false;
  }

  // Fallback in-memory sliding bucket (bounded to avoid unbounded isolate growth).
  const nowMs = Date.now();
  if (memoryRateBuckets.size > 500) {
    for (const [k, entry] of memoryRateBuckets.entries()) {
      if (entry.expiresAt <= nowMs) {
        memoryRateBuckets.delete(k);
      }
    }
  }

  const existing = memoryRateBuckets.get(key);
  if (existing && existing.expiresAt > nowMs) {
    if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
      return true;
    }
    existing.count += 1;
    return false;
  }

  memoryRateBuckets.set(key, {
    count: 1,
    expiresAt: nowMs + RATE_LIMIT_WINDOW_SECONDS * 1000,
  });
  return false;
}

async function verifyTurnstileToken(
  token: string,
  secretKey: string,
  remoteIp: string | null,
): Promise<boolean> {
  const form = new URLSearchParams();
  form.set("secret", secretKey);
  form.set("response", token);
  if (remoteIp) {
    form.set("remoteip", remoteIp);
  }

  try {
    const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });
    if (!verifyRes.ok) {
      return false;
    }
    const data = (await verifyRes.json()) as TurnstileVerifyResponse;
    return data.success === true;
  } catch {
    return false;
  }
}

function sanitizeUtmSource(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw.trim().replace(UTM_CLEAN_REGEX, "").slice(0, 100);
  return cleaned.length > 0 ? cleaned : null;
}

export const onRequestGet: PagesFunction<WaitlistEnv> = async ({ env }) => {
  const turnstileEnabled = Boolean(env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY);
  return jsonResponse(
    {
      ok: true,
      turnstile_enabled: turnstileEnabled,
      turnstile_site_key: turnstileEnabled ? (env.TURNSTILE_SITE_KEY ?? null) : null,
      storage_configured: Boolean(env.WAITLIST_DB),
    },
    200,
  );
};

export const onRequestPost: PagesFunction<WaitlistEnv> = async ({ request, env }) => {
  if (!env.WAITLIST_DB) {
    return jsonResponse(
      {
        ok: false,
        error: "La lista de espera se está habilitando. Intentá de nuevo en unos minutos.",
      },
      503,
    );
  }

  let payload: WaitlistPayload;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return jsonResponse({ ok: false, error: "Formato de solicitud inválido." }, 400);
    }
    payload = parsed as WaitlistPayload;
  } catch {
    return jsonResponse({ ok: false, error: "No pudimos leer los datos enviados." }, 400);
  }

  const zone = typeof payload.zone === "string" ? payload.zone.trim() : "";
  if (!zone || !VALID_AMBA_ZONES.has(zone)) {
    return jsonResponse(
      { ok: false, error: "Elegí un barrio o partido válido de la lista." },
      400,
    );
  }

  let email: string | null = null;
  if (payload.email !== undefined && payload.email !== null) {
    if (typeof payload.email !== "string") {
      return jsonResponse({ ok: false, error: "Formato de email inválido." }, 400);
    }
    const normalized = payload.email.trim().toLowerCase();
    if (normalized.length > 0) {
      if (normalized.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(normalized)) {
        return jsonResponse(
          {
            ok: false,
            error: "Revisá tu email o dejalo vacío para participar sin dar datos personales.",
          },
          400,
        );
      }
      email = normalized;
    }
  }

  // Enforce Cloudflare Turnstile whenever TURNSTILE_SECRET_KEY is configured.
  if (env.TURNSTILE_SECRET_KEY) {
    const token =
      typeof payload.turnstile_token === "string" ? payload.turnstile_token.trim() : "";
    if (!token) {
      return jsonResponse(
        { ok: false, error: "Completá la verificación anti-spam antes de enviar." },
        403,
      );
    }
    const remoteIp = request.headers.get("CF-Connecting-IP");
    const passed = await verifyTurnstileToken(token, env.TURNSTILE_SECRET_KEY, remoteIp);
    if (!passed) {
      return jsonResponse(
        { ok: false, error: "No pudimos validar la verificación anti-spam. Intentá nuevamente." },
        403,
      );
    }
  }

  if (await isRateLimited(request, env)) {
    return jsonResponse(
      { ok: false, error: "Demasiados intentos seguidos. Probá de nuevo en unos minutos." },
      429,
    );
  }

  const utmSource = sanitizeUtmSource(payload.utm_source);
  const id = crypto.randomUUID();

  try {
    if (email) {
      const result = await env.WAITLIST_DB.prepare(
        "INSERT OR IGNORE INTO waitlist_notifications (id, email, zone, utm_source) VALUES (?, ?, ?, ?)",
      )
        .bind(id, email, zone, utmSource)
        .run();

      const inserted = (result.meta?.changes ?? 0) > 0;
      return jsonResponse(
        {
          ok: true,
          mode: "notify",
          already_registered: !inserted,
        },
        inserted ? 201 : 200,
      );
    }

    // Zero-PII anonymous neighborhood demand signal.
    await env.WAITLIST_DB.prepare(
      "INSERT INTO waitlist_anonymous_interest (id, zone, utm_source) VALUES (?, ?, ?)",
    )
      .bind(id, zone, utmSource)
      .run();

    return jsonResponse(
      {
        ok: true,
        mode: "anonymous_interest",
      },
      201,
    );
  } catch {
    return jsonResponse(
      { ok: false, error: "Ocurrió un error al registrar tu solicitud. Intentá en unos minutos." },
      500,
    );
  }
};
