import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  siteName: string;
  className?: string;
  layout?: "header" | "footer";
}

const LOGO_SRC = "/images/logo.png";

export function Logo({ siteName, className, layout = "header" }: LogoProps) {
  const isFooter = layout === "footer";

  return (
    <div className={cn("inline-flex flex-col", className)}>
      <div
        className={cn(
          "leading-none",
          isFooter ? "logo-mark-footer" : "logo-mark-header",
        )}
      >
        <Image
          src={LOGO_SRC}
          alt={siteName}
          width={1024}
          height={1024}
          className={cn(
            "block object-contain object-center",
            isFooter ? "h-[4.25rem] w-auto sm:h-[4.75rem]" : "h-11 w-auto sm:h-12",
          )}
          priority={!isFooter}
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
