import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";
import { getSiteUrl } from "@/lib/utils";

interface PageMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path = "",
  noIndex = false,
}: PageMetadataOptions = {}): Metadata {
  const site = getSiteContent();
  const siteUrl = getSiteUrl();
  const pageTitle = title ? `${title} | ${site.name}` : `${site.name} — ${site.tagline}`;
  const pageDescription = description ?? site.description;
  const canonicalUrl = `${siteUrl}${path || "/"}`;

  return {
    title: pageTitle,
    description: pageDescription,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "fr_CH",
      url: canonicalUrl,
      siteName: site.name,
      title: pageTitle,
      description: pageDescription,
      images: [
        {
          url: "/images/og-image.svg",
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: ["/images/og-image.svg"],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function buildLocalBusinessJsonLd() {
  const site = getSiteContent();
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    image: `${siteUrl}/images/logo.png`,
    description: site.description,
    email: site.contact.email,
    telephone: site.contact.phoneTel,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Genève",
      addressRegion: "GE",
      addressCountry: "CH",
    },
    areaServed: [
      { "@type": "City", name: "Genève" },
      { "@type": "AdministrativeArea", name: "Canton de Genève" },
      { "@type": "AdministrativeArea", name: "Canton de Vaud" },
    ],
    serviceType: [
      "Déménagement",
      "Transport de marchandises",
      "Nettoyage professionnel",
      "Rénovation",
      "Débarras",
      "Manutention",
    ],
    knowsLanguage: ["fr"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.contact.phoneTel,
      email: site.contact.email,
      contactType: "customer service",
      availableLanguage: ["French"],
      areaServed: "CH",
    },
  };
}

export function buildServiceJsonLd(service: {
  title: string;
  shortDescription: string;
  slug: string;
}) {
  const site = getSiteContent();
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    areaServed: [
      { "@type": "City", name: "Genève" },
      { "@type": "AdministrativeArea", name: "Canton de Genève" },
    ],
    provider: {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#organization`,
      name: site.name,
      legalName: site.legalName,
      url: siteUrl,
      telephone: site.contact.phoneTel,
      email: site.contact.email,
    },
    url: `${siteUrl}/services/${service.slug}`,
  };
}

export const buildOrganizationJsonLd = buildLocalBusinessJsonLd;
