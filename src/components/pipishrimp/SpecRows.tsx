import type { ReactNode } from "react";

/**
 * Numbered rows separated by hairlines. Used wherever the old design had a grid
 * of cards, so a list of any length reads as one document instead of a wall of
 * boxes with an orphan in the last row.
 */
export function SpecRows({
  items,
  start = 1,
}: {
  items: { title: string; description: ReactNode }[];
  start?: number;
}) {
  return (
    <div className="ps-rows">
      {items.map((item, i) => (
        <div className="ps-row" key={item.title}>
          <span className="ps-row-index">
            {String(start + i).padStart(2, "0")}
          </span>
          <h3 className="ps-row-title">{item.title}</h3>
          <p className="ps-row-body">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
