import { FileCode2 } from "lucide-react";
import type { ReactNode } from "react";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { Avatar } from "./Avatar";
import { backgrounds, look } from "./avatar-options";
import styles from "./team-avatar-maker.module.css";

function Feature({ title, children, visual, className }: { title: string; children: ReactNode; visual: ReactNode; className?: string }) {
  return (
    <AnimateOnScroll className={cn("h-full", className)}>
      <article className={cn(styles.shadow, "flex h-full flex-col justify-between gap-8 rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8")}>
        <div>
          <h3 className="text-xl font-bold tracking-[-0.02em]">{title}</h3>
          <p className="mt-2 leading-relaxed text-[var(--color-muted-foreground)]">{children}</p>
        </div>
        {visual}
      </article>
    </AnimateOnScroll>
  );
}

function Faces({ items, accessories }: { items: ReturnType<typeof look>[]; accessories?: Array<"glasses" | "sunglasses"> }) {
  return (
    <div className="flex gap-3">
      {items.map((config, index) => (
        <div key={index} className="max-w-36 flex-1 overflow-hidden rounded-2xl">
          <Avatar config={config} accessory={accessories?.[index]} />
        </div>
      ))}
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Everything a good avatar needs"
          description="Every edition includes all of this, and Advanced and Pro take it further. The artwork here is illustrative."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          <Feature
            title="Character customization"
            className="lg:col-span-4"
            visual={
              <Faces
                items={[
                  look("peach", "bob", "auburn", "round", "smile", "sky"),
                  look("amber", "crop", "black", "happy", "grin", "purple"),
                  look("espresso", "bun", "black", "wide", "smirk", "orange"),
                  look("porcelain", "side-part", "blonde", "wink", "laugh", "teal"),
                ]}
              />
            }
          >
            Start with a head shape and skin tone, then build up the character from there. Choose from 7 to 10 heads and 6 to 20 tones, depending on the edition.
          </Feature>
          <Feature
            title="Accessories"
            className="lg:col-span-2"
            visual={
              <Faces
                items={[look("honey", "long", "black", "round", "smile", "lime"), look("chestnut", "buzz", "black", "round", "smirk", "coral")]}
                accessories={["glasses", "sunglasses"]}
              />
            }
          >
            Add a finishing touch, or keep it simple with none.
          </Feature>
          <Feature
            title="Hairstyles and colors"
            className="lg:col-span-3"
            visual={
              <Faces
                items={[
                  look("honey", "curls", "pink", "calm", "smile", "cream"),
                  look("honey", "braids", "brown", "calm", "smile", "cream"),
                  look("honey", "long", "blue", "calm", "smile", "cream"),
                ]}
              />
            }
          >
            Style and color are separate choices, so one cut can look several ways.
          </Feature>
          <Feature
            title="Facial expressions"
            className="lg:col-span-3"
            visual={
              <Faces
                items={[
                  look("amber", "crop", "black", "happy", "laugh", "cobalt"),
                  look("amber", "crop", "black", "wide", "surprised", "cobalt"),
                  look("amber", "crop", "black", "sleepy", "neutral", "cobalt"),
                ]}
              />
            }
          >
            Combine eyes and mouths to go from cheerful to deadpan.
          </Feature>
          <Feature
            title="Background colors"
            className="lg:col-span-2"
            visual={
              <div aria-hidden="true" className="grid grid-cols-4 gap-3">
                {backgrounds.map((item) => (
                  <span key={item.id} className="aspect-square rounded-full" style={{ backgroundColor: item.color }} />
                ))}
              </div>
            }
          >
            Match your brand, or give each department its own color.
          </Feature>
          <Feature
            title="Export options"
            className="lg:col-span-2"
            visual={
              <ul className="flex flex-wrap gap-2 text-sm font-bold text-[#141a33]">
                <li className="rounded-xl bg-[#c6ee4e] px-4 py-3">PNG</li>
                <li className="rounded-xl bg-[#ff9a8b] px-4 py-3">JPEG</li>
                <li className="rounded-xl bg-[#ffa63d] px-4 py-3">WebP</li>
              </ul>
            }
          >
            Download the image format you need, or copy the avatar as SVG code.
          </Feature>
          <Feature
            title="Runs in the browser"
            className="md:col-span-2 lg:col-span-2"
            visual={
              <ul className="space-y-2 font-mono text-sm">
                {["index.html", "style.css", "script.js"].map((file) => (
                  <li key={file} className="flex items-center gap-2 rounded-lg bg-[var(--color-card-muted)] px-3 py-2">
                    <FileCode2 aria-hidden="true" size={16} className="text-[var(--color-accent)]" /> {file}
                  </li>
                ))}
              </ul>
            }
          >
            Plain files with no build step, framework or backend.
          </Feature>
        </div>
      </Container>
    </section>
  );
}
