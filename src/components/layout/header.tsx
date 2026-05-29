"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

interface HeaderProps {
  siteName: string;
  navigation: NavItem[];
  ctaLabel: string;
}

export function Header({ siteName, navigation, ctaLabel }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        "border-b border-white/12 bg-[#0f2d8a]",
        "shadow-[0_4px_24px_-6px_rgba(7,20,40,0.45)]",
        "transition-shadow duration-300",
      )}
    >
      <div className="container-wide flex h-[4.5rem] items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group shrink-0 transition-opacity duration-200 hover:opacity-95"
          aria-label={`${siteName} — Accueil`}
        >
          <Logo siteName={siteName} />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex lg:gap-8" aria-label="Navigation principale">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-base font-semibold text-white/90 transition-colors duration-200",
                  "hover:text-white",
                  "after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-brand-accent-light after:transition-all after:duration-300",
                  "hover:after:w-full",
                  isActive && "text-white after:w-full",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <ButtonLink
            href="/contact"
            size="sm"
            variant="secondary"
            className="shadow-premium ring-1 ring-white/15 transition-all duration-300 hover:brightness-105 hover:shadow-premium-lg"
          >
            {ctaLabel}
          </ButtonLink>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-xl border md:hidden",
            "border-white/25 bg-white/10 text-white",
            "transition-all duration-200 hover:border-white/40 hover:bg-white/15",
          )}
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <svg
            className="h-6 w-6 stroke-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.25}
            aria-hidden
          >
            {mobileOpen ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-0 top-[4.5rem] z-40 bg-[#0a2d8a] sm:top-20 md:hidden",
          "transition-all duration-300",
          mobileOpen
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0",
        )}
      >
        <nav className="flex flex-col gap-2 px-4 py-6" aria-label="Navigation mobile">
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl border px-4 py-3.5 text-lg font-semibold transition-all duration-200",
                  isActive
                    ? "border-brand-accent/40 bg-white/15 text-white"
                    : "border-white/15 bg-white/5 text-white/90 hover:border-white/25 hover:bg-white/10 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="mt-4 px-1">
            <ButtonLink
              href="/contact"
              variant="secondary"
              className="w-full justify-center py-3.5 text-base shadow-premium ring-1 ring-white/15"
            >
              {ctaLabel}
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
