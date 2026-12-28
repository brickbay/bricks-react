import { useCallback, useSyncExternalStore } from "react";
import type { Store } from "@brickbay/bricks-js-store";

/**
 * Subscribe a component to a @brickbay/bricks-js-store Store.
 * Returns the current stored value and re-renders on every change.
 */
export function useStore<T>(store: Store<T>): T {
  const subscribe = useCallback(
    (onStoreChange: () => void) => store.subscribe(() => onStoreChange()),
    [store],
  );
  const getSnapshot = useCallback(() => store.get(), [store]);
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
