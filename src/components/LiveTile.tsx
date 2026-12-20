import { useEffect, useState, type ReactNode } from "react";
import { cn } from "../lib/cn";
import type { Hue } from "../lib/hue";
import { spanStyle, type TileSpanProps } from "./Tile";

export interface LiveTileProps extends TileSpanProps {
  hue?: Hue;
  solid?: boolean;
  /** The faces the tile cycles through, sliding up like Metro's live tiles. */
  faces: ReactNode[];
  /** Milliseconds per face. Default 3800. */
  interval?: number;
  /** Faces that are full-bleed images (no padding, no seam), by index. */
  mediaFaces?: number[];
  className?: string;
  "aria-label"?: string;
}

/** A tile that cycles through faces. Pauses on hover and respects reduced motion. */
export function LiveTile({
  hue = "ember",
  solid,
  faces,
  interval = 3800,
  mediaFaces = [],
  cols,
  rows,
  area,
  className,
  ...rest
}: LiveTileProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || faces.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % faces.length), interval);
    return () => window.clearInterval(id);
  }, [paused, faces.length, interval]);

  return (
    <article
      data-hue={hue}
      data-area={area ? "" : undefined}
      aria-live="off"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={cn("relative min-w-0 overflow-hidden", solid ? "tile-solid" : "tile-tint", className)}
      style={spanStyle({ cols, rows, area })}
      {...rest}
    >
      <div
        className="h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateY(${-100 * index}%)` }}
      >
        {faces.map((face, i) => {
          const isMedia = mediaFaces.includes(i);
          return (
            <div
              key={i}
              aria-hidden={i !== index}
              className={cn(
                "relative flex h-full flex-col gap-1",
                isMedia ? "[&>img]:size-full [&>img]:object-cover" : cn("p-tile", !solid && "seam-left"),
              )}
            >
              {face}
            </div>
          );
        })}
      </div>
    </article>
  );
}
