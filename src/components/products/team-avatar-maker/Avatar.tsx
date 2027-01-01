import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import { backgrounds, hairColors, skinTones, type AvatarConfig } from "./avatar-options";
import styles from "./team-avatar-maker.module.css";

const INK = "#1A1524";

/** Shirt colors are paired with the background so every combination contrasts. */
const shirts: Record<AvatarConfig["background"], string> = {
  cobalt: "#FFE7B8",
  purple: "#C6EE4E",
  lime: "#2747C7",
  coral: "#1B2347",
  orange: "#6D3FE0",
  sky: "#FF7A68",
  cream: "#3D6BF5",
  teal: "#FFF6E6",
};

type AvatarProps = {
  config: AvatarConfig;
  accessory?: "glasses" | "sunglasses";
  /** Omit for decorative artwork: the SVG is then hidden from assistive tech. */
  label?: string;
  /** Seconds to offset the blink by. Omit to keep the eyes still. */
  blinkDelay?: number;
  className?: string;
};

export function Avatar({ config, accessory, label, blinkDelay, className }: AvatarProps) {
  const skin = skinTones.find((item) => item.id === config.skin) ?? skinTones[0];
  const hair = hairColors.find((item) => item.id === config.hairColor)?.color ?? INK;
  const background = backgrounds.find((item) => item.id === config.background)?.color;
  const blinks = blinkDelay !== undefined;

  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("block h-auto w-full", className)}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <rect width="200" height="200" fill={background} />
      <HairBack style={config.hair} color={hair} />
      <path d="M24 202C24 172 58 162 100 162s76 10 76 40Z" fill={shirts[config.background]} />
      <path d="M82 134h36v28c0 10-8 17-18 17s-18-7-18-17Z" fill={skin.shade} />
      <circle cx="54" cy="104" r="11" fill={skin.color} />
      <circle cx="146" cy="104" r="11" fill={skin.color} />
      <circle cx="54" cy="104" r="5" fill={skin.shade} />
      <circle cx="146" cy="104" r="5" fill={skin.shade} />
      <rect x="56" y="46" width="88" height="106" rx="43" fill={skin.color} />
      <HairFront style={config.hair} color={hair} />
      <g
        className={blinks ? styles.blink : undefined}
        style={blinks ? ({ "--blink-delay": `${blinkDelay}s` } as CSSProperties) : undefined}
      >
        <Eyes style={config.eyes} />
      </g>
      <Expression style={config.expression} />
      {accessory ? <Eyewear dark={accessory === "sunglasses"} /> : null}
    </svg>
  );
}

const curlPositions = [[52, 62], [43, 86], [48, 108], [66, 38], [100, 26], [134, 38], [148, 62], [157, 86], [152, 108]];

function HairBack({ style, color }: { style: AvatarConfig["hair"]; color: string }) {
  switch (style) {
    case "bob":
      return <path d="M46 88C44 48 68 28 100 28s56 20 54 60l4 46c1 10-6 15-14 15H56c-8 0-15-5-14-15Z" fill={color} />;
    case "long":
      return <path d="M46 88C44 48 68 28 100 28s56 20 54 60l8 84c1 8-4 12-11 12H49c-7 0-12-4-11-12Z" fill={color} />;
    case "curls":
      return (
        <g fill={color}>
          <circle cx="100" cy="72" r="50" />
          {curlPositions.map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="18" />)}
        </g>
      );
    case "bun":
      return <circle cx="100" cy="24" r="18" fill={color} />;
    case "braids":
      return (
        <g fill={color}>
          {[46, 154].map((cx) => (
            <g key={cx}>
              {[112, 128, 144, 160].map((cy) => <ellipse key={cy} cx={cx} cy={cy} rx="10" ry="10.5" />)}
              <ellipse cx={cx} cy="179" rx="7" ry="8" />
            </g>
          ))}
        </g>
      );
    default:
      return null;
  }
}

const hairFrontPaths: Partial<Record<AvatarConfig["hair"], string>> = {
  crop: "M52 96C46 50 70 30 102 30s54 22 46 66l-6-2c0-14-6-22-16-24-16 4-36 4-52 0-10 2-16 10-16 24Z",
  "side-part": "M52 98C42 50 66 26 106 28c34 2 50 26 42 70l-6-3c-1-13-5-20-12-25-20 3-38-2-48-14-2 14-14 20-23 39Z",
  bob: "M52 104C44 52 68 30 100 30s56 22 48 74l-7-2-3-24c-24 5-52 5-76 0l-3 24Z",
  long: "M50 112C42 54 66 30 100 30s58 24 50 82c-6-22-28-36-50-60-22 24-44 38-50 60Z",
  bun: "M53 94C48 52 70 32 100 32s52 20 47 62c-6-20-24-30-47-30S59 74 53 94Z",
  braids: "M50 110C42 54 66 30 100 30s58 24 50 80l-9-10c-2-20-18-30-41-46-23 16-39 26-41 46Z",
  buzz: "M55 88c-2-32 16-47 45-47s47 15 45 47c-3-12-8-17-14-19H69c-6 2-11 7-14 19Z",
};

