import { Container } from "@/components/layout/container";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { getSiteContent } from "@/lib/content";
import type { Service } from "@/types";

interface ServiceDetailContentProps {
  service: Service;
}

export function ServiceDetailContent({ service }: ServiceDetailContentProps) {
  const { labels } = getSiteContent();

  return (
    <>
      <section className="section-padding">
        <Container size="narrow">
          <FadeIn>
            <p className="text-lg leading-relaxed text-content-muted">
              {service.overview}
            </p>
          </FadeIn>
        </Container>
      </section>

      <section className="section-padding bg-brand-primary/[0.02]">
        <Container size="narrow">
          <FadeIn>
            <h2 className="font-display text-2xl font-semibold text-content">
              {labels.serviceBenefits}
            </h2>
          </FadeIn>
          <StaggerContainer className="mt-8 space-y-4">
            {service.benefits.map((benefit) => (
              <StaggerItem
                key={benefit}
                className="flex items-start gap-4 rounded-xl border border-surface-border bg-surface-elevated p-5"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent">
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <p className="text-content-muted">{benefit}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      <section className="section-padding">
        <Container size="narrow">
          <FadeIn>
            <h2 className="font-display text-2xl font-semibold text-content">
              {labels.serviceProcess}
            </h2>
          </FadeIn>
          <StaggerContainer className="mt-12 space-y-8">
            {service.process.map((step) => (
              <StaggerItem
                key={step.step}
                className="flex gap-6 border-l-2 border-brand-accent/30 pl-8"
              >
                <span className="font-display text-3xl font-bold text-brand-accent/40">
                  {step.step}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-content">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-content-muted">{step.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>
    </>
  );
}
