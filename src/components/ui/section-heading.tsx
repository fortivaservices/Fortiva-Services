import { type ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  headline: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  headline,
  description,
  align = "left",
  className,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-4 text-sm font-semibold uppercase tracking-[0.16em]",
            dark ? "text-brand-accent-light" : "text-brand-accent",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem] text-balance leading-tight",
          dark ? "text-content-inverse" : "text-brand-primary",
        )}
      >
        {headline}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            dark ? "text-content-inverse-muted" : "text-content-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

interface PageHeroProps {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  children?: ReactNode;
  siteName?: string;
  showLogo?: boolean;
}

export function PageHero({
  eyebrow,
  headline,
  subheadline,
  children,
  siteName,
  showLogo = false,
}: PageHeroProps) {
  return (
    <section className="dark-section relative border-b border-white/10 pt-[5.5rem] sm:pt-[7.25rem]">
      <div className="section-padding relative !pt-10 sm:!pt-12">
        <Container size="narrow">
          {showLogo && siteName && (
            <div className="mb-6">
              <Logo siteName={siteName} layout="hero" />
            </div>
          )}
          {eyebrow && (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent-light">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-content-inverse sm:text-5xl md:text-6xl text-balance">
            {headline}
          </h1>
          {subheadline && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-content-inverse-muted sm:text-xl lg:leading-relaxed">
              {subheadline}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </Container>
      </div>
    </section>
  );
}
