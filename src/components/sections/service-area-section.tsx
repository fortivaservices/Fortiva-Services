import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionReveal, FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { getZoneLinks } from "@/lib/zones";
import type { ServiceArea } from "@/types";

const AREA_SERVICE_LINKS = [
  { label: "Déménagement Genève", href: "/services/demenagement-geneve" },
  { label: "Nettoyage fin de bail", href: "/services/nettoyage-fin-de-bail-geneve" },
  { label: "Transport marchandises", href: "/services/transport-marchandises-geneve" },
  { label: "Rénovation Genève", href: "/services/renovation-geneve" },
] as const;

interface ServiceAreaSectionProps {
  serviceArea: ServiceArea;
  label: string;
}

export function ServiceAreaSection({
  serviceArea,
  label,
}: ServiceAreaSectionProps) {
  const zoneLinks = getZoneLinks();

  return (
    <SectionReveal className="border-y border-surface-border bg-surface-elevated/80">
      <Container>
        <FadeIn>
          <div className="flex flex-col gap-10 py-14 lg:flex-row lg:items-start lg:justify-between lg:py-16">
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
              <nav className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label="Services par zone">
                {AREA_SERVICE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-medium text-brand-blue transition-colors hover:text-brand-primary hover:underline"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-content-muted">
                  Communes desservies
                </p>
                <nav
                  className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm"
                  aria-label="Pages par commune"
                >
                  {zoneLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="font-medium text-brand-blue transition-colors hover:text-brand-primary hover:underline"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
              <div className="mt-6">
                <ButtonLink href="/contact" variant="outline" size="sm">
                  Demander un devis à Genève
                </ButtonLink>
              </div>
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
    </SectionReveal>
  );
}
