import Link from "next/link";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/ui/motion";
import { getZoneLinks } from "@/lib/zones";
import { cn } from "@/lib/utils";

interface ZoneLinksStripProps {
  className?: string;
  title?: string;
}

export function ZoneLinksStrip({
  className,
  title = "Interventions par commune",
}: ZoneLinksStripProps) {
  const zoneLinks = getZoneLinks();

  return (
    <section className={cn("border-t border-surface-border bg-surface-muted/30 py-10", className)}>
      <Container size="narrow">
        <FadeIn>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.14em] text-brand-accent">
            {title}
          </p>
          <nav
            className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2"
            aria-label="Communes desservies"
          >
            {zoneLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base font-medium text-brand-blue transition-colors hover:text-brand-primary hover:underline"
              >
                Services à {link.label}
              </Link>
            ))}
          </nav>
        </FadeIn>
      </Container>
    </section>
  );
}
