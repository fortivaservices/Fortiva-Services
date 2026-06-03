import { cn } from "@/lib/utils";

interface TrustChipsProps {
  items: string[];
  className?: string;
  variant?: "light" | "dark";
}

export function TrustChips({ items, className, variant = "light" }: TrustChipsProps) {
  return (
    <ul
      className={cn(
        "flex flex-wrap gap-2",
        className,
      )}
      aria-label="Garanties"
    >
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-sm font-medium",
            variant === "light"
              ? "border border-surface-border bg-surface-elevated text-content-muted"
              : "border border-white/15 bg-white/10 text-content-inverse-muted",
          )}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
