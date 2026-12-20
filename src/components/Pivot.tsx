import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../lib/cn";

export interface PivotItem {
  label: string;
  content: ReactNode;
}

export interface PivotProps {
  items: PivotItem[];
  defaultIndex?: number;
  /** Controlled index. */
  index?: number;
  onChange?: (index: number) => void;
  className?: string;
  "aria-label"?: string;
}

/**
 * The Metro pivot: oversized headers where position is the navigation.
 * Keyboard: ← → Home End. Panels slide in from the right.
 */
export function Pivot({ items, defaultIndex = 0, index, onChange, className, ...rest }: PivotProps) {
  const [inner, setInner] = useState(defaultIndex);
  const active = index ?? inner;
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    setInner(i);
    onChange?.(i);
    tabs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const last = items.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      select(next);
    }
  };

  return (
    <div className={className}>
      <div role="tablist" aria-label={rest["aria-label"]} onKeyDown={onKey} className="flex gap-7 overflow-x-auto [scrollbar-width:none]">
        {items.map((item, i) => (
          <button
            key={item.label}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            className={cn(
              "cursor-pointer pb-1.5 text-[2.5rem] leading-[1.1] font-light tracking-[-0.03em] whitespace-nowrap transition-[opacity,color]",
              i === active ? "text-text opacity-100 shadow-[inset_0_-3px_0_var(--ds-accent-fill)]" : "text-muted opacity-55 hover:opacity-85",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, i) => (
        <div
          key={item.label}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className="mt-4 animate-slide-in motion-reduce:animate-none"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
