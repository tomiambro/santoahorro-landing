export type BrandIconVariant = "minimal-halo" | "golden-halo" | "santo-spark";

export interface BrandIconOption {
  id: BrandIconVariant;
  shortParam: "1" | "2" | "3";
  name: string;
  tagline: string;
  faviconPath: string;
}

export const DEFAULT_BRAND_ICON: BrandIconVariant = "minimal-halo";

export const BRAND_ICON_OPTIONS: readonly BrandIconOption[] = [
  {
    id: "minimal-halo",
    shortParam: "1",
    name: "Aureola Minimal",
    tagline: "Dos tonos (#131313 + #A0F4D8), aureola geométrica nivelada",
    faviconPath: "/brand-options/option-1-minimal-halo.svg",
  },
  {
    id: "golden-halo",
    shortParam: "2",
    name: "Aureola Dorada",
    tagline: "Aureola dorada inclinada (-11°) con aura cálida sobre pin menta",
    faviconPath: "/brand-options/option-2-golden-halo.svg",
  },
  {
    id: "santo-spark",
    shortParam: "3",
    name: "Aureola + Destello",
    tagline: "Pin con degradé jade-menta, aureola luminosa y destello interior (✦)",
    faviconPath: "/brand-options/option-3-santo-spark.svg",
  },
];

export function resolveBrandIconVariant(search: string): BrandIconVariant {
  const params = new URLSearchParams(search);
  const raw = params.get("logo")?.trim().toLowerCase();
  if (!raw) return DEFAULT_BRAND_ICON;

  const matched = BRAND_ICON_OPTIONS.find(
    (option) => option.shortParam === raw || option.id === raw,
  );
  return matched ? matched.id : DEFAULT_BRAND_ICON;
}

export function getBrandIconOption(variant: BrandIconVariant): BrandIconOption {
  return BRAND_ICON_OPTIONS.find((option) => option.id === variant) ?? BRAND_ICON_OPTIONS[0];
}

function renderBrandMarkInner(variant: BrandIconVariant, idPrefix: string): string {
  const clipId = `${idPrefix}-clip`;
  const auraId = `${idPrefix}-aura`;
  const pinGradId = `${idPrefix}-pin`;

  if (variant === "golden-halo") {
    return `
      <defs>
        <clipPath id="${clipId}">
          <rect width="64" height="64" rx="16" />
        </clipPath>
        <radialGradient id="${auraId}" cx="50%" cy="24%" r="48%">
          <stop offset="0%" stop-color="#FCD34D" stop-opacity="0.30" />
          <stop offset="100%" stop-color="#FCD34D" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#131313" />
      <g clip-path="url(#${clipId})">
        <circle cx="32" cy="15" r="24" fill="url(#${auraId})" />
      </g>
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
      <ellipse
        cx="32"
        cy="14.5"
        rx="12"
        ry="3.4"
        transform="rotate(-11 32 14.5)"
        stroke="#FEF3C7"
        stroke-width="1.1"
        stroke-opacity="0.7"
      />
      <path
        d="M32 22.5C25.373 22.5 20 27.873 20 34.5C20 43.1 32 55 32 55C32 55 44 43.1 44 34.5C44 27.873 38.627 22.5 32 22.5Z"
        fill="#A0F4D8"
      />
      <circle cx="32" cy="34.5" r="4.8" fill="#131313" />
    `;
  }

  if (variant === "santo-spark") {
    return `
      <defs>
        <clipPath id="${clipId}">
          <rect width="64" height="64" rx="16" />
        </clipPath>
        <radialGradient id="${auraId}" cx="50%" cy="22%" r="50%">
          <stop offset="0%" stop-color="#14B885" stop-opacity="0.26" />
          <stop offset="100%" stop-color="#14B885" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="${pinGradId}" x1="32" y1="21.5" x2="32" y2="55.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#A0F4D8" />
          <stop offset="100%" stop-color="#14B885" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#131313" />
      <g clip-path="url(#${clipId})">
        <circle cx="32" cy="14" r="24" fill="url(#${auraId})" />
      </g>
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="rgba(255,255,255,0.16)" stroke-width="1.5" />
      <ellipse cx="32" cy="13.5" rx="12.5" ry="3.4" stroke="#A0F4D8" stroke-width="3.2" />
      <ellipse cx="32" cy="13.5" rx="12.5" ry="3.4" stroke="#E6FFF7" stroke-width="1" stroke-opacity="0.65" />
      <path
        d="M32 21.5C25.096 21.5 19.5 27.096 19.5 34C19.5 42.9 32 55.5 32 55.5C32 55.5 44.5 42.9 44.5 34C44.5 27.096 38.904 21.5 32 21.5Z"
        fill="url(#${pinGradId})"
      />
      <path
        d="M32 27 Q33.6 32.4 39 34 Q33.6 35.6 32 41 Q30.4 35.6 25 34 Q30.4 32.4 32 27 Z"
        fill="#131313"
      />
    `;
  }

  return `
    <rect width="64" height="64" rx="16" fill="#131313" />
    <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="rgba(255,255,255,0.16)" stroke-width="1.5" />
    <ellipse cx="32" cy="14" rx="11.5" ry="3.2" stroke="#A0F4D8" stroke-width="3.2" />
    <path
      d="M32 22C25.373 22 20 27.373 20 34C20 42.6 32 55 32 55C32 55 44 42.6 44 34C44 27.373 38.627 22 32 22Z"
      fill="#A0F4D8"
    />
    <circle cx="32" cy="34" r="4.8" fill="#131313" />
  `;
}

export function renderBrandMarkSvg(
  variant: BrandIconVariant = DEFAULT_BRAND_ICON,
  idPrefix = "brand",
  className = "h-full w-full",
): string {
  return `
    <svg viewBox="0 0 64 64" fill="none" class="${className}" aria-hidden="true">
      ${renderBrandMarkInner(variant, idPrefix)}
    </svg>
  `;
}
