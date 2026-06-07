import zonesContent from "@/content/zones.json";
import type { ZonePage } from "@/types";

const zones = zonesContent as ZonePage[];

const ZONE_ORDER = ["geneve", "carouge", "meyrin", "vernier", "lancy", "nyon"];

export function getAllZones(): ZonePage[] {
  return [...zones].sort(
    (a, b) => ZONE_ORDER.indexOf(a.slug) - ZONE_ORDER.indexOf(b.slug),
  );
}

export function getZoneBySlug(slug: string): ZonePage | undefined {
  return zones.find((zone) => zone.slug === slug);
}

export function getZoneSlugs(): string[] {
  return zones.map((zone) => zone.slug);
}

export function getZoneLinks(): Array<{ label: string; href: string }> {
  return getAllZones().map((zone) => ({
    label: zone.name,
    href: `/zones/${zone.slug}`,
  }));
}
