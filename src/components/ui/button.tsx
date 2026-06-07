import { type ButtonHTMLAttributes, forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "outline"
  | "outline-inverse"
  | "ghost-inverse";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

interface ButtonAsButton
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonBaseProps {
  href?: undefined;
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-blue text-content-inverse hover:bg-[var(--color-brand-blue-hover)] shadow-soft ring-1 ring-brand-blue/15",
  secondary: "btn-accent hover:-translate-y-0.5",
  ghost: "text-content hover:bg-surface-muted",
  outline:
    "border border-surface-border bg-surface-elevated text-content hover:border-brand-blue hover:text-brand-blue",
  "outline-inverse": "btn-outline-inverse hover:-translate-y-0.5",
  "ghost-inverse": "btn-ghost-inverse",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-base",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-55 disabled:shadow-none disabled:hover:translate-y-0 active:scale-[0.98] hover:-translate-y-0.5";

export const Button = forwardRef<HTMLButtonElement, ButtonAsButton>(
  function Button(
    { className, variant = "primary", size = "md", children, ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  },
);

export function ButtonLink({
  href,
  className,
  variant = "primary",
  size = "md",
  children,
}: ButtonAsLink) {
  return (
    <Link
      href={href}
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
    >
      {children}
    </Link>
  );
}
