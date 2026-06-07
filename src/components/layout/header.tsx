"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ContactInfo, NavItem, OfficialSite } from "@/types";

interface HeaderProps {
  siteName: string;
  navigation: NavItem[];
  ctaLabel: string;
  contact: ContactInfo;
  officialSite: OfficialSite;
  serviceAreaLabel?: string;
}

const navLinkBase =
  "rounded-lg px-3.5 py-2 text-[0.9375rem] font-semibold tracking-wide text-content-inverse transition-all duration-200 xl:px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-brand-primary)]";

export function Header({
  siteName,
  navigation,
  ctaLabel,
  contact,
  officialSite,
  serviceAreaLabel = "Genève & canton",
}: HeaderProps) {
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

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50">
      <div className="site-header-utility hidden sm:block">
        <div className="container-wide flex h-9 items-center justify-between gap-4 px-4 text-sm sm:px-6 lg:px-8">
          <p className="min-w-0 truncate">
            <span className="official-site-cue">{officialSite.label}</span>
            <span className="official-site-cue mx-1.5 hidden sm:inline" aria-hidden>
              ·
            </span>
            <span className="official-site-domain hidden sm:inline">{officialSite.domain}</span>
            <span className="official-site-cue mx-1.5 hidden md:inline" aria-hidden>
              ·
            </span>
            <span className="official-site-cue hidden md:inline">{serviceAreaLabel}</span>
          </p>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${contact.phoneTel}`}
              className="font-semibold text-content-inverse transition-colors hover:text-brand-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary rounded"
            >
              {contact.phone}
            </a>
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-content-inverse transition-colors hover:text-[#25D366] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary rounded"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="site-header-main">
        <div className="container-wide flex h-[4.25rem] items-center justify-between gap-4 px-4 sm:h-[4.75rem] sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group shrink-0 transition-opacity duration-200 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary rounded-lg"
            aria-label={`${siteName} — Accueil`}
          >
            <Logo siteName={siteName} />
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex xl:gap-2"
            aria-label="Navigation principale"
          >
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    navLinkBase,
                    active
                      ? "bg-white/14 text-content-inverse ring-1 ring-white/22"
                      : "text-content-inverse-muted hover:bg-white/8 hover:text-content-inverse",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <ButtonLink
              href="/contact"
              size="sm"
              variant="secondary"
              className="min-w-[7.5rem] justify-center px-5"
            >
              {ctaLabel}
            </ButtonLink>
          </div>

          <button
            type="button"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-xl border lg:hidden",
              "border-white/22 bg-white/10 text-content-inverse",
              "transition-all duration-200 hover:border-white/35 hover:bg-white/14",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary",
            )}
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <svg
              className="h-6 w-6 stroke-current"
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
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-brand-primary lg:hidden",
          "transition-all duration-300",
          mobileOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0",
        )}
        style={{ top: "4.25rem" }}
      >
        <nav className="flex flex-col gap-1.5 px-4 py-5" aria-label="Navigation mobile">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-xl px-4 py-3.5 text-base font-semibold transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary",
                  active
                    ? "bg-white/14 text-content-inverse ring-1 ring-white/20"
                    : "text-content-inverse-muted hover:bg-white/8 hover:text-content-inverse",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="mt-4 space-y-3 border-t border-white/12 pt-4">
            <a
              href={`tel:${contact.phoneTel}`}
              className="block text-sm font-semibold text-content-inverse"
            >
              {contact.phone}
            </a>
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm font-semibold text-content-inverse hover:text-[#25D366]"
            >
              WhatsApp
            </a>
            <ButtonLink
              href="/contact"
              variant="secondary"
              className="w-full justify-center py-3.5 text-base"
            >
              {ctaLabel}
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
