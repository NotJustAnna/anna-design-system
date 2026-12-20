import type { ReactNode } from "react";
import { cn } from "../src";

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-6 pt-section">
      <h2 className="mb-2 text-[2.125rem] leading-tight font-light tracking-[-0.03em]">{title}</h2>
      {intro && <p className="mb-6 max-w-[70ch] text-muted">{intro}</p>}
      {children}
    </section>
  );
}

export function Sub({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("mt-10", className)}>
      <h3 className="mb-4 text-h2 font-normal">{title}</h3>
      {children}
    </div>
  );
}

export function Code({ children, className }: { children: string; className?: string }) {
  return (
    <pre className={cn("overflow-x-auto border border-line bg-surface p-4 font-mono text-caption leading-relaxed text-text", className)}>
      <code>{children.trim()}</code>
    </pre>
  );
}

/** A component demo: preview panel plus its code. */
export function Demo({ title, children, code, wide }: { title: string; children: ReactNode; code?: string; wide?: boolean }) {
  return (
    <div className={cn("flex min-w-0 flex-col border border-line bg-surface", wide && "md:col-span-2")}>
      <p className="px-6 pt-5 text-micro text-muted">{title}</p>
      <div className="flex flex-col gap-4 p-6">{children}</div>
      {code && (
        <details className="mt-auto border-t border-line">
          <summary className="cursor-pointer px-6 py-2.5 text-caption text-muted hover:text-text">Code</summary>
          <Code className="border-0 border-t">{code}</Code>
        </details>
      )}
    </div>
  );
}

export function Art({ kind, className }: { kind: "leaves" | "landscape" | "sun" | "bars" | "diamond"; className?: string }) {
  return <div aria-hidden className={cn(`art-${kind} size-full`, className)} />;
}
