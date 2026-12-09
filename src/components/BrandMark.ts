export function renderBrandMarkSvg(className = "h-full w-full"): string {
  return /*html*/ `
    <svg viewBox="0 0 64 64" fill="none" class="${className}" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#131313" />
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="rgba(255,255,255,0.16)" stroke-width="1.5" />
      <ellipse
        cx="32"
        cy="14.5"
        rx="12"
        ry="3.4"
        transform="rotate(-11 32 14.5)"
        stroke="#FCD34D"
        stroke-width="3.4"
      />
      <path
        d="M32 22.5C25.373 22.5 20 27.873 20 34.5C20 43.1 32 55 32 55C32 55 44 43.1 44 34.5C44 27.873 38.627 22.5 32 22.5Z"
        fill="#A0F4D8"
      />
      <circle cx="32" cy="34.5" r="4.8" fill="#131313" />
    </svg>
  `;
}
