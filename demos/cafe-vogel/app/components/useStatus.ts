"use client";
import { useSyncExternalStore } from "react";
import { statusAt, type Status } from "../data/hours";

const subscribe = (notify: () => void) => {
  const timer = window.setInterval(notify, 30_000);
  document.addEventListener("visibilitychange", notify);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", notify);
  };
};

// Unknown while the page is a static file; worked out in the visitor's browser, in Zurich time.
export function useStatus(): Status | null {
  const key = useSyncExternalStore(subscribe, () => JSON.stringify(statusAt()), () => "");
  return key ? JSON.parse(key) : null;
}
