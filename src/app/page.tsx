import { HeroSection } from "@/components/sections/hero-section";

import { TrustBar } from "@/components/sections/trust-section";

import { StatsSection } from "@/components/sections/stats-section";

import { ServiceAreaSection } from "@/components/sections/service-area-section";

import { ServicesPreviewSection } from "@/components/sections/services-section";

import { MethodSection } from "@/components/sections/method-section";

import { TrustCommitmentSection } from "@/components/sections/trust-commitment-section";

import { CtaSection } from "@/components/sections/cta-section";

import { FaqTeaserSection } from "@/components/sections/faq-teaser-section";

import { getFeaturedServices, getSiteContent } from "@/lib/content";

import { buildPageMetadata } from "@/lib/metadata";



export const metadata = buildPageMetadata({

  title: "Déménagement, nettoyage, rénovation & transport à Genève",

  description:

    "Fortiva Services — entreprise genevoise : déménagement, nettoyage fin de bail, rénovation et transport de marchandises à Genève, Carouge, Meyrin, Vernier, Lancy, Nyon et région lémanique. Devis gratuit, réponse sous 12 h ouvrées.",

  ogTitle:

    "Fortiva Services — Déménagement, nettoyage, rénovation & transport à Genève",

  path: "/",

});



export default function HomePage() {

  const site = getSiteContent();

  const featuredServices = getFeaturedServices();



  return (

    <>

      <HeroSection

        siteName={site.name}

        eyebrow={site.home.hero.eyebrow}

        headline={site.home.hero.headline}

        subheadline={site.home.hero.subheadline}

        primaryCta={site.home.hero.primaryCta}

        secondaryCta={site.home.hero.secondaryCta}

        serviceTags={site.home.serviceTags}

        contact={site.contact}

        trustChips={site.trustChips}

      />

      <TrustBar items={site.trustBar} />

      <ServicesPreviewSection

        eyebrow={site.home.servicesPreview.eyebrow}

        headline={site.home.servicesPreview.headline}

        description={site.home.servicesPreview.description}

        services={featuredServices}

        variant="home"

      />

      <MethodSection content={site.method} variant="compact" />

      <StatsSection stats={site.home.stats} />

      <ServiceAreaSection

        serviceArea={site.serviceArea}

        label={site.labels.serviceArea}

        compact

      />

      <TrustCommitmentSection content={site.trustCommitment} showCta />

      <FaqTeaserSection />

      <CtaSection

        headline={site.home.cta.headline}

        description={site.home.cta.description}

        button={site.home.cta.button}

        note={site.home.cta.note}

      />

    </>

  );

}

