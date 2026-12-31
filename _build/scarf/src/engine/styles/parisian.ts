import { p, tail, nape, raised, L, R, U } from "./drape";
import type { Path, StyleDef } from "./types";

// The fold is a U in the y/z plane. Both free ends enter from +x, pass
// between its near and far legs, and only then turn down toward the chest.
const inner = [...nape].reverse().map(([x, y, z, a]) => p(x, y + 0.04, z, a, 0.66));
const outer = nape.map(([x, y, z, a]) => p(x * 1.46, y - 0.047, z * 1.46, a, 0.68));
function pair(arm: Path, fold: Path): Path {
  const front = arm.map(([x, y, z, a, w], i) =>
    p(x + 0.21 * (1 - i / (arm.length - 1)), y - 0.046, z + 0.405, a, w),
  );
  return [...arm.slice().reverse(), ...inner, ...fold, ...outer, ...front];
}
const folded: Path = [
  p(-0.74, 0.65, 0.94, [1, 0.48, 0], 0.69),
  p(-0.74, -0.32, 1.26, L, 0.76),
  p(-0.74, -1.07, 1.4, L, 0.78),
  p(-0.73, -1.26, 1.67, L, 0.77),
  p(-0.74, -1.09, 1.94, L, 0.76),
  p(-0.77, -0.34, 1.91, L, 0.74),
  p(-0.99, 0.66, 1.52, [0.9, 0.51, 0], 0.72),
];
const open: Path = [
  p(-0.72, 0.63, 1.02, [1, 0.46, 0], 0.65),
  p(-0.65, -0.41, 1.22, L, 0.62),
  p(-0.63, -0.92, 1.48, L, 0.63),
  p(-0.62, -1.19, 2.04, L, 0.64),
  p(-0.64, -0.97, 2.65, L, 0.65),
  p(-0.69, -0.29, 2.86, L, 0.63),
  p(-0.86, 0.68, 2.58, [1, 0.15, 0], 0.64),
  p(-1.22, 1.16, 1.74, [0.74, 0.86, 0.09], 0.64),
];
const tight: Path = [
  p(-0.55, 0.81, 1, [0.92, 0.42, 0.13], 0.57),
  p(-0.23, 0.23, 1.16, [1, 0.4, 0.15], 0.53),
  p(-0.04, -0.15, 1.49, [1, 0.31, 0.1], 0.55),
  p(-0.04, -0.25, 1.85, [1, 0.21, 0], 0.55),
  p(-0.27, -0.04, 2.15, [0.93, 0.5, 0], 0.6),
  p(-0.71, 0.53, 2.1, [0.94, 0.56, 0.21], 0.62),
  p(-1.03, 1.05, 1.48, [0.59, 1, 0.13], 0.68),
];
const hang: Path = [
  p(0.74, 0.63, 1.02, [-0.9, 0.38, 0], 0.69),
  tail(0.79, -0.58, 1.4, R, 0.8),
  tail(0.8, -2.39, 1.36, R, 0.91),
];
const lift: Path = [
  p(1.12, 0.74, 1.07, [-0.9, 0.34, 0.3], 0.63),
  p(1.56, -0.21, 1.45, R, 0.62),
  p(1.48, -0.93, 1.78, [-1, 0.35, -0.25], 0.56),
  p(0.92, -1.08, 2.23, [-0.24, 1, 0], 0.54),
  tail(0.29, -0.99, 2.46, U, 0.54),
];
const ready: Path = [
  p(1.14, 0.79, 1.18, [-0.75, 0.58, 0.23], 0.55),
  p(1.52, 0.11, 1.57, [-0.94, 0.28, 0.08], 0.55),
  p(1.33, -0.24, 1.83, [-0.41, 1, -0.18], 0.54),
  p(0.58, -0.17, 1.87, U, 0.55),
  tail(0.09, -0.06, 1.84, U, 0.55),
];
const feed: Path = [
  p(0.84, 0.85, 1.13, [-0.73, 0.7, 0.2], 0.59),
  p(0.57, 0.4, 1.69, [-0.57, 0.91, 0], 0.54),
  p(-0.13, 0.13, 1.81, [-0.14, 1, 0], 0.53),
  p(-0.73, 0.08, 1.81, U, 0.54),
  tail(-1.71, 0.04, 1.79, U, 0.57),
];
const drop: Path = [
  p(0.71, 0.89, 1.08, [-0.49, 0.81, 0.12], 0.65),
  p(0.21, 0.54, 1.56, [-0.31, 1, 0], 0.6),
  p(-0.71, 0.27, 1.74, [-0.19, 1, 0], 0.59),
  p(-1.36, 0.09, 1.83, [-0.66, 0.91, 0], 0.57),
  p(-1.59, -0.53, 1.86, R, 0.62),
  tail(-1.61, -1.25, 1.8, R, 0.79),
];
const finish: Path = [
  p(0.63, 0.94, 1.04, [-0.39, 0.92, 0], 0.62),
  p(0.23, 0.61, 1.38, [-0.51, 0.87, 0], 0.53),
  p(-0.33, 0.29, 1.55, [-0.58, 0.86, 0], 0.53),
  p(-0.53, -0.12, 1.53, R, 0.56),
  p(-0.54, -0.78, 1.42, R, 0.8),
  tail(-0.36, -2.57, 1.33, [-1, 0.08, 0.14]),
];
const ends: Path = [
  p(0.89, 0.82, 1.41, [-0.31, 0.96, 0], 0.61),
  p(0.43, 0.54, 1.74, [-0.48, 1, 0], 0.52),
  p(-0.18, 0.27, 1.87, [-0.48, 1, 0.05], 0.51),
  p(-0.29, -0.24, 1.86, R, 0.55),
  p(-0.05, -0.9, 1.79, [-1, -0.26, 0.16], 0.78),
  tail(0.43, -2.21, 1.59, [-1, -0.19, 0.24]),
];

export const parisian: StyleDef = {
  category: "Oblong",
  name: "Parisian Knot",
  id: "parisian-knot",
  color: "Pine",
  level: "Easy",
  duration: 16,
  summary: "A snug folded loop that sits neatly inside a coat collar on cooler days.",
  steps: [
    {
      t: 0,
      title: "Fold and drape",
      instruction:
        "Fold in half. Bring the two ends together and lay the folded scarf behind your neck.",
    },
    {
      t: 4,
      title: "Open the loop",
      instruction: "Hold the fold open on one side and gather both loose ends on the other.",
    },
    {
      t: 8,
      title: "Thread both ends",
      instruction: "Bring the ends across your chest and pull them through the open fold.",
    },
    {
      t: 12,
      title: "Slide the knot up",
      instruction: "Pull down on the ends while nudging the loop up toward your collar.",
    },
  ],
  sideView: { degrees: 49, times: [4, 6.5, 11.6, 15.6] },
  guides: [
    [0, raised(pair(hang, folded), 0.45)],
    [3.65, pair(hang, folded)],
    [6.4, pair(hang, open)],
    [7.5, pair(lift, open)],
    [8.65, pair(ready, open)],
    [10.27, pair(feed, open)],
    [11.76, pair(drop, open)],
    [15.2, [...finish.slice().reverse(), ...inner, ...tight, ...outer, ...ends]],
  ],
};
