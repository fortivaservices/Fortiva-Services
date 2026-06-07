import Link from "next/link";
import { PageHero } from "@/components/ui/section-heading";
import { CtaSection } from "@/components/sections/cta-section";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { FadeIn, SectionReveal, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { getAllZones } from "@/lib/zones";
import { getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Zones d'intervention — Genève, Carouge, Meyrin, Vernier, Lancy, Nyon",
  description:
    "Fortiva Services intervient à Genève et dans les communes du canton : Carouge, Meyrin, Vernier, Lancy, Nyon et région lémanique. Déménagement, nettoyage, transport et rénovation.",
  path: "/zones",
});

export default function ZonesHubPage() {
  const site = getSiteContent();
  const zones = getAllZones();

  return (
    <>
      <PageHero
        eyebrow={site.zonesPage.hero.eyebrow}
        headline={site.zonesPage.hero.headline}
        subheadline={site.zonesPage.hero.subheadline}
      />
      <SectionReveal className="section-padding">
        <Container>
          <FadeIn>
            <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-content-muted">
              {site.zonesPage.intro}
            </p>
          </FadeIn>
          <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {zones.map((zone) => (
              <StaggerItem key={zone.slug}>
                <Link
                  href={`/zones/${zone.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-surface-border bg-surface-elevated p-6 shadow-soft transition-all duration-300 hover:border-brand-blue/25 hover:shadow-premium"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent">
                    Commune
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-brand-primary transition-colors group-hover:text-brand-blue">
                    {zone.name}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-content-muted line-clamp-3">
                    {zone.intro}
                  </p>
                  <span className="mt-5 text-sm font-semibold text-brand-blue">
                    Voir les prestations →
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <FadeIn delay={0.12} className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <ButtonLink href="/services">{site.labels.viewAllServices}</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              {site.labels.getQuote}
            </ButtonLink>
          </FadeIn>
        </Container>
      </SectionReveal>
      <CtaSection
        headline={site.home.cta.headline}
        description={site.home.cta.description}
        button={site.home.cta.button}
        note={site.home.cta.note}
      />
    </>
  );
}