function HairFront({ style, color }: { style: AvatarConfig["hair"]; color: string }) {
  if (style === "curls") {
    return (
      <g fill={color}>
        {[[62, 72, 13], [77, 58, 16], [100, 52, 18], [123, 58, 16], [138, 72, 13]].map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} />
        ))}
      </g>
    );
  }
  return <path d={hairFrontPaths[style]} fill={color} />;
}

const line = {
  fill: "none",
  stroke: INK,
  strokeWidth: 4.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Eyes({ style }: { style: AvatarConfig["eyes"] }) {
  switch (style) {
    case "happy":
      return <path d="M72 107q8-11 16 0M112 107q8-11 16 0" {...line} />;
    case "calm":
      return <path d="M72 102q8 9 16 0M112 102q8 9 16 0" {...line} />;
    case "wink":
      return (
        <>
          <circle cx="80" cy="104" r="5.5" fill={INK} />
          <path d="M112 106q8-9 16 0" {...line} />
        </>
      );
    case "wide":
      return [80, 120].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="104" r="10" fill="#fff" />
          <circle cx={cx} cy="104" r="5.5" fill={INK} />
          <circle cx={cx + 2} cy="102" r="1.8" fill="#fff" />
        </g>
      ));
    case "sleepy":
      return [80, 120].map((cx) => (
        <g key={cx}>
          <path d={`M${cx - 9} 103a9 9 0 0 0 18 0Z`} fill="#fff" />
          <path d={`M${cx - 5} 103a5 5 0 0 0 10 0Z`} fill={INK} />
          <path d={`M${cx - 10} 103h20`} {...line} />
        </g>
      ));
    default:
      return [80, 120].map((cx) => <circle key={cx} cx={cx} cy="104" r="5.5" fill={INK} />);
  }
}

const browPaths: Record<AvatarConfig["expression"], string> = {
  smile: "M71 88q9-6 17-2M112 86q9-4 17 2",
  grin: "M71 87q9-7 17-2M112 85q9-5 17 2",
  laugh: "M71 85q9-7 17-2M112 83q9-5 17 2",
  smirk: "M71 90h17M112 84q9-6 17 0",
  neutral: "M71 88h17M112 88h17",
  surprised: "M71 82q9-8 17-3M112 79q9-5 17 3",
};

function Expression({ style }: { style: AvatarConfig["expression"] }) {
  return (
    <>
      <path d={browPaths[style]} {...line} strokeWidth={4} />
      {style === "smile" ? <path d="M86 127q14 13 28 0" {...line} /> : null}
      {style === "smirk" ? <path d="M89 131q14 3 24-7" {...line} /> : null}
      {style === "neutral" ? <path d="M89 130h22" {...line} /> : null}
      {style === "surprised" ? <ellipse cx="100" cy="131" rx="6.5" ry="8.5" fill={INK} /> : null}
      {style === "grin" ? (
        <path d="M83 123h34c0 11-7 18-17 18s-17-7-17-18Z" {...line} fill="#fff" strokeWidth={4} />
      ) : null}
      {style === "laugh" ? (
        <>
          <path d="M82 122h36c0 13-8 20-18 20s-18-7-18-20Z" fill={INK} />
          <path d="M89 137c3-6 19-6 22 0-3 3-7 5-11 5s-8-2-11-5Z" fill="#FF7A68" />
        </>
      ) : null}
    </>
  );
}

function Eyewear({ dark }: { dark: boolean }) {
  return (
    <g fill={dark ? INK : "rgba(255,255,255,0.28)"} stroke={INK} strokeWidth="4" strokeLinecap="round">
      <path d="M95 102q5-4 10 0M62 101l-8-2M138 101l8-2" fill="none" />
      {dark ? (
        <path
          d="M63 95h32v8c0 9-7 14-16 14s-16-5-16-14ZM105 95h32v8c0 9-7 14-16 14s-16-5-16-14Z"
          strokeLinejoin="round"
        />
      ) : (
        <>
          <circle cx="79" cy="104" r="16" />
          <circle cx="121" cy="104" r="16" />
        </>
      )}
    </g>
  );
}
