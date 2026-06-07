import { Container } from "@/components/layout/container";
import { FadeIn, SectionReveal } from "@/components/ui/motion";
import { getSiteContent } from "@/lib/content";
import type { Service } from "@/types";

interface ServiceDetailContentProps {
  service: Service;
}

export function ServiceDetailContent({ service }: ServiceDetailContentProps) {
  const { labels } = getSiteContent();

  return (
    <>
      <SectionReveal className="section-padding">
        <Container size="narrow">
          <FadeIn>
            <p className="text-lg leading-relaxed text-content-muted">
              {service.overview}
            </p>
          </FadeIn>
        </Container>
      </SectionReveal>

      <SectionReveal className="section-padding border-y border-surface-border bg-surface-muted/40">
        <Container size="narrow">
          <FadeIn>
            <h2 className="font-display text-2xl font-semibold text-brand-primary sm:text-3xl">
              {labels.serviceBenefits}
            </h2>
          </FadeIn>
          <ul className="mt-8 space-y-5">
            {service.benefits.map((benefit) => (
              <FadeIn key={benefit}>
                <li className="flex items-start gap-3 text-base leading-relaxed text-content-muted">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent">
                    <svg
                      className="h-3 w-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                      aria-hidden
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {benefit}
                </li>
              </FadeIn>
            ))}
          </ul>
        </Container>
      </SectionReveal>

      <SectionReveal className="section-padding">
        <Container size="narrow">
          <FadeIn>
            <h2 className="font-display text-2xl font-semibold text-brand-primary sm:text-3xl">
              {labels.serviceProcess}
            </h2>
          </FadeIn>
          <ul className="mt-10 space-y-7">
            {service.process.map((step) => (
              <FadeIn key={step.step}>
                <li className="flex gap-5 border-l-2 border-brand-blue/25 pl-6 sm:gap-6 sm:pl-8">
                  <span className="font-display text-2xl font-bold text-brand-blue/35 sm:text-3xl">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-content sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-content-muted">{step.description}</p>
                  </div>
                </li>
              </FadeIn>
            ))}
          </ul>
        </Container>
      </SectionReveal>
    </>
  );
}
