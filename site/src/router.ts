import { useSyncExternalStore } from "react";

export type Route =
  | { name: "component"; brick: string }
  | { name: "getting-started" }
  | { name: "theming" }
  | { name: "not-found"; path: string };

export const DEFAULT_BRICK = "button";

/** Parse a location.hash into a route. Empty hash falls back to the button page. */
export function parseHash(hash: string): Route {
  const path = hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  if (path === "" || path === "components" || path === "components/") {
    return { name: "component", brick: DEFAULT_BRICK };
  }
  if (path === "getting-started") return { name: "getting-started" };
  if (path === "theming") return { name: "theming" };
  const match = /^components\/([a-z0-9-]+)$/.exec(path);
  if (match?.[1]) return { name: "component", brick: match[1] };
  return { name: "not-found", path };
}

export function routeHash(route: Route): string {
  switch (route.name) {
    case "component":
      return `#/components/${route.brick}`;
    case "getting-started":
      return "#/getting-started";
    case "theming":
      return "#/theming";
    default:
      return `#/${route.path}`;
  }
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getSnapshot(): string {
  return window.location.hash;
}

export function useHash(): string {
  return useSyncExternalStore(subscribe, getSnapshot, () => "");
}

export function useRoute(): Route {
  return parseHash(useHash());
}

/** Navigate to a hash route (browser back/forward still works through hashchange). */
export function navigate(hash: string): void {
  if (window.location.hash === hash) return;
  window.location.hash = hash;
}
