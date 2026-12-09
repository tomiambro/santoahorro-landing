import { renderEcosystemStrip } from "./EcosystemStrip";
import { renderFaqSection, renderWaitlistSection } from "./FaqAndWaitlistSection";
import { renderFeaturesSection } from "./FeaturesSection";
import { renderFooter } from "./Footer";
import { renderHeroSection } from "./HeroSection";
import { renderHowItWorksSection } from "./HowItWorksSection";
import { renderImpactsSection } from "./ImpactsSection";
import { renderMerchantsSection } from "./MerchantsSection";

export function renderLandingPage(): string {
  return /*html*/ `
    <div class="page-shell">
      <main>
        ${renderHeroSection()}
        ${renderEcosystemStrip()}
        ${renderImpactsSection()}
        ${renderFeaturesSection()}
        ${renderHowItWorksSection()}
        ${renderMerchantsSection()}
        ${renderFaqSection()}
        ${renderWaitlistSection()}
      </main>
      ${renderFooter()}
    </div>
  `;
}
