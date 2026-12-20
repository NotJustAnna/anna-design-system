import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/cn";

interface ChoiceProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  children: ReactNode;
}

const box =
  "grid size-5 shrink-0 cursor-pointer appearance-none place-items-center border-2 border-text bg-transparent " +
  "checked:border-accent-fill checked:bg-accent-fill disabled:cursor-not-allowed disabled:opacity-50 " +
  "after:content-[''] after:transition-transform after:duration-100";

/** Square checkbox with a mitred check. */
export const Checkbox = forwardRef<HTMLInputElement, ChoiceProps>(function Checkbox({ children, className, ...rest }, ref) {
  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-2.5 text-[15px]", className)}>
      <input
        ref={ref}
        type="checkbox"
        className={cn(
          box,
          "after:-mt-[3px] after:h-1.5 after:w-[11px] after:-rotate-45 after:scale-0 after:border-b-[2.5px] after:border-l-[2.5px] after:border-on-accent",
          "checked:after:scale-100",
        )}
        {...rest}
      />
      {children}
    </label>
  );
});

/** Square radio: the dot is a square too. */
export const Radio = forwardRef<HTMLInputElement, ChoiceProps>(function Radio({ children, className, ...rest }, ref) {
  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-2.5 text-[15px]", className)}>
      <input
        ref={ref}
        type="radio"
        className={cn(box, "after:size-2.5 after:scale-0 after:bg-on-accent checked:after:scale-100")}
        {...rest}
      />
      {children}
    </label>
  );
});
