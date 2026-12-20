/** The six autumn hues plus `contrast` (char on light pages, bone on dark pages). */
export const HUES = ["ember", "amber", "chili", "lichen", "heather", "verdigris", "contrast"] as const;
export type Hue = (typeof HUES)[number];
