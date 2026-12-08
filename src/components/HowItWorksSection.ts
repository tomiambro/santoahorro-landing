interface StepSpec {
  step: number;
  badge: string;
  title: string;
  description: string;
  visualHtml: string;
}

const steps: StepSpec[] = [
  {
    step: 1,
    badge: "Paso 1",
    title: "Elegí tus medios de pago",
    description:
      "Marcá qué billeteras o bancos usás (MODO, Cuenta DNI, Mercado Pago, débito, crédito o efectivo). Se guardan en tu celu sin crear cuenta.",
    visualHtml: `
      <span class="flex flex-col justify-center gap-2.5 rounded-xl bg-white p-4 border border-[var(--nx-border-primary)] shadow-sm h-full">
        <span class="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--nx-text-secondary)]">Tus medios de pago</span>
        <span class="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--nx-black)]">
          <span class="inline-flex items-center gap-1.5 rounded-md bg-[var(--nx-grey-100)] px-2 py-1"><span class="h-1.5 w-1.5 rounded-full bg-[#0a9268]"></span>MODO + Galicia</span>
          <span class="inline-flex items-center gap-1.5 rounded-md bg-[var(--nx-grey-100)] px-2 py-1"><span class="h-1.5 w-1.5 rounded-full bg-[#16a34a]"></span>Cuenta DNI</span>
          <span class="inline-flex items-center gap-1.5 rounded-md bg-[var(--nx-grey-100)] px-2 py-1"><span class="h-1.5 w-1.5 rounded-full bg-[#d97706]"></span>Efectivo</span>
          <span class="inline-flex items-center gap-1.5 rounded-md bg-[var(--nx-grey-100)] px-2 py-1"><span class="h-1.5 w-1.5 rounded-full bg-[#0284c7]"></span>Mercado Pago</span>
        </span>
      </span>
    `,
  },
  {
    step: 2,
    badge: "Paso 2",
    title: "Mirá tu lista de “Hoy” y el Mapa",
    description:
      "Te mostramos los descuentos del día ordenados de mayor a menor %, el mejor lugar por rubro y dónde comprar todo junto, con el mapa interactivo a un toque.",
    visualHtml: `
      <span class="flex flex-col justify-center gap-2 rounded-xl bg-white p-4 border border-[var(--nx-border-primary)] shadow-sm h-full">
        <span class="flex items-center justify-between rounded-lg bg-[var(--nx-grey-100)] px-3 py-2 text-xs">
          <span class="font-medium text-[var(--nx-black)]">Martínez · Carnicería · 220 m</span>
          <span class="rounded-full bg-[#16a34a] px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums">35%</span>
        </span>
        <span class="flex items-center justify-between rounded-lg bg-[var(--nx-grey-100)] px-3 py-2 text-xs">
          <span class="font-medium text-[var(--nx-black)]">Palermo · Súper · 350 m</span>
          <span class="rounded-full bg-[#00b87c] px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums">25% +2</span>
        </span>
        <span class="flex items-center justify-between rounded-lg bg-[var(--nx-grey-100)] px-3 py-2 text-xs">
          <span class="font-medium text-[var(--nx-black)]">San Martín · Farmacia · 480 m</span>
          <span class="rounded-full bg-[#009ee3] px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums">20%</span>
        </span>
      </span>
    `,
  },
  {
    step: 3,
    badge: "Paso 3",
    title: "Confirmá y compartí promos del barrio",
    description:
      "Al pasar por caja validá si el descuento sigue activo o sumá un comercio nuevo en segundos.",
    visualHtml: `
      <span class="flex flex-col justify-center gap-2.5 rounded-xl bg-white p-4 border border-[var(--nx-border-primary)] shadow-sm h-full">
        <span class="text-xs font-medium text-[var(--nx-black)]">¿Está disponible este descuento?</span>
        <span class="flex flex-col gap-1.5">
          <span class="h-1.5 w-full overflow-hidden rounded-full bg-[var(--nx-grey-100)]">
            <span class="block h-full w-[95%] rounded-full bg-[var(--nx-hero-green-mid)]"></span>
          </span>
          <span class="flex items-center justify-between text-[11px]">
            <span class="font-semibold text-[#066e4b]">95% confirmado vigente</span>
            <span class="text-[var(--nx-text-secondary)]">18 vecinos hoy</span>
          </span>
        </span>
        <span class="text-[11px] text-[var(--nx-text-secondary)]">Aportes de Vecinos · Validación en vivo</span>
      </span>
    `,
  },
];

export function renderHowItWorksSection(): string {
  return `
    <section id="como-funciona" class="padding-section-medium">
      <div class="padding-global">
        <div class="container-large flex flex-col gap-12">
          <div class="flex flex-col items-center text-center gap-4 max-w-[42rem] mx-auto reveal">
            <span class="tag-item tag-item--light">Cómo funciona</span>
            <h2>Empezá en 3 simples pasos</h2>
            <p class="m-0 max-w-[30rem] text-[var(--nx-text-secondary)]">
              Sin formularios eternos ni vinculaciones bancarias: en menos de un minuto sabés dónde
              ahorrar hoy.
            </p>
          </div>

          <div class="works_shell reveal" id="how-it-works-shell">
            <div class="works_panels">
              ${steps
      .map(
        (item, index) => `
                <button
                  type="button"
                  class="works_step ${index === 0 ? "is-active" : ""}"
                  data-step="${item.step}"
                  aria-pressed="${index === 0 ? "true" : "false"}"
                >
                  <span class="flex flex-col justify-between gap-8 min-w-0 flex-1">
                    <span class="tag-item tag-item--mint w-fit">${item.badge}</span>
                    <span class="flex flex-col gap-2">
                      <span class="text-xl sm:text-2xl font-medium tracking-[-0.03em] text-[var(--nx-black)] leading-snug">
                        ${item.title}
                      </span>
                      <span class="text-sm text-[var(--nx-text-secondary)] leading-relaxed">
                        ${item.description}
                      </span>
                    </span>
                  </span>

                  <span class="works_visual mockup-static" aria-hidden="true">
                    ${item.visualHtml}
                  </span>
                </button>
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
