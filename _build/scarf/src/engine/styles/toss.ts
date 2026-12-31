import { left, right, p, tail, nape, raised, U, L } from "./drape";
import type { StyleDef, Path } from "./types";

const begin = [...left(-2.27), ...nape, ...right(-3.14)];
const lifted: Path = [
  ...left(-2.13),
  ...nape,
  p(0.81, 0.88, 1.23, [-0.6, 0.89, 0]),
  p(0.52, 0.75, 1.99, [-0.1, 1, 0.2]),
  p(-0.23, 0.63, 2.42, [0.21, 1, 0]),
  p(-1.04, 0.37, 2.46, [-0.56, 0.91, 0]),
  tail(-1.67, -0.19, 2.42, [-0.85, 0.52, 0]),
  tail(-1.93, -1.68, 2.43, [-1, 0, 0]),
];
const long: Path = [
  ...left(-2),
  ...nape,
  p(0.7, 0.91, 1.09),
  p(-0.14, 0.61, 1.48),
  p(-1.48, 0.73, 1.73),
  p(-2.38, 1.01, 1.29),
  tail(-3.12, 0.84, 0.91, U),
];
const done: Path = [
  ...left(-2.24),
  ...nape,
  p(0.66, 1.05, 1.01),
  p(0.19, 0.64, 1.29, [0.66, 1, 0]),
  p(-0.52, 0.44, 1.43),
  p(-1.34, 1.1, 0.86),
  p(-1.53, 1.04, 0.03, [0.3, 1, 0]),
  p(-1.38, 0.53, -0.98, [1, 0.45, 0]),
  tail(-1.28, -1.18, -1.2, L),
];
export const toss: StyleDef = {
  category: "Oblong",
  name: "Shoulder Toss",
  id: "shoulder-toss",
  color: "Honey",
  level: "Easy",
  duration: 12,
  summary: "A casual, asymmetric look with one end swept over the opposite shoulder.",
  steps: [
    {
      t: 0,
      title: "Start with a drape",
      instruction: "Place the scarf around your neck, leaving one end slightly longer.",
    },
    {
      t: 4,
      title: "Sweep it across",
      instruction: "Bring the long end loosely across your chest toward the opposite shoulder.",
    },
    {
      t: 8,
      title: "Let it fall back",
      instruction: "Drop the end behind your shoulder and shape the diagonal fold in front.",
    },
  ],
  guides: [
    [0, raised(begin)],
    [3.4, begin],
    [5.92, lifted],
    [7.9, long],
    [9.3, [...long.slice(0, -2), p(-2.05, 1.48, 0.31), p(-2.52, 0.75, -1.38, [0.46, 0.82, -0.18])]],
    [11, done],
  ],
};
