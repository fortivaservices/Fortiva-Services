import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { FadeIn, SectionReveal } from "@/components/ui/motion";
import { getSiteContent } from "@/lib/content";

interface FaqTeaserSectionProps {
  headline?: string;
  description?: string;
}

export function FaqTeaserSection({
  headline = "Une question avant de nous contacter ?",
  description = "Processus, délais, zones d'intervention et devis — des réponses courtes et utiles dans notre centre d'aide.",
}: FaqTeaserSectionProps) {
  const site = getSiteContent();

  return (
    <SectionReveal className="section-padding-tight border-y border-surface-border bg-surface">
      <Container size="narrow">
        <FadeIn>
          <div className="flex flex-col items-start gap-6 rounded-2xl border border-surface-border border-l-4 border-l-brand-accent bg-surface-elevated p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-accent">
                Centre d&apos;aide
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-brand-primary">
                {headline}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-content-muted">
                {description}
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:items-end">
              <ButtonLink href="/contact" className="w-full sm:w-auto">
                {site.cta.primary}
              </ButtonLink>
              <ButtonLink href="/faq" variant="outline" className="w-full sm:w-auto">
                Consulter la FAQ
              </ButtonLink>
              <p className="text-center text-xs font-medium text-content-muted sm:text-right">
                {site.cta.microcopy}
              </p>
            </div>
          </div>
        </FadeIn>
      </Container>
    </SectionReveal>
  );
}
