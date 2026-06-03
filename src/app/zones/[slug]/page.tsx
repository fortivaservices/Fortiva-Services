import { notFound } from "next/navigation";
import { ZonePageView } from "@/components/sections/zone-page";
import { JsonLd } from "@/components/seo/json-ld";
import { getZoneBySlug, getZoneSlugs } from "@/lib/zones";
import {
  buildFaqPageJsonLd,
  buildPageMetadata,
  buildZonePageJsonLd,
  buildZonePageMetadata,
} from "@/lib/metadata";
import { getSiteUrl } from "@/lib/utils";
import type { Metadata } from "next";

interface ZoneRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getZoneSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ZoneRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const zone = getZoneBySlug(slug);

  if (!zone) {
    return buildPageMetadata({ title: "Zone introuvable", noIndex: true });
  }

  return buildZonePageMetadata(zone);
}

export default async function ZoneRoutePage({ params }: ZoneRouteProps) {
  const { slug } = await params;
  const zone = getZoneBySlug(slug);

  if (!zone) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/zones/${zone.slug}`;
  const webPageJsonLd = buildZonePageJsonLd(zone, pageUrl);

  return (
    <>
      <JsonLd data={webPageJsonLd} />
      {zone.faq && zone.faq.items.length > 0 && (
        <JsonLd data={buildFaqPageJsonLd(zone.faq.items, pageUrl)} />
      )}
      <ZonePageView zone={zone} />
    </>
  );
}
