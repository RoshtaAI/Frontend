"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

// Post-MVP component: keep hidden/disabled in Navbar for MVP (Light Mode only).
const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Change theme"
        disabled
        className="inline-flex h-[var(--target-min,44px)] min-w-[var(--target-min,44px)] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-[length:var(--caption-size)] font-medium text-[var(--text-disabled)]"
      >
        ◐
      </button>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Change theme"
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-[var(--target-min,44px)] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-soft)] bg-[var(--bg-card)] px-3 text-[length:var(--caption-size)] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-selected)] hover:bg-[var(--nav-active-bg)] hover:text-[var(--nav-active-text)] active:scale-[0.98]"
    >
      <span aria-hidden="true">{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}