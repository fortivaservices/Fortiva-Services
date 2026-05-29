import { Container } from "@/components/layout/container";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import type { ServiceArea } from "@/types";

interface ServiceAreaSectionProps {
  serviceArea: ServiceArea;
  label: string;
}

export function ServiceAreaSection({
  serviceArea,
  label,
}: ServiceAreaSectionProps) {
  return (
    <section className="border-y border-surface-border bg-surface-elevated/80">
      <Container>
        <FadeIn>
          <div className="flex flex-col gap-8 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-14">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent">
                {label}
              </p>
              <p className="mt-3 text-lg leading-relaxed text-content text-balance sm:text-xl">
                {serviceArea.summary}
              </p>
              <p className="mt-3 text-base text-content-muted">
                {serviceArea.coverage}
              </p>
            </div>
            <StaggerContainer className="flex flex-wrap gap-2.5 lg:max-w-md lg:justify-end" stagger={0.06}>
              {serviceArea.clientTypes.map((type) => (
                <StaggerItem key={type}>
                  <span className="inline-block rounded-full border border-surface-border bg-surface px-4 py-2 text-sm font-medium text-content">
                    {type}
                  </span>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
