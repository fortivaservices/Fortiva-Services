import { LegalDocument } from "@/components/legal/legal-document";
import { getPrivacyPolicyContent } from "@/lib/legal-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de Fortiva Services — traitement des données personnelles, formulaire de contact, cookies et droits des utilisateurs en Suisse (nLPD).",
  path: "/politique-de-confidentialite",
});

export default function PrivacyPolicyPage() {
  return <LegalDocument content={getPrivacyPolicyContent()} />;
}
