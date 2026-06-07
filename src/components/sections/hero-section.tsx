import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { QuickContactBlock } from "@/components/sections/quick-contact-block";
import { TrustChips } from "@/components/ui/trust-chips";
import { HeroReveal } from "@/components/ui/motion";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { getHeroImage } from "@/lib/service-images";
import type { ContactInfo } from "@/types";
import Image from "next/image";

interface HeroSectionProps {
  siteName: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  serviceTags: string[];
  contact: ContactInfo;
  trustChips: string[];
}

export function HeroSection({
  siteName,
  eyebrow,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  serviceTags,
  contact,
  trustChips,
}: HeroSectionProps) {
  const heroImage = getHeroImage();

  return (
    <section className="relative overflow-hidden pt-[5.5rem] sm:pt-[7.25rem]">
      <div className="premium-mesh absolute inset-0 -z-10" aria-hidden />
      <HeroParallax
        src={heroImage.url}
        className="absolute inset-y-0 right-0 hidden w-[42%] lg:block"
      />

      <Container className="section-padding !pb-14 sm:!pb-16 lg:!pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="max-w-2xl">
            <HeroReveal delay={0}>
              <div className="mb-5 flex items-center gap-4">
                <Logo siteName={siteName} layout="hero" />
                <div className="h-10 w-px bg-surface-border" aria-hidden />
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-blue">
                  {eyebrow}
                </p>
              </div>
            </HeroReveal>
            <HeroReveal delay={0.1}>
              <p className="mb-4 font-display text-2xl font-semibold tracking-tight text-brand-primary sm:text-3xl">
                {siteName}
              </p>
            </HeroReveal>
            <HeroReveal delay={0.2}>
              <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-content text-balance sm:text-5xl lg:text-[3.25rem]">
                {headline}
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.32}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-content-muted">
                {subheadline}
              </p>
            </HeroReveal>
            <HeroReveal delay={0.44}>
              <TrustChips items={trustChips} className="mt-6" />
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href="/contact" size="lg" className="w-full sm:w-auto">
                  {primaryCta}
                </ButtonLink>
                <ButtonLink
                  href="/services"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {secondaryCta}
                </ButtonLink>
              </div>
              <p className="mt-3 text-sm font-medium text-content-muted">
                Réponse sous 12 h ouvrées · Genève &amp; canton · Devis sans engagement
              </p>
            </HeroReveal>
            <HeroReveal delay={0.52}>
              <QuickContactBlock contact={contact} />
            </HeroReveal>
            <HeroReveal delay={0.6}>
              <div className="mt-8 flex flex-wrap gap-2">
                {serviceTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-surface-border bg-surface-elevated px-3.5 py-1.5 text-sm font-medium text-content transition-colors duration-200 hover:border-brand-blue/30 hover:text-brand-blue"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </HeroReveal>
          </div>

          <HeroReveal delay={0.28} className="relative lg:hidden">
            <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl shadow-premium">
              <Image
                src={heroImage.url}
                alt={heroImage.alt}
                fill
                priority
                sizes="100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/50 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <Logo siteName={siteName} layout="badge" />
                <p className="text-sm font-medium text-content-inverse">
                  Interventions à Genève & région
                </p>
              </div>
            </div>
          </HeroReveal>
        </div>
      </Container>
    </section>
  );
}
