import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center section-padding pt-32">
      <Container size="narrow" className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-accent">
          404
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-content sm:text-5xl">
          Page introuvable
        </h1>
        <p className="mt-4 text-lg text-content-muted">
          La page que vous recherchez n&apos;existe pas ou a été déplacée.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/">Retour à l&apos;accueil</ButtonLink>
          <Link
            href="/contact"
            className="inline-flex items-center text-sm font-medium text-brand-accent hover:underline"
          >
            Nous contacter
          </Link>
        </div>
      </Container>
    </section>
  );
}
