import { useEffect, useState } from "react";
import { useMode } from "../../src";
import { Code, Section, Sub } from "../ui";

const HUES = [
  { name: "Ember", key: "ember" },
  { name: "Amber", key: "amber" },
  { name: "Chili", key: "chili" },
  { name: "Lichen", key: "lichen" },
  { name: "Heather", key: "heather" },
  { name: "Verdigris", key: "verdigris" },
  { name: "Contrast", key: "contrast" },
] as const;

const NEUTRALS = [
  ["Background", "bg", "--ds-bg"],
  ["Surface", "surface", "--ds-surface"],
  ["Surface 2", "surface-2", "--ds-surface-2"],
  ["Line", "line", "--ds-line"],
  ["Muted", "muted", "--ds-muted"],
  ["Text", "text", "--ds-text"],
] as const;

/** Read resolved token values so the swatches always show real hex codes. */
function useTokens(names: string[]) {
  const { mode } = useMode();
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    setValues(Object.fromEntries(names.map((n) => [n, cs.getPropertyValue(n).trim().toUpperCase()])));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);
  return values;
}

const TYPE = [
  ["text-display font-display", "Display", "clamp(56–120px) · 250", "Leaves fall in order"],
  ["text-h1 font-light", "Heading 1", "40px · 300", "The grid is the season"],
  ["text-h2 font-normal", "Heading 2", "26px · 400", "Flat color, sharp edges, warm light"],
  ["text-title font-normal", "Title", "21px · 400", "Tile and card titles"],
  ["text-body", "Body", "16px · 400", "Typography carries the hierarchy, so the chrome can disappear. Content is the interface."],
  ["text-small", "Small", "14px", "Secondary text inside tiles and lists"],
  ["text-caption text-muted", "Caption", "13px", "Labels, metadata and timestamps"],
  ["text-micro text-muted", "Micro", "11px", "Annotations"],
  ["font-mono text-small text-accent", "Mono", "JetBrains Mono", "--ds-accent-fill: var(--ds-ember);"],
] as const;

const SPACE = [
  ["p-tile", "--ds-tile-pad", "18px", "Padding inside a tile"],
  ["gap-gap", "--ds-tile-gap", "10px", "Gap between tiles"],
  ["h-row", "--ds-tile-row", "72px", "One tile row"],
  ["w-seam", "--ds-seam", "4px", "The colored edge"],
  ["px-page", "--ds-page-pad", "48px", "Page margin"],
  ["pt-section", "--ds-section-gap", "88px", "Between sections"],
] as const;

export function Foundations() {
  const names = [
    ...HUES.flatMap((h) => [`--ds-${h.key}`, `--ds-${h.key}-ink`]),
    ...NEUTRALS.map((n) => n[2]),
  ];
  const v = useTokens(names);

  return (
    <Section
      id="foundations"
      title="Foundations"
      intro="Three roles per hue: the fill (the same in both modes), the ink (the hue as text and icons, darkened in light mode to at least 4.6:1) and the on-color (text placed on the fill). Contrast flips between char and bone."
    >
      <Sub title="Color">
        <div className="grid grid-cols-2 gap-gap sm:grid-cols-4 lg:grid-cols-7">
          {HUES.map((h) => (
            <div key={h.key} data-hue={h.key} className="flex flex-col">
              <div className="flex min-h-36 flex-col justify-end bg-hue p-3.5 text-hue-on">
                <span className="text-[18px] font-semibold">{h.name}</span>
                <span className="font-mono text-micro opacity-85">{v[`--ds-${h.key}`]}</span>
              </div>
              <div className="flex items-baseline justify-between border border-t-0 border-line bg-surface px-3.5 py-2.5 text-hue-ink">
                <b className="text-[18px] font-semibold">Aa</b>
                <span className="font-mono text-micro">{v[`--ds-${h.key}-ink`]}</span>
              </div>
              <p className="mt-1.5 font-mono text-micro text-muted">
                bg-{h.key} · text-{h.key}-ink
              </p>
            </div>
          ))}
        </div>
        <div className="mt-gap grid grid-cols-3 gap-gap lg:grid-cols-6">
          {NEUTRALS.map(([label, cls, token]) => (
            <div key={cls} className="border border-line bg-surface">
              <div className="h-14 border-b border-line" style={{ background: `var(${token})` }} />
              <div className="px-3 py-2">
                <p className="text-small font-semibold">{label}</p>
                <p className="font-mono text-micro text-muted">
                  {cls} · {v[token]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Sub>

      <Sub title="Type">
        <p className="mb-4 text-muted">Sora for everything, in sentence case. Never all-lowercase, never all-caps.</p>
        <div className="border-t border-line">
          {TYPE.map(([cls, label, spec, sample]) => (
            <div key={label} className="grid items-baseline gap-2 border-b border-line py-5 md:grid-cols-[200px_1fr] md:gap-6">
              <div className="font-mono text-micro text-muted">
                {label} · {spec}
                <span className="block text-accent">{cls.split(" ")[0]}</span>
              </div>
              <p className={cls}>{sample}</p>
            </div>
          ))}
        </div>
      </Sub>

      <Sub title="Space">
        <div className="grid gap-gap sm:grid-cols-2 lg:grid-cols-3">
          {SPACE.map(([cls, token, size, use]) => (
            <div key={cls} className="flex items-center gap-4 border border-line bg-surface p-4">
              <span className="h-6 shrink-0 bg-accent-fill" style={{ width: `var(${token})`, maxWidth: 88 }} />
              <div>
                <p className="text-small font-semibold">
                  {size} · <span className="font-mono text-accent">{cls}</span>
                </p>
                <p className="text-caption text-muted">
                  {use} · {token}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Sub>

      <Sub title="Rules">
        <ul className="grid gap-gap md:grid-cols-2">
          {[
            ["No rounded corners", "Anywhere. The rounded-* utilities don't exist in this theme, and a base reset removes radius from everything."],
            ["Sentence case", "Headings, labels, buttons and tabs. Hierarchy comes from size and weight, not from case."],
            ["The seam", "A 4px colored edge. On a plain tile it's on the left; on an image tile it marks where the image meets the content."],
            ["Square images", "Side images are always 1:1 at the tile's full height and run edge to edge (full-bleed)."],
            ["Tint, then flood", "Tiles carry a light wash of their hue. Interactive tiles flood with the full hue on hover."],
            ["Flat", "No shadows for depth, no glass or blur. Separation comes from color, gaps and the seam."],
          ].map(([t, d]) => (
            <li key={t} data-hue="ember" className="tile-tint seam-left p-tile">
              <p className="font-semibold">{t}</p>
              <p className="text-small text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </Sub>

      <Sub title="Using it">
        <Code>{`
/* app.css */
@import "tailwindcss";
@import "@notjustanna/design-system/theme.css";

/* main.tsx */
import { ModeProvider, Tile } from "@notjustanna/design-system";

<ModeProvider>
  <Tile hue="ember" cols={3} rows={2} label="Calendar" interactive>…</Tile>
</ModeProvider>
`}</Code>
      </Sub>
    </Section>
  );
}
