import { useCallback, useMemo, useRef, useSyncExternalStore } from "react";
import { createAnnouncer } from "@brickbay/bricks-js-announcer";
import type { AnnouncerState, AnnouncePoliteness } from "@brickbay/bricks-js-announcer";

export interface AnnouncerRegionProps {
  className: string;
  "aria-live": AnnouncePoliteness;
  "aria-atomic": "true";
  "data-bb-announcer": string;
}

export interface UseAnnouncerResult {
  state: AnnouncerState;
  announce: (message: string, options?: { politeness?: AnnouncePoliteness }) => void;
  clear: (politeness?: AnnouncePoliteness) => void;
  regionProps: (politeness?: AnnouncePoliteness) => AnnouncerRegionProps;
}

export function useAnnouncer(): UseAnnouncerResult {
  const controller = useMemo(() => createAnnouncer(), []);
  const stateRef = useRef<AnnouncerState>(controller.current());

  const subscribe = useCallback(
    (onStoreChange: () => void) =>
      controller.subscribe((next: AnnouncerState) => {
        stateRef.current = next;
        onStoreChange();
      }),
    [controller],
  );
  const getSnapshot = useCallback(() => stateRef.current, []);
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const announce = useCallback(
    (message: string, announceOptions?: { politeness?: AnnouncePoliteness }) =>
      controller.announce(message, announceOptions),
    [controller],
  );
  const clear = useCallback(
    (politeness?: AnnouncePoliteness) => controller.clear(politeness),
    [controller],
  );

  const regionProps = useCallback(
    (politeness: AnnouncePoliteness = "polite"): AnnouncerRegionProps => ({
      className: "bb-visually-hidden",
      "aria-live": politeness,
      "aria-atomic": "true",
      "data-bb-announcer": politeness,
    }),
    [],
  );

  return { state, announce, clear, regionProps };
}
