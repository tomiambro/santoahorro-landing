export function renderFeaturesSection(): string {
  return `
    <section id="funciones" class="padding-section-medium">
      <div class="padding-global">
        <div class="container-large flex flex-col gap-12">
          <div class="flex flex-col items-center text-center gap-4 max-w-[44rem] mx-auto reveal">
            <span class="tag-item tag-item--light">Funciones</span>
            <h2>Pensado para ahorrar<br />sin hacer cuentas</h2>
            <p class="m-0 max-w-[32rem] text-[var(--nx-text-secondary)]">
              Todo lo necesario para saber dónde y cómo pagar hoy.
            </p>
          </div>

          <div class="features_bento">
            <!-- Card 1: Full-width horizontal -->
            <article class="features_card features_card--wide reveal">
              <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center">
                <div class="feature_visual mockup-static flex flex-col gap-3.5 min-w-0 w-full" aria-hidden="true">
                  <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--nx-text-secondary)]">
                    <span class="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--nx-black)]">
                      Tus medios:
                    </span>
                    <span class="inline-flex items-center gap-1.5 font-medium text-[var(--nx-black)]">
                      <span class="h-1.5 w-1.5 rounded-full bg-[var(--nx-hero-green-mid)]"></span>
                      MODO + Galicia
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Cuenta DNI</span>
                    <span aria-hidden="true">·</span>
                    <span>Efectivo</span>
                  </div>

                  <div class="grid grid-cols-1 gap-2.5 w-full min-w-0">
                    <div class="flex items-center justify-between gap-2.5 rounded-2xl bg-white p-3.5 shadow-sm border border-[var(--nx-border-primary)] min-w-0">
                      <div class="min-w-0">
                        <p class="m-0 text-sm font-medium text-[var(--nx-black)] leading-snug">
                          Carnicería Don Julio · San Martín
                        </p>
                        <p class="m-0 text-xs text-[var(--nx-text-secondary)] tabular-nums">
                          Cuenta DNI · 220 m · Tope $6.000 / semana
                        </p>
                      </div>
                      <span class="shrink-0 rounded-full bg-[#e8f8ee] px-3 py-1 text-xs font-semibold text-[#14532d] tabular-nums">
                        35% OFF
                      </span>
                    </div>

                    <div class="flex items-center justify-between gap-2.5 rounded-2xl bg-white p-3.5 shadow-sm border border-[var(--nx-border-primary)] min-w-0">
                      <div class="min-w-0">
                        <p class="m-0 text-sm font-medium text-[var(--nx-black)] leading-snug">
                          Carrefour Express · Caballito
                        </p>
                        <p class="m-0 text-xs text-[var(--nx-text-secondary)] tabular-nums">
                          MODO Galicia · 350 m · Tope $10.000 / semana
                        </p>
                      </div>
                      <span class="shrink-0 rounded-full bg-[var(--nx-accent-mint)] px-3 py-1 text-xs font-semibold text-[var(--nx-black)] tabular-nums">
                        25% OFF
                      </span>
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-medium text-[var(--nx-text-secondary)]">
                      <span>Por rubro: <strong class="text-[var(--nx-black)] font-medium">Carnes 35%</strong> · Verduras 20%</span>
                      <span>Un solo lugar: <strong class="text-[var(--nx-black)] font-medium">Carrefour 25%</strong></span>
                    </div>
                  </div>
                </div>

                <div class="flex flex-col items-start gap-4 p-2 sm:p-4 lg:p-6">
                  <span class="icon_badge" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                      <line x1="9" x2="9" y1="3" y2="18" />
                      <line x1="15" x2="15" y1="6" y2="21" />
                    </svg>
                  </span>
                  <h3 class="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[var(--nx-black)]">
                    Descuentos de &ldquo;Hoy&rdquo;, ordenados por %
                  </h3>
                  <p class="m-0 text-[var(--nx-text-secondary)] leading-relaxed">
                    Abrís la app y ves primero los mejores porcentajes vigentes hoy según tus
                    billeteras y bancos, la distancia al local más cercano, el tope de reintegro,
                    dónde comprar cada rubro y el mejor lugar para resolver toda la compra junta.
                    Además tenés el Mapa interactivo a un toque.
                  </p>
                </div>
              </div>
            </article>

            <!-- Card 2: Half-width -->
            <article class="features_card flex flex-col justify-between gap-6 reveal">
              <div class="feature_visual mockup-static flex flex-col gap-3 min-w-0 w-full" aria-hidden="true">
                <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-[var(--nx-text-secondary)]">
                  <span class="inline-flex items-center gap-1.5 font-semibold text-[var(--nx-black)]">
                    <span class="h-1.5 w-1.5 rounded-full bg-[var(--nx-hero-green-mid)]"></span>
                    Oficial
                  </span>
                  <span aria-hidden="true">·</span>
                  <span class="inline-flex items-center gap-1.5 font-semibold text-[var(--nx-black)]">
                    <span class="h-1.5 w-1.5 rounded-full bg-[var(--nx-hero-green-bright)]"></span>
                    Vecinos
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Comercio (próximamente)</span>
                </div>

                <div class="rounded-2xl bg-white p-4 shadow-sm border border-[var(--nx-border-primary)] min-w-0">
                  <div class="flex items-start justify-between gap-2">
                    <p class="m-0 text-sm font-medium text-[var(--nx-black)]">
                      Verdulería La Esquina
                    </p>
                    <span class="text-[11px] font-semibold text-[#066e4b] whitespace-nowrap">
                      Vigente hoy
                    </span>
                  </div>
                  <p class="mt-1 mb-3 text-xs text-[var(--nx-text-secondary)]">
                    15% en Efectivo todos los días · Aporte de Vecinos
                  </p>
                  <div class="flex flex-col gap-1.5">
                    <div class="h-2 w-full overflow-hidden rounded-full bg-[var(--nx-grey-100)]">
                      <div class="h-full w-[95%] rounded-full bg-[var(--nx-hero-green-mid)]"></div>
                    </div>
                    <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span class="font-medium text-[var(--nx-black)] tabular-nums">95% confirmado (18 de 19 vecinos)</span>
                      <span class="text-[var(--nx-text-secondary)]">Último reporte: hace 2 h</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex flex-col items-start gap-3 px-2 pb-2">
                <span class="icon_badge" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <h3 class="text-2xl font-medium tracking-[-0.03em] text-[var(--nx-black)]">
                  Oficial, Vecinos y pronto Comercio
                </h3>
                <p class="m-0 text-sm sm:text-base text-[var(--nx-text-secondary)] leading-relaxed">
                  Combinamos promos Oficiales de bancos, billeteras y cadenas con descuentos que
                  suben los Vecinos —y próximamente cada local como Comercio—. Si una promo junta
                  reportes negativos, se oculta sola.
                </p>
              </div>
            </article>

            <!-- Card 3: Half-width -->
            <article class="features_card flex flex-col justify-between gap-6 reveal">
              <div class="feature_visual mockup-static flex flex-col gap-3 min-w-0 w-full" aria-hidden="true">
                <div class="rounded-2xl bg-white p-4 shadow-sm border border-[var(--nx-border-primary)]">
                  <div class="flex items-center justify-between gap-2 border-b border-[var(--nx-border-primary)] pb-2.5 mb-3">
                    <span class="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--nx-black)]">
                      Mi lista · 4 ítems
                    </span>
                    <span class="text-[11px] text-[var(--nx-text-secondary)]">
                      Etiquetado automático
                    </span>
                  </div>
                  <ul class="m-0 p-0 list-none flex flex-col gap-2 text-xs sm:text-sm">
                    <li class="flex items-center justify-between gap-2 text-[var(--nx-grey-300)] line-through">
                      <span class="flex items-center gap-2 min-w-0">
                        <span class="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[var(--nx-accent-mint)] text-[10px] text-[#066e4b] no-underline font-bold shrink-0">✓</span>
                        <span class="truncate">Tomates perita</span>
                      </span>
                      <span class="shrink-0 rounded-full bg-[var(--nx-grey-100)] px-2 py-0.5 text-[10px] font-medium text-[var(--nx-text-secondary)] no-underline">Verduras</span>
                    </li>
                    <li class="flex items-center justify-between gap-2 text-[var(--nx-black)]">
                      <span class="flex items-center gap-2 min-w-0">
                        <span class="inline-flex h-4 w-4 items-center justify-center shrink-0"><span class="h-1.5 w-1.5 rounded-full bg-[#cbd5e1]"></span></span>
                        <span class="truncate">Leche descremada x4</span>
                      </span>
                      <span class="shrink-0 rounded-full bg-[#e8f8ee] px-2 py-0.5 text-[10px] font-medium text-[#14532d]">Lácteos</span>
                    </li>
                    <li class="flex items-center justify-between gap-2 text-[var(--nx-black)]">
                      <span class="flex items-center gap-2 min-w-0">
                        <span class="inline-flex h-4 w-4 items-center justify-center shrink-0"><span class="h-1.5 w-1.5 rounded-full bg-[#cbd5e1]"></span></span>
                        <span class="truncate">Asado / vacío</span>
                      </span>
                      <span class="shrink-0 rounded-full bg-[#a0f4d8]/60 px-2 py-0.5 text-[10px] font-medium text-[#066e4b]">Carnes</span>
                    </li>
                    <li class="flex items-center justify-between gap-2 text-[var(--nx-black)]">
                      <span class="flex items-center gap-2 min-w-0">
                        <span class="inline-flex h-4 w-4 items-center justify-center shrink-0"><span class="h-1.5 w-1.5 rounded-full bg-[#cbd5e1]"></span></span>
                        <span class="truncate">Ibuprofeno 400</span>
                      </span>
                      <span class="shrink-0 rounded-full bg-[var(--nx-grey-100)] px-2 py-0.5 text-[10px] font-medium text-[var(--nx-black)]">Farmacia</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div class="flex flex-col items-start gap-3 px-2 pb-2">
                <span class="icon_badge" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </span>
                <h3 class="text-2xl font-medium tracking-[-0.03em] text-[var(--nx-black)]">
                  Lista de compras inteligente
                </h3>
                <p class="m-0 text-sm sm:text-base text-[var(--nx-text-secondary)] leading-relaxed">
                  Anotá lo que te falta aunque estés sin señal: clasificamos cada ítem por rubro
                  automáticamente (carnes, verduras, lácteos, farmacia y más) para destacarte en
                  Hoy dónde comprarlo mejor. Sin cuenta, y con sync opcional con Google.
                </p>
              </div>
            </article>

            <!-- Card 4: Full-width horizontal -->
            <article class="features_card features_card--wide reveal">
              <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center">
                <div class="feature_visual mockup-static flex flex-col items-center justify-center gap-4 min-w-0 w-full" aria-hidden="true">
                  <div class="w-full max-w-[21rem] rounded-2xl bg-white p-4 shadow-sm border border-[var(--nx-border-primary)]">
                    <div class="flex items-center justify-between border-b border-[var(--nx-border-primary)] pb-3 mb-3">
                      <span class="text-xs font-semibold text-[var(--nx-black)]">Tus preferencias</span>
                      <span class="text-[11px] font-medium text-[#066e4b]">Guardado en tu celu</span>
                    </div>
                    <div class="grid grid-cols-2 gap-2 text-xs font-medium">
                      <div class="rounded-lg bg-[var(--nx-grey-100)] text-[var(--nx-black)] px-3 py-2 flex items-center gap-2">
                        <span class="h-1.5 w-1.5 rounded-full bg-[#0a9268] shrink-0"></span>
                        <span>MODO</span>
                      </div>
                      <div class="rounded-lg bg-[var(--nx-grey-100)] text-[var(--nx-black)] px-3 py-2 flex items-center gap-2">
                        <span class="h-1.5 w-1.5 rounded-full bg-[#14b885] shrink-0"></span>
                        <span>Galicia</span>
                      </div>
                      <div class="rounded-lg bg-[var(--nx-grey-100)] text-[var(--nx-black)] px-3 py-2 flex items-center gap-2">
                        <span class="h-1.5 w-1.5 rounded-full bg-[#16a34a] shrink-0"></span>
                        <span>Cuenta DNI</span>
                      </div>
                      <div class="rounded-lg bg-[var(--nx-grey-100)] text-[var(--nx-black)] px-3 py-2 flex items-center gap-2">
                        <span class="h-1.5 w-1.5 rounded-full bg-[#d97706] shrink-0"></span>
                        <span>Efectivo</span>
                      </div>
                    </div>
                  </div>

                  <div class="inline-flex items-center gap-2 text-xs font-medium text-[var(--nx-text-secondary)]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                    </svg>
                    <span>Sin CBU, sin tarjetas, sin claves bancarias</span>
                  </div>
                </div>

                <div class="flex flex-col items-start gap-4 p-2 sm:p-4 lg:p-6">
                  <span class="icon_badge" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <h3 class="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[var(--nx-black)]">
                    Privacidad primero, sin cuentas obligatorias
                  </h3>
                  <p class="m-0 text-[var(--nx-text-secondary)] leading-relaxed">
                    Usá santoahorro sin registrarte. Tus medios de pago y tu lista se guardan
                    directamente en tu celular como simples preferencias visuales: nunca vinculamos
                    tus bancos ni pedimos tarjetas o claves.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  `;
}
