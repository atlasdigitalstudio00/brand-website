import { siteConfig } from "@/config/site";
import type { Product } from "@/types/content";
import { AvatarPlayground } from "./AvatarPlayground";
import { AvatarStudioProvider } from "./AvatarStudioProvider";
import { ComparisonSection } from "./ComparisonSection";
import { FaqSection } from "./FaqSection";
import { FeaturesSection } from "./FeaturesSection";
import { FinalCtaSection } from "./FinalCtaSection";
import { HeroSection } from "./HeroSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { PricingSection } from "./PricingSection";
import { StyleGallery } from "./StyleGallery";
import styles from "./team-avatar-maker.module.css";
import { UseCasesSection } from "./UseCasesSection";

export function TeamAvatarMakerLanding({ product }: { product: Product }) {
  const screenshot = product.seo?.image ?? product.image;
  // No price here: the Gumroad listing is the authority on what buyers pay.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: product.description,
    applicationCategory: "DesignApplication",
    operatingSystem: "Any (web browser)",
    author: { "@type": "Organization", name: siteConfig.name },
  };

  return (
    <article className={styles.theme}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <AvatarStudioProvider>
        <HeroSection />
        <AvatarPlayground />
        <FeaturesSection />
        {screenshot ? <HowItWorksSection screenshot={screenshot} /> : null}
        <StyleGallery />
        <PricingSection />
        <ComparisonSection />
        <UseCasesSection />
        <FaqSection />
        <FinalCtaSection />
      </AvatarStudioProvider>
    </article>
  );
}
