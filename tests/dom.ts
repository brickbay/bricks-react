// jsdom setup helper. Every test file imports this module first, before
// importing @testing-library/react.
import { JSDOM } from "jsdom";
import { afterEach } from "node:test";

const dom = new JSDOM("<!doctype html><html><head></head><body></body></html>", {
  url: "http://localhost/",
  pretendToBeVisual: true,
});

const { window } = dom;

function define(name: string, value: unknown): void {
  try {
    Object.defineProperty(globalThis, name, {
      value,
      configurable: true,
      writable: true,
    });
  } catch {
    // Some Node globals (for example navigator) are read-only; ignore those.
  }
}

define("window", window);
define("document", window.document);
define("navigator", window.navigator);
define("HTMLElement", window.HTMLElement);
define("HTMLButtonElement", window.HTMLButtonElement);
define("HTMLInputElement", window.HTMLInputElement);
define("HTMLDialogElement", window.HTMLDialogElement);
define("Element", window.Element);
define("SVGElement", window.SVGElement);
define("Node", window.Node);
define("Event", window.Event);
define("CustomEvent", window.CustomEvent);
define("KeyboardEvent", window.KeyboardEvent);
define("MouseEvent", window.MouseEvent);
define("MutationObserver", window.MutationObserver);
define("getComputedStyle", window.getComputedStyle.bind(window));
define("requestAnimationFrame", (callback: FrameRequestCallback): number =>
  window.setTimeout(() => callback(Date.now()), 16) as unknown as number,
);
define("cancelAnimationFrame", (handle: number): void => {
  window.clearTimeout(handle as unknown as number);
});

// jsdom does not implement HTMLDialogElement.showModal() (and its close()
// is a no-op in older releases). Provide the minimal polyfill the components
// rely on: open attribute toggling plus the native "close" event.
const dialogPrototype = window.HTMLDialogElement?.prototype as
  | (HTMLDialogElement & { open: boolean })
  | undefined;
if (dialogPrototype) {
  dialogPrototype.showModal = function showModal(this: HTMLDialogElement): void {
    this.open = true;
    this.setAttribute("open", "");
  };
  dialogPrototype.close = function close(this: HTMLDialogElement): void {
    this.open = false;
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
}

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// Register the RTL cleanup hook once for every test file that imports this
// module (node:test does not expose afterEach as a global).
const { cleanup } = await import("@testing-library/react");
afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});
