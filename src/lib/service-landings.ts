import landingsContent from "@/content/service-landings-geneve.json";
import type { ServiceGeneveLanding } from "@/types";

const landings = landingsContent as ServiceGeneveLanding[];

export function getAllServiceGeneveLandings(): ServiceGeneveLanding[] {
  return [...landings].sort((a, b) => a.slug.localeCompare(b.slug));
}

export function getServiceGeneveLandingBySlug(
  slug: string,
): ServiceGeneveLanding | undefined {
  return landings.find((landing) => landing.slug === slug);
}

export function getServiceGeneveLandingSlugs(): string[] {
  return landings.map((landing) => landing.slug);
}

export function isServiceGeneveLandingSlug(slug: string): boolean {
  return landings.some((landing) => landing.slug === slug);
}
