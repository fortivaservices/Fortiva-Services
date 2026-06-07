import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn, SectionReveal } from "@/components/ui/motion";
import { getSiteContent } from "@/lib/content";
import type { TrustCommitmentContent } from "@/types";

interface TrustCommitmentSectionProps {
  content: TrustCommitmentContent;
  variant?: "default" | "contact";
  showCta?: boolean;
}

export function TrustCommitmentSection({
  content,
  variant = "default",
  showCta = false,
}: TrustCommitmentSectionProps) {
  const site = getSiteContent();
  const isContact = variant === "contact";

  return (
    <SectionReveal
      className={
        isContact
          ? "section-padding-tight border-t border-surface-border bg-surface-muted/40"
          : "section-padding bg-surface-muted/50"
      }
    >
      <Container size="narrow">
        <FadeIn>
          <SectionHeading
            eyebrow={content.eyebrow}
            headline={content.headline}
            description={content.description}
            align="center"
            className="mx-auto text-center"
          />
        </FadeIn>
        <ul
          className={
            isContact
              ? "mt-8 space-y-4"
              : "mt-12 grid gap-6 sm:grid-cols-2"
          }
        >
          {content.items.map((item) => (
            <FadeIn key={item.title}>
              <li
                className={
                  isContact
                    ? "flex items-start gap-3 rounded-xl border border-surface-border bg-surface-elevated px-5 py-4"
                    : "border-l-2 border-brand-accent/50 pl-5"
                }
              >
                <div>
                  <h3 className="font-semibold text-brand-primary">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-content-muted sm:text-base">
                    {item.description}
                  </p>
                </div>
              </li>
            </FadeIn>
          ))}
        </ul>
        {showCta && !isContact && (
          <FadeIn className="mt-10 flex flex-col items-center gap-2 text-center">
            <ButtonLink href="/contact">{site.cta.primary}</ButtonLink>
            <p className="text-xs font-medium text-content-muted">{site.cta.microcopy}</p>
          </FadeIn>
        )}
      </Container>
    </SectionReveal>
  );
}
