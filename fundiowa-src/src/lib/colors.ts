import type { MapLayer } from "../data/types";

export const CD_COLORS: Record<number, string> = {
  1: "#c45c26",
  2: "#1f7a6b",
  3: "#3d5a99",
  4: "#b8860b",
};

export const DOT_COLORS: Record<number, string> = {
  1: "#0f5c6b",
  2: "#2f6f4e",
  3: "#3d5a99",
  4: "#b4532a",
  5: "#7a4e8a",
  6: "#c4922a",
};

export const RPA_COLORS: Record<number, string> = {
  1: "#0f5c6b",
  2: "#1f7a6b",
  3: "#3d5a99",
  4: "#2f6f4e",
  5: "#b4532a",
  6: "#7a4e8a",
  7: "#c45c26",
  8: "#3f6f8a",
  9: "#8a5a2b",
  10: "#1f6b4a",
  11: "#4a5d23",
  12: "#9a4b12",
  13: "#5c4a7a",
  14: "#2b6b6b",
  15: "#a15c38",
  16: "#3d6b4f",
  17: "#6b4c3b",
  18: "#4d6a8a",
};

export function fillFor(layer: MapLayer, props: { congressional: number; dotDistrict: number; rpa: number }) {
  if (layer === "congressional") return CD_COLORS[props.congressional];
  if (layer === "dot") return DOT_COLORS[props.dotDistrict];
  return RPA_COLORS[props.rpa];
}
