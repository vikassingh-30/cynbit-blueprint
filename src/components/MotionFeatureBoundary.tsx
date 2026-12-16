"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import { useMotionPreference } from "./MotionProvider";

export function MotionFeatureBoundary({
  children,
}: {
  children: React.ReactNode;
}) {
  const { prefersReducedMotion } = useMotionPreference();

  return (
    <MotionConfig reducedMotion={prefersReducedMotion ? "always" : "user"}>
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
