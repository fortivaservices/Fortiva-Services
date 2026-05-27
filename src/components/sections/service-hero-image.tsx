import Image from "next/image";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/ui/motion";
import { getServiceImage } from "@/lib/service-images";

interface ServiceHeroImageProps {
  slug: string;
  title: string;
}

export function ServiceHeroImage({ slug, title }: ServiceHeroImageProps) {
  const image = getServiceImage(slug);
  if (!image) return null;

  return (
    <section className="border-b border-surface-border bg-surface-elevated">
      <Container>
        <FadeIn>
          <div className="relative aspect-[21/8] overflow-hidden rounded-b-2xl shadow-soft sm:aspect-[21/7]">
            <Image
              src={image.url}
              alt={image.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/75 via-brand-primary/35 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent-light">
                Fortiva Services · {title}
              </p>
              <p className="mt-2 max-w-lg text-sm text-content-inverse-muted sm:text-base">
                Interventions professionnelles à Genève et dans la région lémanique
              </p>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
