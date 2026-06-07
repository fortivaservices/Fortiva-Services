import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { DarkSection } from "@/components/ui/dark-section";
import { FadeIn, SectionReveal } from "@/components/ui/motion";

interface CtaSectionProps {
  headline: string;
  description: string;
  button: string;
  note?: string;
  href?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaSection({
  headline,
  description,
  button,
  note,
  href = "/contact",
  secondaryLabel,
  secondaryHref,
}: CtaSectionProps) {
  return (
    <SectionReveal className="section-padding !py-16 sm:!py-20 lg:!py-24">
      <Container>
        <FadeIn>
          <DarkSection as="div" className="rounded-2xl sm:rounded-3xl">
            <div className="mx-auto max-w-2xl px-6 py-12 text-center sm:px-10 sm:py-14 lg:py-16">
              <div className="pillar-accent mx-auto mb-5" />
              <h2 className="font-display text-3xl font-semibold leading-tight text-content-inverse text-balance sm:text-4xl">
                {headline}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-content-inverse-muted">
                {description}
              </p>
              <div className="mt-8 flex flex-col items-center gap-3">
                <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
                  <ButtonLink href={href} variant="secondary" size="lg" className="w-full min-w-[13rem] px-10 sm:w-auto">
                    {button}
                  </ButtonLink>
                  {secondaryHref && secondaryLabel && (
                    <ButtonLink
                      href={secondaryHref}
                      variant="outline-inverse"
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      {secondaryLabel}
                    </ButtonLink>
                  )}
                </div>
                {note && (
                  <p className="text-sm font-medium tracking-wide text-content-inverse-subtle">
                    {note}
                  </p>
                )}
              </div>
            </div>
          </DarkSection>
        </FadeIn>
      </Container>
    </SectionReveal>
  );
}
