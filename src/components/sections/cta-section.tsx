import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { BrandWatermark } from "@/components/ui/brand-watermark";
import { DarkSection } from "@/components/ui/dark-section";
import { FadeIn, SectionReveal } from "@/components/ui/motion";

interface CtaSectionProps {
  headline: string;
  description: string;
  button: string;
  note?: string;
  href?: string;
}

export function CtaSection({
  headline,
  description,
  button,
  note,
  href = "/contact",
}: CtaSectionProps) {
  return (
    <SectionReveal className="section-padding !py-16 sm:!py-20 lg:!py-24">
      <Container>
        <FadeIn>
          <DarkSection
            as="div"
            className="relative overflow-hidden rounded-2xl sm:rounded-3xl"
          >
            <BrandWatermark
              className="-right-6 bottom-0 sm:-right-2 sm:bottom-4"
              size="md"
              variant="dark"
            />
            <div className="mx-auto max-w-2xl px-6 py-12 text-center sm:px-10 sm:py-14 lg:py-16">
              <div className="pillar-accent mx-auto mb-5" />
              <h2 className="font-display text-3xl font-semibold leading-tight text-content-inverse text-balance sm:text-4xl">
                {headline}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-content-inverse-muted">
                {description}
              </p>
              <div className="mt-8 flex flex-col items-center gap-4">
                <ButtonLink
                  href={href}
                  variant="secondary"
                  size="lg"
                  className="min-w-[13rem] px-10 shadow-premium ring-1 ring-white/10 transition-all duration-300 hover:brightness-105 hover:shadow-premium-lg"
                >
                  {button}
                </ButtonLink>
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
