import Image from "next/image";
import { BRAND_ASSETS } from "@/lib/brand";
import { cn } from "@/lib/utils";

interface LogoProps {
  siteName: string;
  className?: string;
  layout?: "header" | "footer" | "hero" | "badge";
}

const layoutStyles = {
  header: "h-[3.25rem] w-auto max-w-[3.25rem] sm:h-[3.5rem] sm:max-w-[3.5rem] lg:h-[4rem] lg:max-w-[4rem]",
  footer: "h-[4.75rem] w-auto max-w-[4.75rem] sm:h-[5.25rem] sm:max-w-[5.25rem]",
  hero: "h-[3.75rem] w-auto max-w-[3.75rem] sm:h-[4.25rem] sm:max-w-[4.25rem]",
  badge: "h-9 w-9 max-w-9 rounded-md",
} as const;

export function Logo({ siteName, className, layout = "header" }: LogoProps) {
  const isFooter = layout === "footer";
  const isBadge = layout === "badge";

  return (
    <div className={cn("inline-flex flex-col", className)}>
      <div
        className={cn(
          "leading-none",
          !isBadge && (isFooter ? "logo-mark-footer" : "logo-mark-header"),
          isBadge && "overflow-hidden rounded-md shadow-soft ring-1 ring-white/20",
        )}
      >
        <Image
          src={BRAND_ASSETS.logo.src}
          alt={siteName}
          width={BRAND_ASSETS.logo.width}
          height={BRAND_ASSETS.logo.height}
          className={cn("block object-contain object-center", layoutStyles[layout])}
          sizes={
            layout === "badge"
              ? "36px"
              : layout === "header"
                ? "(max-width: 1024px) 56px, 64px"
                : layout === "hero"
                  ? "(max-width: 640px) 60px, 68px"
                  : "(max-width: 640px) 76px, 84px"
          }
          quality={95}
          priority={layout === "header" || layout === "hero"}
        />
      </div>
      {isFooter && (
        <p className="mt-4 max-w-[14rem] text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent-light">
          Genève & région lémanique
        </p>
      )}
    </div>
  );
}

export function LogoBadge({ siteName, className }: { siteName: string; className?: string }) {
  return <Logo siteName={siteName} layout="badge" className={className} />;
}
