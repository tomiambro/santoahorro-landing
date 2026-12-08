import { DEFAULT_BRAND_ICON, type BrandIconVariant } from "./BrandMark";
import { renderEcosystemStrip } from "./EcosystemStrip";
import { renderFaqSection, renderWaitlistSection } from "./FaqAndWaitlistSection";
import { renderFeaturesSection } from "./FeaturesSection";
import { renderFooter } from "./Footer";
import { renderHeroSection } from "./HeroSection";
import { renderHowItWorksSection } from "./HowItWorksSection";
import { renderImpactsSection } from "./ImpactsSection";
import { renderMerchantsSection } from "./MerchantsSection";

export function renderLandingPage(brandIcon: BrandIconVariant = DEFAULT_BRAND_ICON): string {
  return `
    <div class="page-shell">
      <main>
        ${renderHeroSection(brandIcon)}
        ${renderEcosystemStrip()}
        ${renderImpactsSection()}
        ${renderFeaturesSection()}
        ${renderHowItWorksSection()}
        ${renderMerchantsSection()}
        ${renderFaqSection()}
        ${renderWaitlistSection()}
      </main>
      ${renderFooter(brandIcon)}
    </div>
  `;
}
