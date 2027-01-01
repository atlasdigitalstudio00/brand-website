import { Check, ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { editions, type Edition } from "@/content/products/team-avatar-maker";
import { cn } from "@/lib/utils";
import styles from "./team-avatar-maker.module.css";

const formatPrice = (price: number) => `$${price.toFixed(2)}`;

function EditionCard({ edition }: { edition: Edition }) {
  const popular = edition.id === "advanced";

  return (
    <article
      aria-labelledby={`edition-${edition.id}`}
      className={cn(
        "relative flex h-full flex-col rounded-[2rem] border p-7 sm:p-8",
        popular ? cn(styles.navy, styles.popular, "border-2") : "bg-[var(--color-card)]",
        styles.shadow,
      )}
    >
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
        <h3 id={`edition-${edition.id}`} className="text-2xl font-extrabold tracking-[-0.03em]">
          {edition.name}
        </h3>
        {edition.highlight ? (
          <span className={cn("rounded-full px-3 py-1.5 text-xs font-bold", popular ? "bg-[#c6ee4e] text-[#141a33]" : "bg-[#6d3fe0] text-white")}>
            {edition.highlight}
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-[var(--color-muted-foreground)] lg:min-h-12">{edition.summary}</p>

      <p className="mt-6 flex flex-wrap items-baseline gap-x-3">
        <span className="text-5xl font-extrabold tracking-[-0.04em] tabular-nums">
          <span className="sr-only">Promotional price </span>
          {formatPrice(edition.promoPrice)}
        </span>
        <span className="text-[var(--color-muted-foreground)]">
          Regular <s className="tabular-nums">{formatPrice(edition.regularPrice)}</s>
        </span>
      </p>
      <p className="mt-2 text-sm font-semibold text-[var(--color-accent)]">
        Promotional price
      </p>

      <div className="mt-6">
        <Button
          href={edition.checkoutUrl}
          target="_blank"
          rel="noreferrer"
          size="lg"
          className="w-full"
          rightIcon={<ExternalLink aria-hidden="true" size={16} />}
        >
          Get it on Gumroad
        </Button>
      </div>

      <p className="mt-7 border-t border-[var(--color-border)] pt-6 text-sm font-bold">
        What you get
      </p>
      <ul className="mt-4 space-y-3 text-sm">
        {edition.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-[var(--color-accent)]" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-20 border-t border-[var(--color-border)] bg-[var(--color-card-muted)] py-20 sm:py-28">
      <Container>
        <SectionHeading
          align="center"
          title="Three editions, all ready to use"
          description="Each one is a one-time purchase that runs in your browser and includes its source code."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {editions.map((edition) => <EditionCard key={edition.id} edition={edition} />)}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-[var(--color-muted-foreground)]">
          Prices are in USD. All editions are sold through our Gumroad listing, so check the edition and price shown there
          before you pay.
        </p>
      </Container>
    </section>
  );
}
