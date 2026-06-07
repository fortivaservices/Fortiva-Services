import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/ui/service-icon";
import { ButtonLink } from "@/components/ui/button";
import { FadeIn, SectionReveal, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { getAllCatalogPillars } from "@/lib/service-catalog";
import { getSiteContent } from "@/lib/content";

interface ServiceBreadthSectionProps {
  eyebrow: string;
  headline: string;
  description: string;
}

export function ServiceBreadthSection({
  eyebrow,
  headline,
  description,
}: ServiceBreadthSectionProps) {
  const pillars = getAllCatalogPillars();
  const { labels } = getSiteContent();

  return (
    <SectionReveal className="section-padding bg-surface">
      <Container>
        <FadeIn>
          <SectionHeading eyebrow={eyebrow} headline={headline} description={description} />
        </FadeIn>
        <StaggerContainer className="mt-14 space-y-6" stagger={0.08}>
          {pillars.map((pillar) => (
            <StaggerItem key={pillar.slug}>
              <article className="overflow-hidden rounded-2xl border border-surface-border bg-surface-elevated shadow-soft transition-shadow duration-300 hover:shadow-premium">
                <div className="grid lg:grid-cols-12">
                  <div className="border-b border-surface-border bg-brand-primary/[0.03] p-6 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r">
                    <div className="flex items-start gap-4">
                      <ServiceIcon icon={pillar.icon} size="sm" />
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-brand-primary">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-content-muted">
                          {pillar.summary}
                        </p>
                      </div>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {pillar.clientTypes.slice(0, 4).map((type) => (
                        <span
                          key={type}
                          className="rounded-full border border-surface-border bg-surface px-3 py-1 text-xs font-medium text-content-muted"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                      <ButtonLink
                        href={`/services/${pillar.geneveLandingSlug}`}
                        size="sm"
                        className="w-full sm:w-auto"
                      >
                        {labels.learnMore}
                      </ButtonLink>
                      <ButtonLink
                        href={`/services/${pillar.slug}`}
                        variant="outline"
                        size="sm"
                        className="w-full sm:w-auto"
                      >
                        Fiche complète
                      </ButtonLink>
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 lg:col-span-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent">
                      {labels.subservices}
                    </p>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {pillar.subservices.map((item) => (
                        <li
                          key={item.title}
                          className="rounded-xl border border-surface-border/80 bg-surface p-4"
                        >
                          <p className="font-semibold text-brand-primary">{item.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-content-muted">
                            {item.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
        <FadeIn delay={0.1} className="mt-10 text-center">
          <Link
            href="/services"
            className="text-base font-semibold text-brand-blue transition-colors hover:text-brand-primary hover:underline"
          >
            Voir l&apos;ensemble de nos prestations →
          </Link>
        </FadeIn>
      </Container>
    </SectionReveal>
  );
}
