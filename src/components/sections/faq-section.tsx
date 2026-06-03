import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { FadeIn, SectionReveal, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import type { FaqContent } from "@/types";

interface FaqSectionProps {
  content: FaqContent;
  showCta?: boolean;
  ctaLabel?: string;
  contactHref?: string;
}

export function FaqSection({
  content,
  showCta = true,
  ctaLabel = "Demander votre devis gratuit",
  contactHref = "/contact",
}: FaqSectionProps) {
  return (
    <SectionReveal className="section-padding bg-surface">
      <Container size="narrow">
        <FadeIn>
          <SectionHeading
            eyebrow={content.eyebrow}
            headline={content.headline}
            description={content.description}
            align="center"
          />
        </FadeIn>
        <StaggerContainer className="mt-12 space-y-3" stagger={0.06}>
          {content.items.map((item) => (
            <StaggerItem key={item.question}>
              <details className="group rounded-2xl border border-surface-border bg-surface-elevated shadow-soft open:shadow-premium transition-shadow duration-300">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left font-display text-lg font-semibold text-brand-primary marker:content-none sm:px-6 sm:py-5 sm:text-xl [&::-webkit-details-marker]:hidden">
                  <span className="pr-2">{item.question}</span>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-surface-border bg-surface text-brand-blue transition-transform duration-300 group-open:rotate-45"
                    aria-hidden
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <div className="border-t border-surface-border px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                  <p className="text-base leading-relaxed text-content-muted">{item.answer}</p>
                </div>
              </details>
            </StaggerItem>
          ))}
        </StaggerContainer>
        {showCta && (
          <FadeIn delay={0.15} className="mt-10 flex flex-col items-center gap-3 text-center">
            <ButtonLink href={contactHref} size="lg">
              {ctaLabel}
            </ButtonLink>
            <p className="text-sm font-medium text-content-muted">
              Devis gratuit · Sans engagement · Réponse sous 12 h ouvrées
            </p>
          </FadeIn>
        )}
      </Container>
    </SectionReveal>
  );
}
