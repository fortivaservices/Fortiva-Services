import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  siteName: string;
  className?: string;
  layout?: "header" | "footer" | "hero" | "badge";
}

const LOGO_SRC = "/images/logo.svg";

const layoutStyles = {
  header: "h-[3.125rem] w-auto sm:h-[3rem] lg:h-[4.25rem]",
  footer: "h-[4.5rem] w-auto sm:h-20",
  hero: "h-14 w-auto sm:h-16",
  badge: "h-7 w-7 rounded-md",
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
          src={LOGO_SRC}
          alt={siteName}
          width={320}
          height={320}
          className={cn("block object-contain object-center", layoutStyles[layout])}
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
