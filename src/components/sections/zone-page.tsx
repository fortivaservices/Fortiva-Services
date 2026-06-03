import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/ui/section-heading";
import { TrustChips } from "@/components/ui/trust-chips";
import { ButtonLink } from "@/components/ui/button";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaSection } from "@/components/sections/cta-section";
import { InlineCtaBand } from "@/components/sections/inline-cta-band";
import {
  FadeIn,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion";
import { getSiteContent } from "@/lib/content";
import { getZoneLinks } from "@/lib/zones";
import type { ZonePage } from "@/types";

interface ZonePageViewProps {
  zone: ZonePage;
}

export function ZonePageView({ zone }: ZonePageViewProps) {
  const site = getSiteContent();
  const contactHref = `/contact`;
  const otherZones = getZoneLinks().filter((link) => link.href !== `/zones/${zone.slug}`);

  return (
    <>
      <PageHero
        eyebrow={zone.hero.eyebrow}
        headline={zone.hero.headline}
        subheadline={zone.hero.subheadline}
      >
        <TrustChips items={site.trustChips} className="mt-2" variant="dark" />
        <div className="mt-6">
          <ButtonLink href={contactHref} variant="secondary" size="lg">
            {zone.cta.button}
          </ButtonLink>
        </div>
      </PageHero>

      <SectionReveal className="section-padding">
        <Container size="narrow">
          <FadeIn>
            <p className="text-lg leading-relaxed text-content-muted sm:text-xl">
              {zone.intro}
            </p>
            <p className="mt-5 text-base leading-relaxed text-content">
              {zone.localHighlight}
            </p>
          </FadeIn>
        </Container>
      </SectionReveal>

      <SectionReveal className="section-padding bg-surface-muted/50">
        <Container>
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent">
              {zone.services.eyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-tight text-brand-primary sm:text-4xl">
              {zone.services.headline}
            </h2>
          </FadeIn>
          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2">
            {zone.services.items.map((service) => (
              <StaggerItem key={service.href}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-2xl border border-surface-border bg-surface-elevated p-6 shadow-soft transition-all duration-300 hover:border-brand-blue/25 hover:shadow-premium sm:p-7"
                >
                  <div className="pillar-accent mb-4" />
                  <h3 className="font-display text-xl font-semibold text-brand-primary transition-colors group-hover:text-brand-blue">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-content-muted">
                    {service.description}
                  </p>
                  <p className="mt-5 text-sm font-semibold text-brand-blue">
                    En savoir plus →
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </SectionReveal>

      <SectionReveal className="section-padding">
        <Container size="narrow">
          <FadeIn>
            <h2 className="font-display text-2xl font-semibold text-brand-primary sm:text-3xl">
              {zone.reassurance.headline}
            </h2>
            <ul className="mt-8 space-y-5">
              {zone.reassurance.paragraphs.map((paragraph) => (
                <li
                  key={paragraph.slice(0, 40)}
                  className="flex items-start gap-4 text-base leading-relaxed text-content-muted sm:text-lg"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" aria-hidden />
                  {paragraph}
                </li>
              ))}
            </ul>
          </FadeIn>
        </Container>
      </SectionReveal>

      <InlineCtaBand
        headline={zone.cta.headline}
        description={zone.cta.description}
        primaryLabel={zone.cta.button}
        secondaryLabel="Parler à un conseiller"
        trustItems={site.trustChips}
        contactHref={contactHref}
      />

      {zone.faq && zone.faq.items.length > 0 && (
        <FaqSection
          content={zone.faq}
          ctaLabel={site.labels.getQuote}
          contactHref={contactHref}
        />
      )}

      <section className="border-y border-surface-border bg-surface-elevated/80 py-12">
        <Container size="narrow">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.14em] text-brand-accent">
            Autres communes desservies
          </p>
          <nav
            className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3"
            aria-label="Autres zones d'intervention"
          >
            {otherZones.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base font-medium text-brand-blue transition-colors hover:text-brand-primary hover:underline"
              >
                Services à {link.label}
              </Link>
            ))}
          </nav>
        </Container>
      </section>

      <CtaSection
        headline={zone.cta.headline}
        description={zone.cta.description}
        button={zone.cta.button}
        note={site.home.cta.note}
        href={contactHref}
      />

      <section className="border-t border-surface-border bg-surface-muted/40 py-12">
        <Container size="narrow">
          <nav
            className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-base"
            aria-label="Liens connexes"
          >
            {zone.relatedPages.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-medium text-brand-blue transition-colors hover:text-brand-primary hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </Container>
      </section>
    </>
  );
}
