import { Container } from "@/components/layout/container";
import { FadeIn, SectionReveal } from "@/components/ui/motion";
import { getSiteContent } from "@/lib/content";
import type { CatalogUseCase } from "@/types";

interface ServiceUseCasesSectionProps {
  useCases: CatalogUseCase[];
  clientTypes: string[];
}

export function ServiceUseCasesSection({
  useCases,
  clientTypes,
}: ServiceUseCasesSectionProps) {
  const { labels } = getSiteContent();

  return (
    <SectionReveal className="section-padding border-t border-surface-border">
      <Container size="narrow">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent">
            {labels.useCases}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-brand-primary">
            Pour qui intervenons-nous ?
          </h2>
        </FadeIn>
        <ul className="mt-10 space-y-7">
          {useCases.map((item) => (
            <FadeIn key={item.title}>
              <li className="border-l-2 border-brand-blue/20 pl-6">
                <h3 className="font-display text-lg font-semibold text-brand-primary">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-content-muted">
                  {item.description}
                </p>
              </li>
            </FadeIn>
          ))}
        </ul>
        <FadeIn delay={0.08} className="mt-10 border-t border-surface-border pt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-content-muted">
            {labels.clientTypes}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {clientTypes.map((type) => (
              <span
                key={type}
                className="rounded-full border border-surface-border bg-surface px-3.5 py-1.5 text-sm font-medium text-content"
              >
                {type}
              </span>
            ))}
          </div>
        </FadeIn>
      </Container>
    </SectionReveal>
  );
}
