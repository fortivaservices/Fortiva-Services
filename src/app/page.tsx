import { HeroSection } from "@/components/sections/hero-section";
import { TrustBar } from "@/components/sections/trust-section";
import { StatsSection } from "@/components/sections/stats-section";
import { ServiceAreaSection } from "@/components/sections/service-area-section";
import { ServiceShowcaseSection } from "@/components/sections/service-showcase-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { ServicesPreviewSection } from "@/components/sections/services-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { CtaSection } from "@/components/sections/cta-section";
import { getFeaturedServices, getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Déménagement, nettoyage, rénovation & transport à Genève",
  description:
    "Fortiva Services — déménagement Genève, nettoyage Genève, rénovation Genève et transport marchandises Genève. Particuliers, PME et syndics. Devis gratuit, réponse sous 12 h ouvrées.",
  ogTitle: "Fortiva Services — Déménagement, nettoyage, rénovation & transport à Genève",
  path: "/",
});

export default function HomePage() {
  const site = getSiteContent();
  const featuredServices = getFeaturedServices();

  return (
    <>
      <HeroSection
        siteName={site.name}
        eyebrow={site.home.hero.eyebrow}
        headline={site.home.hero.headline}
        subheadline={site.home.hero.subheadline}
        primaryCta={site.home.hero.primaryCta}
        secondaryCta={site.home.hero.secondaryCta}
        serviceTags={site.home.serviceTags}
      />
      <TrustBar items={site.trustBar} />
      <ServiceShowcaseSection
        eyebrow={site.home.showcase.eyebrow}
        headline={site.home.showcase.headline}
        description={site.home.showcase.description}
      />
      <StatsSection stats={site.home.stats} />
      <ServiceAreaSection
        serviceArea={site.serviceArea}
        label={site.labels.serviceArea}
      />
      <FeaturesSection
        eyebrow={site.home.features.eyebrow}
        headline={site.home.features.headline}
        items={site.home.features.items}
      />
      <ServicesPreviewSection
        eyebrow={site.home.servicesPreview.eyebrow}
        headline={site.home.servicesPreview.headline}
        description={site.home.servicesPreview.description}
        services={featuredServices}
      />
      <ReviewsSection reviews={site.reviews} />
      <CtaSection
        headline={site.home.cta.headline}
        description={site.home.cta.description}
        button={site.home.cta.button}
        note={site.home.cta.note}
      />
    </>
  );
}
