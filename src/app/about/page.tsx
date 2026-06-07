import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/ui/section-heading";
import { MethodSection } from "@/components/sections/method-section";
import { TrustCommitmentSection } from "@/components/sections/trust-commitment-section";
import { CtaSection } from "@/components/sections/cta-section";
import { PageCtaActions } from "@/components/ui/page-cta-actions";
import { ButtonLink } from "@/components/ui/button";
import { FadeIn, SectionReveal } from "@/components/ui/motion";
import { getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "À propos — entreprise de services à Genève",
  description:
    "Fortiva Services : entreprise genevoise de déménagement, nettoyage, rénovation et transport. Notre méthode, nos valeurs et notre ancrage local dans le canton de Genève.",
  path: "/about",
});

export default function AboutPage() {
  const site = getSiteContent();

  return (
    <>
      <PageHero
        eyebrow={site.about.hero.eyebrow}
        headline={site.about.hero.headline}
        subheadline={site.about.hero.subheadline}
        siteName={site.name}
        showLogo
      >
        <PageCtaActions
          primaryLabel={site.cta.primary}
          secondaryHref="/services"
          secondaryLabel="Nos prestations"
          microcopy={site.cta.microcopy}
        />
      </PageHero>

      <SectionReveal className="section-padding">
        <Container size="narrow">
          <FadeIn>
            <h2 className="font-display text-3xl font-semibold text-brand-primary sm:text-4xl">
              {site.about.identity.headline}
            </h2>
          </FadeIn>
          <ul className="mt-10 space-y-8">
            {site.about.identity.items.map((item) => (
              <FadeIn key={item.title}>
                <li className="border-l-2 border-brand-accent/45 pl-6">
                  <h3 className="font-display text-xl font-semibold text-brand-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-content-muted">
                    {item.description}
                  </p>
                </li>
              </FadeIn>
            ))}
          </ul>
        </Container>
      </SectionReveal>

      <SectionReveal className="section-padding border-y border-surface-border bg-surface-elevated">
        <Container size="narrow">
          <FadeIn>
            <h2 className="font-display text-3xl font-semibold text-brand-primary sm:text-4xl">
              {site.about.story.headline}
            </h2>
          </FadeIn>
          <div className="mt-8 space-y-6">
            {site.about.story.paragraphs.map((paragraph) => (
              <FadeIn key={paragraph.slice(0, 48)}>
                <p className="text-lg leading-relaxed text-content-muted">
                  {paragraph}
                </p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionReveal>

      <SectionReveal className="section-padding">
        <Container size="narrow">
          <FadeIn>
            <h2 className="font-display text-3xl font-semibold text-brand-primary sm:text-4xl">
              {site.about.differentiators.headline}
            </h2>
          </FadeIn>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {site.about.differentiators.items.map((item) => (
              <FadeIn key={item.title}>
                <li className="rounded-xl border border-surface-border bg-surface p-6">
                  <h3 className="font-semibold text-brand-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-content-muted sm:text-base">
                    {item.description}
                  </p>
                </li>
              </FadeIn>
            ))}
          </ul>
        </Container>
      </SectionReveal>

      <MethodSection content={site.method} variant="full" showCta={false} />

      <SectionReveal className="section-padding border-t border-surface-border bg-surface-muted/40">
        <Container size="narrow">
          <FadeIn>
            <h2 className="text-center font-display text-3xl font-semibold text-brand-primary">
              {site.about.values.headline}
            </h2>
          </FadeIn>
          <ul className="mt-10 space-y-6">
            {site.about.values.items.map((value) => (
              <FadeIn key={value.title}>
                <li className="text-center">
                  <h3 className="font-display text-xl font-semibold text-brand-primary">
                    {value.title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-content-muted">
                    {value.description}
                  </p>
                </li>
              </FadeIn>
            ))}
          </ul>
        </Container>
      </SectionReveal>

      <SectionReveal className="section-padding-tight">
        <Container size="narrow">
          <FadeIn>
            <div className="rounded-2xl border border-surface-border bg-surface-elevated p-8 text-center sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent">
                {site.labels.serviceArea}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-content sm:text-xl">
                {site.serviceArea.summary}
              </p>
              <p className="mt-3 text-base text-content-muted">
                {site.serviceArea.coverage}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {site.serviceArea.clientTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full border border-surface-border bg-surface px-4 py-1.5 text-sm font-medium text-content"
                  >
                    {type}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink href="/zones" variant="outline" size="sm">
                  Voir nos zones
                </ButtonLink>
                <Link
                  href="/faq"
                  className="text-sm font-semibold text-brand-blue hover:underline"
                >
                  Consulter la FAQ →
                </Link>
              </div>
            </div>
          </FadeIn>
        </Container>
      </SectionReveal>

      <TrustCommitmentSection content={site.trustCommitment} />

      <CtaSection
        headline={site.pageCtas.about.headline}
        description={site.pageCtas.about.description}
        button={site.pageCtas.about.button}
        note={site.pageCtas.about.note}
        secondaryLabel={site.pageCtas.about.secondaryLabel}
        secondaryHref={site.pageCtas.about.secondaryHref}
      />
    </>
  );
}
