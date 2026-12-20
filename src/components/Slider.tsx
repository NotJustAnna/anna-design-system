import { forwardRef, useId, type CSSProperties, type InputHTMLAttributes } from "react";
import { cn } from "../lib/cn";

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  /** Show the current value after the label, e.g. "px". */
  unit?: string;
}

/** Range input with the tall rectangular Metro thumb. */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  { label, unit = "", className, id, min = 0, max = 100, value, defaultValue, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const current = Number(value ?? defaultValue ?? min);
  const fill = ((current - Number(min)) / (Number(max) - Number(min))) * 100;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={inputId} className="text-caption text-muted">
        {label}
        {value !== undefined && (
          <>
            {" "}
            <output htmlFor={inputId}>{value}</output>
            {unit}
          </>
        )}
      </label>
      <input
        ref={ref}
        id={inputId}
        type="range"
        min={min}
        max={max}
        value={value}
        defaultValue={defaultValue}
        style={{ "--fill": `${fill}%` } as CSSProperties}
        className="ds-range"
        {...rest}
      />
    </div>
  );
});
