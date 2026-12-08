import { renderNavbar } from "./Navbar";

export function renderHeroSection(): string {
  return `
    <section class="section_hero">
      ${renderNavbar()}

      <div class="hero_body">
        <div class="padding-global">
          <div class="container-large">
            <div class="grid grid-cols-1 gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
              <div class="flex flex-col items-start gap-6">
                <div class="tag-item">
                  <span>Próximamente · AMBA (CABA y Gran Buenos Aires)</span>
                </div>

                <h1 class="max-w-[42rem] text-white">
                  Todos los descuentos de tu barrio, listos para hoy
                </h1>

                <p class="max-w-[35rem] text-base sm:text-lg text-white/90 tracking-[-0.02em] leading-relaxed m-0">
                  Abrís la app y ves primero los mejores porcentajes vigentes hoy en supermercados,
                  verdulerías, carnicerías, panaderías y farmacias según tus billeteras y bancos
                  (MODO, Cuenta DNI, Mercado Pago, efectivo y más).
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
                      <span class="text-[11px] font-semibold text-[#131313] tabular-nums">9:41</span>
                      <span class="h-4 w-20 rounded-full bg-[#131313]" aria-hidden="true"></span>
                      <span class="text-[10px] font-medium text-[#505050]">4G</span>
                    </div>

                    <!-- App Filter Strip -->
                    <div class="bg-white px-3.5 py-2.5 border-b border-[#efeff2]">
                      <div class="flex items-center justify-between gap-2 mb-1.5">
                        <span class="text-xs font-semibold text-[#131313] tracking-[-0.02em]">Hoy · AMBA</span>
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

                    <!-- Hoy Prioritized Feed (Section 1: Ranked by % off) -->
                    <div class="bg-[#f5f7f9] px-3 pt-2.5 pb-2.5 flex flex-col gap-2">
                      <div class="flex items-center justify-between px-0.5">
                        <span class="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#505050]">
                          Mejores descuentos hoy
                        </span>
                        <span class="text-[10px] font-medium text-[#066e4b]">Ver todos</span>
                      </div>

                      <div class="flex items-center justify-between gap-2 rounded-xl bg-white px-2.5 py-2 border border-[#e7eaee]">
                        <div class="min-w-0">
                          <p class="m-0 text-[11px] font-semibold text-[#131313] truncate">Carnicería Don Julio</p>
                          <p class="m-0 text-[9px] text-[#505050] tabular-nums truncate">Cuenta DNI · 220 m · Tope $6.000</p>
                        </div>
                        <span class="shrink-0 rounded-full bg-[#16a34a] px-2 py-0.5 text-[10px] font-semibold text-white tabular-nums">35%</span>
                      </div>

                      <div class="flex items-center justify-between gap-2 rounded-xl bg-white px-2.5 py-2 border border-[#e7eaee]">
                        <div class="min-w-0">
                          <p class="m-0 text-[11px] font-semibold text-[#131313] truncate">Carrefour Express</p>
                          <p class="m-0 text-[9px] text-[#505050] tabular-nums truncate">MODO Galicia · 350 m · Tope $10.000</p>
                        </div>
                        <span class="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#00b87c] px-2 py-0.5 text-[10px] font-semibold text-white tabular-nums">
                          <span>25%</span>
                          <span class="rounded-full bg-white/25 px-1 text-[8px]">+2</span>
                        </span>
                      </div>

                      <div class="flex items-center justify-between gap-2 rounded-xl bg-white px-2.5 py-2 border border-[#e7eaee]">
                        <div class="min-w-0">
                          <p class="m-0 text-[11px] font-semibold text-[#131313] truncate">Farmacity</p>
                          <p class="m-0 text-[9px] text-[#505050] tabular-nums truncate">Mercado Pago · 480 m · Tope $8.000</p>
                        </div>
                        <span class="shrink-0 rounded-full bg-[#009ee3] px-2 py-0.5 text-[10px] font-semibold text-white tabular-nums">20%</span>
                      </div>

                      <!-- Section 2: Dónde comprar hoy -->
                      <div class="pt-0.5 flex flex-col gap-1">
                        <span class="text-[9px] font-semibold uppercase tracking-[0.06em] text-[#505050] px-0.5">
                          Dónde comprar hoy
                        </span>
                        <div class="grid grid-cols-2 gap-1.5 text-[10px]">
                          <div class="rounded-lg bg-white px-2 py-1.5 border border-[#e7eaee] flex items-center justify-between gap-1">
                            <span class="font-medium text-[#131313] truncate">Carnes</span>
                            <span class="font-semibold text-[#066e4b] tabular-nums">35%</span>
                          </div>
                          <div class="rounded-lg bg-white px-2 py-1.5 border border-[#e7eaee] flex items-center justify-between gap-1">
                            <span class="font-medium text-[#131313] truncate">Verduras</span>
                            <span class="font-semibold text-[#066e4b] tabular-nums">20%</span>
                          </div>
                        </div>
                      </div>

                      <!-- Section 3: Un solo lugar -->
                      <div class="rounded-xl bg-white px-2.5 py-1.5 border border-[#e7eaee] flex items-center justify-between gap-2 text-[10px]">
                        <div class="min-w-0">
                          <span class="block text-[9px] uppercase tracking-[0.05em] text-[#505050] font-semibold">En un solo lugar</span>
                          <span class="font-semibold text-[#131313] truncate">Carrefour Express · 350 m</span>
                        </div>
                        <span class="shrink-0 rounded-full bg-[#a0f4d8] px-2 py-0.5 text-[9px] font-semibold text-[#131313] tabular-nums">25% OFF</span>
                      </div>
                    </div>

                    <!-- 3-Tab Bottom Navigation -->
                    <div class="grid grid-cols-3 gap-1 bg-white px-2.5 py-2 border-t border-[#efeff2] text-center text-[10px] font-medium">
                      <span class="rounded-full bg-[#a0f4d8] py-1 font-semibold text-[#066e4b]">Hoy</span>
                      <span class="py-1 text-[#505050]">Mapa</span>
                      <span class="py-1 text-[#505050]">Lista</span>
                    </div>
                  </div>
                </div>

                <!-- Two Floating White Cards (Absolute overlapping on lg+, neat 2-col row on mobile/tablet) -->
                <div class="grid grid-cols-2 gap-3 w-full max-w-[23rem] lg:contents" aria-hidden="true">
                  <div class="hero-float-card hero-float-card--right mockup-static p-3.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#505050]">Comprá carnes en</span>
                      <span class="shrink-0 whitespace-nowrap rounded-full bg-[#a0f4d8] px-2 py-0.5 text-[10px] font-semibold text-[#131313] tabular-nums">35% OFF</span>
                    </div>
                    <p class="mt-1.5 mb-0 text-xs font-semibold text-[#131313] leading-snug">
                      Carnicería Don Julio
                    </p>
                    <p class="mt-1 mb-0 text-[11px] text-[#505050] tabular-nums">Cuenta DNI · 220 m · Vecinos</p>
                  </div>

                  <div class="hero-float-card hero-float-card--left mockup-static p-3.5">
                    <div class="flex items-center gap-2">
                      <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#a0f4d8] text-[#131313] shrink-0">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      <span class="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#505050]">En un solo lugar</span>
                    </div>
                    <p class="mt-1.5 mb-0 text-sm font-semibold text-[#131313]">Carrefour Express · 25%</p>
                    <p class="mt-0.5 mb-0 text-[11px] text-[#505050] tabular-nums">MODO Galicia · Tope $10.000</p>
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
