import { cn } from "../lib/cn";

export interface ProgressBarProps {
  /** 0–100. */
  value: number;
  label?: string;
  className?: string;
}

export function ProgressBar({ value, label, className }: ProgressBarProps) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={v}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn("h-1 bg-surface-2", className)}
    >
      <div className="h-full bg-accent-fill transition-[width] duration-300" style={{ width: `${v}%` }} />
    </div>
  );
}

/** Metro's travelling loading dots, squared. */
export function LoadingDots({ label = "Loading", className }: { label?: string; className?: string }) {
  return (
    <div role="status" aria-label={label} className={cn("relative h-2.5 overflow-hidden", className)}>
      {[0, 1, 2, 3, 4].map((i) => (
        <i
          key={i}
          className="absolute top-0.5 -left-2.5 size-1.5 animate-dot bg-accent motion-reduce:hidden"
          style={{ animationDelay: `${i * 160}ms` }}
        />
      ))}
    </div>
  );
}
