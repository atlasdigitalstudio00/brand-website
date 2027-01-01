import Image from "next/image";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ImageAsset } from "@/types/content";

const steps = [
  { title: "Open it", text: "Download the files from Gumroad and open index.html in any modern browser.", color: "#c6ee4e" },
  { title: "Make a face", text: "Step through each trait, or press Randomize until something clicks. Add a name and role if you like.", color: "#ff9a8b" },
  { title: "Download the image", text: "Save the avatar as a PNG, JPEG or WebP and use it wherever a profile picture goes.", color: "#ffa63d" },
];

export function HowItWorksSection({ screenshot }: { screenshot: ImageAsset }) {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-y border-[var(--color-border)] bg-[var(--color-card-muted)] py-20 sm:py-28">
      <Container>
        <SectionHeading title="From blank to done in three steps" />
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <ol className="space-y-8">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-full text-lg font-extrabold text-[#141a33]"
                  style={{ backgroundColor: step.color }}
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{step.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-[var(--color-muted-foreground)]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <AnimateOnScroll animation="scale-in">
            <figure>
              <Image
                src={screenshot.src}
                alt={screenshot.alt}
                width={1280}
                height={720}
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="h-auto w-full rounded-[1.75rem] border border-[var(--color-border)]"
              />
              <figcaption className="mt-3 text-sm text-[var(--color-muted-foreground)]">
                Pro Edition shown. Basic and Advanced work the same way, with fewer options.
              </figcaption>
            </figure>
          </AnimateOnScroll>
        </div>
      </Container>
    </section>
  );
}
