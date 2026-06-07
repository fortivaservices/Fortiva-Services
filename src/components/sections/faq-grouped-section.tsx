import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { DarkSection } from "@/components/ui/dark-section";
import { TrustChips } from "@/components/ui/trust-chips";
import { FadeIn, SectionReveal } from "@/components/ui/motion";
import type { FaqCategory, FaqPageContent } from "@/types";

interface FaqGroupedSectionProps {
  categories: FaqCategory[];
  trustChips?: string[];
  midCta?: FaqPageContent["midCta"];
  showMidCta?: boolean;
  showBottomCta?: boolean;
  ctaLabel?: string;
}

function FaqAccordion({ items }: { items: FaqCategory["items"] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-xl border border-surface-border bg-surface-elevated shadow-soft transition-all duration-300 open:border-brand-blue/20 open:shadow-premium"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-brand-primary marker:content-none sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
            <span className="pr-2 text-[0.9375rem] leading-snug sm:text-base">
              {item.question}
            </span>
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-surface-border bg-surface text-brand-blue transition-transform duration-300 group-open:rotate-45 group-open:border-brand-blue/25 group-open:bg-[var(--color-brand-blue-soft)]"
              aria-hidden
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <div className="border-t border-surface-border/80 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
            <p className="text-[0.9375rem] leading-relaxed text-content-muted sm:text-base">
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}

export function FaqGroupedSection({
  categories,
  trustChips = [],
  midCta,
  showMidCta = true,
  showBottomCta = true,
  ctaLabel = "Demander votre devis gratuit",
}: FaqGroupedSectionProps) {
  const totalQuestions = categories.reduce((sum, cat) => sum + cat.items.length, 0);
  const midIndex = Math.ceil(categories.length / 2);

  return (
    <>
      <SectionReveal className="section-padding-tight border-b border-surface-border bg-surface">
        <Container>
          <FadeIn>
            <div className="flex flex-col items-center gap-6 text-center">
              {trustChips.length > 0 && <TrustChips items={trustChips} />}
              <p className="max-w-2xl text-sm font-medium text-content-muted">
                {totalQuestions} réponses réparties en {categories.length} thématiques — sélectionnez une
                catégorie pour accéder directement aux questions.
              </p>
              <nav
                className="flex w-full max-w-4xl flex-wrap items-center justify-center gap-2"
                aria-label="Navigation par catégorie"
              >
                {categories.map((category) => (
                  <a
                    key={category.id}
                    href={`#faq-${category.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface-elevated px-4 py-2 text-sm font-semibold text-brand-primary transition-colors hover:border-brand-blue/30 hover:bg-[var(--color-brand-blue-soft)] hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
                  >
                    {category.title}
                    <span className="rounded-full bg-brand-accent/15 px-2 py-0.5 text-xs font-bold text-brand-accent">
                      {category.items.length}
                    </span>
                  </a>
                ))}
              </nav>
            </div>
          </FadeIn>
        </Container>
      </SectionReveal>

      <SectionReveal className="section-padding">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[13.5rem_1fr] lg:gap-16 xl:grid-cols-[15rem_1fr]">
            <aside className="hidden lg:block">
              <nav
                className="sticky top-28 space-y-1"
                aria-label="Sommaire des catégories"
              >
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
                  Sommaire
                </p>
                {categories.map((category) => (
                  <a
                    key={category.id}
                    href={`#faq-${category.id}`}
                    className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-content-muted transition-colors hover:bg-surface-muted hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    <span>{category.title}</span>
                    <span className="text-xs font-semibold text-brand-accent">{category.items.length}</span>
                  </a>
                ))}
                <div className="mt-6 border-t border-surface-border pt-5">
                  <ButtonLink href="/contact" size="sm" variant="primary" className="w-full">
                    Devis gratuit
                  </ButtonLink>
                </div>
              </nav>
            </aside>

            <div className="space-y-16 sm:space-y-20">
              {categories.map((category, catIndex) => (
                <FadeIn key={category.id} delay={catIndex * 0.03}>
                  <section
                    id={`faq-${category.id}`}
                    className="scroll-mt-32"
                    aria-labelledby={`faq-heading-${category.id}`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-content-inverse"
                        aria-hidden
                      >
                        {String(catIndex + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h2
                          id={`faq-heading-${category.id}`}
                          className="font-display text-2xl font-semibold text-brand-primary sm:text-3xl"
                        >
                          {category.title}
                        </h2>
                        {category.description && (
                          <p className="mt-2 max-w-2xl text-base leading-relaxed text-content-muted">
                            {category.description}
                          </p>
                        )}
                        <div className="mt-6">
                          <FaqAccordion items={category.items} />
                        </div>
                      </div>
                    </div>
                  </section>

                  {showMidCta && midCta && catIndex === midIndex - 1 && (
                    <FadeIn className="my-16 sm:my-20">
                      <DarkSection as="div" className="rounded-2xl">
                        <div className="px-6 py-10 text-center sm:px-10 sm:py-12">
                          <div className="pillar-accent mx-auto mb-4" />
                          <h3 className="font-display text-2xl font-semibold text-content-inverse sm:text-3xl">
                            {midCta.headline}
                          </h3>
                          <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-content-inverse-muted">
                            {midCta.description}
                          </p>
                          <div className="mt-6 flex flex-col items-center gap-3">
                            <ButtonLink href="/contact" variant="secondary" size="lg">
                              {midCta.button}
                            </ButtonLink>
                            <p className="text-sm font-medium text-content-inverse-subtle">
                              {midCta.note}
                            </p>
                          </div>
                        </div>
                      </DarkSection>
                    </FadeIn>
                  )}
                </FadeIn>
              ))}
            </div>
          </div>

          {showBottomCta && (
            <FadeIn className="mt-16 border-t border-surface-border pt-12 sm:mt-20 sm:pt-16">
              <div className="flex flex-col items-center gap-5 rounded-2xl border border-surface-border bg-surface-elevated px-6 py-10 text-center shadow-soft sm:px-10">
                <h3 className="font-display text-2xl font-semibold text-brand-primary">
                  Prêt à lancer votre projet ?
                </h3>
                <p className="max-w-lg text-base leading-relaxed text-content-muted">
                  Décrivez votre besoin en quelques lignes. Nous vous répondons sous 12 heures ouvrées
                  avec un devis gratuit et adapté à votre situation à Genève ou dans le canton.
                </p>
                <div className="flex flex-col items-center gap-3 sm:flex-row">
                  <ButtonLink href="/contact" size="lg">
                    {ctaLabel}
                  </ButtonLink>
                  <Link
                    href="/services"
                    className="text-sm font-semibold text-brand-blue hover:underline"
                  >
                    Voir nos prestations →
                  </Link>
                </div>
              </div>
            </FadeIn>
          )}
        </Container>
      </SectionReveal>
    </>
  );
}
