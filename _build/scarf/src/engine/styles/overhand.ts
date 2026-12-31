import { left, right, p, tail, nape, raised, L, R } from "./drape";
import type { StyleDef, Path } from "./types";

const start = [...left(-2.41), ...nape, ...right(-6.41)];
const reach = [
  ...left(-2.39),
  ...nape,
  p(0.91, 0.71, 1.41, [-1, 0.56, 0.1]),
  p(1.15, -0.18, 2.08, R, 0.82),
  tail(1.21, -1.45, 2.39),
  tail(1.11, -5.96, 2.42),
];
// Keep a hand's breadth behind the short end so the tip can turn under it.
const base: Path = [
  tail(0.81, -2.52, 1.42, L),
  p(0.62, -1.16, 1.76, [1, 0.32, 0], 0.82),
  p(0.24, -0.28, 1.99, [0.94, 0.64, 0], 0.57),
  p(-0.24, 0.32, 1.91, [0.86, 0.88, 0.04], 0.55),
  p(-0.64, 0.77, 1.27, [0.9, 0.54, 0], 0.69),
  ...nape,
];
const top: Path = [
  ...base,
  p(0.71, 0.83, 1.36, [-0.69, 0.8, 0], 0.68),
  p(0.4, 0.48, 2.06, [-0.65, 0.83, 0], 0.54),
  p(-0.13, 0.06, 2.46, [-0.65, 0.85, 0], 0.56),
];
const cross: Path = [
  ...top,
  p(-0.63, -0.49, 2.47, [-0.91, 0.59, 0], 0.64),
  tail(-1.02, -1.4, 2.43),
  tail(-1.16, -4.07, 2.34),
];
const under: Path = [
  ...top,
  p(-1.13, -0.89, 2.52, [-0.8, 0.67, 0], 0.58),
  p(-1.51, -1.54, 2.06, [-0.9, 0.62, 0], 0.54),
  p(-1.49, -1.56, 1.67, [-0.91, 0.49, 0], 0.54),
  tail(-0.96, -0.74, 1.48, [-0.85, 0.58, 0.02], 0.62),
];
const turn: Path = [
  ...top,
  p(-0.6, -0.36, 2.25, [-0.71, 0.81, 0], 0.56),
  p(-0.69, -0.44, 1.79, [-0.77, 0.73, 0], 0.51),
  p(-0.45, -0.25, 1.51, [-0.83, 0.73, 0.05], 0.53),
];
const through: Path = [
  ...top,
  p(-0.98, -0.86, 2.37, [-0.75, 0.79, 0], 0.57),
  p(-1.15, -1.2, 1.97, [-0.9, 0.57, 0], 0.57),
  p(-0.92, -0.95, 1.49, [-0.87, 0.62, 0], 0.54),
  p(-0.16, 0.18, 1.38, [-0.92, 0.51, -0.04], 0.53),
  tail(-0.01, 0.91, 1.32, R, 0.54),
];
const pull: Path = [
  ...turn,
  p(-0.14, 0.2, 1.34, [-0.91, 0.54, 0], 0.56),
  p(0.02, 0.76, 1.21, R, 0.57),
  tail(0.04, 1.82, 1.5, R, 0.75),
];
const fold: Path = [
  ...turn,
  p(-0.12, 0.18, 1.32, [-0.87, 0.56, 0], 0.55),
  p(0.07, 0.84, 1.39, R, 0.54),
  p(0.09, 1.19, 2.12, R, 0.65),
  tail(0.12, 0.94, 3.07, R, 0.88),
];
const down: Path = [
  ...turn,
  p(-0.1, 0.19, 1.34, [-0.85, 0.5, 0], 0.53),
  p(-0.03, 0.85, 1.62, R, 0.56),
  p(-0.06, 0.92, 2.42, R, 0.65),
  p(-0.18, 0.58, 2.89, R, 0.81),
  tail(-0.27, -0.98, 2.97, R),
];
const done: Path = [
  tail(0.57, -2.16, 1.25, [1, -0.12, 0.04]),
  p(0.51, -0.91, 1.44, [1, 0.17, 0.07], 0.92),
  p(0.19, -0.03, 1.61, [1, 0.63, 0], 0.55),
  p(-0.29, 0.55, 1.57, [0.91, 0.79, 0], 0.54),
  p(-0.59, 0.84, 1.1, [0.83, 0.63, 0], 0.69),
  ...nape,
  p(0.59, 0.87, 1.11, [-0.62, 0.86, 0], 0.71),
  p(0.31, 0.63, 1.67, [-0.51, 0.94, 0], 0.55),
  p(-0.13, 0.29, 2, [-0.63, 0.92, 0], 0.55),
  p(-0.57, -0.03, 1.86, [-0.76, 0.89, 0], 0.56),
  p(-0.63, -0.04, 1.51, [-0.76, 0.89, 0], 0.54),
  p(-0.36, 0.23, 1.21, [-0.82, 0.76, 0], 0.51),
  p(-0.12, 0.66, 1.09, R, 0.53),
  p(-0.06, 0.96, 1.47, R, 0.58),
  p(-0.13, 0.94, 2.09, R, 0.64),
  p(-0.26, 0.44, 2.38, R, 0.75),
  p(-0.31, -0.46, 2.12, R, 0.94),
  tail(-0.43, -2.31, 1.65, [-1, 0.15, 0]),
];

export const overhand: StyleDef = {
  category: "Oblong",
  name: "Overhand Knot",
  id: "overhand-knot",
  color: "Wine",
  level: "Intermediate",
  duration: 20,
  summary: "A loose front knot that keeps your scarf in place under an open jacket.",
  steps: [
    {
      t: 0,
      title: "Start with uneven ends",
      instruction: "Drape the scarf behind your neck. Leave one end a handspan longer.",
    },
    {
      t: 5,
      title: "Make a cross",
      instruction: "Cross the longer end over the shorter end at your chest.",
    },
    {
      t: 10,
      title: "Tuck it under",
      instruction: "Take the long end behind the short end and up through the neck opening.",
    },
    {
      t: 15,
      title: "Spread the top layer",
      instruction: "Bring the long end down over the knot and flatten it with your fingers.",
    },
  ],
  sideView: { degrees: -26, times: [8, 10.6, 15.4, 18.4] },
  guides: [
    [0, raised(start, 0.42)],
    [4.6, start],
    [6.14, reach],
    [9.22, cross],
    [11.33, under],
    [12.96, through],
    [14.85, pull],
    [16.34, fold],
    [17.51, down],
    [19.43, done],
  ],
};
