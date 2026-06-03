import { PageHero } from "@/components/ui/section-heading";
import {
  PillarServicesSection,
  SupportingServicesSection,
} from "@/components/sections/services-section";
import { TrustSignalsSection } from "@/components/sections/trust-section";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { TrustBar } from "@/components/sections/trust-section";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllServices, getFaqContent, getSiteContent } from "@/lib/content";
import { buildFaqPageJsonLd, buildPageMetadata } from "@/lib/metadata";
import { ZoneLinksStrip } from "@/components/ui/zone-links-strip";
import { getSiteUrl } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Services — déménagement, nettoyage, rénovation & transport Genève",
  description:
    "Tous nos services à Genève : déménagement, transport marchandises, nettoyage professionnel et rénovation intérieure. Devis gratuit pour particuliers, PME, commerces et syndics.",
  path: "/services",
});

export default function ServicesPage() {
  const site = getSiteContent();
  const services = getAllServices();
  const { pillars, complementary, trust } = site.servicesPage;
  const servicesFaq = getFaqContent("services");
  const siteUrl = getSiteUrl();
  const faqJsonLd = buildFaqPageJsonLd(servicesFaq.items, `${siteUrl}/services`);

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHero
        eyebrow={site.servicesPage.hero.eyebrow}
        headline={site.servicesPage.hero.headline}
        subheadline={site.servicesPage.hero.subheadline}
      />
      <TrustBar items={site.trustBar} />
      <PillarServicesSection
        eyebrow={pillars.eyebrow}
        headline={pillars.headline}
        description={pillars.description}
        services={services}
      />
      <SupportingServicesSection
        eyebrow={complementary.eyebrow}
        headline={complementary.headline}
        description={complementary.description}
      />
      <TrustSignalsSection
        eyebrow={trust.eyebrow}
        headline={trust.headline}
        items={trust.items}
      />
      <FaqSection content={servicesFaq} ctaLabel={site.labels.getQuote} />
      <ZoneLinksStrip />
      <CtaSection
        headline={site.home.cta.headline}
        description={site.home.cta.description}
        button={site.home.cta.button}
        note={site.home.cta.note}
      />
    </>
  );
}
