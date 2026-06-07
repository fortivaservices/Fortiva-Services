import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { LogoBadge } from "@/components/layout/logo";
import { ServiceIcon } from "@/components/ui/service-icon";
import { getCatalogPillarBySlug } from "@/lib/service-catalog";
import { getServiceImage } from "@/lib/service-images";
import { getSiteContent } from "@/lib/content";

interface PillarServiceCardProps {
  slug: string;
  title: string;
  description: string;
  icon: string;
  index: number;
  className?: string;
}

export function PillarServiceCard({
  slug,
  title,
  description,
  icon,
  index,
  className,
}: PillarServiceCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const image = getServiceImage(slug);
  const { name: siteName, labels } = getSiteContent();
  const catalog = getCatalogPillarBySlug(slug);
  const subservicesPreview = catalog?.subservices.slice(0, 3) ?? [];

  const href = catalog?.geneveLandingSlug
    ? `/services/${catalog.geneveLandingSlug}`
    : `/services/${slug}`;

  return (
    <Link
      href={href}
      className={cn(
        "hover-lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-elevated",
        "shadow-soft transition-all duration-300 hover:border-brand-blue/25 hover:shadow-premium",
        className,
      )}
    >
      <div className="relative h-44 sm:h-48">
        {image ? (
          <>
            <Image
              src={image.url}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/40 to-brand-primary/10" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary via-brand-secondary to-brand-blue" />
        )}
        <div className="absolute bottom-4 left-5 flex items-end gap-3">
          <span className="font-display text-3xl font-semibold text-white/30 sm:text-4xl">
            {number}
          </span>
          <ServiceIcon icon={icon} variant="inverse" />
        </div>
        <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-white/20 px-2.5 py-1 backdrop-blur-sm">
          <LogoBadge siteName={siteName} />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-content-inverse">
            Fortiva
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="pillar-accent mb-4" />
        <h3 className="font-display text-xl font-semibold text-brand-primary transition-colors group-hover:text-brand-blue sm:text-2xl">
          {title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-content-muted">
          {description}
        </p>
        {subservicesPreview.length > 0 && (
          <ul className="mt-4 flex-1 space-y-1.5 border-t border-surface-border pt-4">
            <li className="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-accent">
              {labels.subservices}
            </li>
            {subservicesPreview.map((sub) => (
              <li key={sub.title} className="flex items-center gap-2 text-sm text-content-muted">
                <span className="h-1 w-1 shrink-0 rounded-full bg-brand-blue" aria-hidden />
                {sub.title}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-brand-blue">
          Voir à Genève
          <svg
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
