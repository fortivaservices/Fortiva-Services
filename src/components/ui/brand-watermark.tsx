import Image from "next/image";
import { BRAND_ASSETS } from "@/lib/brand";
import { cn } from "@/lib/utils";

interface BrandWatermarkProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark";
  centered?: boolean;
}

const sizes = {
  sm: "h-32 w-32 sm:h-40 sm:w-40",
  md: "h-48 w-48 sm:h-56 sm:w-56",
  lg: "h-64 w-64 sm:h-80 sm:w-80",
};

export function BrandWatermark({
  className,
  size = "md",
  variant = "light",
  centered = false,
}: BrandWatermarkProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute select-none",
        centered && "left-1/2 -translate-x-1/2",
        variant === "dark" ? "opacity-[0.06]" : "opacity-[0.045]",
        className,
      )}
      aria-hidden
    >
      <Image
        src={BRAND_ASSETS.logo.src}
        alt=""
        width={BRAND_ASSETS.logo.width}
        height={BRAND_ASSETS.logo.height}
        className={cn(sizes[size], "object-contain opacity-90")}
        sizes="(max-width: 640px) 160px, 320px"
        quality={90}
      />
    </div>
  );
}
