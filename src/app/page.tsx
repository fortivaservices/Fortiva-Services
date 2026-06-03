import { HeroSection } from "@/components/sections/hero-section";
import { TrustBar } from "@/components/sections/trust-section";
import { StatsSection } from "@/components/sections/stats-section";
import { ServiceAreaSection } from "@/components/sections/service-area-section";
import { ServiceShowcaseSection } from "@/components/sections/service-showcase-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { ServicesPreviewSection } from "@/components/sections/services-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { CtaSection } from "@/components/sections/cta-section";
import { InlineCtaBand } from "@/components/sections/inline-cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { JsonLd } from "@/components/seo/json-ld";
import { getFeaturedServices, getFaqContent, getSiteContent } from "@/lib/content";
import { buildFaqPageJsonLd, buildPageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Déménagement, nettoyage, rénovation & transport à Genève",
  description:
    "Fortiva Services — entreprise genevoise : déménagement, nettoyage fin de bail, rénovation et transport de marchandises à Genève, Carouge, Meyrin, Vernier, Lancy, Nyon et région lémanique. Devis gratuit, réponse sous 12 h ouvrées.",
  ogTitle:
    "Fortiva Services — Déménagement, nettoyage, rénovation & transport à Genève",
  path: "/",
});

export default function HomePage() {
  const site = getSiteContent();
  const featuredServices = getFeaturedServices();
  const homeFaq = getFaqContent("home");
  const siteUrl = getSiteUrl();
  const faqJsonLd = buildFaqPageJsonLd(homeFaq.items, `${siteUrl}/`);

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <HeroSection
        siteName={site.name}
        eyebrow={site.home.hero.eyebrow}
        headline={site.home.hero.headline}
        subheadline={site.home.hero.subheadline}
        primaryCta={site.home.hero.primaryCta}
        secondaryCta={site.home.hero.secondaryCta}
        serviceTags={site.home.serviceTags}
        contact={site.contact}
        trustChips={site.trustChips}
      />
      <TrustBar items={site.trustBar} />
      <ServiceShowcaseSection
        eyebrow={site.home.showcase.eyebrow}
        headline={site.home.showcase.headline}
        description={site.home.showcase.description}
      />
      <InlineCtaBand
        headline={site.home.inlineCta.headline}
        description={site.home.inlineCta.description}
        primaryLabel={site.home.inlineCta.primaryLabel}
        secondaryLabel={site.home.inlineCta.secondaryLabel}
        trustItems={site.trustChips}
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
      <FaqSection content={homeFaq} ctaLabel={site.labels.getQuote} />
      <CtaSection
        headline={site.home.cta.headline}
        description={site.home.cta.description}
        button={site.home.cta.button}
        note={site.home.cta.note}
      />
    </>
  );
}
