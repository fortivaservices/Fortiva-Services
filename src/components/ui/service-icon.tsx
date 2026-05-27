import { cn } from "@/lib/utils";

const iconPaths: Record<string, React.ReactNode> = {
  truck: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 17h8M8 17a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 11-4 0 2 2 0 014 0zM3 11V7a2 2 0 012-2h8l4 4v2M3 11h18M3 11l2-6h9l3 6" />
  ),
  cargo: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  ),
  sparkle: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  ),
  tools: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
  ),
  box: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4M12 11V7" />
  ),
  lift: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
  ),
};

interface ServiceIconProps {
  icon: string;
  variant?: "default" | "inverse";
  size?: "sm" | "md";
}

export function ServiceIcon({
  icon,
  variant = "default",
  size = "md",
}: ServiceIconProps) {
  const sizeClasses = size === "sm" ? "h-10 w-10" : "h-12 w-12";
  const iconSize = size === "sm" ? "h-5 w-5" : "h-6 w-6";

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-xl",
        sizeClasses,
        variant === "inverse"
          ? "bg-white/12 text-brand-accent-light backdrop-blur-sm"
          : "bg-[var(--color-brand-blue-soft)] text-brand-blue",
      )}
    >
      <svg
        className={iconSize}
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
