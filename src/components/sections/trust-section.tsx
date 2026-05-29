import { Container } from "@/components/layout/container";
import { DarkSection } from "@/components/ui/dark-section";
import { FadeIn, StaggerContainer, StaggerItem, SectionReveal } from "@/components/ui/motion";

interface TrustBarProps {
  items: Array<{ label: string; detail: string }>;
}

export function TrustBar({ items }: TrustBarProps) {
  return (
    <SectionReveal className="border-y border-surface-border bg-surface-elevated">
      <Container>
        <StaggerContainer className="grid grid-cols-1 divide-y divide-surface-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {items.map((item) => (
            <StaggerItem
              key={item.label}
              className="flex flex-col justify-center px-5 py-7 sm:px-6 lg:py-9"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-blue sm:text-base">
                {item.label}
              </p>
              <p className="mt-2 text-base leading-relaxed text-content-muted">
                {item.detail}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </SectionReveal>
  );
}

interface TrustSignalsSectionProps {
  eyebrow: string;
  headline: string;
  items: Array<{ title: string; description: string }>;
}

export function TrustSignalsSection({
  eyebrow,
  headline,
  items,
}: TrustSignalsSectionProps) {
  return (
    <DarkSection className="section-padding-tight text-content-inverse">
      <Container>
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent-light">
            {eyebrow}
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {headline}
          </h2>
        </FadeIn>
        <StaggerContainer className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <StaggerItem
              key={item.title}
              className="hover-lift relative rounded-2xl border border-white/14 bg-white/[0.07] p-7 backdrop-blur-sm sm:p-8"
            >
              <div className="pillar-accent mb-5" />
              <h3 className="font-display text-xl font-semibold text-content-inverse sm:text-[1.35rem]">
                {item.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-content-inverse-muted sm:text-[1.05rem] sm:leading-relaxed">
                {item.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </DarkSection>
  );
}
