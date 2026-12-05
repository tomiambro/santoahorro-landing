const foundationPillars = [
  {
    tag: "Activos hoy",
    title: "Descuentos según tus medios",
    description:
      "Filtrá el mapa por MODO, Cuenta DNI, Mercado Pago, efectivo o transferencia sin conectar cuentas bancarias.",
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.33-6-11a6 6 0 1 1 12 0c0 5.67-6 11-6 11Z"/><circle cx="12" cy="10" r="2.2"/></svg>`,
  },
  {
    tag: "Comunidad",
    title: "Validado en tiempo real",
    description:
      "Cada promo combina fuentes oficiales de bancos y supermercados con reportes del barrio verificados por compradores.",
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
  },
  {
    tag: "Lanzamiento",
    title: "CABA, San Martín y Vicente López",
    description:
      "Empezamos con supermercados, chinos, verdulerías, carnicerías y almacenes de cercanía en la primera ola beta.",
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 10h18"/></svg>`,
  },
];

export function renderScaffoldShell(): string {
  return `
    <div class="page-shell">
      <header class="navbar">
        <div class="container-large">
          <div class="navbar_content">
            <a
              href="/"
              class="inline-flex items-center gap-2.5 text-white no-underline font-medium tracking-[-0.03em] text-lg"
            >
              <span
                class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--nx-accent-mint)] text-[var(--nx-black)] font-semibold text-sm"
                aria-hidden="true"
              >
                S
              </span>
              <span>santoahorro.ar</span>
            </a>

            <div class="flex items-center gap-3 shrink-0">
              <span class="tag-item whitespace-nowrap">Beta 2026</span>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section class="section_hero">
          <div class="padding-global">
            <div class="container-large relative z-10">
              <div class="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div class="flex flex-col items-start gap-6">
                  <div class="tag-item">
                    <span>Próximamente · CABA, San Martín y Vicente López</span>
                  </div>

                  <h1 class="max-w-[42rem] text-white">
                    Todos los descuentos de tu barrio, en un solo mapa.
                  </h1>

                  <p class="max-w-[35rem] text-base sm:text-lg text-[var(--nx-grey-200)] tracking-[-0.02em] leading-relaxed m-0">
                    Mirá las promos vigentes hoy en supermercados y comercios de cercanía según
                    tus billeteras y bancos, sin vincular tarjetas ni perder tiempo.
                  </p>

                  <div class="flex flex-wrap items-center gap-4 pt-2">
                    <a href="#lista-espera" class="button-icon">
                      <span>Sumarme a la lista</span>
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
                    </a>

                    <a href="#bases" class="button button--dark">
                      <span>Cómo funciona</span>
                    </a>
                  </div>
                </div>

                <div
                  class="rounded-[1.25rem] border border-white/15 bg-white/[0.06] p-5 sm:p-6 backdrop-blur-sm"
                  aria-label="Vista previa del mapa de descuentos"
                >
                  <div class="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <span class="text-xs uppercase tracking-[0.12em] text-[var(--nx-grey-200)]">
                      Activos hoy · CABA &amp; Zona Norte
                    </span>
                    <span class="shrink-0 whitespace-nowrap rounded-full bg-[var(--nx-accent-mint)] px-2.5 py-1 text-[11px] font-semibold text-[var(--nx-black)]">
                      100% gratis
                    </span>
                  </div>

                  <div class="mt-5 grid gap-3">
                    <div class="flex items-center justify-between gap-3 rounded-xl bg-white/[0.06] px-4 py-3 border border-white/10">
                      <div>
                        <p class="m-0 text-sm font-medium text-white">MODO · Galicia</p>
                        <p class="m-0 text-xs text-[var(--nx-grey-200)]">Supermercados adheridos</p>
                      </div>
                      <span class="shrink-0 whitespace-nowrap rounded-full bg-[var(--nx-accent-mint)] px-3 py-1 text-xs font-semibold text-[var(--nx-black)]">
                        25% OFF
                      </span>
                    </div>

                    <div class="flex items-center justify-between gap-3 rounded-xl bg-white/[0.06] px-4 py-3 border border-white/10">
                      <div>
                        <p class="m-0 text-sm font-medium text-white">Cuenta DNI</p>
                        <p class="m-0 text-xs text-[var(--nx-grey-200)]">Comercios de cercanía</p>
                      </div>
                      <span class="shrink-0 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-[var(--nx-black)]">
                        20% OFF
                      </span>
                    </div>

                    <div class="flex items-center justify-between gap-3 rounded-xl bg-white/[0.06] px-4 py-3 border border-white/10">
                      <div>
                        <p class="m-0 text-sm font-medium text-white">Efectivo · Verdulería</p>
                        <p class="m-0 text-xs text-[var(--nx-grey-200)]">Validado por vecinos</p>
                      </div>
                      <span class="shrink-0 whitespace-nowrap rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                        15% OFF
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="bases" class="padding-section-medium">
          <div class="padding-global">
            <div class="container-large flex flex-col gap-10">
              <div class="flex flex-col items-start gap-4 max-w-[40rem] reveal is-visible">
                <span class="tag-item tag-item--light">Base del proyecto</span>
                <h2>Ahorrá todos los días sin hacer cuentas de más.</h2>
                <p class="m-0 text-[var(--nx-text-secondary)]">
                  Preparando la experiencia completa de lanzamiento y la lista de espera para
                  CABA, San Martín y Vicente López.
                </p>
              </div>

              <div class="grid gap-6 md:grid-cols-3">
                ${foundationPillars
                  .map(
                    (item) => `
                  <article class="features_card flex flex-col gap-5 reveal">
                    <div class="flex items-center justify-between">
                      <span class="icon_badge">${item.icon}</span>
                      <span class="tag-item tag-item--light">${item.tag}</span>
                    </div>
                    <div class="flex flex-col gap-2">
                      <h3 class="text-xl font-medium tracking-[-0.03em] leading-snug text-[var(--nx-text-primary)]">
                        ${item.title}
                      </h3>
                      <p class="m-0 text-sm text-[var(--nx-text-secondary)] leading-relaxed">
                        ${item.description}
                      </p>
                    </div>
                  </article>
                `,
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="lista-espera" class="footer padding-section-small mt-4">
        <div class="padding-global">
          <div class="container-large flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div class="flex flex-col gap-1">
              <span class="text-white font-medium tracking-[-0.02em]">santoahorro.ar</span>
              <span class="text-sm text-[var(--nx-grey-200)]">
                Lanzamiento inicial en CABA, San Martín y Vicente López.
              </span>
            </div>

            <div class="flex flex-wrap items-center gap-6 text-sm text-[var(--nx-grey-200)]">
              <a href="#bases" class="text-inherit no-underline hover:text-white transition-colors">
                Cómo funciona
              </a>
              <span>© 2026 santoahorro.ar</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  `;
}
