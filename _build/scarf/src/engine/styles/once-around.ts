import { left, nape, p, raised, tail, U, R } from "./drape";
import type { Path, StyleDef } from "./types";

// Keep the tip in front of the standing end until it clears the shoulder.
const start = [...left(-1.94), ...nape];
const hanging: Path = [
  ...start,
  p(0.8, 0.71, 1.03, [-0.91, 0.45, 0]),
  tail(0.94, 0.08, 1.35),
  tail(1.25, -1.28, 1.66, [-1, -0.2, 0]),
  tail(1.6, -3.2, 1.72, R),
  tail(1.73, -8.41, 1.73, R),
];
const lifted: Path = [
  ...start,
  p(0.92, 1, 1.23, [-0.61, 0.75, 0.1]),
  p(1.31, 0.78, 2, [-0.83, 0.33, 0.49]),
  tail(1.61, -0.51, 2.69, [-1, -0.05, 0.32]),
  tail(1.71, -3, 2.79, R),
  tail(1.84, -7.69, 2.81, R),
];
const forward: Path = [
  ...start,
  p(0.81, 1.04, 1.26),
  p(0.24, 0.77, 2.24),
  p(-0.86, 0.68, 2.65, [-0.3, 0.95, 0]),
  p(-1.72, 0.17, 2.62, [-0.92, 0.4, 0]),
  tail(-2.04, -2.02, 2.53, R),
  tail(-2.23, -6.21, 2.51, R),
];
const across: Path = [
  ...start,
  p(0.66, 1.13, 1.07),
  p(0.01, 0.7, 1.46, [0.23, 1, 0]),
  p(-1.25, 0.63, 1.65),
  p(-2.53, 1.1, 1.48),
  p(-3.07, 0.64, 1.41, [-1, 0.6, 0]),
  tail(-3.16, -1.97, 1.23, R),
  tail(-3.01, -5.14, 1.23, R),
];
const side: Path = [
  ...start,
  p(0.66, 1.13, 1.07),
  p(0.01, 0.7, 1.46, [0.23, 1, 0]),
  p(-1.21, 0.79, 1.42),
  p(-2.48, 1.31, 0.79),
  p(-3.06, 0.81, 0.17, [-0.45, 0.66, -0.78]),
  tail(-3.03, -1.86, -0.38, [-0.45, 0.1, -1]),
  tail(-3.07, -4.54, -0.47, [-0.45, 0, -1]),
];
const loop: Path = [
  ...left(-2.46),
  ...nape.slice(0, -1),
  p(0.79, 1.27, 0.52, U, 0.88),
  p(0.6, 1.05, 1.02, [0.14, 1, -0.2], 0.92),
  p(0.05, 0.73, 1.33, [0.26, 1, -0.22], 0.94),
  p(-0.61, 0.72, 1.43, [-0.3, 1, -0.14], 0.91),
  p(-1.28, 1, 0.81),
  p(-1.18, 1.19, -0.06),
];

const sweep: Path = [
  ...loop,
  p(-1.51, 1.33, -0.78),
  p(-1.87, 1.04, -1.62, [-0.3, 0.78, -0.54]),
  tail(-1.91, -0.27, -2.04, [0, 0.19, -1], 0.77),
  tail(-1.71, -3.51, -2.23, [0.28, 0.03, -1]),
];
const behind: Path = [
  ...loop,
  p(-0.86, 1.22, -0.91),
  p(-0.08, 1.18, -1.39),
  p(1.02, 1.26, -1.77),
  p(1.86, 0.92, -1.94, [0.79, 0.93, -0.27]),
  tail(2.32, -0.27, -1.97, [1, 0.28, -0.23], 0.8),
  tail(2.45, -2.33, -1.92, [1, 0.12, -0.16]),
];
const around: Path = [
  ...loop,
  p(-0.74, 1.21, -0.97),
  p(-0.03, 1.17, -1.16),
  p(0.96, 1.18, -0.97),
  p(2.09, 1.27, -0.62),
  p(2.99, 0.67, -0.29, [0.28, 0.58, 1]),
  tail(3.12, -1.45, -0.07, [0.01, 0, 1]),
];
const wrapped: Path = [
  ...loop,
  p(-0.74, 1.16, -0.97),
  p(-0.02, 1.09, -1.15),
  p(0.77, 1.05, -0.93),
  p(1.18, 1.06, -0.24),
  p(1.29, 1.07, 0.49, [-0.36, 0.91, 0.26]),
];
const loose: Path = [
  ...wrapped,
  p(1.54, 0.66, 1.24, [-0.58, 0.6, 0.52]),
  tail(1.91, -0.05, 1.67, [-1, 0.02, 0.42]),
  tail(2.01, -1.62, 1.71, R),
];
const done: Path = [
  ...wrapped,
  p(1.08, 0.57, 1.14, [-0.91, 0.36, 0.34], 0.9),
  tail(0.74, -0.13, 1.41, [-1, 0.08, 0.2]),
  tail(0.59, -1.06, 1.48, [-1, 0.04, 0.15]),
  tail(0.66, -1.96, 1.44, [-1, 0.13, -0.12]),
];
export const onceAround: StyleDef = {
  category: "Oblong",
  id: "once-around",
  name: "Once Around",
  level: "Easy",
  color: "Cinnamon",
  duration: 16,
  summary: "A relaxed, everyday wrap that adds warmth without too much bulk.",
  steps: [
    {
      t: 0,
      title: "Drape the scarf",
      instruction: "Place the scarf behind your neck with one end longer than the other.",
    },
    {
      t: 4,
      title: "Cross the long end",
      instruction: "Lift the longer end and bring it across the front of your neck.",
    },
    {
      t: 8,
      title: "Wrap it around",
      instruction: "Pass it behind your neck and bring it back over the same shoulder.",
    },
    {
      t: 12,
      title: "Adjust the ends",
      instruction: "Let both ends hang in front and loosen the loop for a comfortable fit.",
    },
  ],
  guides: [
    [0, raised(hanging, 0.41)],
    [3.75, hanging],
    [5.1, lifted],
    [6.62, forward],
    [7.95, across],
    [8.6, side],
    [9.35, sweep],
    [10.36, behind],
    [11.16, around],
    [12.12, loose],
    [15, done],
  ],
};
