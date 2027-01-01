"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Avatar } from "./Avatar";
import { look } from "./avatar-options";
import { useAvatarStudio } from "./AvatarStudioProvider";

const gallery = [
  { name: "Sunday optimist", config: look("amber", "curls", "black", "happy", "grin", "orange") },
  { name: "Quiet strategist", config: look("porcelain", "bob", "blue", "calm", "neutral", "sky") },
  { name: "Ship it", config: look("espresso", "buzz", "black", "wink", "smirk", "lime") },
  { name: "First day", config: look("peach", "long", "auburn", "wide", "smile", "teal") },
  { name: "Late-night coder", config: look("honey", "side-part", "silver", "sleepy", "neutral", "purple") },
  { name: "Workshop host", config: look("chestnut", "braids", "black", "happy", "laugh", "cream") },
  { name: "Plot twist", config: look("porcelain", "bun", "pink", "wide", "surprised", "cobalt") },
  { name: "Steady hand", config: look("honey", "crop", "brown", "round", "smile", "coral") },
];

export function StyleGallery() {
  const { setAvatar } = useAvatarStudio();

  function openInPlayground(config: (typeof gallery)[number]["config"]) {
    setAvatar(config);
    const playground = document.getElementById("playground");
    playground?.scrollIntoView();
    // Move keyboard and screen reader users along with the scroll.
    playground?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')?.focus({ preventScroll: true });
  }

  return (
    <section id="styles" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Eight starting points"
          description="Every one is built from the playground's options. Pick a favorite to open it there and make it yours."
        />
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {gallery.map(({ name, config }) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => openInPlayground(config)}
                className="group block w-full cursor-pointer rounded-[1.75rem] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
              >
                <span className="block overflow-hidden rounded-[1.75rem]">
                  <Avatar config={config} className="transition-transform duration-300 group-hover:scale-105" />
                </span>
                <span className="mt-3 block font-semibold">{name}</span>
                <span className="text-sm text-[var(--color-accent)] underline-offset-4 group-hover:underline">
                  Edit this look
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
