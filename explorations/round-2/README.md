# Round 2: Ember, by daylight

The one direction that came out of round 1: Ember's colors and colored tile edges, set in Sora with Paper's spacing, in both light and dark. Sentence case only, no glass.

Decided so far: Sora for headings and body, Paper spacing, **tint** tiles (a colored wash plus a 4px left edge), **Bright** palette.

**Tiles with images:** the 4px colored edge marks the seam between image and content. Side images are always 1:1 at the tile's full height (1, 2 or 3 rows). Images are always full-bleed. Other layouts: image above, image below, square right, and a live tile that alternates image and content.

Open `index.html`. The bar at the bottom (or the keys) switches:
- **D**: dark or light mode (it starts from your system setting)
- **1–4**: palette: Neon (Ember), Bright (exact midpoint of Neon and Rich), Rich or Natural (earthy). You can also click a row in the palette comparison under Color.

Every setting goes into the URL, so a link like `index.html#mode=light&palette=bright` opens exactly that combination.

The tokens are in `tokens.css`. Each palette uses the same six hue families. Each hue has a vivid fill (the same in both modes), an *ink* shade for text and icons (darkened in light mode to at least 4.5:1 contrast), and an *on* color for text placed on the fill.
