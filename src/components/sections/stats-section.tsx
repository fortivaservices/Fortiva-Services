import { Container } from "@/components/layout/container";
import { StaggerContainer, StaggerItem, SectionReveal } from "@/components/ui/motion";

interface StatsSectionProps {
  stats: Array<{ value: string; label: string }>;
}

export function StatsSection({ stats }: StatsSectionProps) {
  return (
    <SectionReveal className="border-y border-surface-border bg-surface-elevated">
      <Container>
        <StaggerContainer className="grid grid-cols-1 divide-y divide-surface-border sm:grid-cols-3 sm:divide-x sm:divide-y-0" stagger={0.15}>
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="px-5 py-11 text-center sm:py-14">
              <p className="font-display text-4xl font-semibold tracking-tight text-brand-primary sm:text-5xl">
                {stat.value}
              </p>
              <p className="mx-auto mt-3 max-w-[18rem] text-base font-medium uppercase tracking-[0.14em] text-content-muted">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </SectionReveal>
  );
}
