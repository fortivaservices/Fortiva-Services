import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn, SectionReveal } from "@/components/ui/motion";
import { getSiteContent } from "@/lib/content";
import type { CatalogSubservice } from "@/types";

interface ServiceScopeSectionProps {
  subservices: CatalogSubservice[];
  inclusions: string[];
  headline?: string;
  description?: string;
}

export function ServiceScopeSection({
  subservices,
  inclusions,
  headline = "Périmètre d'intervention à Genève",
  description = "Les prestations que nous organisons et ce qui est inclus dans chaque mission.",
}: ServiceScopeSectionProps) {
  const { labels } = getSiteContent();

  return (
    <SectionReveal className="section-padding bg-surface-muted/45">
      <Container>
        <FadeIn>
          <SectionHeading headline={headline} description={description} />
        </FadeIn>
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent">
              {labels.subservices}
            </p>
            <ul className="mt-5 divide-y divide-surface-border border-y border-surface-border">
              {subservices.map((sub) => (
                <li key={sub.title} className="py-5 first:pt-5 last:pb-5">
                  <h3 className="font-semibold text-brand-primary">{sub.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-content-muted sm:text-base">
                    {sub.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent">
              {labels.inclusions}
            </p>
            <ul className="mt-5 space-y-4">
              {inclusions.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-content-muted sm:text-base">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </SectionReveal>
  );
}
