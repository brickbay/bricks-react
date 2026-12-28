import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { createTheme } from "@brickbay/bricks-js-theme";
import type {
  ResolvedTheme,
  ThemeController,
  ThemeOptions,
  ThemePreference,
  ThemeState,
} from "@brickbay/bricks-js-theme";

export type UseThemeOptions = ThemeOptions;

export interface UseThemeResult {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  set: (preference: ThemePreference) => void;
  toggle: () => void;
}

/**
 * Theme hook over @brickbay/bricks-js-theme. Creates a theme controller
 * (data-bb-theme attribute + optional storage/matchMedia injection), wires
 * it to React state, and destroys it on unmount.
 */
export function useTheme(options: UseThemeOptions = {}): UseThemeResult {
  const { storageKey, storage, root, matchMedia } = options;

  const controller = useMemo(
    () => createTheme({ storageKey, storage, root, matchMedia }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [storageKey, storage, root, matchMedia],
  );

  const stateRef = useRef<ThemeState>(controller.get());
  stateRef.current = controller.get();

  const subscribe = useCallback(
    (onStoreChange: () => void) =>
      controller.subscribe((next: ThemeState) => {
        stateRef.current = next;
        onStoreChange();
      }),
    [controller],
  );
  const getSnapshot = useCallback(() => {
    const current = controller.get();
    const previous = stateRef.current;
    if (
      previous.preference === current.preference &&
      previous.resolved === current.resolved
    ) {
      return previous;
    }
    stateRef.current = current;
    return current;
  }, [controller]);
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    const active: ThemeController = controller;
    return () => active.destroy();
  }, [controller]);

  const set = useCallback(
    (preference: ThemePreference) => controller.set(preference),
    [controller],
  );
  const toggle = useCallback(() => controller.toggle(), [controller]);

  return { preference: state.preference, resolved: state.resolved, set, toggle };
}
