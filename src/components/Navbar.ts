export function renderNavbar(): string {
  return `
    <header class="navbar">
      <div class="padding-global">
        <div class="container-large">
          <div class="navbar_content">
            <a
              href="/"
              class="inline-flex items-center gap-2.5 text-white no-underline font-medium tracking-[-0.03em] text-lg shrink-0"
            >
              <span
                class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--nx-accent-mint)] text-[var(--nx-black)]"
                aria-hidden="true"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3C8.134 3 5 6.134 5 10c0 5.25 7 11.5 7 11.5s7-6.25 7-11.5c0-3.866-3.134-7-7-7Z"
                    fill="currentColor"
                  />
                  <circle cx="12" cy="10" r="2.75" fill="#131313" />
                </svg>
              </span>
              <span>santoahorro.ar</span>
            </a>

            <nav class="hidden lg:flex items-center gap-8" aria-label="Navegación principal">
              <a href="#impacto" class="navbar_link">Impacto</a>
              <a href="#funciones" class="navbar_link">Funciones</a>
              <a href="#como-funciona" class="navbar_link">Cómo funciona</a>
              <a href="#comercios" class="navbar_link">Comercios</a>
              <a href="#faq" class="navbar_link">Preguntas</a>
            </nav>

            <div class="flex items-center gap-2 shrink-0">
              <a href="#lista-espera" class="button button--sm hidden sm:inline-flex">
                <span>Sumarme</span>
              </a>

              <button
                type="button"
                id="mobile-menu-toggle"
                class="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full border border-white/25 bg-white/15 text-white cursor-pointer"
                aria-expanded="false"
                aria-controls="mobile-nav-drawer"
                aria-label="Abrir menú de navegación"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </button>
            </div>
          </div>

          <div
            id="mobile-nav-drawer"
            hidden
            class="lg:hidden mt-3 rounded-2xl bg-white p-4 text-[var(--nx-black)] shadow-xl border border-[var(--nx-border-primary)]"
          >
            <nav class="flex flex-col gap-1" aria-label="Navegación móvil">
              <a href="#impacto" class="mobile-nav-link rounded-xl px-3 py-3 text-sm font-medium text-[var(--nx-black)] no-underline hover:bg-[var(--nx-grey-100)]">
                Impacto
              </a>
              <a href="#funciones" class="mobile-nav-link rounded-xl px-3 py-3 text-sm font-medium text-[var(--nx-black)] no-underline hover:bg-[var(--nx-grey-100)]">
                Funciones
              </a>
              <a href="#como-funciona" class="mobile-nav-link rounded-xl px-3 py-3 text-sm font-medium text-[var(--nx-black)] no-underline hover:bg-[var(--nx-grey-100)]">
                Cómo funciona
              </a>
              <a href="#comercios" class="mobile-nav-link rounded-xl px-3 py-3 text-sm font-medium text-[var(--nx-black)] no-underline hover:bg-[var(--nx-grey-100)]">
                Para comercios
              </a>
              <a href="#faq" class="mobile-nav-link rounded-xl px-3 py-3 text-sm font-medium text-[var(--nx-black)] no-underline hover:bg-[var(--nx-grey-100)]">
                Preguntas frecuentes
              </a>
              <div class="pt-2">
                <a href="#lista-espera" class="mobile-nav-link button-icon button-icon--dark w-full">
                  <span>Sumarme a la lista</span>
                  <span class="button-icon_circle" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path d="M2.667 8h10.666m0 0-4 4m4-4-4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </span>
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  `;
}
