const ecosystemItems = [
  "MODO",
  "Cuenta DNI",
  "Mercado Pago",
  "Efectivo",
  "Transferencia",
  "Galicia",
  "Santander",
  "BNA+",
];

export function renderEcosystemStrip(): string {
  return /*html*/ `
    <section class="section_loop" aria-label="Medios de pago compatibles">
      <div class="padding-global">
        <div class="container-large">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--nx-border-primary)] pb-6">
            <p class="m-0 text-sm font-medium text-[var(--nx-text-primary)] tracking-[-0.02em] shrink-0">
              Compatible con tus medios de pago
            </p>

            <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
              ${ecosystemItems
                .map(
                  (name) => /*html*/ `
                <span class="inline-flex items-center gap-1.5 text-sm font-semibold tracking-[-0.02em] text-[var(--nx-grey-300)]">
                  <span class="h-1.5 w-1.5 rounded-full bg-[var(--nx-grey-200)]" aria-hidden="true"></span>
                  <span>${name}</span>
                </span>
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
