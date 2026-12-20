import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";
import type { Hue } from "../lib/hue";
import { spanStyle, type TileSpanProps } from "./Tile";

export type MediaLayout = "left" | "right" | "top" | "bottom";

export interface MediaTileProps extends TileSpanProps, Omit<HTMLAttributes<HTMLElement>, "title"> {
  hue?: Hue;
  /** Where the image sits. Left/right images are square (1:1) at the tile's full height. */
  layout?: MediaLayout;
  /** Image URL. Use `media` instead to pass any element (picture, video, illustration). */
  src?: string;
  /** Alt text for `src`. Pass "" for a decorative image. */
  alt?: string;
  media?: ReactNode;
  href?: string;
  interactive?: boolean;
  as?: ElementType;
  /** Tighter padding for one-row tiles (notifications, people, list rows). */
  compact?: boolean;
}

/* The 4px seam sits where image meets content. */
const seam: Record<MediaLayout, string> = {
  left: "[box-shadow:var(--ds-seam)_0_0_0_var(--ds-hue)] mr-seam",
  right: "[box-shadow:calc(var(--ds-seam)*-1)_0_0_0_var(--ds-hue)] ml-seam",
  top: "[box-shadow:0_var(--ds-seam)_0_0_var(--ds-hue)] mb-seam",
  bottom: "[box-shadow:0_calc(var(--ds-seam)*-1)_0_0_var(--ds-hue)] mt-seam",
};
const direction: Record<MediaLayout, string> = {
  left: "flex-row",
  right: "flex-row-reverse",
  top: "flex-col",
  bottom: "flex-col-reverse",
};

/**
 * A tile that pairs a full-bleed image with content. The image always runs to the
 * tile's edges; the colored seam marks the boundary.
 */
export function MediaTile({
  hue = "ember",
  layout = "left",
  src,
  alt = "",
  media,
  href,
  interactive,
  as,
  compact,
  cols,
  rows,
  area,
  className,
  style,
  children,
  onClick,
  ...rest
}: MediaTileProps) {
  const Comp: ElementType = as ?? (href ? "a" : "article");
  const isInteractive = Boolean(href || onClick || interactive);
  const side = layout === "left" || layout === "right";
  return (
    <Comp
      data-hue={hue}
      data-area={area ? "" : undefined}
      data-interactive={isInteractive && !href ? "" : undefined}
      href={href}
      onClick={onClick}
      className={cn(
        "group/tile relative flex min-w-0 overflow-hidden no-underline tile-tint",
        direction[layout],
        isInteractive && "cursor-pointer",
        className,
      )}
      style={{ ...spanStyle({ cols, rows, area }), ...style }}
      {...rest}
    >
      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-surface-2 [&>img]:size-full [&>img]:object-cover",
          side ? "aspect-square h-full" : "min-h-0 flex-1",
          seam[layout],
        )}
      >
        {media ?? (src ? <img src={src} alt={alt} loading="lazy" /> : null)}
      </div>
      <div
        className={cn(
          "flex min-w-0 flex-col gap-1",
          side ? "flex-1" : "shrink-0",
          compact ? "justify-center px-4 py-2.5" : "p-tile",
        )}
      >
        {children}
      </div>
    </Comp>
  );
}
