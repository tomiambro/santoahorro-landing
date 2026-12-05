interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    id: "faq-gratis",
    question: "¿Es gratis usar santoahorro.ar?",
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
      "Lanzamos primero en los 48 barrios de CABA, más San Martín y Vicente López, cubriendo supermercados, chinos, almacenes, verdulerías, carnicerías y dietéticas. Luego iremos sumando el resto de AMBA y el país.",
  },
  {
    id: "faq-vigencia",
    question: "¿Cómo sé si un descuento sigue vigente?",
    answer:
      "Combinamos promociones oficiales de bancos, billeteras y cadenas con la validación en tiempo real de la comunidad (“¿Está disponible este descuento?”). Si una promo acumula reportes negativos, se oculta automáticamente.",
  },
];

const previewZones = [
  "Palermo (CABA)",
  "Caballito (CABA)",
  "Belgrano (CABA)",
  "Villa Urquiza (CABA)",
  "Almagro (CABA)",
  "Recoleta (CABA)",
  "San Martín",
  "Vicente López",
  "Otro barrio de CABA",
];

export function renderFaqSection(): string {
  return `
    <section id="faq" class="padding-section-medium">
      <div class="padding-global">
        <div class="container-large">
          <div class="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div class="flex flex-col items-start gap-4 reveal">
              <span class="tag-item tag-item--light">Preguntas frecuentes</span>
              <h2>Respuestas claras antes de salir.</h2>
              <p class="m-0 text-[var(--nx-text-secondary)] max-w-[26rem]">
                Todo lo que necesitás saber sobre privacidad, cobertura inicial y cómo cuidamos la
                vigencia de cada promo.
              </p>
            </div>

            <div class="flex flex-col gap-4 reveal" id="faq-accordion">
              ${faqs
                .map(
                  (item, index) => `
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
  return `
    <section id="lista-espera" class="padding-section-medium">
      <div class="padding-global">
        <div class="container-medium">
          <div
            id="waitlist-panel"
            data-active-role="comprador"
            class="waitlist_card reveal"
          >
            <div class="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div class="flex flex-col items-start gap-4">
                <span class="tag-item tag-item--mint">Acceso anticipado</span>
                <h2 class="text-3xl sm:text-4xl font-medium tracking-[-0.04em] text-[var(--nx-black)]">
                  Sumate a la lista de espera.
                </h2>
                <p class="m-0 text-sm sm:text-base text-[var(--nx-text-secondary)] leading-relaxed">
                  Avisamos por orden de barrio cuando abramos la beta en CABA, San Martín y Vicente
                  López—tanto para compradores como para comercios locales.
                </p>

                <div class="inline-flex rounded-full bg-[var(--nx-grey-100)] p-1 border border-[var(--nx-border-primary)]" role="tablist" aria-label="Tipo de registro">
                  <button
                    type="button"
                    role="tab"
                    id="waitlist-tab-comprador"
                    data-role-tab="comprador"
                    aria-selected="true"
                    class="min-h-[40px] rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] cursor-pointer transition-colors bg-[var(--nx-black)] text-white border-none"
                  >
                    Soy comprador
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="waitlist-tab-vendedor"
                    data-role-tab="vendedor"
                    aria-selected="false"
                    class="min-h-[40px] rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] cursor-pointer transition-colors bg-transparent text-[var(--nx-text-secondary)] border-none"
                  >
                    Soy comercio
                  </button>
                </div>
              </div>

              <form
                id="waitlist-preview-form"
                class="rounded-2xl bg-[var(--nx-grey-100)] p-5 sm:p-6 flex flex-col gap-4 border border-[var(--nx-border-primary)]"
              >
                <div class="flex flex-col gap-1.5">
                  <label for="waitlist-email" class="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--nx-black)]">
                    Tu email
                  </label>
                  <input
                    id="waitlist-email"
                    name="email"
                    type="email"
                    required
                    placeholder="nombre@correo.com"
                    class="min-h-[44px] w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-[var(--nx-black)] border border-[var(--nx-border-primary)] outline-none focus:border-[var(--nx-black)]"
                  />
                </div>

                <div class="flex flex-col gap-1.5">
                  <label for="waitlist-zone" class="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--nx-black)]">
                    Barrio o partido
                  </label>
                  <select
                    id="waitlist-zone"
                    name="zone"
                    class="min-h-[44px] w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-[var(--nx-black)] border border-[var(--nx-border-primary)] outline-none focus:border-[var(--nx-black)]"
                  >
                    ${previewZones.map((zone) => `<option value="${zone}">${zone}</option>`).join("")}
                  </select>
                </div>

                <div id="waitlist-shop-field" hidden class="flex flex-col gap-1.5">
                  <label for="waitlist-shop-name" class="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--nx-black)]">
                    Nombre del comercio
                  </label>
                  <input
                    id="waitlist-shop-name"
                    name="shop_name"
                    type="text"
                    placeholder="Ej: Verdulería La Esquina"
                    class="min-h-[44px] w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-[var(--nx-black)] border border-[var(--nx-border-primary)] outline-none focus:border-[var(--nx-black)]"
                  />
                </div>

                <button type="submit" class="button-icon button-icon--dark w-full mt-1">
                  <span>Reservar mi lugar</span>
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
                  id="waitlist-preview-status"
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
