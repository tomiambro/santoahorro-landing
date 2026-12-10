import "./styles/main.css";
import { renderLandingPage } from "./components/LandingPage";

const root = document.querySelector<HTMLDivElement>("#app");

if (root) {
  if (root.children.length === 0) {
    root.innerHTML = renderLandingPage();
  }

  // 1. Mobile navigation drawer
  const menuToggle = root.querySelector<HTMLButtonElement>("#mobile-menu-toggle");
  const mobileDrawer = root.querySelector<HTMLDivElement>("#mobile-nav-drawer");

  const setDrawerOpen = (open: boolean) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    mobileDrawer.hidden = !open;
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setDrawerOpen(!isOpen);
  });

  for (const link of root.querySelectorAll<HTMLAnchorElement>(".mobile-nav-link")) {
    link.addEventListener("click", () => setDrawerOpen(false));
  }

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setDrawerOpen(false);
    }
  });

  // 2. Interactive 3-step How-It-Works panel (desktop >= 992px only; mobile stacked steps are static)
  const desktopWorksMedia = window.matchMedia("(min-width: 992px)");
  const stepButtons = Array.from(root.querySelectorAll<HTMLButtonElement>(".works_step"));

  const syncWorksSteps = () => {
    const isDesktop = desktopWorksMedia.matches;
    for (const btn of stepButtons) {
      if (isDesktop) {
        btn.removeAttribute("tabindex");
        btn.setAttribute("aria-pressed", String(btn.classList.contains("is-active")));
      } else {
        btn.setAttribute("tabindex", "-1");
        btn.removeAttribute("aria-pressed");
      }
    }
  };

  syncWorksSteps();
  desktopWorksMedia.addEventListener("change", syncWorksSteps);

  for (const btn of stepButtons) {
    btn.addEventListener("click", () => {
      if (!desktopWorksMedia.matches) return;
      for (const other of stepButtons) {
        const isTarget = other === btn;
        other.classList.toggle("is-active", isTarget);
        other.setAttribute("aria-pressed", String(isTarget));
      }
    });
  }

  // 3. FAQ accessible accordion
  const faqTriggers = Array.from(root.querySelectorAll<HTMLButtonElement>(".faq_trigger"));
  for (const trigger of faqTriggers) {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("aria-controls");
      const panel = targetId ? root.querySelector<HTMLElement>(`#${targetId}`) : null;
      if (!panel) return;
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  }

  // 4. Unified privacy-first waitlist form (/api/waitlist + Cloudflare Turnstile)
  interface TurnstileApi {
    render: (
      container: HTMLElement,
      options: {
        sitekey: string;
        theme?: "light" | "dark" | "auto";
        size?: "normal" | "flexible" | "compact";
        callback?: (token: string) => void;
        "expired-callback"?: () => void;
        "error-callback"?: () => void;
      },
    ) => string;
    reset: (widgetId?: string) => void;
  }

  interface WindowWithTurnstile extends Window {
    turnstile?: TurnstileApi;
  }

  interface WaitlistConfigResponse {
    ok?: boolean;
    turnstile_enabled?: boolean;
    turnstile_site_key?: string | null;
  }

  interface WaitlistSubmitResponse {
    ok?: boolean;
    mode?: "notify" | "anonymous_interest";
    already_registered?: boolean;
    error?: string;
  }

  const waitlistForm = root.querySelector<HTMLFormElement>("#waitlist-form");
  const waitlistZoneEl = root.querySelector("#waitlist-zone");
  const waitlistEmail = root.querySelector<HTMLInputElement>("#waitlist-email");
  const waitlistTurnstileEl = root.querySelector<HTMLElement>("#waitlist-turnstile");
  const waitlistSubmitBtn = root.querySelector<HTMLButtonElement>("#waitlist-submit-btn");
  const waitlistSubmitLabel = root.querySelector<HTMLElement>("#waitlist-submit-label");
  const waitlistStatus = root.querySelector<HTMLElement>("#waitlist-status");

  const CLIENT_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  let turnstileEnabled = false;
  let turnstileToken = "";
  let turnstileWidgetId: string | undefined;

  const setWaitlistStatus = (message: string, variant: "success" | "error" | "info") => {
    if (!waitlistStatus) return;
    waitlistStatus.textContent = message;
    waitlistStatus.hidden = false;
    waitlistStatus.classList.remove(
      "border-[#0a9268]",
      "text-[#066e4b]",
      "bg-[#eefcf6]",
      "border-[#dc2626]",
      "text-[#991b1b]",
      "bg-[#fef2f2]",
      "border-[var(--nx-border-primary)]",
      "text-[var(--nx-black)]",
      "bg-white",
    );
    if (variant === "success") {
      waitlistStatus.classList.add("border-[#0a9268]", "text-[#066e4b]", "bg-[#eefcf6]");
    } else if (variant === "error") {
      waitlistStatus.classList.add("border-[#dc2626]", "text-[#991b1b]", "bg-[#fef2f2]");
    } else {
      waitlistStatus.classList.add(
        "border-[var(--nx-border-primary)]",
        "text-[var(--nx-black)]",
        "bg-white",
      );
    }
  };

  const loadTurnstileScript = (): Promise<TurnstileApi | null> => {
    const win = window as WindowWithTurnstile;
    if (win.turnstile) {
      return Promise.resolve(win.turnstile);
    }
    return new Promise((resolve) => {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[data-turnstile-script="true"]',
      );
      if (existing) {
        existing.addEventListener("load", () => resolve(win.turnstile ?? null), { once: true });
        existing.addEventListener("error", () => resolve(null), { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.dataset.turnstileScript = "true";
      script.addEventListener("load", () => resolve(win.turnstile ?? null), { once: true });
      script.addEventListener("error", () => resolve(null), { once: true });
      document.head.appendChild(script);
    });
  };

  const initWaitlistConfig = async () => {
    if (!waitlistForm || window.location.protocol === "file:") return;
    try {
      const res = await fetch("/api/waitlist", {
        method: "GET",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) return;
      const cfg = (await res.json()) as WaitlistConfigResponse;
      if (cfg.turnstile_enabled && cfg.turnstile_site_key && waitlistTurnstileEl) {
        turnstileEnabled = true;
        waitlistTurnstileEl.hidden = false;
        const api = await loadTurnstileScript();
        if (api && !turnstileWidgetId) {
          const turnstileSize =
            waitlistTurnstileEl.clientWidth > 0 && waitlistTurnstileEl.clientWidth < 300
              ? "compact"
              : "flexible";
          turnstileWidgetId = api.render(waitlistTurnstileEl, {
            sitekey: cfg.turnstile_site_key,
            theme: "light",
            size: turnstileSize,
            callback: (token: string) => {
              turnstileToken = token;
            },
            "expired-callback": () => {
              turnstileToken = "";
            },
            "error-callback": () => {
              turnstileToken = "";
            },
          });
        }
      }
    } catch {
      // Non-blocking: static previews without Pages Functions keep working cleanly.
    }
  };

  void initWaitlistConfig();

  waitlistForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!waitlistSubmitBtn || !waitlistSubmitLabel) return;

    const zone = waitlistZoneEl instanceof HTMLSelectElement ? waitlistZoneEl.value.trim() : "";
    if (!zone) {
      setWaitlistStatus("Elegí tu barrio o partido para continuar.", "error");
      if (waitlistZoneEl instanceof HTMLSelectElement) {
        waitlistZoneEl.focus();
      }
      return;
    }

    const email = waitlistEmail?.value.trim() ?? "";
    if (email.length > 0 && !CLIENT_EMAIL_REGEX.test(email)) {
      setWaitlistStatus(
        "Revisá el formato de tu email o dejalo vacío para participar sin dar datos personales.",
        "error",
      );
      waitlistEmail?.focus();
      return;
    }

    if (turnstileEnabled && !turnstileToken) {
      setWaitlistStatus("Completá la verificación anti-spam antes de enviar.", "error");
      return;
    }

    const utmSource = new URLSearchParams(window.location.search).get("utm_source") ?? undefined;
    waitlistSubmitBtn.disabled = true;
    waitlistSubmitLabel.textContent = "Enviando...";

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          zone,
          email: email || undefined,
          turnstile_token: turnstileToken || undefined,
          utm_source: utmSource,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as WaitlistSubmitResponse;
      if (!res.ok || !data.ok) {
        setWaitlistStatus(
          data.error ?? "No pudimos registrar tu solicitud. Intentá nuevamente en unos minutos.",
          "error",
        );
      } else if (data.mode === "notify") {
        setWaitlistStatus(
          data.already_registered
            ? "¡Ya estabas anotado! Te avisamos apenas abramos en tu zona."
            : "¡Listo! Te avisamos apenas abramos en tu zona.",
          "success",
        );
        if (waitlistEmail) {
          waitlistEmail.value = "";
        }
      } else {
        setWaitlistStatus(
          "¡Gracias! Sumamos tu interés en esa zona sin guardar ningún dato personal.",
          "success",
        );
      }
    } catch {
      setWaitlistStatus(
        "No pudimos conectarnos en este momento. Intentá nuevamente en unos minutos.",
        "error",
      );
    } finally {
      waitlistSubmitBtn.disabled = false;
      waitlistSubmitLabel.textContent = "Me interesa";
      if (turnstileEnabled) {
        turnstileToken = "";
        const win = window as WindowWithTurnstile;
        if (win.turnstile && turnstileWidgetId) {
          win.turnstile.reset(turnstileWidgetId);
        }
      }
    }
  });

  // 5. Progressive reveal observer
  const revealEls = Array.from(root.querySelectorAll<HTMLElement>(".reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01 },
    );

    const markVisibleInView = () => {
      const thresholdY = window.innerHeight * 0.98;
      for (const el of revealEls) {
        if (el.classList.contains("is-visible")) continue;
        if (el.getBoundingClientRect().top <= thresholdY) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      }
    };

    for (const el of revealEls) {
      observer.observe(el);
    }

    markVisibleInView();
    window.addEventListener("scroll", markVisibleInView, { passive: true });
    window.addEventListener("resize", markVisibleInView, { passive: true });
    window.addEventListener("hashchange", markVisibleInView);
  } else {
    for (const el of revealEls) {
      el.classList.add("is-visible");
    }
  }
}
