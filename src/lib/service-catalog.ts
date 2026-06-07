import catalogContent from "@/content/service-catalog.json";
import type { ServiceCatalogPillar } from "@/types";

const pillars = catalogContent as ServiceCatalogPillar[];

export function getAllCatalogPillars(): ServiceCatalogPillar[] {
  return [...pillars].sort((a, b) => {
    const order = ["demenagement", "transport-marchandises", "nettoyage", "renovation"];
    return order.indexOf(a.slug) - order.indexOf(b.slug);
  });
}

export function getCatalogPillarBySlug(slug: string): ServiceCatalogPillar | undefined {
  return pillars.find((p) => p.slug === slug);
}

export function getCatalogPillarByGeneveSlug(
  geneveLandingSlug: string,
): ServiceCatalogPillar | undefined {
  return pillars.find((p) => p.geneveLandingSlug === geneveLandingSlug);
}

export function getTotalSubserviceCount(): number {
  return pillars.reduce((sum, p) => sum + p.subservices.length, 0);
}
