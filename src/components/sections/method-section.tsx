import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn, SectionReveal } from "@/components/ui/motion";
import type { MethodContent } from "@/types";

interface MethodSectionProps {
  content: MethodContent;
  variant?: "full" | "compact";
  showCta?: boolean;
}

export function MethodSection({
  content,
  variant = "full",
  showCta = true,
}: MethodSectionProps) {
  const isCompact = variant === "compact";

  const sectionBody = (
    <SectionReveal
      className={
        isCompact
          ? "section-padding border-y border-surface-border bg-surface-elevated"
          : "section-padding bg-surface"
      }
    >
      <Container size={isCompact ? "wide" : "narrow"}>
        <FadeIn>
          <SectionHeading
            eyebrow={content.eyebrow}
            headline={content.headline}
            description={content.description}
            align={isCompact ? "left" : "center"}
            className={isCompact ? undefined : "mx-auto text-center"}
          />
        </FadeIn>

        <ol
          className={
            isCompact
              ? "mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4"
              : "mx-auto mt-14 max-w-3xl space-y-0"
          }
        >
          {content.steps.map((step, index) => (
            <FadeIn key={step.step} delay={index * 0.04}>
              <li
                className={
                  isCompact
                    ? "flex flex-col"
                    : "flex gap-5 border-l-2 border-brand-accent/40 py-7 pl-6 first:pt-0 last:pb-0 sm:gap-6 sm:pl-8"
                }
              >
                <span
                  className={
                    isCompact
                      ? "font-display text-2xl font-bold text-brand-accent"
                      : "font-display text-2xl font-bold text-brand-accent sm:text-3xl"
                  }
                  aria-hidden
                >
                  {step.step}
                </span>
                <div className={isCompact ? "mt-2" : "min-w-0 flex-1"}>
                  <h3
                    className={
                      isCompact
                        ? "font-display text-base font-semibold text-brand-primary"
                        : "font-display text-xl font-semibold text-brand-primary"
                    }
                  >
                    {step.title}
                  </h3>
                  <p
                    className={
                      isCompact
                        ? "mt-1.5 text-sm leading-relaxed text-content-muted"
                        : "mt-2 text-base leading-relaxed text-content-muted"
                    }
                  >
                    {step.description}
                  </p>
                </div>
              </li>
            </FadeIn>
          ))}
        </ol>

        {showCta && isCompact && (
          <FadeIn className="mt-8">
            <Link
              href="/about#notre-methode"
              className="text-sm font-semibold text-brand-blue hover:underline"
            >
              Découvrir notre approche en détail →
            </Link>
          </FadeIn>
        )}
      </Container>
    </SectionReveal>
  );

  if (isCompact) {
    return sectionBody;
  }

  return <section id="notre-methode">{sectionBody}</section>;
}
