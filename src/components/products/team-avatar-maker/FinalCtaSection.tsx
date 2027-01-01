import { ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { teamAvatarMakerCheckout } from "@/config/gumroad";
import { cn } from "@/lib/utils";
import { Avatar } from "./Avatar";
import { look } from "./avatar-options";
import styles from "./team-avatar-maker.module.css";

const crowd = [
  look("porcelain", "bob", "pink", "happy", "grin", "lime"),
  look("espresso", "curls", "black", "wide", "smile", "coral"),
  look("honey", "side-part", "blonde", "wink", "smirk", "purple"),
  look("amber", "braids", "brown", "round", "laugh", "orange"),
  look("peach", "crop", "auburn", "calm", "smile", "sky"),
  look("chestnut", "bun", "black", "happy", "grin", "teal"),
];

export function FinalCtaSection() {
  return (
    <section className={cn(styles.navy, "overflow-hidden pt-20 sm:pt-28")}>
      <Container className="text-center">
        <h2 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-[-0.04em] text-balance sm:text-6xl">
          Your team is waiting for its close-up
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[var(--color-muted-foreground)]">
          Pick an edition, get the full source code, and make your first avatar as soon as it downloads.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            href={teamAvatarMakerCheckout.current}
            target="_blank"
            rel="noreferrer"
            size="lg"
            rightIcon={<ExternalLink aria-hidden="true" size={16} />}
          >
            Get it on Gumroad
          </Button>
          <Button href="#pricing" variant="secondary" size="lg">Compare editions</Button>
        </div>
        <div aria-hidden="true" className="mt-14 grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
          {crowd.map((config, index) => (
            <div key={index} className={cn("overflow-hidden rounded-t-[1.75rem]", index > 2 && "hidden sm:block")}>
              <Avatar config={config} blinkDelay={(index * 1.3) % 5} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
