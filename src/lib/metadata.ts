import type { Metadata } from "next";
import { BRAND_ASSETS, getBrandLogoUrl, getBrandOgImageUrl } from "@/lib/brand";
import { getAllServices, getSiteContent } from "@/lib/content";
import { getSiteUrl } from "@/lib/utils";
import type { FaqItem, ServiceGeneveLanding, ZonePage } from "@/types";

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
          url: BRAND_ASSETS.ogImage.src,
          width: BRAND_ASSETS.ogImage.width,
          height: BRAND_ASSETS.ogImage.height,
          alt: BRAND_ASSETS.ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: pageDescription,
      images: [BRAND_ASSETS.ogImage.src],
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

  const sameAs = [site.social.linkedin, site.social.facebook, site.social.instagram].filter(
    (url): url is string => Boolean(url),
  );

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: siteUrl,
    logo: getBrandLogoUrl(siteUrl),
    image: getBrandOgImageUrl(siteUrl),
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
      { "@type": "City", name: "Carouge" },
      { "@type": "City", name: "Vernier" },
      { "@type": "City", name: "Meyrin" },
      { "@type": "City", name: "Lancy" },
      { "@type": "City", name: "Nyon" },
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
    ...(sameAs.length > 0 ? { sameAs } : {}),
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

export function buildServiceGeneveLandingMetadata(landing: ServiceGeneveLanding) {
  return buildPageMetadata({
    title: landing.meta.title,
    description: landing.meta.description,
    ogTitle: `${landing.meta.title} | Fortiva Services`,
    path: `/services/${landing.slug}`,
  });
}

export function buildServiceGeneveLandingJsonLd(landing: ServiceGeneveLanding) {
  const site = getSiteContent();
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/services/${landing.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: landing.title,
    description: landing.meta.description,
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
    url: pageUrl,
  };
}

export function buildZonePageMetadata(zone: ZonePage) {
  return buildPageMetadata({
    title: zone.meta.title,
    description: zone.meta.description,
    ogTitle: `${zone.meta.title} | Fortiva Services`,
    path: `/zones/${zone.slug}`,
  });
}

export function buildZonePageJsonLd(zone: ZonePage, pageUrl: string) {
  const site = getSiteContent();
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: zone.meta.title,
    description: zone.meta.description,
    url: pageUrl,
    inLanguage: "fr-CH",
    isPartOf: {
      "@type": "WebSite",
      name: site.name,
      url: siteUrl,
    },
    about: {
      "@type": "City",
      name: zone.name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: zone.slug === "nyon" ? "Canton de Vaud" : "Canton de Genève",
      },
    },
    provider: {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#organization`,
    },
  };
}

export function buildFaqPageJsonLd(items: FaqItem[], pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
    url: pageUrl,
  };
}
