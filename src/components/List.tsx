import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";
import type { Hue } from "../lib/hue";
import { Icon } from "./Icon";

export function List({ className, ...rest }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cn("border-t border-line", className)} {...rest} />;
}

export interface ListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, "title"> {
  title: ReactNode;
  meta?: ReactNode;
  /** Square hue swatch at the start. */
  hue?: Hue;
  /** Leading element instead of the swatch (Avatar, image…). */
  leading?: ReactNode;
  trailing?: ReactNode;
  href?: string;
}

export function ListItem({ title, meta, hue, leading, trailing, href, className, ...rest }: ListItemProps) {
  const body = (
    <>
      {leading ?? (hue && <span data-hue={hue} className="size-9 shrink-0 bg-hue" />)}
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{title}</p>
        {meta && <p className="text-caption text-muted">{meta}</p>}
      </div>
      {trailing}
      {href && <Icon name="arrow" size={16} className="text-muted" />}
    </>
  );
  const row = "flex items-center gap-4 px-2.5 py-3.5 transition-[background-color,padding] duration-150";
  return (
    <li className={cn("border-b border-line", className)} {...rest}>
      {href ? (
        <a href={href} className={cn(row, "no-underline hover:bg-surface-2 hover:pl-4")}>
          {body}
        </a>
      ) : (
        <div className={row}>{body}</div>
      )}
    </li>
  );
}
