import { Button, Icon, IconButton, Tag, Tile, TileKicker, TileValue, TextField, Toggle, useMode } from "../src";
import { Components } from "./sections/Components";
import { Foundations } from "./sections/Foundations";
import { Tiles } from "./sections/Tiles";
import { Section } from "./ui";

function ModePane({ mode }: { mode: "light" | "dark" }) {
  return (
    <div data-mode={mode} className="flex flex-col gap-4 border border-line bg-bg p-7 text-text">
      <p className="font-mono text-micro text-muted">{mode === "light" ? "Light" : "Dark"}</p>
      <div className="grid grid-cols-6 gap-gap [grid-auto-rows:var(--ds-tile-row)]">
        <Tile hue="ember" solid className="col-span-3 row-span-2" interactive>
          <TileKicker>Today</TileKicker>
          <TileValue className="text-[2.25rem]">14:00</TileValue>
          <p className="text-small">Design crit · Studio 2</p>
        </Tile>
        <Tile hue="verdigris" className="col-span-3 row-span-2" interactive>
          <TileKicker>Portfolio visits</TileKicker>
          <TileValue className="text-[2.25rem] text-hue-ink">1,284</TileValue>
        </Tile>
        {(["amber", "heather", "lichen"] as const).map((h, i) => (
          <Tile key={h} hue={h} className="col-span-2" label={["Mail", "Music", "Files"][i]} interactive>
            <div className="grid flex-1 place-items-center text-hue-ink">
              <Icon name={(["mail", "music", "folder"] as const)[i]!} size={20} />
            </div>
          </Tile>
        ))}
      </div>
      <div className="flex flex-wrap gap-2.5">
        <Button>Publish</Button>
        <Button variant="secondary">Save draft</Button>
        <Button variant="ghost">Cancel</Button>
      </div>
      <div className="flex flex-wrap items-end gap-4">
        <TextField label="Project name" defaultValue="Autumn identity" className="min-w-40 flex-1" />
        <Toggle defaultChecked>Live tiles</Toggle>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <Tag hue="ember">Branding</Tag>
        <Tag hue="chili">Print</Tag>
        <Tag hue="lichen">Web</Tag>
        <Tag hue="verdigris">Motion</Tag>
      </div>
    </div>
  );
}

export function App() {
  const { mode, toggle } = useMode();
  return (
    <>
      <header className="mx-auto flex max-w-[1280px] items-center gap-10 px-page py-[22px]">
        <a href="#" className="inline-flex items-baseline gap-[3px] text-[26px] tracking-[-0.03em] no-underline">
          anna<span className="inline-block size-2 bg-accent-fill" />
        </a>
        <nav className="hidden gap-[26px] text-[15px] md:flex">
          {[["Foundations", "#foundations"], ["Tiles", "#tiles"], ["Components", "#components"], ["Modes", "#modes"]].map(([l, h]) => (
            <a key={h} href={h} className="py-1 text-muted no-underline hover:text-text">
              {l}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <IconButton label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"} onClick={toggle}>
            <Icon name={mode === "dark" ? "moon" : "sun"} />
          </IconButton>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-page pb-24">
        <section className="grid items-end gap-x-14 gap-y-6 pt-14 pb-4 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-4 font-mono text-caption text-muted">Design system · v0.1</p>
            <h1 className="text-display font-display">Autumn on the grid</h1>
            <p className="mt-6 max-w-[60ch] text-[19px] leading-relaxed text-muted">
              A signature system: autumn colors, Windows Metro's tiles and pivots, and a 2026 finish. Sharp corners, sentence case, a Bright palette tuned for light and dark, and Sora throughout.
            </p>
          </div>
          <div data-hue="ember" className="tile-tint seam-left p-tile">
            <p className="text-caption text-muted">Built with</p>
            <p className="mt-1 text-small">React · Tailwind v4 · CSS variables · TypeScript</p>
            <p className="mt-3 text-caption text-muted">Press the square at the top right to switch modes.</p>
          </div>
        </section>

        <Foundations />
        <Tiles />
        <Components />

        <Section id="modes" title="Light and dark, side by side" intro="Any subtree can set data-mode. These two panes are the same components, scoped to each mode.">
          <div className="grid gap-gap lg:grid-cols-2">
            <ModePane mode="light" />
            <ModePane mode="dark" />
          </div>
        </Section>

        <footer className="mt-section border-t border-line pt-7 text-small text-muted">anna design system · autumn × Metro × 2026</footer>
      </main>
    </>
  );
}
