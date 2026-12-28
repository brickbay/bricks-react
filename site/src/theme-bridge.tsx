import { useEffect } from "react";
import type { ReactElement } from "react";
import { useTheme } from "../../hooks/index.ts";
import { syncThemeToggle, THEME_STORAGE_KEY, type ThemePreference } from "./theme.ts";

const TOGGLE_EVENT = "bb-docs-theme-toggle";
const SET_EVENT = "bb-docs-theme-set";

/**
 * Mounts the real `useTheme` hook from hooks/index.ts (backed by
 * @brickbay/bricks-js-theme) for the docs shell. It applies data-bb-theme on
 * <html>, persists the preference in localStorage under "bb-docs-theme", and
 * follows the OS preference while the preference is "system".
 *
 * The static top bar button and the Theming page cannot call the hook directly,
 * so they dispatch window events that this bridge forwards to toggle()/set().
 */
export function ThemeBridge(): ReactElement | null {
  const { preference, resolved, set, toggle } = useTheme({ storageKey: THEME_STORAGE_KEY });

  useEffect(() => {
    syncThemeToggle(resolved);
  }, [preference, resolved]);

  useEffect(() => {
    const onToggle = () => toggle();
    const onSet = (event: Event) => {
      const detail = (event as CustomEvent<ThemePreference>).detail;
      if (detail === "light" || detail === "dark" || detail === "system") set(detail);
    };
    window.addEventListener(TOGGLE_EVENT, onToggle);
    window.addEventListener(SET_EVENT, onSet);
    return () => {
      window.removeEventListener(TOGGLE_EVENT, onToggle);
      window.removeEventListener(SET_EVENT, onSet);
    };
  }, [toggle, set]);

  return null;
}
