import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";
import { Icon } from "./Icon";

export interface ToastProps {
  title: string;
  children?: ReactNode;
  icon?: ReactNode;
  /** Buttons, e.g. <ToastAction>. */
  actions?: ReactNode;
  onDismiss?: () => void;
  className?: string;
}

/**
 * Notification. Always dark (it floats over the page in both modes), so it
 * scopes itself to dark mode: accents and inks resolve against its own surface.
 */
export function Toast({ title, children, icon, actions, onDismiss, className }: ToastProps) {
  return (
    <div
      role="status"
      data-mode="dark"
      className={cn("grid grid-cols-[auto_1fr_auto] gap-3 border-l-4 border-accent-fill bg-surface-2 py-4 pr-3 pl-4 text-text", className)}
    >
      <span className="mt-[3px] text-accent">{icon ?? <Icon name="leaf" size={16} />}</span>
      <div>
        <p className="font-bold">{title}</p>
        {children && <div className="mb-1.5 text-small opacity-80">{children}</div>}
        {actions && <div className="flex gap-4">{actions}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          className="-mt-1 grid size-7 cursor-pointer place-items-center hover:bg-surface"
        >
          <Icon name="x" size={16} />
        </button>
      )}
    </div>
  );
}

export function ToastAction({ className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cn("cursor-pointer text-caption font-semibold text-accent hover:underline", className)} {...rest} />;
}
