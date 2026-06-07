import { Container } from "@/components/layout/container";
import { FadeIn, SectionReveal, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { getSiteContent } from "@/lib/content";

interface ServiceInclusionsSectionProps {
  headline?: string;
  inclusions: string[];
}

export function ServiceInclusionsSection({
  headline,
  inclusions,
}: ServiceInclusionsSectionProps) {
  const { labels } = getSiteContent();

  return (
    <SectionReveal className="section-padding border-y border-surface-border bg-surface-elevated">
      <Container size="narrow">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent">
            {labels.whatWeHandle}
          </p>
          <h2 className="mt-4 font-display text-2xl font-semibold text-brand-primary sm:text-3xl">
            {headline ?? labels.inclusions}
          </h2>
        </FadeIn>
        <StaggerContainer className="mt-10 grid gap-3 sm:grid-cols-2" stagger={0.05}>
          {inclusions.map((item) => (
            <StaggerItem
              key={item}
              className="flex items-start gap-3 rounded-xl border border-surface-border bg-surface p-4"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <p className="text-sm leading-relaxed text-content-muted sm:text-base">{item}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </SectionReveal>
  );
}
