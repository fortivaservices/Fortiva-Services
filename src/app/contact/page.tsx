import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/sections/contact-form";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { FadeIn } from "@/components/ui/motion";
import { getAllServices, getAllSupportingServices, getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Contact & devis gratuit à Genève",
  description:
    "Contactez Fortiva Services pour un devis gratuit de déménagement, transport, nettoyage ou rénovation à Genève et dans la région lémanique. Réponse garantie sous 24 h ouvrées.",
  path: "/contact",
});

export default function ContactPage() {
  const site = getSiteContent();
  const services = getAllServices();
  const supportingServices = getAllSupportingServices();

  return (
    <>
      <PageHero
        eyebrow={site.contactPage.hero.eyebrow}
        headline={site.contactPage.hero.headline}
        subheadline={site.contactPage.hero.subheadline}
      />

      <section className="section-padding">
        <Container>
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="font-display text-2xl font-semibold text-content">
                  {site.labels.contactInformation}
                </h2>
                <ul className="mt-8 space-y-6">
                  <li>
                    <p className="text-sm font-medium uppercase tracking-wider text-brand-accent">
                      {site.labels.email}
                    </p>
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="mt-1 block break-all text-lg text-content transition-colors hover:text-brand-accent"
                    >
                      {site.contact.email}
                    </a>
                  </li>
                  <li>
                    <p className="text-sm font-medium uppercase tracking-wider text-brand-accent">
                      {site.labels.phone}
                    </p>
                    <a
                      href={`tel:${site.contact.phoneTel}`}
                      className="mt-1 block text-lg text-content transition-colors hover:text-brand-accent"
                    >
                      {site.contact.phone}
                    </a>
                  </li>
                  <li>
                    <p className="text-sm font-medium uppercase tracking-wider text-brand-accent">
                      {site.labels.responseTime}
                    </p>
                    <p className="mt-1 text-lg text-content-muted">
                      {site.contact.responseTime}
                    </p>
                  </li>
                  <li>
                    <p className="text-sm font-medium uppercase tracking-wider text-brand-accent">
                      {site.labels.serviceArea}
                    </p>
                    <p className="mt-1 text-lg leading-relaxed text-content-muted">
                      {site.serviceArea.summary}
                    </p>
                  </li>
                  <li>
                    <p className="text-sm font-medium uppercase tracking-wider text-brand-accent">
                      {site.labels.address}
                    </p>
                    <p className="mt-1 text-lg text-content-muted">
                      {site.contact.address}
                    </p>
                  </li>
                  <li>
                    <p className="text-sm font-medium uppercase tracking-wider text-brand-accent">
                      {site.labels.hours}
                    </p>
                    <p className="mt-1 text-lg text-content-muted">
                      {site.contact.hours}
                    </p>
                  </li>
                </ul>

                <div className="mt-10 flex aspect-[4/3] max-w-full items-center justify-center rounded-2xl border-2 border-dashed border-surface-border bg-surface-elevated sm:max-w-xs">
                  <p className="px-4 text-center text-sm text-content-muted">
                    {site.labels.mapPlaceholder}
                  </p>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-3">
              <FadeIn delay={0.1}>
                <h2 className="font-display text-2xl font-semibold text-content">
                  {site.contactPage.form.headline}
                </h2>
                <p className="mt-2 text-content-muted">
                  {site.contactPage.form.description}
                </p>
                <div className="mt-8 rounded-2xl border border-surface-border bg-surface-elevated p-5 shadow-soft sm:p-8">
                  <ContactForm
                    services={services}
                    supportingServices={supportingServices}
                    form={site.contactPage.form}
                    privacyPolicyUrl={site.legal.privacyPolicyUrl}
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </Container>
      </section>

      <ReviewsSection reviews={site.reviews} compact limit={4} offset={4} />
    </>
  );
}
