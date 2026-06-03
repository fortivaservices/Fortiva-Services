import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { LogoBadge } from "@/components/layout/logo";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerContainer, StaggerItem, FadeIn, ScaleOnHover, SectionReveal } from "@/components/ui/motion";
import { getServiceBySlug, getSiteContent } from "@/lib/content";
import { getAllServiceImages } from "@/lib/service-images";

interface ServiceShowcaseSectionProps {
  eyebrow: string;
  headline: string;
  description: string;
}

export function ServiceShowcaseSection({
  eyebrow,
  headline,
  description,
}: ServiceShowcaseSectionProps) {
  const images = getAllServiceImages();
  const { name: siteName } = getSiteContent();

  return (
    <SectionReveal className="section-padding bg-surface-elevated">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={eyebrow}
            headline={headline}
            description={description}
          />
        </FadeIn>
        <StaggerContainer className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {images.map((item) => {
            const service = getServiceBySlug(item.slug);
            return (
            <StaggerItem key={item.slug}>
              <ScaleOnHover>
                <Link
                  href={`/services/${item.slug}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl shadow-soft transition-shadow duration-300 hover:shadow-premium"
                >
                <Image
                  src={item.url}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/85 via-brand-primary/25 to-transparent" />
                <div className="absolute right-4 top-4">
                  <LogoBadge siteName={siteName} />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent-light">
                    Fortiva Services · Genève
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-content-inverse">
                    {service?.title ?? item.slug}
                  </p>
                </div>
              </Link>
              </ScaleOnHover>
            </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </SectionReveal>
  );
}
