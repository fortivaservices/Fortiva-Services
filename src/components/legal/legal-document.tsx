import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/ui/section-heading";
import { getLegalLastUpdated } from "@/lib/legal-content";
import type { LegalPageContent } from "@/lib/legal-content";

interface LegalDocumentProps {
  content: LegalPageContent;
}

export function LegalDocument({ content }: LegalDocumentProps) {
  const lastUpdated = getLegalLastUpdated();

  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        headline={content.title}
        subheadline={content.description}
      />
      <section className="section-padding">
        <Container size="narrow">
          <p className="mb-10 text-sm text-content-muted">
            Dernière mise à jour :{" "}
            {new Date(lastUpdated).toLocaleDateString("fr-CH", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
          <div className="space-y-10">
            {content.sections.map((section) => (
              <article key={section.heading}>
                <h2 className="font-display text-xl font-semibold text-brand-primary sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 48)}
                      className="whitespace-pre-line text-base leading-relaxed text-content-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-content-muted">
                      {section.list.map((item) => (
                        <li key={item.slice(0, 48)}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
