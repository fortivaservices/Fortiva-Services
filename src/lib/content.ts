import siteContent from "@/content/site.json";
import servicesContent from "@/content/services.json";
import supportingServicesContent from "@/content/supporting-services.json";
import faqContent from "@/content/faq.json";
import faqPageContent from "@/content/faq-page.json";
import type {
  FaqContent,
  FaqPageContent,
  FaqPageKey,
  Service,
  SiteContent,
  SupportingService,
} from "@/types";

const faqByPage = faqContent as Record<FaqPageKey, FaqContent>;

export function getSiteContent(): SiteContent {
  return siteContent as SiteContent;
}

export function getAllServices(): Service[] {
  return (servicesContent as Service[]).sort((a, b) => a.order - b.order);
}

export function getFeaturedServices(): Service[] {
  return getAllServices().filter((service) => service.featured);
}

export function getServiceBySlug(slug: string): Service | undefined {
  return getAllServices().find((service) => service.slug === slug);
}

export function getServiceSlugs(): string[] {
  return getAllServices().map((service) => service.slug);
}

export function getAllSupportingServices(): SupportingService[] {
  return (supportingServicesContent as SupportingService[]).sort(
    (a, b) => a.order - b.order,
  );
}

export function getSupportingServicesByParent(
  parentSlug: string,
): SupportingService[] {
  return getAllSupportingServices().filter(
    (service) => service.parentSlug === parentSlug,
  );
}

export function getFaqContent(page: FaqPageKey): FaqContent {
  return faqByPage[page];
}

export function getFaqPageContent(): FaqPageContent {
  return faqPageContent as FaqPageContent;
}
