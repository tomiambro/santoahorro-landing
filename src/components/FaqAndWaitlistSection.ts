import { AMBA_ZONE_GROUPS } from "../data/ambaZones";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: "faq-gratis",
    question: "¿Es gratis usar santoahorro?",
    answer:
      "Sí, 100% gratis para compradores y también para comercios de cercanía que quieran verificar su local y mantener sus descuentos actualizados.",
  },
  {
    id: "faq-bancos",
    question: "¿Tengo que conectar mi banco o cargar mi tarjeta?",
    answer:
      "Nunca. Tus medios de pago (MODO, Cuenta DNI, Mercado Pago, efectivo, bancos) se guardan solo como etiquetas de preferencia para filtrar el mapa. Jamás pedimos claves, CBU ni números de tarjeta.",
  },
  {
    id: "faq-zonas",
    question: "¿En qué zonas funciona al inicio?",
    answer:
      "Lanzamos primero en AMBA, cubriendo supermercados, almacenes, verdulerías, carnicerías, dietéticas y farmacias.",
  },
  {
    id: "faq-vigencia",
    question: "¿Cómo sé si un descuento sigue vigente?",
    answer:
      "Combinamos promociones oficiales de bancos, billeteras y cadenas con la validación en tiempo real de los vecinos (“¿Está disponible este descuento?”). Si una promo acumula reportes negativos, se oculta automáticamente.",
  },
];

export function renderFaqSection(): string {
  return /*html*/ `
    <section id="faq" class="padding-section-medium">
      <div class="padding-global">
        <div class="container-large">
          <div class="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div class="flex flex-col items-start gap-4 reveal">
              <span class="tag-item tag-item--light">Preguntas frecuentes</span>
              <h2>Respuestas claras antes de salir</h2>
              <p class="m-0 text-[var(--nx-text-secondary)] max-w-[26rem]">
                Todo lo que necesitás saber sobre privacidad, cobertura inicial y cómo cuidamos la
                vigencia de cada promo.
              </p>
            </div>

            <div class="flex flex-col gap-4 reveal" id="faq-accordion">
              ${faqs
      .map(
        (item, index) => /*html*/ `
                <div class="faq_item">
                  <button
                    type="button"
                    class="faq_trigger"
                    id="${item.id}-btn"
                    aria-expanded="${index === 0 ? "true" : "false"}"
                    aria-controls="${item.id}-panel"
                  >
                    <span>${item.question}</span>
                    <span class="faq_chevron" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>
                  <div
                    id="${item.id}-panel"
                    class="faq_panel px-6 pb-5 text-sm sm:text-base text-[var(--nx-text-secondary)] leading-relaxed"
                    role="region"
                    aria-labelledby="${item.id}-btn"
                    ${index === 0 ? "" : "hidden"}
                  >
                    <p class="m-0">${item.answer}</p>
                  </div>
                </div>
              `,
      )
      .join("")}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderWaitlistSection(): string {
  return /*html*/ `
    <section id="lista-espera" class="padding-section-medium">
      <div class="padding-global">
        <div class="container-medium">
          <div id="waitlist-panel" class="waitlist_card reveal">
            <div class="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div class="flex flex-col items-start gap-4">
                <span class="tag-item tag-item--mint">Acceso anticipado</span>
                <h2 class="text-3xl sm:text-4xl font-medium tracking-[-0.04em] text-[var(--nx-black)]">
                  Sumate a la lista de espera
                </h2>
                <p class="m-0 text-sm sm:text-base text-[var(--nx-text-secondary)] leading-relaxed">
                  Vamos a avisar cuando abramos la beta en AMBA, empezando por compradores y luego comercios locales.
                </p>

                <div class="inline-flex items-center gap-2 rounded-full bg-[var(--nx-grey-100)] px-3.5 py-2 text-xs font-medium text-[var(--nx-black)] border border-[var(--nx-border-primary)]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0a9268" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span>Email opcional · Podés participar sin dar datos personales</span>
                </div>
              </div>

              <form
                id="waitlist-form"
                novalidate
                class="rounded-2xl bg-[var(--nx-grey-100)] p-5 sm:p-6 flex flex-col gap-4 border border-[var(--nx-border-primary)]"
              >
                <div class="flex flex-col gap-1.5">
                  <label for="waitlist-zone" class="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--nx-black)]">
                    Barrio o partido (AMBA)
                  </label>
                  <div class="relative">
                    <select
                      id="waitlist-zone"
                      name="zone"
                      required
                      class="min-h-[44px] w-full appearance-none rounded-xl bg-white pl-3.5 pr-10 py-2.5 text-sm text-[var(--nx-black)] border border-[var(--nx-border-primary)] outline-none focus:border-[var(--nx-black)] cursor-pointer"
                    >
                      <option value="" disabled selected>Elegí tu barrio o partido</option>
                      ${AMBA_ZONE_GROUPS.map(
                        (group) => /*html*/ `
                        <optgroup label="${group.label}">
                          ${group.zones
                            .map((zone) => /*html*/ `<option value="${zone}">${zone}</option>`)
                            .join("")}
                        </optgroup>
                      `,
                      ).join("")}
                    </select>
                    <span
                      class="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-[var(--nx-text-secondary)]"
                      aria-hidden="true"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div class="flex flex-col gap-1.5">
                  <label for="waitlist-email" class="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--nx-black)]">
                    Tu email (opcional)
                  </label>
                  <input
                    id="waitlist-email"
                    name="email"
                    type="email"
                    autocomplete="email"
                    placeholder="nombre@correo.com"
                    class="min-h-[44px] w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-[var(--nx-black)] border border-[var(--nx-border-primary)] outline-none focus:border-[var(--nx-black)]"
                  />
                  <p class="m-0 text-xs text-[var(--nx-text-secondary)] leading-relaxed">
                    Dejanos tu mail si querés que te avisemos al lanzar, o dejalo vacío para sumar tu interés sin dar datos personales.
                  </p>
                </div>

                <div id="waitlist-turnstile" hidden class="w-full min-h-[65px] flex items-center"></div>

                <button
                  id="waitlist-submit-btn"
                  type="submit"
                  class="button-icon button-icon--dark w-full mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span id="waitlist-submit-label">Me interesa</span>
                  <span class="button-icon_circle" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M2.667 8h10.666m0 0-4 4m4-4-4-4"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                <p
                  id="waitlist-status"
                  role="status"
                  aria-live="polite"
                  hidden
                  class="m-0 rounded-xl bg-white px-3.5 py-2.5 text-xs text-[var(--nx-black)] border border-[var(--nx-border-primary)] leading-relaxed"
                ></p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
