import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

export interface CodeBlockProps {
  code: string;
  language?: string;
  /** Hide the header bar (used for inline install snippets). */
  bare?: boolean;
}

export function CodeBlock({ code, language = "tsx", bare = false }: CodeBlockProps): ReactElement {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = useCallback(() => {
    void copyText(code).then((ok) => {
      if (!ok) return;
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1400);
    });
  }, [code]);

  const pre = (
    <pre tabIndex={0}>
      <code className={`language-${language}`}>{code}</code>
    </pre>
  );

  if (bare) return pre;

  return (
    <div className="code">
      <div className="code__bar">
        <span className="code__lang">{language}</span>
        <button
          type="button"
          className="code__copy"
          data-copied={copied ? "true" : undefined}
          onClick={handleCopy}
          aria-label="Copy code"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      {pre}
    </div>
  );
}
