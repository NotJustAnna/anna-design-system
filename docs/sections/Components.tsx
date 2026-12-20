import { useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  Icon,
  IconButton,
  List,
  ListItem,
  LoadingDots,
  Pivot,
  ProgressBar,
  Radio,
  Slider,
  Status,
  Tag,
  TextField,
  Toast,
  ToastAction,
  Toggle,
} from "../../src";
import { Demo, Section } from "../ui";

export function Components() {
  const [gap, setGap] = useState(10);
  const [toast, setToast] = useState(true);

  return (
    <Section id="components" title="Components" intro="Every component reads the same tokens, so it works in both modes and inside any data-mode or data-hue scope.">
      <div className="grid gap-gap md:grid-cols-2 lg:grid-cols-3">
        <Demo
          wide
          title="Pivot"
          code={`<Pivot aria-label="Project" items={[
  { label: "Overview", content: <p>…</p> },
  { label: "Activity", content: <p>…</p> },
]} />`}
        >
          <Pivot
            aria-label="Project sections"
            items={[
              { label: "Overview", content: <p className="max-w-[70ch] text-muted">The pivot is the Metro signature: oversized headers where position is the navigation. Click a header, or use the arrow keys.</p> },
              { label: "Activity", content: <p className="text-muted">12 changes this week · 3 comments waiting on you · last edit 2 hours ago.</p> },
              { label: "Files", content: <p className="text-muted">brand-tokens.json · type-scale.css · tile-grid.fig</p> },
              { label: "Settings", content: <p className="text-muted">Theme, density, motion and accent preferences would live here.</p> },
            ]}
          />
        </Demo>

        <Demo
          title="Buttons"
          code={`<Button>Publish</Button>
<Button variant="secondary">Save draft</Button>
<Button variant="ghost">Cancel</Button>
<Button icon={<Icon name="arrow" size={16} />}>Continue</Button>
<IconButton label="Play" boxed><Icon name="play" size={16} /></IconButton>`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <Button>Publish</Button>
            <Button variant="secondary">Save draft</Button>
            <Button variant="ghost">Cancel</Button>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button icon={<Icon name="arrow" size={16} />}>Continue</Button>
            <Button disabled>Disabled</Button>
            <IconButton label="Play" boxed>
              <Icon name="play" size={16} />
            </IconButton>
          </div>
        </Demo>

        <Demo
          title="Text fields"
          code={`<TextField label="Project name" defaultValue="Autumn identity" />
<TextField label="Search" type="search" icon={<Icon name="search" size={16} />} />
<TextField label="Email" error="That address looks incomplete." />`}
        >
          <TextField label="Project name" defaultValue="Autumn identity" />
          <TextField label="Search" type="search" placeholder="Search tokens, components…" icon={<Icon name="search" size={16} />} />
          <TextField label="Email" type="email" defaultValue="anna@" error="That address looks incomplete." />
        </Demo>

        <Demo
          title="Selection"
          code={`<Toggle defaultChecked>Live tiles</Toggle>
<Checkbox defaultChecked>Show weekends</Checkbox>
<Radio name="theme" defaultChecked>Dark</Radio>`}
        >
          <Toggle defaultChecked>Live tiles</Toggle>
          <Toggle>Reduce motion</Toggle>
          <div className="flex flex-col gap-2.5">
            <Checkbox defaultChecked>Show weekends</Checkbox>
            <Checkbox>Compact density</Checkbox>
          </div>
          <div className="flex flex-col gap-2.5">
            <Radio name="demo-theme" defaultChecked>Dark</Radio>
            <Radio name="demo-theme">Light</Radio>
          </div>
        </Demo>

        <Demo
          title="Range and progress"
          code={`<Slider label="Tile gap" unit="px" min={0} max={24} value={gap} onChange={(e) => setGap(+e.target.value)} />
<ProgressBar value={64} label="Uploading" />
<LoadingDots />`}
        >
          <Slider label="Tile gap" unit="px" min={0} max={24} value={gap} onChange={(e) => setGap(Number(e.target.value))} />
          <div className="flex flex-col gap-1.5">
            <span className="text-caption text-muted">Uploading · 64%</span>
            <ProgressBar value={64} label="Uploading" />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-caption text-muted">Loading</span>
            <LoadingDots />
          </div>
        </Demo>

        <Demo
          title="Tags, badges and status"
          code={`<Tag hue="ember">Branding</Tag>
<Tag outline>Archived</Tag>
<Badge>3</Badge>  <Badge quiet>New</Badge>
<Status tone="ok">Live</Status>
<Avatar name="Anna Silva" hue="heather" />`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <Tag hue="ember">Branding</Tag>
            <Tag hue="chili">Print</Tag>
            <Tag hue="lichen">Web</Tag>
            <Tag hue="verdigris">Motion</Tag>
            <Tag outline>Archived</Tag>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge>3</Badge>
            <Badge quiet>New</Badge>
            <Status tone="ok">Live</Status>
            <Status tone="warn">Review</Status>
          </div>
          <div className="flex items-center gap-2.5">
            <Avatar name="Anna Silva" hue="heather" />
            <Avatar name="João Silveira" hue="verdigris" />
            <Avatar name="Marta Reis" hue="amber" />
          </div>
        </Demo>

        <Demo
          title="Toast"
          code={`<Toast title="Palette exported" onDismiss={…}
  actions={<><ToastAction>Open</ToastAction><ToastAction>Undo</ToastAction></>}>
  autumn-v1.ase saved to Files.
</Toast>`}
        >
          {toast ? (
            <Toast
              title="Palette exported"
              onDismiss={() => setToast(false)}
              actions={
                <>
                  <ToastAction>Open</ToastAction>
                  <ToastAction>Undo</ToastAction>
                </>
              }
            >
              autumn-v1.ase saved to Files.
            </Toast>
          ) : (
            <Button variant="secondary" onClick={() => setToast(true)}>
              Show toast again
            </Button>
          )}
        </Demo>

        <Demo
          wide
          title="List"
          code={`<List>
  <ListItem hue="ember" title="Brand refresh" meta="Updated 2h ago" trailing={<Tag hue="ember">Branding</Tag>} href="#" />
</List>`}
        >
          <List>
            <ListItem hue="ember" title="Brand refresh" meta="Updated 2h ago · 14 files" trailing={<Tag hue="ember">Branding</Tag>} href="#components" />
            <ListItem hue="chili" title="Type specimen zine" meta="Updated yesterday · 6 files" trailing={<Tag hue="chili">Print</Tag>} href="#components" />
            <ListItem leading={<Avatar name="João Silveira" size={36} />} title="João Silveira" meta="Commented on Portfolio v4" href="#components" />
          </List>
        </Demo>
      </div>
    </Section>
  );
}
