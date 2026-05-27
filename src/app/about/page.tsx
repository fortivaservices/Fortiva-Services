import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/ui/section-heading";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Entreprise de services à Genève",
  description:
    "Fortiva Services — entreprise genevoise spécialisée en déménagement, transport, nettoyage et rénovation. Découvrez notre approche, nos valeurs et notre ancrage dans la région lémanique.",
  path: "/about",
});

export default function AboutPage() {
  const site = getSiteContent();

  return (
    <>
      <PageHero
        eyebrow={site.about.hero.eyebrow}
        headline={site.about.hero.headline}
        subheadline={site.about.hero.subheadline}
      />

      <section className="section-padding">
        <Container size="narrow">
          <FadeIn>
            <h2 className="font-display text-3xl font-semibold text-content">
              {site.about.story.headline}
            </h2>
          </FadeIn>
          <div className="mt-8 space-y-6">
            {site.about.story.paragraphs.map((paragraph) => (
              <FadeIn key={paragraph.slice(0, 40)}>
                <p className="text-lg leading-relaxed text-content-muted">
                  {paragraph}
                </p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-brand-primary/[0.02]">
        <Container>
          <FadeIn>
            <h2 className="font-display text-3xl font-semibold text-content text-center">
              {site.about.values.headline}
            </h2>
          </FadeIn>
          <StaggerContainer className="mt-16 grid gap-8 md:grid-cols-3">
            {site.about.values.items.map((value) => (
              <StaggerItem
                key={value.title}
                className="hover-lift rounded-2xl border border-surface-border bg-surface-elevated p-8 text-center shadow-soft"
              >
                <h3 className="font-display text-xl font-semibold text-content">
                  {value.title}
                </h3>
                <p className="mt-3 text-content-muted">{value.description}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* Zone d'intervention & crédibilité locale */}
      <section className="section-padding bg-surface-muted/50">
        <Container size="narrow">
          <FadeIn>
            <div className="rounded-2xl border border-surface-border bg-surface-elevated p-8 text-center shadow-soft sm:p-12">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent">
                {site.labels.serviceArea}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-content sm:text-xl">
                {site.serviceArea.summary}
              </p>
              <p className="mt-3 text-base text-content-muted">
                {site.serviceArea.coverage}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-2.5">
                {site.serviceArea.clientTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full border border-surface-border bg-surface px-4 py-2 text-sm font-medium text-content"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
