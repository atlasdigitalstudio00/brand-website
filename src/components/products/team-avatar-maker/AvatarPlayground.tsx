"use client";

import { Check, RotateCcw, Shuffle } from "lucide-react";
import { useState, type KeyboardEvent } from "react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { Avatar } from "./Avatar";
import { avatarOptions, defaultAvatar, describeAvatar, randomAvatar, type AvatarConfig } from "./avatar-options";
import { useAvatarStudio } from "./AvatarStudioProvider";
import styles from "./team-avatar-maker.module.css";

const traits: Array<{ key: keyof AvatarConfig; label: string }> = [
  { key: "skin", label: "Skin tone" },
  { key: "hair", label: "Hairstyle" },
  { key: "hairColor", label: "Hair color" },
  { key: "eyes", label: "Eyes" },
  { key: "expression", label: "Expression" },
  { key: "background", label: "Background" },
];

export function AvatarPlayground() {
  const { avatar, setAvatar } = useAvatarStudio();
  const [activeTrait, setActiveTrait] = useState<keyof AvatarConfig>("hair");
  const [announcement, setAnnouncement] = useState("");
  const active = traits.find((trait) => trait.key === activeTrait) ?? traits[0];

  function replaceAvatar(next: AvatarConfig, action: string) {
    setAvatar(next);
    setAnnouncement(`${action}: ${describeAvatar(next)}`);
  }

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = traits.length - 1;
    const target = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActiveTrait(traits[target].key);
    document.getElementById(`trait-tab-${traits[target].key}`)?.focus();
  }

  return (
    <section id="playground" className={cn(styles.navy, "scroll-mt-20 py-20 sm:py-28")}>
      <Container>
        <SectionHeading
          title="Try it: build a face in a few taps"
          description="Pick a trait, choose an option, and watch the avatar change. This is a small preview, with its own illustrations. The full app has more options and image downloads."
        />

        <div className="mt-10 grid overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-card)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col items-center justify-center gap-6 border-b border-[var(--color-border)] p-6 sm:p-10 lg:border-r lg:border-b-0">
            <div key={JSON.stringify(avatar)} className={cn(styles.pop, "w-44 overflow-hidden rounded-[2rem] sm:w-64 lg:w-full lg:max-w-sm")}>
              <Avatar config={avatar} blinkDelay={2} label={`Avatar preview: ${describeAvatar(avatar)}`} />
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Button type="button" onClick={() => replaceAvatar(randomAvatar(avatar), "Randomized")} leftIcon={<Shuffle aria-hidden="true" size={16} />}>
                Randomize
              </Button>
              <Button type="button" variant="secondary" onClick={() => replaceAvatar(defaultAvatar, "Reset")} leftIcon={<RotateCcw aria-hidden="true" size={16} />}>
                Reset
              </Button>
            </div>
            <p aria-live="polite" className="sr-only">{announcement}</p>
          </div>

          <div className="p-5 sm:p-8 lg:p-10">
            <div role="tablist" aria-label="Avatar traits" className="grid grid-cols-3 gap-2">
              {traits.map((trait, index) => {
                const selected = trait.key === activeTrait;
                return (
                  <button
                    key={trait.key}
                    id={`trait-tab-${trait.key}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="trait-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTrait(trait.key)}
                    onKeyDown={(event) => moveTab(event, index)}
                    className={cn(
                      "min-h-11 cursor-pointer rounded-xl px-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]",
                      selected
                        ? "bg-[#c6ee4e] text-[#141a33]"
                        : "bg-[var(--color-card-muted)] text-[var(--color-foreground)] hover:bg-[var(--color-border)]",
                    )}
                  >
                    {trait.label}
                  </button>
                );
              })}
            </div>

            <div id="trait-panel" role="tabpanel" aria-labelledby={`trait-tab-${active.key}`} className="mt-6">
              <fieldset>
                <legend className="sr-only">{active.label}</legend>
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {avatarOptions[active.key].map((option) => {
                    const checked = avatar[active.key] === option.id;
                    return (
                      <label key={option.id} className="relative cursor-pointer text-center">
                        <input
                          type="radio"
                          name={`avatar-${active.key}`}
                          value={option.id}
                          checked={checked}
                          onChange={() => setAvatar({ ...avatar, [active.key]: option.id })}
                          className="peer sr-only"
                        />
                        <span
                          className={cn(
                            styles.option,
                            "block overflow-hidden rounded-2xl border-[3px] transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white",
                            checked && styles.optionSelected,
                          )}
                        >
                          {"color" in option && active.key !== "background" ? (
                            <span className="block aspect-square" style={{ backgroundColor: option.color }} />
                          ) : (
                            <Avatar config={{ ...avatar, [active.key]: option.id }} />
                          )}
                        </span>
                        {checked ? (
                          <span className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-[#c6ee4e] text-[#141a33] ring-2 ring-[#141a33]">
                            <Check aria-hidden="true" size={14} strokeWidth={3} />
                          </span>
                        ) : null}
                        <span className={cn("mt-1.5 block text-xs font-medium", checked ? "text-[var(--color-foreground)]" : "text-[var(--color-muted-foreground)]")}>
                          {option.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
