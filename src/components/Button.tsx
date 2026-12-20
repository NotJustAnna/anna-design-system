import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "sm" | "md";
  /** Icon after the label. */
  icon?: ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-accent-fill text-on-accent hover:bg-accent-fill-hover",
  secondary: "border-text text-text hover:bg-text hover:text-bg",
  ghost: "border-transparent text-accent hover:bg-surface-2 px-2",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", icon, className, children, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2.5 border-2 font-semibold leading-tight",
        "transition-[background-color,color,border-color,transform] duration-150 active:scale-[.97]",
        "disabled:cursor-not-allowed disabled:border-transparent disabled:bg-surface-2 disabled:text-muted disabled:opacity-70 disabled:active:scale-100",
        size === "md" ? "px-[18px] py-2.5 text-[15px]" : "px-2.5 py-1 text-caption",
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {icon}
    </button>
  );
});

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required: icon buttons need an accessible name. */
  label: string;
  boxed?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, boxed, className, children, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "inline-grid size-10 cursor-pointer place-items-center text-current transition-colors hover:bg-surface-2",
        boxed && "border-2 border-line bg-surface-2",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
});
