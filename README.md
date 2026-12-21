# anna · design system

A signature system: **autumn colors × Windows Metro × 2026**. React + Tailwind v4 + CSS variables, light and dark.

## See it

```bash
pnpm install
pnpm dev           # docs at http://localhost:5173 (add ?mode=light or ?mode=dark)
```

## Use it in an app

```css
/* app.css */
@import "tailwindcss";
@import "@notjustanna/design-system/theme.css";
```

```tsx
import { ModeProvider, TileGrid, Tile, MediaTile, Icon } from "@notjustanna/design-system";

<ModeProvider>
  <TileGrid>
    <Tile hue="ember" solid cols={5} rows={4} label="Today">…</Tile>
    <Tile hue="chili" cols={3} rows={2} label="Calendar" icon={<Icon name="calendar" size={16} />} interactive>…</Tile>
    <MediaTile hue="amber" cols={4} rows={2} layout="left" src="/cover.jpg" alt="">…</MediaTile>
  </TileGrid>
</ModeProvider>
```

Put `MODE_SCRIPT` inline in `<head>` so the right mode applies before first paint. Not using Tailwind? `tokens.css` works on its own.

## The rules

- **No rounded corners.** The theme removes every `rounded-*` utility, and a base reset removes radius everywhere.
- **Sentence case.** Never all-lowercase or all-caps.
- **Sora** for everything (display 250, headings 300–400, body 400). JetBrains Mono for code. Both are bundled locally through Fontsource.
- **Bright palette:** ember, amber, chili, lichen, heather, verdigris, plus *contrast* (char on light, bone on dark).
  Each hue has a fill (`bg-ember`), an ink (`text-ember-ink`, at least 4.6:1 in both modes) and an on-color for text on the fill.
  Only system colors exist: the default Tailwind palette is removed.
- **Tint tiles:** a wash of the hue plus a 4px seam on the left. Interactive tiles flood with the hue on hover.
- **Images are full-bleed.** The seam marks where image meets content. Side images are always 1:1 at the tile's full height.
- **Flat:** no shadows for depth, no glass or blur.

## Hue scope

Any element with `data-hue="…"` exposes `bg-hue`, `text-hue-ink`, `text-hue-on` and `bg-hue-tint`.
Any element with `data-mode="light|dark"` switches its subtree. The scopes nest.

## Contents

| Path | What |
|---|---|
| `src/styles/tokens.css` | CSS variables: palette, inks, neutrals per mode, type, space, motion |
| `src/styles/theme.css` | Tailwind v4 theme, `dark:`/`light:` variants, structural utilities (`tile-grid`, `tile-tint`, `seam-left`, `ds-range`) |
| `src/components/` | ModeProvider, Icon, TileGrid, Tile, MediaTile, LiveTile, Avatar, Button, IconButton, TextField, Toggle, Checkbox, Radio, Slider, ProgressBar, LoadingDots, Tag, Badge, Status, Pivot, Toast, List |
| `docs/` | The documentation app (Vite) |
| `explorations/` | Round 1 (five directions) and round 2 (convergence), kept for reference |

## Scripts

`pnpm dev` (docs) · `pnpm build` (library → `dist/`) · `pnpm build:docs` · `pnpm typecheck`
