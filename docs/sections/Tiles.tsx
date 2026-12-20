import { useEffect, useState } from "react";
import {
  Avatar,
  Icon,
  LiveTile,
  MediaTile,
  Tag,
  Tile,
  TileGrid,
  TileKicker,
  TileTitle,
  TileValue,
} from "../../src";
import { Art, Code, Section, Sub } from "../ui";

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function Meter({ value }: { value: number }) {
  return (
    <div className="mt-2.5 h-[3px] w-40 max-w-full bg-current/25">
      <div className="h-full bg-hue-ink" style={{ width: `${value}%` }} />
    </div>
  );
}

const START_AREAS = [
  "h h h h h c c c m m m m",
  "h h h h h c c c m m m m",
  "h h h h h x x l l l g g",
  "h h h h h x x l l l r r",
  "w w w w w s s s p p p p",
  "w w w w w s s s p p p p",
  "w w w w w t t t p p p p",
  "f f n n n t t t p p p p",
];

const MEDIA_AREAS = [
  "a a a a a a b b b c c c",
  "a a a a a a b b b c c c",
  "a a a a a a b b b c c c",
  "d d d d d d b b b c c c",
  "d d d d d d b b b c c c",
  "f f f f g g g g h h h h",
  "f f f f g g g g i i i i",
];

