import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/ui/service-icon";
import { ButtonLink } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/motion";
import { getAllCatalogPillars } from "@/lib/service-catalog";
import { getSiteContent } from "@/lib/content";

interface ServiceCatalogHubProps {
  eyebrow: string;
  headline: string;
  description: string;
}

export function ServiceCatalogHub({
  eyebrow,
  headline,
  description,
}: ServiceCatalogHubProps) {
  const pillars = getAllCatalogPillars();
  const { labels } = getSiteContent();

  return (
    <section className="section-padding">
      <Container>
        <FadeIn>
          <SectionHeading eyebrow={eyebrow} headline={headline} description={description} />
        </FadeIn>
        <div className="mt-14 space-y-16">
          {pillars.map((pillar, index) => (
            <FadeIn key={pillar.slug} delay={index * 0.05}>
              <article
                id={pillar.slug}
                className="scroll-mt-28 rounded-2xl border border-surface-border bg-surface-elevated"
              >
                <div className="border-b border-surface-border p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex items-start gap-5">
                      <ServiceIcon icon={pillar.icon} />
                      <div className="max-w-2xl">
                        <h2 className="font-display text-3xl font-semibold text-brand-primary">
                          {pillar.title}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-content-muted sm:text-lg">
                          {pillar.summary}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
                      <ButtonLink href={`/services/${pillar.geneveLandingSlug}`}>
                        Voir à Genève
                      </ButtonLink>
                      <ButtonLink href={`/services/${pillar.slug}`} variant="outline">
                        Fiche complète
                      </ButtonLink>
                    </div>
                  </div>
                </div>
                <div className="grid gap-0 lg:grid-cols-2">
                  <div className="border-b border-surface-border p-6 sm:p-8 lg:border-b-0 lg:border-r">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-accent">
                      {labels.subservices}
                    </h3>
                    <ul className="mt-5 space-y-4">
                      {pillar.subservices.map((sub) => (
                        <li key={sub.title} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" aria-hidden />
                          <div>
                            <p className="font-semibold text-brand-primary">{sub.title}</p>
                            <p className="mt-1 text-sm leading-relaxed text-content-muted">
                              {sub.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-6 sm:p-8">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-accent">
                      {labels.inclusions}
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {pillar.inclusions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-content-muted"
                        >
                          <svg className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-content-muted">
                        {labels.clientTypes}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {pillar.clientTypes.map((type) => (
                          <span
                            key={type}
                            className="rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-content"
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.15} className="mt-12 text-center">
          <p className="text-content-muted">
            Une prestation précise en tête ?{" "}
            <Link href="/contact" className="font-semibold text-brand-blue hover:underline">
              Demandez votre devis gratuit
            </Link>
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}
