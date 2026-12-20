import type { SVGProps } from "react";
import { cn } from "../lib/cn";

/* Square caps and mitred joins only, matching the no-rounded-corners rule. */
const PATHS = {
  leaf: "M4 20 L20 4 M20 4 H9 L4 9 V20 H15 L20 15 Z",
  calendar: "M3 5 H21 V21 H3 Z M3 10 H21 M8 2 V7 M16 2 V7",
  music: "M9 18 V4 L20 2 V16 M9 18 H4 V14 H9 M20 16 H15 V12 H20",
  mail: "M2 5 H22 V19 H2 Z M2 5 L12 13 L22 5",
  chart: "M3 21 H21 M6 17 V11 M11 17 V6 M16 17 V13 M21 17 V8",
  gear: "M9 2 H15 V5 L18 7 L21 5 L23 10 L20 12 L23 14 L21 19 L18 17 L15 19 V22 H9 V19 L6 17 L3 19 L1 14 L4 12 L1 10 L3 5 L6 7 L9 5 Z M9 9 H15 V15 H9 Z",
  bag: "M3 7 H21 L19 22 H5 Z M8 7 V2 H16 V7",
  folder: "M2 4 H9 L11 7 H22 V20 H2 Z",
  search: "M3 3 H15 V15 H3 Z M15 15 L21 21",
  bell: "M5 18 V10 L8 4 H16 L19 10 V18 Z M3 18 H21 M10 21 H14",
  play: "M6 3 L20 12 L6 21 Z",
  arrow: "M3 12 H21 M14 5 L21 12 L14 19",
  x: "M4 4 L20 20 M20 4 L4 20",
  check: "M3 12 L9 18 L21 6",
  note: "M5 2 H15 L20 7 V22 H5 Z M15 2 V7 H20 M8 12 H17 M8 16 H17",
  sun: "M8 8 H16 V16 H8 Z M12 1 V4 M12 20 V23 M1 12 H4 M20 12 H23 M4 4 L6 6 M18 18 L20 20 M20 4 L18 6 M6 18 L4 20",
  moon: "M3 3 H21 V21 H3 Z M3 21 L21 3 M12 21 L21 12 M7 21 L21 7 M16 21 L21 16",
  plus: "M12 3 V21 M3 12 H21",
} as const;

export type IconName = keyof typeof PATHS;
export const ICON_NAMES = Object.keys(PATHS) as IconName[];

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  /** Pixel size; defaults to 24. */
  size?: number;
  /** Accessible label. Without one the icon is decorative (aria-hidden). */
  label?: string;
}

export function Icon({ name, size = 24, label, className, strokeWidth = 1.5, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("shrink-0", className)}
      {...rest}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
