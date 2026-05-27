import type { Metadata } from "next";
import { Inter, DM_Serif_Display } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllServices, getSiteContent } from "@/lib/content";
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
    icon: "/favicon.svg",
    apple: "/images/logo.png",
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
      <body className="flex min-h-screen flex-col">
        <JsonLd data={organizationJsonLd} />
        <Header
          siteName={site.name}
          navigation={site.navigation}
          ctaLabel={site.cta.primary}
        />
        <main className="flex-1">{children}</main>
        <Footer
          siteName={site.name}
          footerTagline={site.footerTagline}
          navigation={site.navigation}
          serviceLinks={serviceLinks}
          contact={site.contact}
          serviceArea={site.serviceArea}
          labels={site.labels}
          legal={site.legal}
        />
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
