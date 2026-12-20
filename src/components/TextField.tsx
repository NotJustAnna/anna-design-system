import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/cn";

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  /** Help text below the field. */
  help?: ReactNode;
  /** Error message; marks the field invalid. */
  error?: ReactNode;
  /** Icon inside the field, on the right. */
  icon?: ReactNode;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, help, error, icon, className, id, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const noteId = `${inputId}-note`;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={inputId} className="text-caption text-muted">
        {label}
      </label>
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || help ? noteId : undefined}
          className={cn(
            "w-full border-2 border-input-border bg-input px-3 py-2.5 text-text outline-none transition-colors",
            "placeholder:text-muted hover:border-muted focus:border-accent",
            "[&::-webkit-search-cancel-button]:hidden",
            error && "border-danger hover:border-danger",
            icon && "pr-10",
          )}
          {...rest}
        />
        {icon && <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted">{icon}</span>}
      </div>
      {(error || help) && (
        <p id={noteId} className={cn("text-caption", error ? "text-danger" : "text-muted")}>
          {error ?? help}
        </p>
      )}
    </div>
  );
});
