import zonesContent from "@/content/zones.json";
import type { ZonePage } from "@/types";

const zones = zonesContent as ZonePage[];

export function getAllZones(): ZonePage[] {
  return [...zones].sort((a, b) => a.name.localeCompare(b.name, "fr"));
}

export function getZoneBySlug(slug: string): ZonePage | undefined {
  return zones.find((zone) => zone.slug === slug);
}

export function getZoneSlugs(): string[] {
  return zones.map((zone) => zone.slug);
}

export function getZoneLinks(): Array<{ label: string; href: string }> {
  return zones.map((zone) => ({
    label: zone.name,
    href: `/zones/${zone.slug}`,
  }));
}
