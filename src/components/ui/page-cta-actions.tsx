import { ButtonLink } from "@/components/ui/button";

interface PageCtaActionsProps {
  primaryHref?: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  microcopy?: string;
  secondaryVariant?: "outline-inverse" | "outline";
  onDark?: boolean;
}

export function PageCtaActions({
  primaryHref = "/contact",
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  microcopy,
  secondaryVariant = "outline-inverse",
  onDark = true,
}: PageCtaActionsProps) {
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ButtonLink
          href={primaryHref}
          variant={onDark ? "secondary" : "primary"}
          size="lg"
          className="w-full sm:w-auto"
        >
          {primaryLabel}
        </ButtonLink>
        {secondaryHref && secondaryLabel && (
          <ButtonLink
            href={secondaryHref}
            variant={onDark ? secondaryVariant : "outline"}
            size="lg"
            className="w-full sm:w-auto"
          >
            {secondaryLabel}
          </ButtonLink>
        )}
      </div>
      {microcopy && (
        <p
          className={
            onDark
              ? "mt-3 text-sm font-medium text-content-inverse-subtle"
              : "mt-3 text-sm font-medium text-content-muted"
          }
        >
          {microcopy}
        </p>
      )}
    </div>
  );
}
