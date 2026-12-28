import { useEffect } from "react";
import type { ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { DEMO_BY_ID } from "./demos.tsx";
import { ComponentPage, NotFoundPage } from "./pages/component.tsx";
import { GettingStartedPage } from "./pages/getting-started.tsx";
import { ThemingPage } from "./pages/theming.tsx";
import { parseHash, routeHash, useHash, useRoute } from "./router.ts";
import { Sidebar } from "./sidebar.tsx";
import { initThemeControls } from "./theme.ts";
import { ThemeBridge } from "./theme-bridge.tsx";

function titleForHash(hash: string): string {
  const route = parseHash(hash);
  switch (route.name) {
    case "component": {
      const demo = DEMO_BY_ID.get(route.brick);
      return demo ? demo.title : "Not found";
    }
    case "getting-started":
      return "Getting started";
    case "theming":
      return "Theming";
    default:
      return "Not found";
  }
}

function DocsApp(): ReactElement {
  const hash = useHash();
  const route = parseHash(hash);

  useEffect(() => {
    const title = titleForHash(hash);
    document.title = `${title} · bricks-react docs`;
    const crumb = document.getElementById("topbar-crumb");
    if (crumb) crumb.textContent = title;
    window.scrollTo(0, 0);
  }, [hash]);

  let page: ReactElement;
  switch (route.name) {
    case "component": {
      const demo = DEMO_BY_ID.get(route.brick);
      page = demo ? <ComponentPage demo={demo} /> : <NotFoundPage path={routeHash(route)} />;
      break;
    }
    case "getting-started":
      page = <GettingStartedPage />;
      break;
    case "theming":
      page = <ThemingPage />;
      break;
    default:
      page = <NotFoundPage path={routeHash(route)} />;
  }

  return (
    <>
      <ThemeBridge />
      {page}
    </>
  );
}

function SidebarApp(): ReactElement {
  const route = useRoute();
  return <Sidebar route={route} />;
}

function wireMobileNav(): void {
  const toggle = document.getElementById("menu-toggle");
  const shell = document.getElementById("docs-shell");
  if (!toggle || !shell) return;

  const setOpen = (open: boolean) => {
    shell.classList.toggle("is-sidebar-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };

  toggle.addEventListener("click", () => {
    setOpen(!shell.classList.contains("is-sidebar-open"));
  });
  // Clicking the backdrop (the shell itself) closes the sidebar.
  shell.addEventListener("click", (event) => {
    if (event.target === shell) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && shell.classList.contains("is-sidebar-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.addEventListener("hashchange", () => setOpen(false));
}

function main(): void {
  initThemeControls();
  wireMobileNav();

  const root = document.getElementById("docs-root");
  if (root) createRoot(root).render(<DocsApp />);

  const nav = document.getElementById("sidebar-nav");
  if (nav) createRoot(nav).render(<SidebarApp />);
}

main();
