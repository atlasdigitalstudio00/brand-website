import type { ReactNode } from "react";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { Avatar } from "./Avatar";
import { look, type AvatarConfig } from "./avatar-options";
import styles from "./team-avatar-maker.module.css";

const people = {
  design: look("peach", "bob", "auburn", "round", "smile", "sky"),
  engineering: look("chestnut", "crop", "black", "happy", "grin", "lime"),
  support: look("honey", "long", "black", "wink", "smile", "coral"),
  operations: look("espresso", "bun", "black", "calm", "smile", "orange"),
};

function Face({ config, className }: { config: AvatarConfig; className: string }) {
  return (
    <span className={cn("block shrink-0 overflow-hidden rounded-full", className)}>
      <Avatar config={config} />
    </span>
  );
}

/** Placeholder text lines used in the mock interfaces. */
function Lines({ widths }: { widths: string[] }) {
  return (
    <span className="block flex-1 space-y-2">
      {widths.map((width, index) => (
        <span key={index} className="block h-2 rounded-full bg-[var(--color-border-strong)] opacity-60" style={{ width }} />
      ))}
    </span>
  );
}

const useCases: Array<{ title: string; text: string; tint: string; mock: ReactNode }> = [
  {
    title: "Team pages",
    text: "Give an about page one consistent look, even when half the team has no headshot.",
    tint: "bg-[#9ad1ff]/30",
    mock: (
      <span className="grid w-full grid-cols-4 gap-3">
        {Object.entries(people).map(([role, config]) => (
          <span key={role} className="block text-center">
            <Face config={config} className="w-full" />
            <span className="mt-2 block truncate text-xs font-semibold capitalize">{role}</span>
          </span>
        ))}
      </span>
    ),
  },
  {
    title: "Chat icons",
    text: "Make profile pictures for Slack or Discord that stay readable at small sizes.",
    tint: "bg-[#8b5cf6]/20",
    mock: (
      <span className="w-full space-y-3">
        {[people.support, people.engineering].map((config, index) => (
          <span key={index} className="flex items-center gap-3 rounded-2xl bg-[var(--color-card)] p-3">
            <Face config={config} className="w-10" />
            <Lines widths={index ? ["35%", "60%"] : ["30%", "85%"]} />
          </span>
        ))}
      </span>
    ),
  },
  {
    title: "Community profiles",
    text: "Offer members a friendly picture they can make without uploading a photo.",
    tint: "bg-[#c6ee4e]/30",
    mock: (
      <span className="flex w-full max-w-72 items-center gap-4 rounded-2xl bg-[var(--color-card)] p-4">
        <Face config={people.operations} className="w-20" />
        <Lines widths={["55%", "90%", "70%"]} />
      </span>
    ),
  },
  {
    title: "Onboarding",
    text: "Let new teammates make their own avatar as an easy first-day task.",
    tint: "bg-[#ff7a68]/25",
    mock: (
      <span className="flex items-center">
        {Object.values(people).map((config, index) => (
          <Face key={index} config={config} className={cn(styles.stackedFace, "-mx-1.5 w-16 border-4 sm:w-24")} />
        ))}
      </span>
    ),
  },
];

export function UseCasesSection() {
  return (
    <section id="use-cases" className="scroll-mt-20 border-t border-[var(--color-border)] py-20 sm:py-28">
      <Container>
        <SectionHeading title="Wherever a profile picture goes" />
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
          {useCases.map((useCase) => (
            <AnimateOnScroll key={useCase.title}>
              <article>
                <div aria-hidden="true" className={cn("flex h-56 items-center justify-center rounded-[1.75rem] p-6 sm:px-10", styles.shadow, useCase.tint)}>
                  {useCase.mock}
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-[-0.02em]">{useCase.title}</h3>
                <p className="mt-1.5 leading-relaxed text-[var(--color-muted-foreground)]">{useCase.text}</p>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
