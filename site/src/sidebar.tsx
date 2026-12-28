import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import { DEMOS } from "./demos.tsx";
import type { Demo } from "./types.ts";
import { FAMILIES } from "./types.ts";
import type { Route } from "./router.ts";

export interface SidebarProps {
  route: Route;
}

function matches(demo: Demo, query: string): boolean {
  if (query === "") return true;
  return (
    demo.title.toLowerCase().includes(query) ||
    demo.id.includes(query) ||
    demo.description.toLowerCase().includes(query)
  );
}

function closeMobileSidebar(): void {
  document.getElementById("docs-shell")?.classList.remove("is-sidebar-open");
  document.getElementById("menu-toggle")?.setAttribute("aria-expanded", "false");
}

export function Sidebar({ route }: SidebarProps): ReactElement {
  const [query, setQuery] = useState("");

  // The search input lives in the static docs shell markup.
  useEffect(() => {
    const input = document.getElementById("sidebar-search");
    if (!(input instanceof HTMLInputElement)) return;
    const onInput = () => setQuery(input.value);
    input.addEventListener("input", onInput);
    return () => input.removeEventListener("input", onInput);
  }, []);

  const needle = query.trim().toLowerCase();
  const activeComponent = route.name === "component" ? route.brick : null;
  const guides = [
    { hash: "#/getting-started", label: "Getting started", active: route.name === "getting-started" },
    { hash: "#/theming", label: "Theming & skins", active: route.name === "theming" },
  ].filter((guide) => needle === "" || guide.label.toLowerCase().includes(needle));

  const groups = FAMILIES.map((family) => ({
    family,
    demos: DEMOS.filter((demo) => demo.family === family.id && matches(demo, needle)),
  })).filter((group) => group.demos.length > 0);

  const noResults = guides.length === 0 && groups.length === 0;

  return (
    <div onClick={closeMobileSidebar}>
      {guides.length > 0 ? (
        <div className="sidebar__group">
          <p className="sidebar__group-title">Guides</p>
          <ul className="sidebar__list">
            {guides.map((guide) => (
              <li key={guide.hash}>
                <a
                  className="sidebar__section-link"
                  href={guide.hash}
                  aria-current={guide.active ? "page" : undefined}
                >
                  {guide.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {groups.map(({ family, demos }) => (
        <div className="sidebar__group" key={family.id}>
          <p className="sidebar__group-title">{family.title}</p>
          <ul className="sidebar__list">
            {demos.map((demo) => (
              <li key={demo.id}>
                <a
                  className="sidebar__link"
                  href={`#/components/${demo.id}`}
                  aria-current={activeComponent === demo.id ? "page" : undefined}
                >
                  <span>{demo.title}</span>
                  <code>{demo.id}</code>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {noResults ? (
        <p className="sidebar__empty" role="status">
          No components match “{query.trim()}”.
        </p>
      ) : null}
    </div>
  );
}
