import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { PageHero } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/sections/contact-form";
import { FaqSection } from "@/components/sections/faq-section";
import { TrustCommitmentSection } from "@/components/sections/trust-commitment-section";
import { JsonLd } from "@/components/seo/json-ld";
import { TrustChips } from "@/components/ui/trust-chips";
import { FadeIn, StaggerContainer, StaggerItem, SectionReveal } from "@/components/ui/motion";
import { getAllServices, getAllSupportingServices, getFaqContent, getSiteContent } from "@/lib/content";
import { buildFaqPageJsonLd, buildPageMetadata } from "@/lib/metadata";
import { ZoneLinksStrip } from "@/components/ui/zone-links-strip";
import { getSiteUrl } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Contact & devis gratuit — déménagement, nettoyage, rénovation Genève",
  description:
    "Demandez un devis gratuit à Genève : déménagement, transport marchandises, nettoyage ou rénovation. Fortiva Services — réponse garantie sous 12 h ouvrées. Rue de Montchoisy 34, 1207 Genève.",
  path: "/contact",
});

const contactFields = [
  { key: "email", labelKey: "email" as const, type: "email" as const },
  { key: "phone", labelKey: "phone" as const, type: "phone" as const },
  { key: "responseTime", labelKey: "responseTime" as const, type: "text" as const },
  { key: "serviceArea", labelKey: "serviceArea" as const, type: "area" as const },
  { key: "address", labelKey: "address" as const, type: "text" as const },
  { key: "hours", labelKey: "hours" as const, type: "text" as const },
];

export default function ContactPage() {
  const site = getSiteContent();
  const services = getAllServices();
  const supportingServices = getAllSupportingServices();
  const contactFaq = getFaqContent("contact");
  const siteUrl = getSiteUrl();
  const faqJsonLd = buildFaqPageJsonLd(contactFaq.items, `${siteUrl}/contact`);
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHero
        eyebrow={site.contactPage.hero.eyebrow}
        headline={site.contactPage.hero.headline}
        subheadline={site.contactPage.hero.subheadline}
      />

      <SectionReveal className="section-padding">
        <Container>
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="font-display text-2xl font-semibold text-content">
                  {site.labels.contactInformation}
                </h2>
              </FadeIn>
              <FadeIn delay={0.05} className="mt-6">
                <TrustChips items={site.trustChips} />
              </FadeIn>
              <FadeIn delay={0.1} className="mt-6 flex flex-wrap gap-4">
                <a
                  href={`tel:${site.contact.phoneTel}`}
                  className="text-base font-semibold text-brand-blue hover:underline"
                >
                  {site.contact.phone}
                </a>
                <a
                  href={site.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-medium text-content-muted hover:text-brand-blue hover:underline"
                >
                  WhatsApp
                </a>
                <Link
                  href="/services"
                  className="text-base font-medium text-content-muted hover:text-brand-blue hover:underline"
                >
                  Voir nos services
                </Link>
              </FadeIn>
              <StaggerContainer className="mt-8 space-y-6" stagger={0.08}>
                {contactFields.map((field) => (
                  <StaggerItem key={field.key}>
                    <div>
                      <p className="text-sm font-medium uppercase tracking-wider text-brand-accent">
                        {site.labels[field.labelKey]}
                      </p>
                      {field.type === "email" && (
                        <a
                          href={`mailto:${site.contact.email}`}
                          className="mt-1 block break-all text-lg text-content transition-colors hover:text-brand-accent"
                        >
                          {site.contact.email}
                        </a>
                      )}
                      {field.type === "phone" && (
                        <a
                          href={`tel:${site.contact.phoneTel}`}
                          className="mt-1 block text-lg text-content transition-colors hover:text-brand-accent"
                        >
                          {site.contact.phone}
                        </a>
                      )}
                      {field.type === "text" && field.key === "responseTime" && (
                        <p className="mt-1 text-lg text-content-muted">
                          {site.contact.responseTime}
                        </p>
                      )}
                      {field.type === "text" && field.key === "address" && (
                        <p className="mt-1 text-lg text-content-muted">
                          {site.contact.address}
                        </p>
                      )}
                      {field.type === "text" && field.key === "hours" && (
                        <p className="mt-1 text-lg text-content-muted">
                          {site.contact.hours}
                        </p>
                      )}
                      {field.type === "area" && (
                        <p className="mt-1 text-lg leading-relaxed text-content-muted">
                          {site.serviceArea.summary}
                        </p>
                      )}
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <FadeIn delay={0.2}>
                <div className="mt-10 flex aspect-[4/3] max-w-full items-center justify-center rounded-2xl border border-surface-border bg-surface-elevated p-8 shadow-soft sm:max-w-xs">
                  <Logo siteName={site.name} layout="footer" className="items-center text-center" />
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
                <TrustChips items={site.trustChips} className="mt-4" />
                <p className="mt-3 text-sm font-medium text-content-muted">
                  {site.cta.microcopy}
                </p>
                <div className="contact-form-panel mt-8 rounded-2xl p-5 sm:p-8">
                  <ContactForm
                    services={services}
                    supportingServices={supportingServices}
                    form={site.contactPage.form}
                    privacyPolicyUrl={site.legal.privacyPolicyUrl}
                    privacyPolicyLabel={site.legal.privacyPolicyLabel}
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </Container>
      </SectionReveal>

      <SectionReveal className="section-padding-tight border-t border-surface-border bg-surface">
        <Container size="narrow">
          <FadeIn>
            <h2 className="font-display text-2xl font-semibold text-brand-primary sm:text-3xl">
              {site.contactPage.whatHappensNext.headline}
            </h2>
            <ol className="mt-6 space-y-4">
              {site.contactPage.whatHappensNext.steps.map((step, index) => (
                <li key={step.slice(0, 40)} className="flex gap-4 text-base leading-relaxed text-content-muted">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 text-sm font-bold text-brand-accent">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </FadeIn>
        </Container>
      </SectionReveal>

      <TrustCommitmentSection content={site.trustCommitment} variant="contact" />
      <ZoneLinksStrip />
      <FaqSection content={contactFaq} ctaLabel={site.labels.getQuote} />
    </>
  );
}
