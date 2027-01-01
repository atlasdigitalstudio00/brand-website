"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useContext, useState, type ReactNode } from "react";

import { defaultAvatar, type AvatarConfig } from "./avatar-options";

type AvatarStudio = {
  avatar: AvatarConfig;
  setAvatar: (avatar: AvatarConfig) => void;
};

const AvatarStudioContext = createContext<AvatarStudio | null>(null);

/**
 * Shares the avatar being edited between the playground and the style gallery,
 * and makes scroll reveals on this page honor the reduced-motion preference.
 */
export function AvatarStudioProvider({ children }: { children: ReactNode }) {
  const [avatar, setAvatar] = useState<AvatarConfig>(defaultAvatar);

  return (
    <MotionConfig reducedMotion="user">
      <AvatarStudioContext value={{ avatar, setAvatar }}>{children}</AvatarStudioContext>
    </MotionConfig>
  );
}

export function useAvatarStudio() {
  const studio = useContext(AvatarStudioContext);
  if (!studio) throw new Error("useAvatarStudio must be used inside AvatarStudioProvider");
  return studio;
}
