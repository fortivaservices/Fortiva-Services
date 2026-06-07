import type { Metadata } from "next";
import { Inter, DM_Serif_Display } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllServices, getSiteContent } from "@/lib/content";
import { getZoneLinks } from "@/lib/zones";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { BRAND_ASSETS } from "@/lib/brand";
import { buildOrganizationJsonLd, buildPageMetadata } from "@/lib/metadata";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  ...buildPageMetadata(),
  icons: {
    icon: [
      { url: BRAND_ASSETS.favicon, type: "image/png", sizes: "32x32" },
      { url: BRAND_ASSETS.favicon, type: "image/png", sizes: "192x192" },
    ],
    apple: { url: BRAND_ASSETS.logo.src, type: "image/png", sizes: "180x180" },
  },
};

export const viewport = {
  themeColor: "#0c2340",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = getSiteContent();
  const organizationJsonLd = buildOrganizationJsonLd();
  const serviceLinks = getAllServices().map((service) => ({
    label: service.title,
    href: `/services/${service.slug}`,
  }));

  return (
    <html lang="fr" className={`${inter.variable} ${dmSerif.variable}`}>
      <body className="flex min-h-screen flex-col pb-[4.25rem] md:pb-0">
        <JsonLd data={organizationJsonLd} />
        <Header
          siteName={site.name}
          navigation={site.navigation}
          ctaLabel={site.cta.nav}
          contact={site.contact}
          officialSite={site.officialSite}
          serviceAreaLabel={site.serviceArea.base}
        />
        <main className="flex-1">{children}</main>
        <Footer
          siteName={site.name}
          officialSite={site.officialSite}
          siteUrl={site.url}
          footerTagline={site.footerTagline}
          navigation={site.navigation}
          serviceLinks={serviceLinks}
          zoneLinks={getZoneLinks()}
          contact={site.contact}
          serviceArea={site.serviceArea}
          labels={site.labels}
          legal={site.legal}
        />
        <MobileCtaBar contact={site.contact} devisLabel="Devis" />
        <CookieConsent
          message={site.cookieConsent.message}
          acceptLabel={site.cookieConsent.acceptLabel}
          essentialLabel={site.cookieConsent.essentialLabel}
          customizeLabel={site.cookieConsent.customizeLabel}
          cookiesPolicyUrl={site.legal.cookiesPolicyUrl}
        />
      </body>
    </html>
  );
}
