import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/section-heading";
import { ServiceDetailContent } from "@/components/sections/service-detail-content";
import { ServiceGeneveLandingPage } from "@/components/sections/service-geneve-landing";
import { ServiceHeroImage } from "@/components/sections/service-hero-image";
import { RelatedSupportingSection } from "@/components/sections/services-section";
import { CtaSection } from "@/components/sections/cta-section";
import {
  getAllServices,
  getServiceBySlug,
  getServiceSlugs,
  getSiteContent,
} from "@/lib/content";
import {
  getServiceGeneveLandingBySlug,
  getServiceGeneveLandingSlugs,
} from "@/lib/service-landings";
import { JsonLd } from "@/components/seo/json-ld";
import {
  buildFaqPageJsonLd,
  buildPageMetadata,
  buildServiceGeneveLandingJsonLd,
  buildServiceGeneveLandingMetadata,
  buildServiceJsonLd,
  buildServicePageMetadata,
} from "@/lib/metadata";
import { getSiteUrl } from "@/lib/utils";
import type { Metadata } from "next";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return [
    ...getServiceSlugs().map((slug) => ({ slug })),
    ...getServiceGeneveLandingSlugs().map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const landing = getServiceGeneveLandingBySlug(slug);

  if (landing) {
    return buildServiceGeneveLandingMetadata(landing);
  }

  const service = getServiceBySlug(slug);

  if (!service) {
    return buildPageMetadata({ title: "Service introuvable", noIndex: true });
  }

  return buildServicePageMetadata(slug);
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const landing = getServiceGeneveLandingBySlug(slug);

  if (landing) {
    const siteUrl = getSiteUrl();
    const pageUrl = `${siteUrl}/services/${landing.slug}`;
    const serviceJsonLd = buildServiceGeneveLandingJsonLd(landing);
    const faqJsonLd = buildFaqPageJsonLd(landing.faq.items, pageUrl);

    return (
      <>
        <JsonLd data={serviceJsonLd} />
        <JsonLd data={faqJsonLd} />
        <ServiceGeneveLandingPage landing={landing} />
      </>
    );
  }

  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const serviceJsonLd = buildServiceJsonLd(service);
  const otherServices = getAllServices().filter((s) => s.slug !== slug);
  const site = getSiteContent();
  const { labels } = site;

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <PageHero
        eyebrow={`Fortiva Services · ${service.title}`}
        headline={service.hero.headline}
        subheadline={service.hero.subheadline}
      />
      <ServiceHeroImage slug={slug} title={service.title} />
      <ServiceDetailContent service={service} />
      <RelatedSupportingSection
        parentSlug={slug}
        title={labels.complementaryServices}
      />
      <CtaSection
        headline={service.cta.headline}
        description={service.cta.description}
        button={service.cta.button}
        note={site.home.cta.note}
        href={`/contact?service=${service.slug}`}
      />
      {otherServices.length > 0 && (
        <section className="border-t border-surface-border pb-8">
          <div className="section-padding !pb-0">
            <p className="text-center text-sm text-content-muted">
              {labels.otherServices}{" "}
              {otherServices.map((s, i) => (
                <span key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="font-medium text-brand-blue hover:underline"
                  >
                    {s.title}
                  </Link>
                  {i < otherServices.length - 1 && " · "}
                </span>
              ))}
            </p>
          </div>
        </section>
      )}
    </>
  );
}
