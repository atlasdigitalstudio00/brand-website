import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/content/products/team-avatar-maker";
import { cn } from "@/lib/utils";
import styles from "./team-avatar-maker.module.css";

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-[var(--color-border)] bg-[var(--color-card-muted)] py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <SectionHeading title="Questions, answered" description="Something else on your mind?" />
          <Button href="/contact" variant="secondary" className="mt-5">Contact us</Button>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              name="team-avatar-maker-faq"
              open={index === 0}
              className={cn(styles.faq, "rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)]")}
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] sm:px-6">
                {faq.question}
                <ChevronDown aria-hidden="true" size={20} className={cn(styles.chevron, "shrink-0 text-[var(--color-accent)] transition-transform duration-200")} />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-[var(--color-muted-foreground)] sm:px-6">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
