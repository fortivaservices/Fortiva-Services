import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { DarkSection } from "@/components/ui/dark-section";
import { formatCopyright } from "@/lib/utils";
import type { ContactInfo, NavItem, OfficialSite, ServiceArea, SiteLegal } from "@/types";

interface FooterProps {
  siteName: string;
  officialSite: OfficialSite;
  siteUrl: string;
  footerTagline: string;
  navigation: NavItem[];
  serviceLinks: Array<{ label: string; href: string }>;
  contact: ContactInfo;
  serviceArea: ServiceArea;
  zoneLinks: Array<{ label: string; href: string }>;
  labels: {
    navigation: string;
    contact: string;
    services: string;
    zones: string;
  };
  legal: SiteLegal;
}

export function Footer({
  siteName,
  officialSite,
  siteUrl,
  footerTagline,
  navigation,
  serviceLinks,
  contact,
  serviceArea,
  zoneLinks,
  labels,
  legal,
}: FooterProps) {
  return (
    <DarkSection as="footer" className="border-t border-white/10 text-content-inverse">
      <Container>
        <div className="grid gap-12 py-16 sm:py-[4.5rem] lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label={`${siteName} — Accueil`}>
              <Logo siteName={siteName} layout="footer" />
            </Link>
            <p className="mt-5 text-sm font-medium tracking-wide text-content-inverse-muted">
              {officialSite.label} ·{" "}
              <a
                href={siteUrl}
                className="text-content-inverse transition-colors duration-200 hover:text-brand-accent-light"
              >
                {officialSite.domain}
              </a>
            </p>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-content-inverse-muted">
              {footerTagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-content-inverse-subtle">
              {serviceArea.coverage}
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-2 xl:grid-cols-4 lg:gap-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent-light">
                {labels.navigation}
              </h3>
              <ul className="mt-4 space-y-3">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-base text-content-inverse-muted transition-colors duration-200 hover:text-content-inverse"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent-light">
                {labels.services}
              </h3>
              <ul className="mt-4 space-y-3">
                {serviceLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-base text-content-inverse-muted transition-colors duration-200 hover:text-content-inverse"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent-light">
                {labels.zones}
              </h3>
              <ul className="mt-4 space-y-3">
                {zoneLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-base text-content-inverse-muted transition-colors duration-200 hover:text-content-inverse"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent-light">
                {labels.contact}
              </h3>
              <ul className="mt-4 space-y-3.5 text-base">
                <li>
                  <a
                    href={`tel:${contact.phoneTel}`}
                    className="font-medium text-content-inverse transition-colors duration-200 hover:text-brand-accent-light"
                  >
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all text-content-inverse-muted transition-colors duration-200 hover:text-content-inverse"
                  >
                    {contact.email}
                  </a>
                </li>
                <li className="text-content-inverse-muted">{contact.address}</li>
                <li className="text-sm text-content-inverse-subtle">{contact.hours}</li>
                <li className="text-sm leading-relaxed text-content-inverse-subtle">
                  {contact.responseTime}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-white/10 py-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1.5">
            <p className="text-sm text-content-inverse-subtle">
              {formatCopyright(legal.copyright)}
            </p>
            <p className="text-sm text-content-inverse-subtle">
              {legal.companyName}
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-content-inverse-subtle">
              {legal.legalNotice}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-content-inverse-subtle lg:justify-end">
            <Link
              href={legal.privacyPolicyUrl}
              className="transition-colors duration-200 hover:text-content-inverse-muted"
            >
              {legal.privacyPolicyLabel}
            </Link>
            <Link
              href={legal.termsUrl}
              className="transition-colors duration-200 hover:text-content-inverse-muted"
            >
              {legal.termsLabel}
            </Link>
            <Link
              href={legal.cookiesPolicyUrl}
              className="transition-colors duration-200 hover:text-content-inverse-muted"
            >
              {legal.cookiesPolicyLabel}
            </Link>
          </div>
        </div>
      </Container>
    </DarkSection>
  );
}
