import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PillarServiceCard } from "@/components/ui/pillar-service-card";
import { SupportingServiceCard } from "@/components/ui/supporting-service-card";
import { TrustChips } from "@/components/ui/trust-chips";
import { StaggerContainer, StaggerItem, FadeIn, ScaleOnHover, SectionReveal } from "@/components/ui/motion";
import {
  getAllSupportingServices,
  getServiceBySlug,
  getSiteContent,
} from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import type { Service } from "@/types";

interface ServicesPreviewSectionProps {
  eyebrow: string;
  headline: string;
  description: string;
  services: Service[];
  variant?: "home" | "full";
}

export function ServicesPreviewSection({
  eyebrow,
  headline,
  description,
  services,
  variant = "full",
}: ServicesPreviewSectionProps) {
  const site = getSiteContent();
  const isHome = variant === "home";

  return (
    <SectionReveal
      className={
        isHome ? "section-padding bg-surface-elevated" : "section-padding bg-surface-muted/50"
      }
    >
      <Container>
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow={eyebrow}
              headline={headline}
              description={description}
            />
            <ButtonLink
              href="/services"
              variant={isHome ? "outline" : "primary"}
              className="shrink-0"
            >
              {site.labels.viewAllServices}
            </ButtonLink>
          </div>
        </FadeIn>
        {!isHome && (
          <FadeIn delay={0.08} className="mt-6">
            <TrustChips items={site.trustChips} />
          </FadeIn>
        )}
        <StaggerContainer
          className={isHome ? "mt-12 grid gap-6 sm:grid-cols-2 lg:gap-8" : "mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8"}
        >
          {services.map((service, index) => (
            <StaggerItem key={service.slug} className="h-full">
              <ScaleOnHover className="h-full">
                <PillarServiceCard
                  slug={service.slug}
                  title={service.title}
                  description={service.shortDescription}
                  icon={service.icon}
                  index={index}
                />
              </ScaleOnHover>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </SectionReveal>
  );
}

interface PillarServicesSectionProps {
  eyebrow: string;
  headline: string;
  description: string;
  services: Service[];
}

export function PillarServicesSection({
  eyebrow,
  headline,
  description,
  services,
}: PillarServicesSectionProps) {
  return (
    <section className="section-padding">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={eyebrow}
            headline={headline}
            description={description}
          />
        </FadeIn>
        <StaggerContainer className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {services.map((service, index) => (
            <StaggerItem key={service.slug} className="h-full">
              <ScaleOnHover className="h-full">
                <PillarServiceCard
                  slug={service.slug}
                  title={service.title}
                  description={service.shortDescription}
                  icon={service.icon}
                  index={index}
                />
              </ScaleOnHover>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}

interface SupportingServicesSectionProps {
  eyebrow: string;
  headline: string;
  description: string;
}

export function SupportingServicesSection({
  eyebrow,
  headline,
  description,
}: SupportingServicesSectionProps) {
  const { labels } = getSiteContent();
  const supportingServices = getAllSupportingServices();

  return (
    <section className="section-padding bg-surface-muted/40">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={eyebrow}
            headline={headline}
            description={description}
          />
        </FadeIn>
        <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6">
          {supportingServices.map((service) => {
            const parent = getServiceBySlug(service.parentSlug);
            return (
              <StaggerItem key={service.slug} className="h-full">
                <ScaleOnHover className="h-full">
                  <SupportingServiceCard
                    slug={service.slug}
                    title={service.title}
                    description={service.shortDescription}
                    icon={service.icon}
                    parentTitle={parent?.title ?? service.parentSlug}
                    ctaLabel={labels.requestQuote}
                  />
                </ScaleOnHover>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}

interface RelatedSupportingSectionProps {
  parentSlug: string;
  title: string;
}

export function RelatedSupportingSection({
  parentSlug,
  title,
}: RelatedSupportingSectionProps) {
  const { labels } = getSiteContent();
  const related = getAllSupportingServices().filter(
    (s) => s.parentSlug === parentSlug,
  );

  if (related.length === 0) return null;

  return (
    <section className="section-padding-tight border-t border-surface-border bg-surface-muted/30">
      <Container size="narrow">
        <h2 className="font-display text-2xl font-semibold text-brand-primary">
          {title}
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {related.map((service) => (
            <SupportingServiceCard
              key={service.slug}
              slug={service.slug}
              title={service.title}
              description={service.shortDescription}
              icon={service.icon}
              parentTitle={labels.complementaryServices}
              ctaLabel={labels.requestQuote}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
