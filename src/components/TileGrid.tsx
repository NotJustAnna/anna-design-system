import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "../lib/cn";

export interface TileGridProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Optional named layout for wide containers (≥ 900px), one string per row, e.g.
   * ["h h h c c c", "h h h m m m"]. Tiles opt in with `area`. Narrower containers
   * fall back to each tile's `cols` / `rows` spans on a 6- or 4-column grid.
   */
  areas?: string[];
}

/** The Metro start-screen grid: 12 columns, 72px rows, 10px gaps. */
export function TileGrid({ areas, className, style, children, ...rest }: TileGridProps) {
  const areaStyle = areas ? ({ "--areas": areas.map((r) => `"${r}"`).join(" ") } as CSSProperties) : undefined;
  return (
    <div className="tile-grid-wrap">
      <div
        className={cn("tile-grid", className)}
        data-areas={areas ? "" : undefined}
        style={{ ...areaStyle, ...style }}
        {...rest}
      >
        {children}
      </div>
    </div>
  );
}
