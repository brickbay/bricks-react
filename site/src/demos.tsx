import type { Demo, Family } from "./types.ts";
import { DATA_DEMOS } from "./demos/data.tsx";
import { FEEDBACK_DEMOS } from "./demos/feedback.tsx";
import { FORMS_DEMOS } from "./demos/forms.tsx";
import { NAVIGATION_DEMOS } from "./demos/navigation.tsx";
import { OVERLAY_DEMOS } from "./demos/overlay.tsx";
import { PRIMITIVES_DEMOS } from "./demos/primitives.tsx";

/** All 36 components, ordered by family. */
export const DEMOS: readonly Demo[] = [
  ...PRIMITIVES_DEMOS,
  ...FORMS_DEMOS,
  ...NAVIGATION_DEMOS,
  ...FEEDBACK_DEMOS,
  ...OVERLAY_DEMOS,
  ...DATA_DEMOS,
];

export const DEMO_BY_ID: ReadonlyMap<string, Demo> = new Map(
  DEMOS.map((demo) => [demo.id, demo]),
);

export function demosInFamily(family: Family): Demo[] {
  return DEMOS.filter((demo) => demo.family === family);
}
