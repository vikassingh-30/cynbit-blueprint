import type { Variants } from "motion/react";

export const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

export const TRANSITION_FAST = {
  duration: 0.2,
  ease: CINEMATIC_EASE,
} as const;

export const TRANSITION_SMOOTH = {
  duration: 0.36,
  ease: CINEMATIC_EASE,
} as const;

export const SPRING_TACTILE = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.8,
} as const;

export const STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const FADE_UP_ITEM: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.32,
      ease: CINEMATIC_EASE,
    },
  },
};

export const SCALE_REVEAL_ITEM: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: CINEMATIC_EASE,
    },
  },
};
