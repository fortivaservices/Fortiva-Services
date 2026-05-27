import { ButtonLink } from "@/components/ui/button";
import { BrandWatermark } from "@/components/ui/brand-watermark";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/ui/motion";
import { getHeroImage } from "@/lib/service-images";
import Image from "next/image";

interface HeroSectionProps {
  siteName: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  serviceTags: string[];
}

export function HeroSection({
  siteName,
  eyebrow,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  serviceTags,
}: HeroSectionProps) {
  const heroImage = getHeroImage();

  return (
    <section className="relative overflow-hidden pt-20 sm:pt-24">
      <div className="premium-mesh absolute inset-0 -z-10" aria-hidden />
      <BrandWatermark className="-right-8 top-24 sm:-right-4 sm:top-20" size="lg" />
      <div className="absolute inset-y-0 right-0 hidden w-[42%] lg:block" aria-hidden>
        <Image
          src={heroImage.url}
          alt=""
          fill
          priority
          sizes="42vw"
          className="object-cover opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent" />
      </div>

      <Container className="section-padding !pb-14 sm:!pb-16 lg:!pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="max-w-2xl">
            <FadeIn>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-blue">
                {eyebrow}
              </p>
              <p className="mb-4 font-display text-2xl font-semibold tracking-tight text-brand-primary sm:text-3xl">
                {siteName}
              </p>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-content text-balance sm:text-5xl lg:text-[3.25rem]">
                {headline}
              </h1>
            </FadeIn>
            <FadeIn delay={0.16}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-content-muted">
                {subheadline}
              </p>
            </FadeIn>
            <FadeIn delay={0.24}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
            </FadeIn>
            <FadeIn delay={0.32}>
              <div className="mt-8 flex flex-wrap gap-2">
                {serviceTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-surface-border bg-surface-elevated px-3.5 py-1.5 text-sm font-medium text-content"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="relative lg:hidden">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-premium">
              <Image
                src={heroImage.url}
                alt={heroImage.alt}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/50 to-transparent" />
              <p className="absolute bottom-4 left-4 text-sm font-medium text-content-inverse">
                Interventions à Genève & région
              </p>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
