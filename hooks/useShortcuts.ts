import { useEffect, useRef } from "react";
import { createShortcuts } from "@brickbay/bricks-js-shortcuts";
import type {
  KeyboardEventLike,
  ShortcutOptions,
  ShortcutTargetLike,
} from "@brickbay/bricks-js-shortcuts";

export interface ShortcutDefinition {
  combo: string;
  handler: (event: KeyboardEventLike) => void;
  preventDefault?: boolean;
  stopPropagation?: boolean;
  allowInInput?: boolean;
  scope?: string | null;
}

export interface UseShortcutsOptions {
  target?: ShortcutTargetLike | null;
  ignoreEditable?: boolean;
  enabled?: boolean;
}

/**
 * Register keyboard shortcuts through @brickbay/bricks-js-shortcuts.
 * Returns a cleanup that removes the bindings when the component unmounts or
 * the shortcuts array changes.
 */
export function useShortcuts(
  shortcuts: readonly ShortcutDefinition[],
  options: UseShortcutsOptions = {},
): void {
  const { target, ignoreEditable, enabled = true } = options;
  const shortcutsRef = useRef(shortcuts);
  shortcutsRef.current = shortcuts;

  const bindingsKey = shortcuts
    .map((shortcut) => `${shortcut.combo}:${shortcut.scope ?? ""}:${shortcut.preventDefault ?? ""}`)
    .join("|");

  useEffect(() => {
    if (!enabled) return;
    const api = createShortcuts({ target, ignoreEditable });
    const disposers = shortcutsRef.current.map((shortcut, index) =>
      api.register(
        shortcut.combo,
        (event) => {
          // Always call the latest handler for this slot.
          shortcutsRef.current[index]?.handler(event);
        },
        {
          preventDefault: shortcut.preventDefault,
          stopPropagation: shortcut.stopPropagation,
          allowInInput: shortcut.allowInInput,
          scope: shortcut.scope,
        },
      ),
    );
    return () => {
      for (const dispose of disposers) dispose();
      api.destroy();
    };
  }, [enabled, target, ignoreEditable, bindingsKey]);
}
