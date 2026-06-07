import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerContainer, StaggerItem, FadeIn, SectionReveal } from "@/components/ui/motion";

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
    <SectionReveal className="section-padding border-y border-surface-border bg-surface-elevated">
      <Container size="narrow">
        <FadeIn>
          <SectionHeading eyebrow={eyebrow} headline={headline} />
        </FadeIn>
        <StaggerContainer className="mt-12 space-y-8">
          {items.map((item, index) => (
            <StaggerItem
              key={item.title}
              className="flex gap-5 border-l-2 border-brand-accent/35 pl-6 sm:gap-6 sm:pl-8"
            >
              <span className="font-display text-2xl font-bold text-brand-blue/30 sm:text-3xl">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-brand-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-content-muted">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </SectionReveal>
  );
}
