/**
 * Central brand assets and logo-derived colors.
 * Blue and gold are sampled from the official Fortiva Services logo (FS monogram + divider line).
 */
export const BRAND_COLORS = {
  blue: "#002D9C",
  blueDark: "#002677",
  blueLight: "#0038B8",
  gold: "#B8964F",
  goldLight: "#C5A059",
  goldDark: "#A8863F",
} as const;

export const BRAND_ASSETS = {
  logo: {
    src: "/images/logo.png",
    width: 1024,
    height: 1024,
  },
  favicon: "/images/logo.png",
  ogImage: {
    src: "/images/og-image.svg",
    width: 1200,
    height: 630,
    alt: "Fortiva Services — Déménagement, nettoyage, rénovation et transport à Genève",
  },
} as const;

export function getBrandLogoUrl(baseUrl?: string): string {
  const path = BRAND_ASSETS.logo.src;
  return baseUrl ? `${baseUrl.replace(/\/$/, "")}${path}` : path;
}

export function getBrandOgImageUrl(baseUrl?: string): string {
  const path = BRAND_ASSETS.ogImage.src;
  return baseUrl ? `${baseUrl.replace(/\/$/, "")}${path}` : path;
}
