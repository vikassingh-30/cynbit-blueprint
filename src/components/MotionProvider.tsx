"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export type MotionPreference = "system" | "reduced";

interface MotionContextValue {
  preference: MotionPreference;
  prefersReducedMotion: boolean;
  toggleReducedMotion: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  preference: "system",
  prefersReducedMotion: false,
  toggleReducedMotion: () => {},
});

const STORAGE_KEY = "cynbit_blueprint_motion_pref";
const PREF_EVENT = "cb-motion-pref-change";

function subscribeReducedMedia(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getSystemReducedSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeMotionPref(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(PREF_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PREF_EVENT, callback);
  };
}

function getStoredMotionPref(): MotionPreference {
  if (typeof window === "undefined") return "system";
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "reduced"
      ? "reduced"
      : "system";
  } catch {
    return "system";
  }
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const preference = useSyncExternalStore(
    subscribeMotionPref,
    getStoredMotionPref,
    () => "system" as const
  );

  const systemPrefersReduced = useSyncExternalStore(
    subscribeReducedMedia,
    getSystemReducedSnapshot,
    () => false
  );

  const effectiveReduced = preference === "reduced" || systemPrefersReduced;

  useEffect(() => {
    const root = document.documentElement;
    if (effectiveReduced) {
      root.setAttribute("data-motion", "reduced");
    } else {
      root.removeAttribute("data-motion");
    }
  }, [effectiveReduced]);

  const contextValue = useMemo<MotionContextValue>(
    () => ({
      preference,
      prefersReducedMotion: effectiveReduced,
      toggleReducedMotion: () => {
        if (typeof window === "undefined") return;
        const next: MotionPreference =
          getStoredMotionPref() === "reduced" ? "system" : "reduced";
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // Ignore storage quota / private mode issues
        }
        window.dispatchEvent(new Event(PREF_EVENT));
      },
    }),
    [preference, effectiveReduced]
  );

  return (
    <MotionContext.Provider value={contextValue}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionPreference(): MotionContextValue {
  return useContext(MotionContext);
}
