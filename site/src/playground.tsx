import { useMemo, useState } from "react";
import type { ReactElement } from "react";
import { CodeBlock } from "./code-block.tsx";
import type { Control, Demo, ItemValue, PropRow, Values } from "./types.ts";
import { bool, list, num, str } from "./values.ts";

function ControlField({
  control,
  values,
  onChange,
}: {
  control: Control;
  values: Values;
  onChange: (prop: string, value: Values[string]) => void;
}): ReactElement {
  if (control.kind === "boolean") {
    return (
      <label className="pg-check">
        <input
          type="checkbox"
          checked={bool(values, control.prop)}
          onChange={(event) => onChange(control.prop, event.target.checked)}
        />
        <span>{control.label}</span>
      </label>
    );
  }

  if (control.kind === "select") {
    return (
      <label className="pg-field">
        <span className="pg-field__label">{control.prop}</span>
        <select
          className="pg-select"
          value={str(values, control.prop)}
          onChange={(event) => onChange(control.prop, event.target.value)}
        >
          {control.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (control.kind === "number") {
    const current = num(values, control.prop, 0);
    return (
      <label className="pg-field">
        <span className="pg-field__label">{control.prop}</span>
        <input
          className="pg-input"
          type="number"
          value={current}
          min={control.min}
          max={control.max}
          step={control.step ?? 1}
          onChange={(event) => {
            const next = Number(event.target.value);
            if (!Number.isFinite(next)) return;
            let clamped = next;
            if (control.min !== undefined) clamped = Math.max(control.min, clamped);
            if (control.max !== undefined) clamped = Math.min(control.max, clamped);
            onChange(control.prop, clamped);
          }}
        />
      </label>
    );
  }

  if (control.kind === "items") {
    const items = list(values, control.prop);
    const min = control.min ?? 0;
    const max = control.max ?? 8;
    const updateItem = (index: number, field: string, value: string | boolean) => {
      const next = items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      );
      onChange(control.prop, next);
    };
    return (
      <div className="pg-field pg-field--wide">
        <span className="pg-field__label">
          {control.prop}
          <small>{control.label}</small>
        </span>
        <div className="pg-items">
          {items.map((item, index) => (
            <div className="pg-item" key={index}>
              {control.fields.map((field) => {
                if (field.kind === "boolean") {
                  return (
                    <label className="pg-check" key={field.prop}>
                      <input
                        type="checkbox"
                        checked={item[field.prop] === true}
                        onChange={(event) => updateItem(index, field.prop, event.target.checked)}
                      />
                      <span>{field.label}</span>
                    </label>
                  );
                }
                if (field.kind === "select") {
                  return (
                    <label className="pg-field" key={field.prop}>
                      <span className="pg-field__label">{field.label}</span>
                      <select
                        className="pg-select"
                        value={typeof item[field.prop] === "string" ? (item[field.prop] as string) : ""}
                        onChange={(event) => updateItem(index, field.prop, event.target.value)}
                      >
                        {(field.options ?? []).map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  );
                }
                return (
                  <label className="pg-field" key={field.prop}>
                    <span className="pg-field__label">{field.label}</span>
                    <input
                      className="pg-input"
                      type="text"
                      value={typeof item[field.prop] === "string" ? (item[field.prop] as string) : ""}
                      onChange={(event) => updateItem(index, field.prop, event.target.value)}
                    />
                  </label>
                );
              })}
              <button
                type="button"
                className="pg-item__remove"
                disabled={items.length <= min}
                onClick={() =>
                  onChange(
                    control.prop,
                    items.filter((_, itemIndex) => itemIndex !== index),
                  )
                }
                aria-label={`Remove ${control.itemLabel ?? "item"} ${index + 1}`}
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            className="pg-add"
            disabled={items.length >= max}
            onClick={() => onChange(control.prop, [...items, control.create() as ItemValue])}
          >
            + {control.addLabel ?? "Add item"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <label className="pg-field">
      <span className="pg-field__label">{control.prop}</span>
      <input
        className="pg-input"
        type="text"
        placeholder={control.placeholder}
        value={str(values, control.prop)}
        onChange={(event) => onChange(control.prop, event.target.value)}
      />
    </label>
  );
}

export interface PlaygroundProps {
  demo: Demo;
}

/**
 * Live preview + playground controls + generated code. Remounted per demo
 * (key={demo.id}) so values never leak between components.
 */
export function Playground({ demo }: PlaygroundProps): ReactElement {
  const [values, setValues] = useState<Values>(() => ({ ...demo.defaults }));
  const Demo = demo.component;

  const onChange = (prop: string, value: Values[string]) => {
    setValues((previous) => ({ ...previous, [prop]: value }));
  };

  const code = useMemo(() => demo.code(values), [demo, values]);
  const remountKey = demo.remountOnChange ? JSON.stringify(values) : undefined;

  return (
    <>
      <section className="docs-section" id="preview" aria-labelledby="preview-title">
        <h2 className="docs-section__title" id="preview-title">
          Preview
        </h2>
        <div className="preview">
          <span className="preview__label">live</span>
          <div className="preview-stage bb-base">
            <Demo values={values} key={remountKey} />
          </div>
        </div>
      </section>

      <section className="docs-section" id="playground" aria-labelledby="playground-title">
        <h2 className="docs-section__title" id="playground-title">
          Playground
        </h2>
        <p className="docs-section__hint">
          {demo.controls.length > 0
            ? "Change a control to update the live preview and the JSX snippet below."
            : "This component has no configurable props; the snippet shows its default usage."}
        </p>
        <div className="playground">
          <div className="playground__head">
            <p className="playground__title">Props</p>
            <button
              type="button"
              className="playground__reset"
              onClick={() => setValues({ ...demo.defaults })}
            >
              Reset
            </button>
          </div>
          <div className="playground__body">
            {demo.controls.map((control) => (
              <ControlField
                key={`${control.prop}-${control.kind}`}
                control={control}
                values={values}
                onChange={onChange}
              />
            ))}
          </div>
        </div>
        {demo.note ? <p className="docs-section__hint">{demo.note}</p> : null}
      </section>

      <section className="docs-section" id="code" aria-labelledby="code-title">
        <h2 className="docs-section__title" id="code-title">
          Code
        </h2>
        <CodeBlock code={code} language="tsx" />
      </section>

      <section className="docs-section" id="props" aria-labelledby="props-title">
        <h2 className="docs-section__title" id="props-title">
          Props
        </h2>
        <PropsTable rows={demo.props} />
      </section>
    </>
  );
}

export function PropsTable({ rows }: { rows: readonly PropRow[] }): ReactElement {
  return (
    <div className="props-table-wrap">
      <table className="props-table">
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>
                <code>{row.name}</code>
              </td>
              <td>
                <code>{row.type}</code>
              </td>
              <td>{row.default ? <code>{row.default}</code> : "—"}</td>
              <td>{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
