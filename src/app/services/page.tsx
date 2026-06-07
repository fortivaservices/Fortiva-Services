import { PageHero } from "@/components/ui/section-heading";
import { PageCtaActions } from "@/components/ui/page-cta-actions";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqTeaserSection } from "@/components/sections/faq-teaser-section";
import { TrustBar } from "@/components/sections/trust-section";
import { JsonLd } from "@/components/seo/json-ld";
import { getFaqContent, getSiteContent } from "@/lib/content";
import { buildFaqPageJsonLd, buildPageMetadata } from "@/lib/metadata";
import { ServiceCatalogHub } from "@/components/sections/service-catalog-hub";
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
  const { catalog } = site.servicesPage;
  const pageCta = site.pageCtas.services;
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
      >
        <PageCtaActions
          primaryLabel={site.cta.primary}
          secondaryHref="/about"
          secondaryLabel="Notre entreprise"
          microcopy={site.cta.microcopy}
        />
      </PageHero>
      <TrustBar items={site.trustBar} />
      <ServiceCatalogHub
        eyebrow={catalog.eyebrow}
        headline={catalog.headline}
        description={catalog.description}
      />
      <FaqTeaserSection />
      <ZoneLinksStrip />
      <CtaSection
        headline={pageCta.headline}
        description={pageCta.description}
        button={pageCta.button}
        note={pageCta.note}
        secondaryLabel={pageCta.secondaryLabel}
        secondaryHref={pageCta.secondaryHref}
      />
    </>
  );
}
