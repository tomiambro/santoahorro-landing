export function renderFooter(): string {
  return `
    <footer class="footer padding-section-medium mt-4">
      <div class="padding-global">
        <div class="container-large flex flex-col gap-16">
          <div class="grid gap-10 md:grid-cols-[1.2fr_1fr_0.8fr]">
            <div class="flex flex-col gap-4 max-w-[24rem]">
              <div class="inline-flex items-center gap-2.5 text-white font-medium tracking-[-0.03em] text-lg">
                <span
                  class="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--nx-accent-mint)] text-[var(--nx-black)]"
                  aria-hidden="true"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 3C8.134 3 5 6.134 5 10c0 5.25 7 11.5 7 11.5s7-6.25 7-11.5c0-3.866-3.134-7-7-7Z"
                      fill="currentColor"
                    />
                    <circle cx="12" cy="10" r="2.75" fill="#131313" />
                  </svg>
                </span>
                <span>santoahorro.ar</span>
              </div>
              <p class="m-0 text-sm text-[var(--nx-grey-200)] leading-relaxed">
                Encontrá todos los descuentos de tu barrio en un solo mapa—hecho para hacer las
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

          <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-t border-white/10 pt-10">
            <div class="flex items-center gap-3 sm:gap-5 min-w-0">
              <span
                class="inline-flex h-11 w-11 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-[var(--nx-accent-mint)] text-[var(--nx-black)] shrink-0"
                aria-hidden="true"
              >
                <svg class="h-6 w-6 sm:h-9 sm:w-9" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3C8.134 3 5 6.134 5 10c0 5.25 7 11.5 7 11.5s7-6.25 7-11.5c0-3.866-3.134-7-7-7Z"
                    fill="currentColor"
                  />
                  <circle cx="12" cy="10" r="2.75" fill="#131313" />
                </svg>
              </span>
              <span class="footer_wordmark truncate">santoahorro</span>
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
