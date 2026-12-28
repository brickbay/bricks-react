import type { ReactElement, ReactNode } from "react";

export type TableRow = Record<string, unknown>;

export interface TableColumn {
  key: string;
  label: string;
  numeric?: boolean;
  render?: (value: unknown, row: TableRow) => ReactNode;
}

export interface TableProps {
  caption?: string;
  columns: TableColumn[];
  rows: TableRow[];
  empty?: string;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Table({
  caption,
  columns,
  rows,
  empty = "No data",
  className = "",
}: TableProps): ReactElement {
  if (!Array.isArray(columns) || columns.length === 0) {
    throw new TypeError("table: columns must be a non-empty array");
  }
  for (const column of columns) {
    if (!column || typeof column.key !== "string" || typeof column.label !== "string") {
      throw new TypeError("table: each column needs string key and label properties");
    }
  }
  if (!Array.isArray(rows)) {
    throw new TypeError("table: rows must be an array");
  }
  if (typeof empty !== "string") {
    throw new TypeError("table: empty must be a string");
  }
  return (
    <div
      className={cx("bb-table-wrap", className)}
      role="region"
      tabIndex={0}
      aria-label={caption || "Table"}
    >
      <table className="bb-table">
        {caption ? <caption className="bb-table__caption">{caption}</caption> : null}
        <thead className="bb-table__head">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cx("bb-table__cell", column.numeric && "bb-table__cell--numeric")}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bb-table__body">
          {rows.length ? (
            rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="bb-table__row">
                {columns.map((column) => {
                  const value = row?.[column.key];
                  return (
                    <td
                      key={column.key}
                      className={cx("bb-table__cell", column.numeric && "bb-table__cell--numeric")}
                    >
                      {typeof column.render === "function"
                        ? column.render(value, row)
                        : String(value ?? "")}
                    </td>
                  );
                })}
              </tr>
            ))
          ) : (
            <tr className="bb-table__row">
              <td className="bb-table__empty" colSpan={columns.length}>
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
