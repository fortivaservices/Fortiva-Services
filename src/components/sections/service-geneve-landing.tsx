import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/ui/section-heading";
import { TrustChips } from "@/components/ui/trust-chips";
import { ButtonLink } from "@/components/ui/button";
import { ServiceHeroImage } from "@/components/sections/service-hero-image";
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
import type { ServiceGeneveLanding } from "@/types";

interface ServiceGeneveLandingPageProps {
  landing: ServiceGeneveLanding;
}

export function ServiceGeneveLandingPage({ landing }: ServiceGeneveLandingPageProps) {
  const site = getSiteContent();
  const contactHref = `/contact?service=${landing.contactServiceParam}`;

  return (
    <>
      <PageHero
        eyebrow={landing.hero.eyebrow}
        headline={landing.hero.headline}
        subheadline={landing.hero.subheadline}
      >
        <TrustChips items={site.trustChips} className="mt-2" variant="dark" />
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={contactHref} variant="secondary" size="lg">
            {landing.cta.button}
          </ButtonLink>
          <ButtonLink
            href={`/services/${landing.relatedServiceSlug}`}
            variant="outline"
            size="lg"
            className="border-white/30 text-content-inverse hover:bg-white/10"
          >
            Voir la fiche service
          </ButtonLink>
        </div>
      </PageHero>

      <ServiceHeroImage
        slug={landing.relatedServiceSlug}
        title={landing.title}
      />

      <SectionReveal className="section-padding">
        <Container size="narrow">
          <FadeIn>
            <p className="text-lg leading-relaxed text-content-muted sm:text-xl">
              {landing.intro}
            </p>
            <p className="mt-5 text-base leading-relaxed text-content">
              {landing.localContext}
            </p>
          </FadeIn>
        </Container>
      </SectionReveal>

      <SectionReveal className="section-padding bg-brand-primary/[0.03]">
        <Container size="narrow">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent">
              {landing.benefits.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-primary sm:text-4xl">
              {landing.benefits.headline}
            </h2>
          </FadeIn>
          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2">
            {landing.benefits.items.map((item) => (
              <StaggerItem
                key={item.title}
                className="rounded-2xl border border-surface-border bg-surface-elevated p-6 shadow-soft sm:p-7"
              >
                <div className="pillar-accent mb-4" />
                <h3 className="font-display text-xl font-semibold text-brand-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-content-muted">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </SectionReveal>

      <InlineCtaBand
        headline={site.home.inlineCta.headline}
        description={landing.cta.description}
        primaryLabel={landing.cta.button}
        secondaryLabel="Parler à un conseiller"
        trustItems={site.trustChips}
        contactHref={contactHref}
      />

      <SectionReveal className="section-padding">
        <Container size="narrow">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent">
              {landing.process.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-primary">
              {landing.process.headline}
            </h2>
          </FadeIn>
          <StaggerContainer className="mt-12 space-y-8">
            {landing.process.steps.map((step) => (
              <StaggerItem
                key={step.step}
                className="flex gap-6 border-l-2 border-brand-accent/35 pl-8"
              >
                <span className="font-display text-3xl font-bold text-brand-accent/45">
                  {step.step}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-content">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-content-muted">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </SectionReveal>

      <FaqSection
        content={landing.faq}
        ctaLabel={site.labels.getQuote}
        contactHref={contactHref}
      />

      <CtaSection
        headline={landing.cta.headline}
        description={landing.cta.description}
        button={landing.cta.button}
        note={site.home.cta.note}
        href={contactHref}
      />

      <section className="border-t border-surface-border bg-surface-muted/40 py-12">
        <Container size="narrow">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.14em] text-brand-accent">
            Pages utiles
          </p>
          <nav
            className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3 text-base"
            aria-label="Liens connexes"
          >
            {landing.relatedPages.map((link) => (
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
