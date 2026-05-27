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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isDarkHero = pathname !== "/";
  const isSolid = scrolled || isDarkHero;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isSolid
          ? "border-b border-surface-border/80 bg-surface-elevated/95 shadow-soft backdrop-blur-md"
          : "bg-surface/40 backdrop-blur-sm",
      )}
    >
      <div className="container-wide flex h-16 items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group shrink-0"
          aria-label={`${siteName} — Accueil`}
        >
          <Logo siteName={siteName} />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex lg:gap-8" aria-label="Navigation principale">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-base font-medium transition-colors duration-200 hover:text-brand-blue",
                pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href))
                  ? "text-brand-blue"
                  : "text-content-muted",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <ButtonLink href="/contact" size="sm">
            {ctaLabel}
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-content md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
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
          "fixed inset-0 top-16 z-40 bg-surface-elevated/98 backdrop-blur-lg sm:top-20 md:hidden",
          "transition-all duration-300",
          mobileOpen
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0",
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-6" aria-label="Navigation mobile">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-4 py-3 text-lg font-medium transition-colors",
                pathname === item.href
                  ? "bg-brand-blue/5 text-brand-blue"
                  : "text-content hover:bg-surface-border/50",
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-4 px-4">
            <ButtonLink href="/contact" className="w-full">
              {ctaLabel}
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
