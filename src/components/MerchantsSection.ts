export function renderMerchantsSection(): string {
  return `
    <section id="comercios" class="padding-section-small">
      <div class="padding-global">
        <div class="container-large">
          <div class="merchants_banner reveal">
            <div class="grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
              <div class="flex flex-col items-start gap-5 min-w-0">
                <span class="tag-item">Para comercios · 100% gratis</span>
                <h2 class="text-white text-2xl sm:text-4xl lg:text-5xl leading-tight">
                  ¿Tenés un comercio en el barrio?
                </h2>
                <p class="m-0 max-w-[36rem] text-sm sm:text-base text-[var(--nx-grey-200)] leading-relaxed">
                  Almacenes, verdulerías, carnicerías, autoservicios chinos y dietéticas de CABA,
                  San Martín y Vicente López pueden publicar sus promos en efectivo, transferencia o
                  billeteras digitales y obtener el sello <strong class="text-white font-medium">Verificado / Comercio</strong> sin abonos ni comisiones.
                </p>

                <div class="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#lista-espera"
                    id="cta-soy-comercio"
                    data-select-role="vendedor"
                    class="button-icon"
                  >
                    <span>Sumar mi comercio</span>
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
                </div>
              </div>

              <div class="rounded-2xl border border-white/15 bg-white/[0.06] p-6 flex flex-col gap-4">
                <div class="flex items-center justify-between gap-3">
                  <span class="text-sm font-medium text-white">Perfil verificado</span>
                  <span class="rounded-full bg-[var(--nx-accent-mint)] px-2.5 py-1 text-[11px] font-semibold text-[var(--nx-black)]">
                    $0 / mes
                  </span>
                </div>
                <ul class="m-0 p-0 list-none flex flex-col gap-2.5 text-sm text-[var(--nx-grey-200)]">
                  <li class="flex items-center gap-2.5">
                    <span class="text-[var(--nx-accent-mint)] font-bold" aria-hidden="true">✓</span>
                    <span>Reclamá tu pin en el mapa</span>
                  </li>
                  <li class="flex items-center gap-2.5">
                    <span class="text-[var(--nx-accent-mint)] font-bold" aria-hidden="true">✓</span>
                    <span>Prioridad visual en búsquedas del barrio</span>
                  </li>
                  <li class="flex items-center gap-2.5">
                    <span class="text-[var(--nx-accent-mint)] font-bold" aria-hidden="true">✓</span>
                    <span>Actualizá días y descuentos al instante</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
