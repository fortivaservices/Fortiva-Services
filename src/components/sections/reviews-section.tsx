import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerContainer, StaggerItem, FadeIn, ScaleOnHover, SectionReveal } from "@/components/ui/motion";
import { cn } from "@/lib/utils";
import type { ReviewsContent } from "@/types";

interface ReviewsSectionProps {
  reviews: ReviewsContent;
  compact?: boolean;
  limit?: number;
  offset?: number;
}

function StarRating() {
  return (
    <div className="flex gap-0.5" aria-label="5 sur 5">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          className="h-4 w-4 text-brand-accent"
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewsSection({
  reviews,
  compact = false,
  limit,
  offset = 0,
}: ReviewsSectionProps) {
  const end = limit ? offset + limit : undefined;
  const items = reviews.items.slice(offset, end);

  return (
    <SectionReveal
      className={
        compact
          ? "section-padding !pt-0"
          : "section-padding bg-surface-muted/60"
      }
    >
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={reviews.eyebrow}
            headline={reviews.headline}
            description={reviews.description}
            align={compact ? "left" : "center"}
            className={compact ? "max-w-3xl" : "mx-auto max-w-3xl"}
          />
        </FadeIn>

        <StaggerContainer
          className={cn(
            "mt-14 grid gap-5 lg:gap-6",
            compact
              ? "sm:grid-cols-2"
              : "sm:grid-cols-2 xl:grid-cols-4",
          )}
          stagger={0.12}
        >
          {items.map((item, index) => (
            <StaggerItem key={`${item.author}-${index}`}>
              <ScaleOnHover scale={1.02}>
                <article className="flex h-full flex-col rounded-2xl border border-surface-border bg-surface-elevated p-6 shadow-soft sm:p-7">
                <StarRating />
                <blockquote className="mt-5 flex-1 text-base leading-relaxed text-content">
                  <p>&laquo;&nbsp;{item.quote}&nbsp;&raquo;</p>
                </blockquote>
                <footer className="mt-6 border-t border-surface-border pt-5">
                  <p className="text-base font-semibold text-brand-primary">
                    {item.author}
                  </p>
                  <p className="mt-1 text-sm text-content-muted">
                    {item.location}
                  </p>
                  <p className="mt-2 text-sm font-medium text-brand-blue">
                    {item.service}
                  </p>
                </footer>
              </article>
              </ScaleOnHover>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {!compact && reviews.footerNote && (
          <FadeIn>
            <p className="mx-auto mt-12 max-w-2xl text-center text-base leading-relaxed text-content-muted">
              {reviews.footerNote}
            </p>
          </FadeIn>
        )}
      </Container>
    </SectionReveal>
  );
}
