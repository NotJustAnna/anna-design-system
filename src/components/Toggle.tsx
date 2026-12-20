import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/cn";

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  children: ReactNode;
}

/** Rectangular on/off switch. */
export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(function Toggle({ children, className, ...rest }, ref) {
  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-3 text-[15px]", className)}>
      <input ref={ref} type="checkbox" role="switch" className="peer sr-only" {...rest} />
      <span
        aria-hidden
        className={cn(
          "relative h-[22px] w-[46px] shrink-0 border-2 border-text transition-colors",
          "peer-checked:border-accent-fill peer-checked:bg-accent-fill",
          "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus",
          "peer-disabled:opacity-50",
          "after:absolute after:top-[3px] after:left-[3px] after:size-3 after:bg-text after:transition-transform after:duration-200 after:ease-out after:content-['']",
          "peer-checked:after:translate-x-6 peer-checked:after:bg-on-accent",
        )}
      />
      <span>{children}</span>
    </label>
  );
});
