import { PageHero } from "@/components/ui/section-heading";
import { PageCtaActions } from "@/components/ui/page-cta-actions";
import { FaqGroupedSection } from "@/components/sections/faq-grouped-section";
import { CtaSection } from "@/components/sections/cta-section";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/seo/json-ld";
import { getFaqPageContent, getSiteContent } from "@/lib/content";
import { buildFaqPageJsonLd, buildPageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/utils";
import { FadeIn, SectionReveal } from "@/components/ui/motion";

export const metadata = buildPageMetadata({
  title: "FAQ — déménagement, nettoyage, rénovation & transport Genève",
  description:
    "Centre d'aide Fortiva Services : tarifs, devis, délais, zones d'intervention, fin de bail, rénovation et transport à Genève. Réponses détaillées pour particuliers, PME et régies.",
  path: "/faq",
});

export default function FaqPage() {
  const site = getSiteContent();
  const faqPage = getFaqPageContent();
  const pageCta = site.pageCtas.faq;
  const siteUrl = getSiteUrl();
  const allItems = faqPage.categories.flatMap((c) => c.items);
  const faqJsonLd = buildFaqPageJsonLd(allItems, `${siteUrl}/faq`);

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHero
        eyebrow={faqPage.hero.eyebrow}
        headline={faqPage.hero.headline}
        subheadline={faqPage.hero.subheadline}
      >
        <PageCtaActions
          primaryLabel={site.cta.primary}
          secondaryHref="/services"
          secondaryLabel="Voir nos prestations"
          microcopy={site.cta.microcopy}
        />
      </PageHero>
      <SectionReveal className="section-padding-tight !pb-0">
        <Container size="narrow">
          <FadeIn>
            <p className="text-center text-lg leading-relaxed text-content-muted">
              {faqPage.intro}
            </p>
          </FadeIn>
        </Container>
      </SectionReveal>
      <FaqGroupedSection
        categories={faqPage.categories}
        trustChips={faqPage.trustChips}
        midCta={faqPage.midCta}
        ctaLabel={site.labels.getQuote}
      />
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
