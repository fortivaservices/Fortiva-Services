import { LegalDocument } from "@/components/legal/legal-document";
import { getLegalNoticeContent } from "@/lib/legal-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Mentions légales",
  description:
    "Mentions légales de Fortiva Services — éditeur du site, responsable de publication, hébergement et informations légales de l'entreprise genevoise.",
  path: "/mentions-legales",
});

export default function LegalNoticePage() {
  return <LegalDocument content={getLegalNoticeContent()} />;
}
