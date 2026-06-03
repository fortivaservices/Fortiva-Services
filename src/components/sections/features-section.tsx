import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerContainer, StaggerItem, FadeIn, ScaleOnHover, SectionReveal } from "@/components/ui/motion";

interface FeaturesSectionProps {
  eyebrow: string;
  headline: string;
  items: Array<{ title: string; description: string }>;
}

export function FeaturesSection({
  eyebrow,
  headline,
  items,
}: FeaturesSectionProps) {
  return (
    <SectionReveal className="section-padding">
      <Container>
        <FadeIn>
          <SectionHeading eyebrow={eyebrow} headline={headline} />
        </FadeIn>
        <StaggerContainer className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
          {items.map((item, index) => (
            <StaggerItem
              key={item.title}
              className="relative rounded-2xl border border-surface-border bg-surface-elevated p-8 shadow-soft"
            >
              <ScaleOnHover>
                <div className="pillar-accent mb-5" />
                <span className="font-display text-4xl font-semibold text-brand-blue/15">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-brand-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-content-muted">
                  {item.description}
                </p>
              </ScaleOnHover>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </SectionReveal>
  );
}
