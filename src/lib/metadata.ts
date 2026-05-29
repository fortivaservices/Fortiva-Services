import type { Metadata } from "next";
import { getAllServices, getSiteContent } from "@/lib/content";
import { getSiteUrl } from "@/lib/utils";

interface PageMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  ogTitle?: string;
}

export const SERVICE_SEO: Record<
  string,
  { title: string; description: string }
> = {
  demenagement: {
    title: "Déménagement Genève — particuliers & entreprises",
    description:
      "Déménagement professionnel à Genève : emballage, transport et manutention pour particuliers, PME et syndics. Devis gratuit, réponse sous 12 h. Fortiva Services.",
  },
  "transport-marchandises": {
    title: "Transport marchandises Genève — livraison fiable",
    description:
      "Transport de marchandises à Genève et région lémanique. Livraisons ponctuelles et régulières pour commerces, PME et particuliers. Devis gratuit sous 12 h.",
  },
  nettoyage: {
    title: "Nettoyage Genève — entreprise professionnelle",
    description:
      "Nettoyage professionnel à Genève : bureaux, commerces, locaux et fin de bail. Entretien régulier ou ponctuel. Devis gratuit — Fortiva Services.",
  },
  renovation: {
    title: "Rénovation Genève — peinture & travaux intérieurs",
    description:
      "Rénovation intérieure à Genève : peinture, rafraîchissement et aménagement de bureaux, commerces et logements. Devis détaillé — Fortiva Services.",
  },
};

export function buildPageMetadata({
  title,
  description,
  path = "",
  noIndex = false,
  ogTitle,
}: PageMetadataOptions = {}): Metadata {
  const site = getSiteContent();
  const siteUrl = getSiteUrl();
  const pageTitle = title
    ? `${title} | ${site.name}`
    : `${site.name} — ${site.tagline}`;
  const pageDescription = description ?? site.description;
  const canonicalUrl = `${siteUrl}${path || "/"}`;
  const socialTitle = ogTitle ?? pageTitle;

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
      title: socialTitle,
      description: pageDescription,
      images: [
        {
          url: "/images/og-image.svg",
          width: 1200,
          height: 630,
          alt: `${site.name} — Déménagement, nettoyage, rénovation et transport à Genève`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: pageDescription,
      images: ["/images/og-image.svg"],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function buildServicePageMetadata(slug: string) {
  const seo = SERVICE_SEO[slug];
  const service = getAllServices().find((s) => s.slug === slug);

  if (!seo || !service) {
    return buildPageMetadata({ title: "Service introuvable", noIndex: true });
  }

  return buildPageMetadata({
    title: seo.title,
    description: seo.description,
    ogTitle: `${seo.title} | Fortiva Services`,
    path: `/services/${slug}`,
  });
}

export function buildLocalBusinessJsonLd() {
  const site = getSiteContent();
  const siteUrl = getSiteUrl();
  const services = getAllServices();

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.svg`,
    image: `${siteUrl}/images/logo.svg`,
    description: site.description,
    email: site.contact.email,
    telephone: site.contact.phoneTel,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rue de Montchoisy 34",
      postalCode: "1207",
      addressLocality: "Genève",
      addressRegion: "GE",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 46.2044,
      longitude: 6.1432,
    },
    areaServed: [
      { "@type": "City", name: "Genève" },
      { "@type": "AdministrativeArea", name: "Canton de Genève" },
      { "@type": "AdministrativeArea", name: "Canton de Vaud" },
    ],
    serviceType: [
      "Déménagement Genève",
      "Transport de marchandises Genève",
      "Nettoyage professionnel Genève",
      "Rénovation intérieure Genève",
      "Débarras",
      "Manutention",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services Fortiva Services à Genève",
      itemListElement: services.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: `${service.title} à Genève`,
          description: service.shortDescription,
          url: `${siteUrl}/services/${service.slug}`,
          areaServed: {
            "@type": "City",
            name: "Genève",
          },
          provider: {
            "@type": "LocalBusiness",
            "@id": `${siteUrl}/#organization`,
          },
        },
      })),
    },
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
  const seo = SERVICE_SEO[service.slug];

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} à Genève`,
    description: seo?.description ?? service.shortDescription,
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
