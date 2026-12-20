import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";
import type { Hue } from "../lib/hue";

export interface TileSpanProps {
  /** Columns spanned on the 12-column grid (capped by narrower grids). Default 2. */
  cols?: number;
  /** Rows spanned (72px each). Default 1. */
  rows?: number;
  /** Named grid area, used when the TileGrid has `areas` and is wide enough. */
  area?: string;
}

export interface TileProps extends TileSpanProps, Omit<HTMLAttributes<HTMLElement>, "title"> {
  hue?: Hue;
  /** Fill the tile with its hue instead of the tint wash. */
  solid?: boolean;
  /** Bottom-left label, Metro style. */
  label?: ReactNode;
  /** Icon shown before the label. */
  icon?: ReactNode;
  /** Link target. Makes the tile interactive (floods with its hue on hover). */
  href?: string;
  /** Force interactive styling without a link (e.g. with onClick). */
  interactive?: boolean;
  as?: ElementType;
}

export function spanStyle({ cols = 2, rows = 1, area }: TileSpanProps): CSSProperties {
  return { "--span": cols, "--rows": rows, ...(area ? { "--area": area } : {}) } as CSSProperties;
}

/**
 * A Metro tile. Tinted with its hue by default, with a 4px colored edge on the left.
 * `solid` fills it instead. Text and icons inside should use `text-hue-ink`, which
 * stays readable in both modes and switches to `text-hue-on` when the tile floods.
 */
export function Tile({
  hue = "ember",
  solid,
  label,
  icon,
  href,
  interactive,
  as,
  cols,
  rows,
  area,
  className,
  style,
  children,
  onClick,
  ...rest
}: TileProps) {
  const Comp: ElementType = as ?? (href ? "a" : "article");
  const isInteractive = Boolean(href || onClick || interactive);
  return (
    <Comp
      data-hue={hue}
      data-area={area ? "" : undefined}
      data-interactive={isInteractive && !href ? "" : undefined}
      href={href}
      onClick={onClick}
      className={cn(
        "group/tile relative flex min-w-0 flex-col overflow-hidden p-tile no-underline",
        solid ? "tile-solid" : "tile-tint seam-left",
        isInteractive && "cursor-pointer",
        className,
      )}
      style={{ ...spanStyle({ cols, rows, area }), ...style }}
      {...rest}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-1">{children}</div>
      {label != null && <TileLabel icon={icon}>{label}</TileLabel>}
    </Comp>
  );
}

export function TileLabel({ icon, children, className }: { icon?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <span className={cn("mt-2 inline-flex items-center gap-[7px] text-caption", className)}>
      {icon && <span className="text-hue-ink">{icon}</span>}
      {children}
    </span>
  );
}

/* Small typographic helpers for tile content. */
export function TileKicker({ className, ...p }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-small opacity-80", className)} {...p} />;
}
export function TileTitle({ className, ...p }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-title font-normal", className)} {...p} />;
}
export function TileValue({ className, ...p }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-[3rem] leading-none font-normal tracking-[-0.03em] tabular-nums", className)} {...p} />;
}
