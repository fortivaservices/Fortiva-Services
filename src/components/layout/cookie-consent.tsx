"use client";

import { useEffect, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";

const CONSENT_KEY = "fortiva-cookie-consent";

type ConsentValue = "essential" | "all";

interface CookieConsentProps {
  message: string;
  acceptLabel: string;
  essentialLabel: string;
  customizeLabel: string;
  cookiesPolicyUrl: string;
}

export function CookieConsent({
  message,
  acceptLabel,
  essentialLabel,
  customizeLabel,
  cookiesPolicyUrl,
}: CookieConsentProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) {
      setVisible(true);
    }
  }, []);

  function saveConsent(value: ConsentValue) {
    localStorage.setItem(CONSENT_KEY, value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-surface-border bg-surface-elevated/98 p-4 shadow-premium-lg backdrop-blur-md sm:p-6"
    >
      <div className="container-wide flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p
            id="cookie-consent-title"
            className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-blue"
          >
            Cookies & confidentialité
          </p>
          <p id="cookie-consent-desc" className="mt-2 text-sm leading-relaxed text-content-muted sm:text-base">
            {message}
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0">
          <Button
            type="button"
            size="sm"
            onClick={() => saveConsent("essential")}
            variant="outline"
          >
            {essentialLabel}
          </Button>
          <ButtonLink href={cookiesPolicyUrl} size="sm" variant="ghost">
            {customizeLabel}
          </ButtonLink>
          <Button type="button" size="sm" onClick={() => saveConsent("all")}>
            {acceptLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
