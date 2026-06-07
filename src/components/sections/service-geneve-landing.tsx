import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/ui/section-heading";
import { TrustChips } from "@/components/ui/trust-chips";
import { ButtonLink } from "@/components/ui/button";
import { ServiceHeroImage } from "@/components/sections/service-hero-image";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaSection } from "@/components/sections/cta-section";
import { ServiceScopeSection } from "@/components/sections/service-scope-section";
import {
  FadeIn,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion";
import { ServiceUseCasesSection } from "@/components/sections/service-use-cases-section";
import { getCatalogPillarBySlug } from "@/lib/service-catalog";
import { getSiteContent } from "@/lib/content";
import type { ServiceGeneveLanding } from "@/types";

interface ServiceGeneveLandingPageProps {
  landing: ServiceGeneveLanding;
}

export function ServiceGeneveLandingPage({ landing }: ServiceGeneveLandingPageProps) {
  const site = getSiteContent();
  const catalog = getCatalogPillarBySlug(landing.relatedServiceSlug);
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
            variant="outline-inverse"
            size="lg"
          >
            Voir la fiche service
          </ButtonLink>
        </div>
      </PageHero>

      <ServiceHeroImage slug={landing.relatedServiceSlug} title={landing.title} />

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

      <SectionReveal className="section-padding border-y border-surface-border bg-surface-elevated">
        <Container size="narrow">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent">
              {landing.benefits.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-primary sm:text-4xl">
              {landing.benefits.headline}
            </h2>
          </FadeIn>
          <ul className="mt-10 space-y-8">
            {landing.benefits.items.map((item) => (
              <FadeIn key={item.title}>
                <li className="border-l-2 border-brand-accent/40 pl-6 sm:pl-8">
                  <h3 className="font-display text-xl font-semibold text-brand-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-content-muted">
                    {item.description}
                  </p>
                </li>
              </FadeIn>
            ))}
          </ul>
        </Container>
      </SectionReveal>

      {catalog && (
        <>
          <ServiceScopeSection
            subservices={catalog.subservices}
            inclusions={catalog.inclusions}
          />
          <ServiceUseCasesSection
            useCases={catalog.useCases}
            clientTypes={catalog.clientTypes}
          />
        </>
      )}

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
          <StaggerContainer className="mt-10 space-y-7">
            {landing.process.steps.map((step) => (
              <StaggerItem
                key={step.step}
                className="flex gap-5 border-l-2 border-brand-blue/25 pl-6 sm:gap-6 sm:pl-8"
              >
                <span className="font-display text-2xl font-bold text-brand-blue/35 sm:text-3xl">
                  {step.step}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-content sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-content-muted">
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

      <section className="border-t border-surface-border bg-surface-muted/40 py-10">
        <Container size="narrow">
          <nav
            className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm"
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
