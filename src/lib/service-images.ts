import serviceImages from "@/content/service-images.json";

/** Replace URLs in service-images.json with /images/services/your-photo.jpg when ready. */

export interface ServiceImage {
  url: string;
  alt: string;
  credit: string;
}

const images = serviceImages as Record<string, ServiceImage>;

export function getServiceImage(slug: string): ServiceImage | undefined {
  return images[slug];
}

export function getHeroImage(): ServiceImage {
  return images.hero;
}

export function getAboutImage(): ServiceImage {
  return images.about;
}

export function getAllServiceImages(): Array<ServiceImage & { slug: string }> {
  return (["demenagement", "transport-marchandises", "nettoyage", "renovation"] as const)
    .flatMap((slug) => {
      const image = images[slug];
      return image ? [{ slug, ...image }] : [];
    });
}
