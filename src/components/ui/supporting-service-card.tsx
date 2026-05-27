import Link from "next/link";
import { cn } from "@/lib/utils";
import { ServiceIcon } from "@/components/ui/service-icon";

interface SupportingServiceCardProps {
  slug: string;
  title: string;
  description: string;
  icon: string;
  parentTitle: string;
  ctaLabel: string;
  className?: string;
}

export function SupportingServiceCard({
  slug,
  title,
  description,
  icon,
  parentTitle,
  ctaLabel,
  className,
}: SupportingServiceCardProps) {
  return (
    <Link
      href={`/contact?service=${slug}`}
      className={cn(
        "hover-lift group flex h-full flex-col rounded-xl border border-surface-border bg-surface-elevated p-6",
        "transition-all duration-300 hover:border-[color-mix(in_srgb,var(--color-brand-blue)_20%,transparent)] hover:shadow-soft",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <ServiceIcon icon={icon} size="sm" />
        <span className="rounded-full bg-surface-muted px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-content-muted">
          {parentTitle}
        </span>
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold text-brand-primary group-hover:text-brand-blue">
        {title}
      </h3>
      <p className="mt-2 flex-1 text-base leading-relaxed text-content-muted">
        {description}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-base font-medium text-brand-blue transition-transform duration-300 group-hover:translate-x-0.5">
        {ctaLabel}
      </span>
    </Link>
  );
}
