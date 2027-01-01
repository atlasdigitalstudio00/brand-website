import { ArrowDown, ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { teamAvatarMakerCheckout } from "@/config/gumroad";
import { cn } from "@/lib/utils";
import { Avatar } from "./Avatar";
import { look } from "./avatar-options";

const team = [
  { config: look("honey", "curls", "auburn", "happy", "grin", "cobalt"), shape: "rounded-full" },
  { config: look("porcelain", "bob", "black", "round", "smile", "coral"), shape: "rounded-[22%]" },
  { config: look("chestnut", "crop", "black", "wink", "smirk", "lime"), shape: "rounded-[22%]" },
  { config: look("espresso", "braids", "black", "wide", "smile", "orange"), shape: "rounded-[22%]" },
  { config: look("peach", "side-part", "blonde", "round", "laugh", "purple"), shape: "rounded-full", accessory: "glasses" as const },
  { config: look("amber", "long", "brown", "calm", "smile", "sky"), shape: "rounded-[22%]" },
  { config: look("porcelain", "bun", "pink", "round", "surprised", "teal"), shape: "rounded-[22%]" },
  { config: look("honey", "buzz", "black", "round", "smirk", "cream"), shape: "rounded-[22%]", accessory: "sunglasses" as const },
  { config: look("espresso", "curls", "lilac", "happy", "laugh", "coral"), shape: "rounded-full" },
];

export function HeroSection() {
  return (
    <header className="pt-8 pb-20 sm:pb-28">
      <Container>
        <Link
          href="/shop"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--color-muted-foreground)] transition-colors hover:text-[var(--color-foreground)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
        >
          <ArrowLeft aria-hidden="true" size={16} /> Back to shop
        </Link>

        <div className="mt-6 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="text-lg font-bold text-[var(--color-accent)]">Team Avatar Maker</p>
            <h1 className="mt-3 text-5xl leading-[1.02] font-extrabold tracking-[-0.045em] text-balance sm:text-6xl xl:text-7xl">
              A friendly face for everyone on your team
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-muted-foreground)]">
              Mix skin tones, hair, eyes and colors until it looks right, then download the avatar as a PNG, JPEG or
              WebP. It all runs in your browser.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href={teamAvatarMakerCheckout.current}
                target="_blank"
                rel="noreferrer"
                size="lg"
                rightIcon={<ExternalLink aria-hidden="true" size={16} />}
              >
                Get it on Gumroad
              </Button>
              <Button href="#playground" variant="secondary" size="lg" rightIcon={<ArrowDown aria-hidden="true" size={16} />}>
                Try the playground
              </Button>
            </div>
            <p className="mt-5 text-sm text-[var(--color-muted-foreground)]">
              One-time purchase. Source code included. Nothing to install.
            </p>
          </div>

          <div role="img" aria-label="Nine colorful example avatars with different hair, skin tones and expressions" className="grid grid-cols-3 gap-3 sm:gap-4">
            {team.map(({ config, shape, accessory }, index) => (
              <div key={index} className={cn("overflow-hidden", shape)}>
                <Avatar config={config} accessory={accessory} blinkDelay={(index * 1.7) % 5} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </header>
  );
}
