import { LegalDocument } from "@/components/legal/legal-document";
import { getCookiePolicyContent } from "@/lib/legal-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Politique cookies",
  description:
    "Politique cookies de Fortiva Services — informations sur les cookies essentiels, le stockage local et la gestion de vos préférences.",
  path: "/politique-cookies",
});

export default function CookiePolicyPage() {
  return <LegalDocument content={getCookiePolicyContent()} />;
}
