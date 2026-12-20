import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";
import type { Hue } from "../lib/hue";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Full name; initials are derived from it. */
  name: string;
  src?: string;
  hue?: Hue;
  size?: number;
}

/** Square avatar: a photo, or initials on a hue fill. */
export function Avatar({ name, src, hue = "verdigris", size = 40, className, style, ...rest }: AvatarProps) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
  return (
    <span
      data-hue={hue}
      role="img"
      aria-label={name}
      className={cn("inline-grid shrink-0 place-items-center overflow-hidden bg-hue text-hue-on", className)}
      style={{ width: size, height: size, fontSize: size * 0.38, ...style }}
      {...rest}
    >
      {src ? <img src={src} alt="" className="size-full object-cover" /> : initials}
    </span>
  );
}
