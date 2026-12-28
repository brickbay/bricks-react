// Skin (data-bb-skin) + light/dark (data-bb-theme) plumbing for the docs shell.
//
// - Skins are pure CSS: data-bb-skin on <html> selects a :root[data-bb-skin]
//   token block from bricks-css/themes/*.css, persisted in localStorage.
// - Light/dark is owned by the real `useTheme` hook from hooks/index.ts (see
//   theme-bridge.tsx): it applies data-bb-theme and persists the preference
//   under "bb-docs-theme". The static top bar button and the Theming page send
//   requests through window events, which the bridge forwards to the hook.

export const SKINS = ["bricks", "shadcn", "material", "bootstrap"] as const;
export type Skin = (typeof SKINS)[number];

export type ThemeMode = "light" | "dark";
export type ThemePreference = ThemeMode | "system";

const SKIN_KEY = "bb-docs-skin";
export const THEME_STORAGE_KEY = "bb-docs-theme";
const CHANGE_EVENT = "bb-docs-theme-change";
const TOGGLE_EVENT = "bb-docs-theme-toggle";
const SET_EVENT = "bb-docs-theme-set";

function isSkin(value: unknown): value is Skin {
  return typeof value === "string" && (SKINS as readonly string[]).includes(value);
}

function storageSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // storage unavailable (private mode / blocked): state still applies for this page view
  }
}

function emit(): void {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function getSkin(): Skin {
  const attr = document.documentElement.getAttribute("data-bb-skin");
  return isSkin(attr) ? attr : "bricks";
}

export function setSkin(skin: Skin): void {
  document.documentElement.setAttribute("data-bb-skin", skin);
  storageSet(SKIN_KEY, skin);
  emit();
}

export function systemTheme(): ThemeMode {
  return typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/** The resolved theme: explicit data-bb-theme when set, otherwise the OS preference. */
export function getTheme(): ThemeMode {
  const attr = document.documentElement.getAttribute("data-bb-theme");
  if (attr === "light" || attr === "dark") return attr;
  return systemTheme();
}

/** Ask the mounted useTheme bridge to switch to light, dark, or system. */
export function requestTheme(preference: ThemePreference): void {
  window.dispatchEvent(new CustomEvent<ThemePreference>(SET_EVENT, { detail: preference }));
}

/** Ask the mounted useTheme bridge to toggle light/dark. */
export function requestToggleTheme(): void {
  window.dispatchEvent(new Event(TOGGLE_EVENT));
}

export function subscribeTheme(listener: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, listener);
  if (typeof window.matchMedia === "function") {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener?.("change", listener);
    return () => {
      window.removeEventListener(CHANGE_EVENT, listener);
      media.removeEventListener?.("change", listener);
    };
  }
  return () => window.removeEventListener(CHANGE_EVENT, listener);
}

/** Wire the static top bar skin select + light/dark toggle button. */
export function initThemeControls(): void {
  const skinSelect = document.getElementById("skin-select");
  if (skinSelect instanceof HTMLSelectElement) {
    skinSelect.value = getSkin();
    skinSelect.addEventListener("change", () => {
      const value = skinSelect.value;
      if (isSkin(value)) setSkin(value);
    });
  }

  const toggle = document.getElementById("theme-toggle");
  toggle?.addEventListener("click", () => requestToggleTheme());

  subscribeTheme(() => {
    if (skinSelect instanceof HTMLSelectElement) skinSelect.value = getSkin();
  });
}

/** Update the static top bar toggle label/state from the resolved theme. */
export function syncThemeToggle(resolved: ThemeMode): void {
  const label = document.getElementById("theme-toggle-label");
  if (label) label.textContent = resolved === "dark" ? "Dark" : "Light";
  const button = document.getElementById("theme-toggle");
  if (button) {
    button.setAttribute("aria-pressed", resolved === "dark" ? "true" : "false");
    button.title = `Theme: ${resolved} (data-bb-theme) — click to switch`;
  }
  const select = document.getElementById("skin-select");
  if (select instanceof HTMLSelectElement) select.value = getSkin();
  emit();
}
