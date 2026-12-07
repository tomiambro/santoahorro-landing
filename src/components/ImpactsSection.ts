export function renderImpactsSection(): string {
  return `
    <section id="impacto" class="padding-section-medium">
      <div class="padding-global">
        <div class="container-large flex flex-col gap-12">
          <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between reveal">
            <div class="flex flex-col items-start gap-4">
              <span class="tag-item tag-item--light">El impacto</span>
              <h2>Ahorro real<br />en cada compra</h2>
            </div>

            <p class="m-0 max-w-[26rem] text-[var(--nx-text-secondary)]">
              Las promociones cambian según el día, el banco y el comercio. santoahorro.ar ordena
              todo para que sepas exactamente cuánto ahorrás antes de pagar.
            </p>
          </div>

          <div class="impacts_grid">
            <!-- Column 1: Pill Card + Stat Card -->
            <div class="flex flex-col gap-6">
              <div class="impact_card flex flex-wrap items-center justify-between gap-3 reveal">
                <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[var(--nx-black)]">
                  <span class="inline-flex items-center gap-1.5">
                    <span class="h-1.5 w-1.5 rounded-full bg-[var(--nx-hero-green-mid)]"></span>
                    CABA
                  </span>
                  <span class="inline-flex items-center gap-1.5">
                    <span class="h-1.5 w-1.5 rounded-full bg-[var(--nx-hero-green-mid)]"></span>
                    San Martín
                  </span>
                  <span class="inline-flex items-center gap-1.5">
                    <span class="h-1.5 w-1.5 rounded-full bg-[var(--nx-hero-green-mid)]"></span>
                    Vicente López
                  </span>
                </div>
                <span class="text-xs uppercase tracking-[0.12em] font-medium text-[var(--nx-text-secondary)]">
                  Zona de lanzamiento
                </span>
              </div>

              <div class="impact_card flex flex-1 flex-col justify-between gap-12 reveal">
                <p class="m-0 text-base sm:text-lg font-medium tracking-[-0.02em] text-[var(--nx-text-primary)] leading-snug">
                  Combiná tus billeteras y promociones del día sin revisar seis apps antes de salir.
                </p>

                <div class="flex flex-col gap-1">
                  <div class="text-5xl sm:text-6xl font-medium tracking-[-0.04em] text-[var(--nx-black)]">
                    Hasta 35<span class="text-[var(--nx-grey-300)]">%</span>
                  </div>
                  <p class="m-0 text-sm text-[var(--nx-text-secondary)]">
                    de ahorro en supermercados, carnicerías y verdulerías del barrio
                  </p>
                </div>
              </div>
            </div>

            <!-- Column 2: Tall Dark Charcoal Focal Card -->
            <div class="impact_card impact_card--dark flex flex-col justify-between gap-14 min-h-[22rem] reveal">
              <div class="flex flex-col gap-4">
                <p class="m-0 text-lg sm:text-xl font-medium tracking-[-0.02em] text-white leading-snug">
                  No pierdas más descuentos por no acordarte qué banco o billetera toca hoy.
                </p>
                <span class="inline-flex w-fit rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.12em] text-[var(--nx-accent-mint)]">
                  100% gratis · Privacidad primero
                </span>
              </div>

              <div class="flex flex-col gap-2">
                <div class="text-5xl sm:text-6xl font-medium tracking-[-0.04em] text-white">
                  0 <span class="text-2xl text-[var(--nx-grey-200)] font-normal">tarjetas</span>
                </div>
                <p class="m-0 text-sm text-[var(--nx-grey-200)]">
                  claves o cuentas bancarias que tenés que conectar para usar el mapa
                </p>
              </div>
            </div>

            <!-- Column 3: Stat Card + Mint Icon Highlight Card -->
            <div class="flex flex-col gap-6">
              <div class="impact_card flex flex-1 flex-col justify-between gap-12 reveal">
                <p class="m-0 text-base sm:text-lg font-medium tracking-[-0.02em] text-[var(--nx-text-primary)] leading-snug">
                  Cobertura desde el día uno combinando promos oficiales de cadenas y bancos con
                  reportes reales del barrio.
                </p>

                <div class="flex flex-col gap-1">
                  <div class="text-5xl sm:text-6xl font-medium tracking-[-0.04em] text-[var(--nx-black)]">
                    48<span class="text-[var(--nx-grey-300)]"> + 2</span>
                  </div>
                  <p class="m-0 text-sm text-[var(--nx-text-secondary)]">
                    barrios de CABA más San Martín y Vicente López en la primera etapa
                  </p>
                </div>
              </div>

              <div class="impact_card flex items-center gap-4 reveal">
                <span class="icon_badge" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                  </svg>
                </span>
                <span class="text-xs uppercase tracking-[0.12em] font-medium text-[var(--nx-text-primary)]">
                  Validado por vecinos en tiempo real
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
