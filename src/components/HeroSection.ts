import { DEFAULT_BRAND_ICON, type BrandIconVariant } from "./BrandMark";
import { renderNavbar } from "./Navbar";

export function renderHeroSection(brandIcon: BrandIconVariant = DEFAULT_BRAND_ICON): string {
  return `
    <section class="section_hero">
      ${renderNavbar(brandIcon)}

      <div class="hero_body">
        <div class="padding-global">
          <div class="container-large">
            <div class="grid grid-cols-1 gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
              <div class="flex flex-col items-start gap-6">
                <div class="tag-item">
                  <span>Próximamente · CABA, San Martín y Vicente López</span>
                </div>

                <h1 class="max-w-[42rem] text-white">
                  Todos los descuentos de tu barrio, en un solo mapa
                </h1>

                <p class="max-w-[35rem] text-base sm:text-lg text-white/90 tracking-[-0.02em] leading-relaxed m-0">
                  Conocé al instante las mejores promos vigentes en supermercados, verdulerías,
                  carnicerías y almacenes según tus billeteras y bancos (MODO, Cuenta DNI,
                  Mercado Pago, efectivo y más).
                </p>

                <div class="flex flex-wrap items-center gap-4 pt-1">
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

                  <a href="#como-funciona" class="button button--dark">
                    <span>Cómo funciona</span>
                  </a>
                </div>

                <div class="flex items-center gap-2.5 pt-1 text-xs uppercase tracking-[0.12em] text-white/90 font-medium">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A0F4D8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span>Gratis · Sin vincular tarjetas ni bancos</span>
                </div>
              </div>

              <div class="hero_visual-wrap flex-col gap-4">
                <div class="hero-phone mockup-static" aria-hidden="true">
                  <div class="hero-phone_screen">
                    <!-- Dynamic Island & Status Bar -->
                    <div class="flex items-center justify-between px-5 pt-3 pb-2 bg-white border-b border-[#efeff2]">
                      <span class="text-[11px] font-semibold text-[#131313]">9:41</span>
                      <span class="h-4 w-20 rounded-full bg-[#131313]" aria-hidden="true"></span>
                      <span class="text-[10px] font-medium text-[#505050]">4G</span>
                    </div>

                    <!-- App Filter Strip -->
                    <div class="bg-white px-3.5 py-2.5 border-b border-[#efeff2]">
                      <div class="flex items-center justify-between gap-2 mb-1.5">
                        <span class="text-xs font-semibold text-[#131313] tracking-[-0.02em]">Activos hoy · Mi barrio</span>
                        <span class="text-[10px] font-medium text-[#707070]">Jueves</span>
                      </div>
                      <div class="flex items-center gap-2.5 overflow-hidden text-[10px] font-medium text-[#505050]">
                        <span class="inline-flex items-center gap-1 whitespace-nowrap">
                          <span class="h-1.5 w-1.5 rounded-full bg-[#00b87c]"></span>
                          MODO
                        </span>
                        <span class="inline-flex items-center gap-1 whitespace-nowrap">
                          <span class="h-1.5 w-1.5 rounded-full bg-[#16a34a]"></span>
                          Cuenta DNI
                        </span>
                        <span class="inline-flex items-center gap-1 whitespace-nowrap">
                          <span class="h-1.5 w-1.5 rounded-full bg-[#d97706]"></span>
                          Efectivo
                        </span>
                      </div>
                    </div>

                    <!-- Desaturated Stylized Neighborhood Map -->
                    <div class="relative h-64 w-full bg-[#edf1f4] overflow-hidden">
                      <svg viewBox="0 0 320 260" class="h-full w-full block" role="img" aria-label="Mapa con descuentos del barrio">
                        <rect width="320" height="260" fill="#eef1f4" />
                        <!-- Parks -->
                        <rect x="22" y="18" width="76" height="52" rx="12" fill="#dcebe2" />
                        <rect x="218" y="156" width="84" height="62" rx="14" fill="#dcebe2" />
                        <!-- Avenues & Neighborhood Blocks -->
                        <path d="M0 78 L320 42" stroke="#ffffff" stroke-width="10" />
                        <path d="M0 158 L320 132" stroke="#ffffff" stroke-width="8" />
                        <path d="M88 0 L122 260" stroke="#ffffff" stroke-width="10" />
                        <path d="M214 0 L192 260" stroke="#ffffff" stroke-width="8" />
                        <path d="M0 218 L320 198" stroke="#ffffff" stroke-width="6" />
                        <path d="M36 0 L52 260" stroke="#ffffff" stroke-width="5" />
                        <text x="128" y="62" fill="#8d96a0" font-size="8" font-family="Inter, sans-serif" transform="rotate(-6 128 62)">Av. Cabildo</text>
                        <text x="142" y="144" fill="#8d96a0" font-size="8" font-family="Inter, sans-serif" transform="rotate(-5 142 144)">Av. Maipú</text>
                      </svg>

                      <!-- Map Pins -->
                      <div class="absolute left-7 top-14 flex items-center gap-1 rounded-full bg-[#16a34a] px-2.5 py-1 text-[11px] font-semibold text-white shadow-md ring-2 ring-white">
                        <span>35%</span>
                        <span class="rounded-full bg-white/25 px-1 text-[9px]">+2</span>
                      </div>

                      <div class="absolute right-8 top-12 rounded-full bg-[#00b87c] px-2.5 py-1 text-[11px] font-semibold text-white shadow-md ring-2 ring-white">
                        25%
                      </div>

                      <div class="absolute left-1/2 top-28 -translate-x-1/2 rounded-full bg-[#009ee3] px-2.5 py-1 text-[11px] font-semibold text-white shadow-md ring-2 ring-white">
                        20%
                      </div>

                      <div class="absolute left-10 bottom-10 rounded-full bg-[#f59e0b] px-2.5 py-1 text-[11px] font-semibold text-[#131313] shadow-md ring-2 ring-white">
                        15%
                      </div>

                      <div class="absolute right-10 bottom-8 flex items-center gap-1 rounded-full bg-[#6366f1] px-2.5 py-1 text-[11px] font-semibold text-white shadow-md ring-2 ring-white">
                        <span>10%</span>
                        <span class="rounded-full bg-white/25 px-1 text-[9px]">+1</span>
                      </div>
                    </div>

                    <!-- Mini Bottom Deal Sheet -->
                    <div class="bg-white p-3.5 border-t border-[#efeff2]">
                      <div class="mx-auto mb-2.5 h-1 w-8 rounded-full bg-[#d4d8dd]"></div>
                      <div class="flex items-start justify-between gap-2">
                        <div>
                          <p class="m-0 text-xs font-semibold text-[#131313]">Supermercado del Barrio</p>
                          <p class="m-0 text-[10px] text-[#505050]">MODO · Banco Galicia · Hoy</p>
                        </div>
                        <span class="rounded-full bg-[#a0f4d8] px-2 py-0.5 text-[11px] font-semibold text-[#131313] shrink-0">
                          25% OFF
                        </span>
                      </div>
                      <div class="mt-2.5 flex items-center justify-between gap-2 rounded-lg bg-[#f7f7f7] px-2.5 py-1.5 text-[10px] text-[#505050]">
                        <span>¿Está disponible hoy?</span>
                        <span class="font-semibold text-[#066e4b]">95% confirmado · 18 vecinos</span>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Two Floating White Cards (Absolute overlapping on lg+, neat 2-col row on mobile/tablet) -->
                <div class="grid grid-cols-2 gap-3 w-full max-w-[23rem] lg:contents" aria-hidden="true">
                  <div class="hero-float-card hero-float-card--right mockup-static p-3.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#505050]">Vecinos</span>
                      <span class="shrink-0 whitespace-nowrap rounded-full bg-[#a0f4d8] px-2 py-0.5 text-[10px] font-semibold text-[#131313]">96% OK</span>
                    </div>
                    <p class="mt-1.5 mb-0 text-xs font-semibold text-[#131313] leading-snug">
                      ¿Está disponible este descuento?
                    </p>
                    <p class="mt-1 mb-0 text-[11px] text-[#505050]">Validado hace 2 h</p>
                  </div>

                  <div class="hero-float-card hero-float-card--left mockup-static p-3.5">
                    <div class="flex items-center gap-2">
                      <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#a0f4d8] text-[#131313] shrink-0">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      <span class="text-xs font-semibold text-[#131313]">MODO · Galicia</span>
                    </div>
                    <p class="mt-1.5 mb-0 text-sm font-semibold text-[#131313]">25% de reintegro</p>
                    <p class="mt-0.5 mb-0 text-[11px] text-[#505050]">Tope $10.000 / sem</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
