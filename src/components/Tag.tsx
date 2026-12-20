import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";
import type { Hue } from "../lib/hue";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  hue?: Hue;
  /** Outlined, muted (e.g. archived). */
  outline?: boolean;
}

export function Tag({ hue = "ember", outline, className, ...rest }: TagProps) {
  return (
    <span
      data-hue={outline ? undefined : hue}
      className={cn(
        "inline-block px-2.5 py-1 text-[12px] font-semibold",
        outline ? "border-[1.5px] border-muted px-[8.5px] py-[2.5px] text-muted" : "bg-hue text-hue-on",
        className,
      )}
      {...rest}
    />
  );
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  quiet?: boolean;
}

export function Badge({ quiet, className, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-grid h-6 min-w-6 place-items-center px-[7px] text-caption",
        quiet ? "bg-surface-2 font-semibold text-text" : "bg-accent-fill font-bold text-on-accent",
        className,
      )}
      {...rest}
    />
  );
}

export interface StatusProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "ok" | "warn" | "danger";
}

export function Status({ tone = "ok", className, children, ...rest }: StatusProps) {
  const dot = { ok: "bg-ok", warn: "bg-warn", danger: "bg-danger" }[tone];
  return (
    <span className={cn("inline-flex items-center gap-2 text-small", className)} {...rest}>
      <i aria-hidden className={cn("inline-block size-2", dot)} />
      {children}
    </span>
  );
}
