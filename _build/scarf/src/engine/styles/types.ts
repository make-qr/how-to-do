export const colors = {
  Cinnamon: "#bd4925",
  Pine: "#246050",
  Denim: "#365788",
  Honey: "#ca8725",
  Wine: "#89354a",
  Oat: "#c5a484",
};
export type Shade = keyof typeof colors;
export interface Step {
  t: number;
  title: string;
  instruction: string;
}
export type Vec = [number, number, number];
// A guide station has a position, direction across the fabric and gathered width.
export type Station = [number, number, number, Vec, number];
export type Path = Station[];
export const categories = ["Oblong", "Square"] as const;
export type Category = (typeof categories)[number];

export interface StyleDef {
  category: Category;
  /** A narrow hemmed scarf can gather more tightly than the fringed wool styles. */
  skinny?: boolean;
  /** Supply one station per material row when adjacent guides must stay aligned. */
  sampling?: "rows";
  id: string;
  name: string;
  level: "Easy" | "Intermediate";
  summary: string;
  color: Shade;
  duration: number;
  steps: Step[];
  /** Side view while threading: ease in, hold, ease out (seconds). */
  sideView?: { front?: number; degrees: number; times: [number, number, number, number] };
  /** Move closer as the hanging ends are gathered up to the neck. */
  closeUp?: [number, number];
  /** Begin settling a dense preview at this guide time. */
  previewFrom?: number;
  /** At the last guide, release the free lengths outside these collar rows. */
  collar?: [number, number];
  guides: [number, Path][];
}
