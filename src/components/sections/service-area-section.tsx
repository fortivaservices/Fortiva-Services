import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionReveal, FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import type { ServiceArea } from "@/types";

interface ServiceAreaSectionProps {
  serviceArea: ServiceArea;
  label: string;
  compact?: boolean;
}

export function ServiceAreaSection({
  serviceArea,
  label,
  compact = false,
}: ServiceAreaSectionProps) {
  return (
    <SectionReveal
      className={
        compact
          ? "section-padding-tight bg-surface"
          : "border-y border-surface-border bg-surface-elevated/80"
      }
    >
      <Container>
        <FadeIn>
          <div
            className={
              compact
                ? "flex flex-col items-start gap-8 rounded-2xl border border-surface-border bg-surface-elevated p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10"
                : "flex flex-col gap-10 py-14 lg:flex-row lg:items-start lg:justify-between lg:py-16"
            }
          >
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent">
                {label}
              </p>
              <p className="mt-3 text-lg leading-relaxed text-content text-balance sm:text-xl">
                {serviceArea.summary}
              </p>
              <p className="mt-3 text-base leading-relaxed text-content-muted">
                {serviceArea.coverage}
              </p>
              {serviceArea.communes && serviceArea.communes.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {serviceArea.communes.map((commune) => (
                    <Link
                      key={commune.href}
                      href={commune.href}
                      className="rounded-full border border-surface-border bg-surface px-3 py-1 text-sm font-medium text-brand-blue transition-colors hover:border-brand-blue/30 hover:bg-[var(--color-brand-blue-soft)]"
                    >
                      {commune.label}
                    </Link>
                  ))}
                </div>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                {compact ? (
                  <>
                    <ButtonLink href="/contact" size="sm">
                      Devis pour ma commune
                    </ButtonLink>
                    <ButtonLink href="/zones" variant="outline" size="sm">
                      Toutes les zones
                    </ButtonLink>
                  </>
                ) : (
                  <>
                    <ButtonLink href="/zones" variant="outline" size="sm">
                      Zones d&apos;intervention
                    </ButtonLink>
                    <ButtonLink href="/contact" size="sm">
                      Obtenir un devis
                    </ButtonLink>
                  </>
                )}
              </div>
            </div>
            <StaggerContainer
              className="flex flex-wrap gap-2.5 lg:max-w-md lg:justify-end"
              stagger={0.06}
            >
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
    </SectionReveal>
  );
}
