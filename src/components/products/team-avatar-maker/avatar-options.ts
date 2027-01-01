export const skinTones = [
  { id: "porcelain", label: "Porcelain", color: "#FFDFC4", shade: "#F0C09B" },
  { id: "peach", label: "Peach", color: "#F2C29B", shade: "#DBA276" },
  { id: "honey", label: "Honey", color: "#D99A6C", shade: "#BE7E50" },
  { id: "amber", label: "Amber", color: "#B5764A", shade: "#965C34" },
  { id: "chestnut", label: "Chestnut", color: "#8F5735", shade: "#724123" },
  { id: "espresso", label: "Espresso", color: "#6E422B", shade: "#53301D" },
] as const;

export const hairStyles = [
  { id: "crop", label: "Crop" },
  { id: "side-part", label: "Side part" },
  { id: "bob", label: "Bob" },
  { id: "long", label: "Long" },
  { id: "curls", label: "Curls" },
  { id: "bun", label: "Bun" },
  { id: "braids", label: "Braids" },
  { id: "buzz", label: "Buzz" },
] as const;

export const hairColors = [
  { id: "black", label: "Black", color: "#1D1B2B" },
  { id: "brown", label: "Brown", color: "#5B3423" },
  { id: "auburn", label: "Auburn", color: "#A3452A" },
  { id: "blonde", label: "Blonde", color: "#EDBE52" },
  { id: "silver", label: "Silver", color: "#D3D6DF" },
  { id: "blue", label: "Blue", color: "#2340A8" },
  { id: "pink", label: "Pink", color: "#EE5F9C" },
  { id: "lilac", label: "Lilac", color: "#BBA0F7" },
] as const;

export const eyeStyles = [
  { id: "round", label: "Round" },
  { id: "happy", label: "Happy" },
  { id: "wide", label: "Wide" },
  { id: "wink", label: "Wink" },
  { id: "sleepy", label: "Sleepy" },
  { id: "calm", label: "Calm" },
] as const;

export const expressions = [
  { id: "smile", label: "Smile" },
  { id: "grin", label: "Grin" },
  { id: "laugh", label: "Laugh" },
  { id: "smirk", label: "Smirk" },
  { id: "neutral", label: "Neutral" },
  { id: "surprised", label: "Surprised" },
] as const;

export const backgrounds = [
  { id: "cobalt", label: "Cobalt", color: "#3D6BF5" },
  { id: "purple", label: "Purple", color: "#8B5CF6" },
  { id: "lime", label: "Lime", color: "#C6EE4E" },
  { id: "coral", label: "Coral", color: "#FF7A68" },
  { id: "orange", label: "Orange", color: "#FFA63D" },
  { id: "sky", label: "Sky", color: "#9AD1FF" },
  { id: "cream", label: "Cream", color: "#FFE7B8" },
  { id: "teal", label: "Teal", color: "#1FB5A3" },
] as const;

export type AvatarConfig = {
  skin: (typeof skinTones)[number]["id"];
  hair: (typeof hairStyles)[number]["id"];
  hairColor: (typeof hairColors)[number]["id"];
  eyes: (typeof eyeStyles)[number]["id"];
  expression: (typeof expressions)[number]["id"];
  background: (typeof backgrounds)[number]["id"];
};

export const avatarOptions = {
  skin: skinTones,
  hair: hairStyles,
  hairColor: hairColors,
  eyes: eyeStyles,
  expression: expressions,
  background: backgrounds,
} as const;

export const defaultAvatar: AvatarConfig = {
  skin: "honey",
  hair: "side-part",
  hairColor: "brown",
  eyes: "round",
  expression: "smile",
  background: "lime",
};

/** Compact constructor for the many avatars used as artwork on the page. */
export function look(
  skin: AvatarConfig["skin"],
  hair: AvatarConfig["hair"],
  hairColor: AvatarConfig["hairColor"],
  eyes: AvatarConfig["eyes"],
  expression: AvatarConfig["expression"],
  background: AvatarConfig["background"],
): AvatarConfig {
  return { skin, hair, hairColor, eyes, expression, background };
}

export function describeAvatar(config: AvatarConfig) {
  const label = (key: keyof AvatarConfig) =>
    avatarOptions[key].find((option) => option.id === config[key])?.label.toLowerCase();
  return `${label("skin")} skin, ${label("hairColor")} hair in a ${label("hair")} style, ${label("eyes")} eyes, ${label("expression")} expression, ${label("background")} background`;
}

/** Every trait changes, so a click on Randomize is always visible. */
export function randomAvatar(current: AvatarConfig): AvatarConfig {
  const pick = <T extends { id: string }>(items: readonly T[], currentId: string): T["id"] => {
    const others = items.filter((item) => item.id !== currentId);
    return others[Math.floor(Math.random() * others.length)].id;
  };
  return {
    skin: pick(skinTones, current.skin),
    hair: pick(hairStyles, current.hair),
    hairColor: pick(hairColors, current.hairColor),
    eyes: pick(eyeStyles, current.eyes),
    expression: pick(expressions, current.expression),
    background: pick(backgrounds, current.background),
  };
}