export function Tiles() {
  const now = useClock();
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
  const day = now.toLocaleDateString("en", { weekday: "long" });
  const date = now.toLocaleDateString("en", { month: "long", day: "numeric" });

  return (
    <Section
      id="tiles"
      title="Tiles"
      intro="The Metro start screen, freed from fixed 1:1 and 2:1 sizes. A 12-column grid of 72px rows that drops to 6 and then 4 columns as its container narrows. Hover the tiles: interactive ones flood with their hue."
    >
      <Sub title="Start screen">
        <TileGrid areas={START_AREAS}>
          <Tile hue="ember" solid area="h" cols={5} rows={4} label="Today" interactive>
            <TileKicker>{day}</TileKicker>
            <p className="mt-auto mb-2 text-[clamp(4rem,8vw,7rem)] leading-none font-thin tracking-[-0.03em] tabular-nums">{time}</p>
            <p className="text-small">{date} · 11° and windy</p>
            <p className="text-small opacity-80">Good morning. Three things are waiting on you today.</p>
          </Tile>

          <Tile hue="chili" area="c" cols={3} rows={2} label="Calendar" icon={<Icon name="calendar" size={16} />} interactive>
            <TileValue className="text-hue-ink">{now.getDate()}</TileValue>
            <p className="text-small">
              <strong>Design crit</strong> · 14:00 <span className="opacity-75">· Studio 2</span>
            </p>
          </Tile>

          <MediaTile hue="amber" area="m" cols={4} rows={2} layout="left" media={<Art kind="bars" />} interactive>
            <TileKicker>Now playing</TileKicker>
            <TileTitle>Copper Hours</TileTitle>
            <p className="text-small">The Maple Arcade</p>
            <Meter value={35} />
          </MediaTile>

          <Tile hue="heather" area="x" cols={2} rows={2} label="Mail" interactive>
            <div className="relative grid flex-1 place-items-center">
              <Icon name="mail" size={44} strokeWidth={1.2} className="text-hue-ink" />
              <span className="absolute top-0 right-0 text-[26px] leading-none text-hue-ink">7</span>
            </div>
          </Tile>

          <LiveTile
            hue="contrast"
            solid
            area="l"
            cols={3}
            rows={2}
            faces={[
              <><TileKicker className="mt-auto">Mood board</TileKicker><TileTitle>Rust, ochre &amp; one loud teal</TileTitle></>,
              <><TileKicker className="mt-auto">Reminder</TileKicker><TileTitle>Send invoice to the studio</TileTitle></>,
              <><TileKicker className="mt-auto">Quote</TileKicker><TileTitle>“Every leaf speaks bliss to me.”</TileTitle></>,
            ]}
          />

          <Tile hue="ember" area="g" cols={2} label="Settings" interactive>
            <div className="grid flex-1 place-items-center text-hue-ink"><Icon name="gear" /></div>
          </Tile>
          <Tile hue="verdigris" area="r" cols={2} label="Store" interactive>
            <div className="grid flex-1 place-items-center text-hue-ink"><Icon name="bag" /></div>
          </Tile>

          <Tile hue="amber" area="w" cols={5} rows={3} label="Projects" icon={<Icon name="folder" size={16} />} interactive>
            <TileKicker>Active projects</TileKicker>
            <ul className="mt-2 grid gap-1.5">
              {[["Brand refresh", "72%"], ["Portfolio v4", "40%"], ["Type specimen zine", "15%"]].map(([n, p]) => (
                <li key={n} className="flex justify-between border-b border-current/20 pb-1.5 text-[15px]">
                  <span>{n}</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Tile>

          <Tile hue="lichen" area="s" cols={3} rows={2} label="Analytics" icon={<Icon name="chart" size={16} />} interactive>
            <TileKicker>Portfolio visits</TileKicker>
            <TileValue className="flex items-baseline gap-2.5 text-hue-ink">
              1,284 <span className="text-small font-semibold tracking-normal">+12%</span>
            </TileValue>
            <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="mt-auto h-8 w-full text-hue-ink" aria-hidden>
              <polyline points="0,22 12,18 24,20 36,12 48,15 60,8 72,11 84,5 100,3" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
          </Tile>

          <Tile hue="verdigris" area="t" cols={3} rows={2} label="To do" icon={<Icon name="check" size={16} />} interactive>
            <ul className="grid gap-1.5 text-small">
              <li className="flex items-center gap-2 line-through opacity-65"><i className="size-[11px] bg-hue-ink" />Pick accent</li>
              <li className="flex items-center gap-2"><i className="size-[11px] border-[1.5px] border-hue-ink" />Name tokens</li>
              <li className="flex items-center gap-2"><i className="size-[11px] border-[1.5px] border-hue-ink" />Grid rules</li>
            </ul>
          </Tile>

          <MediaTile hue="verdigris" area="p" cols={4} rows={4} layout="top" media={<Art kind="leaves" />} interactive>
            <TileKicker>Photos</TileKicker>
            <TileTitle>Kyoto, November</TileTitle>
          </MediaTile>

          <Tile hue="chili" area="f" cols={2} label="Files" interactive>
            <div className="grid flex-1 place-items-center text-hue-ink"><Icon name="folder" /></div>
          </Tile>
          <Tile hue="heather" area="n" cols={3} interactive aria-label="Notes">
            <div className="flex flex-1 items-center gap-3">
              <Icon name="note" className="text-hue-ink" />
              <span className="text-[18px]">12 notes</span>
            </div>
          </Tile>
        </TileGrid>
        <Code className="mt-gap">{`
<TileGrid areas={["h h h h h c c c m m m m", …]}>
  <Tile hue="ember" solid area="h" cols={5} rows={4} label="Today">…</Tile>
  <Tile hue="chili" area="c" cols={3} rows={2} label="Calendar" icon={<Icon name="calendar" size={16} />} interactive>
    <TileValue className="text-hue-ink">20</TileValue>
  </Tile>
  <MediaTile hue="amber" area="m" cols={4} rows={2} layout="left" src="/cover.jpg" alt="">…</MediaTile>
</TileGrid>
`}</Code>
      </Sub>

      <Sub title="Tiles with images">
        <p className="mb-5 max-w-[70ch] text-muted">
          Images are always full-bleed. The 4px seam sits where the image meets the content. Side images are always square at the tile's full height, so they grow with the tile. Pass <code className="font-mono text-small text-accent">src</code> for a photo or <code className="font-mono text-small text-accent">media</code> for any element.
        </p>
        <TileGrid areas={MEDIA_AREAS}>
          <MediaTile hue="ember" area="a" cols={6} rows={3} layout="left" media={<Art kind="landscape" />} interactive>
            <TileKicker>Featured project</TileKicker>
            <p className="text-[24px] leading-tight tracking-[-0.02em]">Copper &amp; Fog: a roastery identity</p>
            <p className="max-w-[46ch] text-small opacity-85">Logo, packaging and a type-led site. Twelve weeks, one very loud orange.</p>
            <div className="mt-auto flex items-center gap-3">
              <Tag hue="ember">Branding</Tag>
              <span className="text-small opacity-80">November 2026</span>
            </div>
          </MediaTile>

          <MediaTile hue="verdigris" area="b" cols={3} rows={5} layout="top" media={<Art kind="leaves" />} interactive>
            <TileKicker>Journal · 6 min read</TileKicker>
            <TileTitle>Kyoto, in eleven colors</TileTitle>
            <p className="text-small opacity-85">Notes from a week of walking, and the palette it left behind.</p>
          </MediaTile>

          <MediaTile hue="amber" area="c" cols={3} rows={5} layout="bottom" media={<Art kind="sun" />}>
            <TileKicker>Weather · {day}</TileKicker>
            <TileValue className="text-hue-ink">11°</TileValue>
            <p className="text-small">Windy, with gusts up to 40 km/h. Leaves everywhere.</p>
          </MediaTile>

          <MediaTile hue="heather" area="d" cols={6} rows={2} layout="left" media={<Art kind="diamond" />} interactive>
            <TileKicker>Now reading · 62%</TileKicker>
            <TileTitle>Edges: notes on flat design</TileTitle>
            <p className="text-small opacity-80">M. Ferreira · Chapter 7 of 11</p>
            <Meter value={62} />
          </MediaTile>

          <MediaTile hue="chili" area="f" cols={4} rows={2} layout="right" media={<Art kind="bars" />} interactive>
            <TileKicker>Playlist</TileKicker>
            <TileTitle>Copper Hours II</TileTitle>
            <p className="text-small opacity-80">24 songs · 1 h 38 min</p>
          </MediaTile>

          <LiveTile
            hue="lichen"
            area="g"
            cols={4}
            rows={2}
            mediaFaces={[0]}
            faces={[
              <><Art kind="leaves" /><span className="absolute bottom-tile left-tile text-caption text-white">Photos</span></>,
              <><TileKicker>Kyoto, November</TileKicker><TileTitle>128 new photos</TileTitle></>,
            ]}
          />

          <MediaTile hue="ember" area="h" cols={4} layout="left" compact media={<Art kind="sun" />} interactive>
            <p className="truncate text-[15px] font-semibold">Marta shared 3 photos</p>
            <p className="truncate text-small opacity-80">2 minutes ago</p>
          </MediaTile>

          <MediaTile hue="verdigris" area="i" cols={4} layout="left" compact media={<Avatar name="João Silveira" hue="verdigris" size={72} className="size-full" />} interactive>
            <p className="truncate text-[15px] font-semibold">João commented on Portfolio v4</p>
            <p className="truncate text-small opacity-80">“That orange is the one.”</p>
          </MediaTile>
        </TileGrid>
        <Code className="mt-gap">{`
<MediaTile hue="ember" cols={6} rows={3} layout="left" src="/roastery.jpg" alt="Coffee bags on a shelf" href="/work/copper-fog">
  <TileKicker>Featured project</TileKicker>
  <TileTitle>Copper & Fog: a roastery identity</TileTitle>
</MediaTile>

<MediaTile layout="top" | "bottom" | "right" …/>
<MediaTile compact cols={4} layout="left" media={<Avatar name="João Silveira" />}>…</MediaTile>
<LiveTile hue="lichen" cols={4} rows={2} mediaFaces={[0]} faces={[<img …/>, <>…</>]} />
`}</Code>
      </Sub>
    </Section>
  );
}
