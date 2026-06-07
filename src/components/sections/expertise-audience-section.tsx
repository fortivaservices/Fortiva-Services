import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn, SectionReveal, StaggerContainer, StaggerItem } from "@/components/ui/motion";

interface ExpertiseAudienceSectionProps {
  eyebrow: string;
  headline: string;
  description: string;
  audiences: Array<{ title: string; description: string; highlights: string[] }>;
}

export function ExpertiseAudienceSection({
  eyebrow,
  headline,
  description,
  audiences,
}: ExpertiseAudienceSectionProps) {
  return (
    <SectionReveal className="section-padding bg-surface">
      <Container>
        <FadeIn>
          <SectionHeading eyebrow={eyebrow} headline={headline} description={description} />
        </FadeIn>
        <StaggerContainer className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8" stagger={0.1}>
          {audiences.map((audience) => (
            <StaggerItem
              key={audience.title}
              className="flex h-full flex-col rounded-2xl border border-surface-border bg-surface-elevated p-7 shadow-soft sm:p-8"
            >
              <div className="pillar-accent mb-5" />
              <h3 className="font-display text-xl font-semibold text-brand-primary sm:text-2xl">
                {audience.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-content-muted">
                {audience.description}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-surface-border pt-6">
                {audience.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-content-muted"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </SectionReveal>
  );
}
