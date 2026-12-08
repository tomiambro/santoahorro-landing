import { DEFAULT_BRAND_ICON, renderBrandMarkSvg, type BrandIconVariant } from "./BrandMark";

export function renderFooter(brandIcon: BrandIconVariant = DEFAULT_BRAND_ICON): string {
  return `
    <footer class="footer padding-section-medium mt-4">
      <div class="padding-global">
        <div class="container-large flex flex-col gap-16">
          <div class="grid gap-10 md:grid-cols-[1.2fr_1fr_0.8fr]">
            <div class="flex flex-col gap-4 max-w-[24rem]">
              <div class="inline-flex items-center gap-2.5 text-white font-medium tracking-[-0.03em] text-lg">
                <span
                  class="inline-flex h-7 w-7 items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  ${renderBrandMarkSvg(brandIcon, "footer-top-brand")}
                </span>
                <span>santoahorro.ar</span>
              </div>
              <p class="m-0 text-sm text-[var(--nx-grey-200)] leading-relaxed">
                Encontrá todos los descuentos de tu barrio en un solo mapa. Hecho para hacer las
                compras del día a día más simples en Argentina.
              </p>
            </div>

            <div class="flex flex-col gap-3 text-sm">
              <p class="m-0 font-medium text-white">Contacto y cobertura</p>
              <a
                href="mailto:hola@santoahorro.ar"
                class="text-[var(--nx-grey-200)] no-underline hover:text-white transition-colors w-fit"
              >
                hola@santoahorro.ar
              </a>
              <span class="text-[var(--nx-grey-200)]">CABA · San Martín · Vicente López</span>
              <span class="text-xs text-[var(--nx-grey-300)] leading-relaxed">
                Privacidad protegida bajo Ley 25.326 (Protección de Datos Personales).
              </span>
            </div>

            <div class="flex flex-col gap-3 text-sm">
              <p class="m-0 font-medium text-white">Navegación</p>
              <nav class="flex flex-col gap-2" aria-label="Enlaces del pie de página">
                <a href="#impacto" class="text-[var(--nx-grey-200)] no-underline hover:text-white transition-colors w-fit">Impacto</a>
                <a href="#funciones" class="text-[var(--nx-grey-200)] no-underline hover:text-white transition-colors w-fit">Funciones</a>
                <a href="#como-funciona" class="text-[var(--nx-grey-200)] no-underline hover:text-white transition-colors w-fit">Cómo funciona</a>
                <a href="#comercios" class="text-[var(--nx-grey-200)] no-underline hover:text-white transition-colors w-fit">Para comercios</a>
                <a href="#faq" class="text-[var(--nx-grey-200)] no-underline hover:text-white transition-colors w-fit">Preguntas frecuentes</a>
              </nav>
            </div>
          </div>

          <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-t border-white/10 pt-10">
            <div class="flex items-center gap-3 sm:gap-5 min-w-0">
              <span
                class="inline-flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center shrink-0"
                aria-hidden="true"
              >
                ${renderBrandMarkSvg(brandIcon, "footer-wordmark-brand")}
              </span>
              <span class="footer_wordmark">santoahorro</span>
            </div>

            <div class="text-xs sm:text-sm text-[var(--nx-grey-200)] shrink-0">
              © 2026 santoahorro.ar · Hecho en Argentina
            </div>
          </div>
        </div>
      </div>
    </footer>
  `;
}
