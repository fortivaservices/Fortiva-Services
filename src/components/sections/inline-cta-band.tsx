import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { TrustChips } from "@/components/ui/trust-chips";
import { FadeIn, SectionReveal } from "@/components/ui/motion";

interface InlineCtaBandProps {
  headline: string;
  description: string;
  primaryLabel: string;
  secondaryLabel?: string;
  trustItems: string[];
  contactHref?: string;
}

export function InlineCtaBand({
  headline,
  description,
  primaryLabel,
  secondaryLabel = "Parler à un conseiller",
  trustItems,
  contactHref = "/contact",
}: InlineCtaBandProps) {
  return (
    <SectionReveal className="section-padding-tight border-y border-surface-border bg-brand-blue/[0.04]">
      <Container>
        <FadeIn>
          <div className="flex flex-col items-start gap-6 rounded-2xl border border-surface-border bg-surface-elevated p-8 shadow-soft lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:p-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-brand-primary sm:text-3xl">
                {headline}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-content-muted sm:text-lg">
                {description}
              </p>
              <TrustChips items={trustItems} className="mt-5" />
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <ButtonLink href={contactHref} size="lg" className="w-full sm:w-auto">
                {primaryLabel}
              </ButtonLink>
              <ButtonLink
                href={contactHref}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                {secondaryLabel}
              </ButtonLink>
            </div>
          </div>
        </FadeIn>
      </Container>
    </SectionReveal>
  );
}
