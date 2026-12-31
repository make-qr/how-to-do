import { tail, p, R, U } from "./drape";
import type { StyleDef, Path } from "./types";

// Each end travels out beyond the shoulder before it goes behind the wearer.
const center: Path = [
  p(-0.92, 1.25, 0.42),
  p(-0.61, 0.98, 1.04, [0.4, 1, 0]),
  p(0.06, 0.83, 1.21),
  p(0.62, 1, 1.01, [-0.4, 1, 0]),
  p(0.92, 1.25, 0.42),
];
const l: Path = [
  tail(-2.53, -2.1, 1.4, R),
  tail(-2.58, -0.43, 1.4, R),
  p(-2.45, 0.79, 1.17, [-1, 0.35, 0]),
  p(-2.05, 1.31, 0.91, [-0.45, 1, 0]),
  p(-1.35, 1.44, 0.64),
];
const wide: Path = [
  tail(-3.18, -1.55, -0.03, R),
  tail(-3.21, -0.11, 0.1, R),
  p(-3.02, 0.95, 0.18, [-1, 0.5, 0]),
  p(-2.36, 1.41, 0.27),
  p(-1.48, 1.44, 0.39),
];
const behind: Path = [
  tail(-2.6, -1.79, -1.49, R),
  tail(-2.57, -0.04, -1.35, R),
  p(-2.14, 0.91, -1.06, [-0.8, 0.62, 0]),
  p(-1.44, 1.33, -0.62, [-0.31, 1, 0]),
  p(-1.1, 1.39, -0.16),
];
const back: Path = [
  tail(-0.83, -2.43, -1.24, R),
  p(-0.75, -0.78, -1.27, R, 1.01),
  p(-0.73, 0.41, -1.11, [-1, 0.3, 0]),
  p(-0.92, 1.17, -0.63, [-0.76, 0.85, 0]),
  p(-0.98, 1.34, -0.14, U),
];
function mirror(path: Path): Path {
  return path
    .slice()
    .reverse()
    .map(([x, y, z, [a, b, c], w]) => p(-x, y, z, [-a, b, c], w));
}
const r = mirror(l),
  rest = mirror(back);
export const reverse: StyleDef = {
  category: "Oblong",
  name: "Reverse Drape",
  id: "reverse-drape",
  color: "Oat",
  level: "Easy",
  duration: 16,
  summary:
    "A clean neckline with both ends falling down your back. Rotate the view to see the finish.",
  steps: [
    {
      t: 0,
      title: "Center the scarf",
      instruction:
        "Hold the middle against the front of your neck with equal lengths on either side.",
    },
    {
      t: 4,
      title: "Take one end back",
      instruction: "Lift one end over the shoulder on the same side. Let it fall behind you.",
    },
    {
      t: 8,
      title: "Repeat on the other side",
      instruction: "Sweep the second end over your other shoulder without crossing the ends.",
    },
    {
      t: 12,
      title: "Shape the fold",
      instruction: "Draw the center down a little and even out the lengths at the back.",
    },
  ],
  guides: [
    [0, [...l, ...center.map(([x, y, z, a, w]) => p(x, y + 0.12, z + 0.61, a, w)), ...r]],
    [3.7, [...l, ...center, ...r]],
    [5.23, [...wide, ...center, ...r]],
    [6.19, [...behind, ...center, ...r]],
    [7.8, [...back, ...center, ...r]],
    [9.23, [...back, ...center, ...mirror(wide)]],
    [10.19, [...back, ...center, ...mirror(behind)]],
    [11.8, [...back, ...center, ...rest]],
    [
      15,
      [
        ...back,
        ...center.map(([x, y, z, a, w]) => p(x, y - (1 - Math.abs(x)) * 0.48, z + 0.03, a, w)),
        ...rest,
      ],
    ],
  ],
};
