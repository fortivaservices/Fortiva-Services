import Link from "next/link";
import { cn } from "@/lib/utils";
import { getSiteContent } from "@/lib/content";

interface ServiceCardProps {
  slug: string;
  title: string;
  description: string;
  icon: string;
  className?: string;
}

const iconPaths: Record<string, React.ReactNode> = {
  truck: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 17h8M8 17a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 11-4 0 2 2 0 014 0zM3 11V7a2 2 0 012-2h8l4 4v2M3 11h18M3 11l2-6h9l3 6"
    />
  ),
  cargo: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
    />
  ),
  sparkle: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
    />
  ),
  tools: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
    />
  ),
};

function ServiceIcon({ icon }: { icon: string }) {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/5 text-brand-accent">
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden
      >
        {iconPaths[icon] ?? iconPaths.truck}
      </svg>
    </div>
  );
}

export function ServiceCard({
  slug,
  title,
  description,
  icon,
  className,
}: ServiceCardProps) {
  const { labels } = getSiteContent();

  return (
    <Link
      href={`/services/${slug}`}
      className={cn(
        "group flex h-full flex-col rounded-2xl border border-surface-border bg-surface-elevated p-8",
        "transition-all duration-300 hover:border-brand-accent/40 hover:shadow-soft",
        className,
      )}
    >
      <ServiceIcon icon={icon} />
      <h3 className="mt-6 font-display text-xl font-semibold text-content transition-colors group-hover:text-brand-accent">
        {title}
      </h3>
      <p className="mt-3 flex-1 text-content-muted leading-relaxed">
        {description}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-accent">
        {labels.learnMore}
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
    </Link>
  );
}
