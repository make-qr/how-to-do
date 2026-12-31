import { drape, raised, left, right, nape } from "./drape";
import type { StyleDef } from "./types";
export const classic: StyleDef = {
  category: "Oblong",
  name: "Classic Drape",
  id: "classic-drape",
  color: "Denim",
  level: "Easy",
  duration: 12,
  summary: "An open, simple drape that shows off the full length of your scarf.",
  steps: [
    {
      t: 0,
      title: "Find the center",
      instruction:
        "Hold the middle of the scarf behind your neck with the ends out to either side.",
    },
    {
      t: 4,
      title: "Bring the ends forward",
      instruction: "Lay the scarf across your shoulders and let both ends fall in front.",
    },
    {
      t: 8,
      title: "Even out the sides",
      instruction: "Slide the scarf gently until the ends line up, then spread the fabric flat.",
    },
  ],
  guides: [
    [0, raised([...left(-2.05, -2.01), ...nape, ...right(-2.05, 2.01)], 0.82)],
    [3.7, raised([...left(-2.46, -1.62), ...nape, ...right(-2.25, 1.62)], 0.38)],
    [7.6, [...left(-2.86), ...nape, ...right(-1.94)]],
    [11, drape],
  ],
};
