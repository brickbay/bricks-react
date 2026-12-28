import "../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { act, renderHook } from "@testing-library/react";
import { createStore } from "@brickbay/bricks-js-store";
import { createForm } from "@brickbay/bricks-js-form-state";
import type { ThemeRootLike } from "@brickbay/bricks-js-theme";
import type { KeyboardEventLike } from "@brickbay/bricks-js-shortcuts";
import type { WebSocketLike } from "@brickbay/bricks-js-websocket";
import { useStore } from "./useStore.ts";
import { useForm } from "./useForm.ts";
import { useTheme } from "./useTheme.ts";
import { useAnnouncer } from "./useAnnouncer.ts";
import { useFocusTrap } from "./useFocusTrap.ts";
import { useShortcuts } from "./useShortcuts.ts";
import { useWebSocket } from "./useWebSocket.ts";

test("useStore subscribes to a bricks-js store and re-renders on updates", () => {
  const store = createStore({ initial: { count: 0 } });
  const { result } = renderHook(() => useStore(store));
  assert.deepEqual(result.current, { count: 0 });
  act(() => {
    store.update((current) => ({ count: current.count + 1 }));
  });
  assert.deepEqual(result.current, { count: 1 });
});

test("useForm returns the latest form snapshot", () => {
  const form = createForm({ initial: { name: "" } });
  const { result } = renderHook(() => useForm(form));
  assert.equal(result.current.values.name, "");
  act(() => {
    form.setValue("name", "Ada");
  });
  assert.equal(result.current.values.name, "Ada");
  assert.equal(result.current.dirty, true);
});

test("useTheme reports preference/resolved and updates through set/toggle", () => {
  const attributes = new Map<string, string>();
  const root: ThemeRootLike = {
    setAttribute: (name, value) => {
      attributes.set(name, value);
    },
    removeAttribute: (name) => {
      attributes.delete(name);
    },
    getAttribute: (name) => attributes.get(name) ?? null,
  };
  const { result, unmount } = renderHook(() =>
    useTheme({ root, storage: null, matchMedia: null }),
  );
  assert.equal(result.current.resolved, "light");
  act(() => result.current.set("dark"));
  assert.equal(result.current.preference, "dark");
  assert.equal(result.current.resolved, "dark");
  assert.equal(attributes.get("data-bb-theme"), "dark");
  act(() => result.current.toggle());
  assert.equal(result.current.preference, "light");
  unmount();
});

test("useAnnouncer exposes state, announce, clear and region props", () => {
  const { result } = renderHook(() => useAnnouncer());
  assert.equal(result.current.state.polite, "");
  act(() => result.current.announce("Saved"));
  assert.equal(result.current.state.polite, "Saved");
  act(() => result.current.announce("Error", { politeness: "assertive" }));
  assert.equal(result.current.state.assertive, "Error");
  act(() => result.current.clear("polite"));
  assert.equal(result.current.state.polite, "");
  const polite = result.current.regionProps();
  assert.equal(polite["aria-live"], "polite");
  assert.equal(polite["aria-atomic"], "true");
  const assertive = result.current.regionProps("assertive");
  assert.equal(assertive["aria-live"], "assertive");
});

test("useShortcuts registers bindings on the target and disposes them on unmount", () => {
  const listeners: Array<(event: KeyboardEventLike) => void> = [];
  const target = {
    addEventListener: (_type: string, listener: (event: KeyboardEventLike) => void): void => {
      listeners.push(listener);
    },
    removeEventListener: (): void => {},
  };
  let calls = 0;
  const { unmount } = renderHook(() =>
    useShortcuts([{ combo: "mod+k", handler: () => { calls += 1; } }], { target }),
  );
  assert.equal(listeners.length, 1);
  let prevented = 0;
  listeners[0]!({
    key: "k",
    ctrlKey: true,
    metaKey: false,
    altKey: false,
    shiftKey: false,
    target: null,
    preventDefault: () => { prevented += 1; },
  });
  assert.equal(calls, 1);
  assert.equal(prevented, 1);
  unmount();
});

test("useFocusTrap activates on the container and forwards Escape", () => {
  let escapes = 0;
  const container = document.createElement("div");
  const button = document.createElement("button");
  button.textContent = "Inside";
  container.append(button);
  document.body.append(container);
  const ref = { current: container };
  const { unmount } = renderHook(() =>
    useFocusTrap(ref, { onEscape: () => { escapes += 1; } }),
  );
  assert.equal(document.activeElement, button);
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  assert.equal(escapes, 1);
  unmount();
  container.remove();
});

test("useWebSocket connects, tracks status and sends data", () => {
  const sent: string[] = [];
  let closed = 0;
  const fake: WebSocketLike = {
    readyState: 1,
    send: (data: string) => {
      sent.push(data);
    },
    close: () => {
      closed += 1;
    },
    onopen: null,
    onmessage: null,
    onclose: null,
    onerror: null,
  };
  const { result, unmount } = renderHook(() =>
    useWebSocket("wss://example.test/socket", { create: () => fake }),
  );
  assert.equal(result.current.status, "connecting");
  assert.equal(result.current.connected, false);
  act(() => {
    fake.onopen?.({});
  });
  assert.equal(result.current.status, "open");
  assert.equal(result.current.connected, true);
  let ok = false;
  act(() => {
    ok = result.current.send("hello");
  });
  assert.equal(ok, true);
  assert.deepEqual(sent, ["hello"]);
  unmount();
  assert.equal(closed, 1);
});
