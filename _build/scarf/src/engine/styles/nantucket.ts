import { L, R, p } from "./drape";
import type { StyleDef, Path, Station, Vec } from "./types";

// Pair a point on the diagonal fold with its matching point on the outer hem.
// The third corner falls at the centre of the back.
function panel(inner: Vec, outer: Vec): Station {
  const across: Vec = [inner[0] - outer[0], inner[1] - outer[1], inner[2] - outer[2]];
  return p(
    (inner[0] + outer[0]) / 2,
    (inner[1] + outer[1]) / 2,
    (inner[2] + outer[2]) / 2,
    across,
    Math.hypot(...across),
  );
}

const shoulder: Path = [
  panel([-0.5, 1.35, 0.76], [-1.95, 0.16, 0.78]),
  panel([-0.76, 1.61, 0.35], [-2.23, 0.27, 0.33]),
  panel([-0.82, 1.75, -0.19], [-2.21, 0.07, -0.54]),
  panel([-0.64, 1.77, -0.58], [-1.64, -0.44, -1.01]),
  panel([-0.35, 1.78, -0.8], [-0.85, -1.12, -1.21]),
];
const shawl: Path = [
  ...shoulder,
  panel([0, 1.78, -0.85], [0, -1.95, -1.26]),
  ...shoulder
    .slice()
    .reverse()
    .map(([x, y, z, [a, b, c], w]) => p(-x, y, z, [-a, b, c], w)),
];

const corner = (x: number, y: number, z: number, dir: Vec) => p(x, y, z, dir, 0.045);
const a: Vec = [1, 0.65, 0],
  b: Vec = [-1, 0.65, 0];
const hang: Path = [
  corner(-0.16, -4.43, 1.45, L),
  p(-0.47, -3.13, 1.39, L, 0.62),
  p(-0.75, -1.38, 1.51, [1, 0.28, 0.12], 1.16),
  p(-0.94, -0.31, 1.28, [1, 0.54, 0.07], 1.57),
];
const start: Path = [
  ...hang,
  ...shawl,
  ...hang
    .slice()
    .reverse()
    .map(([x, y, z, [i, j, k], w]) => p(-x, y, z, [-i, j, k], w)),
];
const lift: Path = [
  ...hang,
  ...shawl,
  p(1.03, -0.24, 1.76, b, 1.24),
  p(0.88, -1.28, 2.16, R, 0.96),
  p(0.8, -2.7, 2.38, R, 0.61),
  corner(0.72, -3.72, 2.47, R),
];

// The right branch crosses in front, then travels behind the left branch
// and out through the neck opening before the ends are pulled apart.
const crossBase: Path = [
  corner(0.4, -3.72, 1.78, L),
  p(0.53, -2.9, 1.76, L, 0.5),
  p(0.53, -1.55, 1.82, [1, 0.13, 0], 0.69),
  p(0.32, -0.4, 1.93, a, 0.42),
  p(-0.18, 0.29, 1.88, a, 0.42),
  p(-0.66, 0.56, 1.46, [1, 1, 0], 0.86),
  ...shawl,
  p(0.66, 0.62, 1.52, [-1, 1, 0], 0.87),
  p(0.29, 0.45, 2.04, b, 0.46),
  p(-0.12, 0.09, 2.37, b, 0.4),
];
const crossed: Path = [
  ...crossBase,
  p(-0.62, -0.63, 2.42, b, 0.5),
  p(-0.76, -1.74, 2.39, R, 0.68),
  p(-0.68, -2.77, 2.34, R, 0.44),
  corner(-0.61, -3.52, 2.28, R),
];
const curl: Path = [
  ...crossBase,
  p(-0.82, -0.86, 2.41, b, 0.51),
  p(-1.04, -1.8, 2.34, R, 0.53),
  p(-1.02, -2.45, 2.02, R, 0.38),
  corner(-0.95, -2.62, 1.42, R),
];
const behind: Path = [
  ...crossBase,
  p(-0.88, -0.81, 2.46, b, 0.48),
  p(-1.23, -1.64, 2.31, b, 0.45),
  p(-1.29, -1.96, 1.86, b, 0.38),
  corner(-1.18, -1.47, 1.36, b),
];
const scoop: Path = [
  ...crossBase,
  p(-0.87, -0.77, 2.46, b, 0.46),
  p(-1.23, -1.31, 2.03, b, 0.47),
  p(-1.24, -1.32, 1.58, b, 0.44),
  p(-0.89, -0.78, 1.44, b, 0.35),
  corner(-0.52, -0.28, 1.42, b),
];
const through: Path = [
  ...crossBase,
  p(-0.76, -0.55, 2.31, b, 0.37),
  p(-0.98, -0.75, 1.93, b, 0.36),
  p(-0.72, -0.5, 1.49, b, 0.42),
  p(-0.27, 0.12, 1.33, b, 0.43),
  p(0, 0.8, 1.33, R, 0.32),
  corner(0.04, 1.68, 1.28, R),
];
const first: Path = [
  p(0.19, 0.12, 1.62, a, 0.33),
  p(-0.17, 0.43, 1.56, a, 0.38),
  p(-0.62, 0.61, 1.28, [1, 1, 0], 0.82),
  ...shawl,
  p(0.66, 0.64, 1.36, [-1, 1, 0], 0.86),
  p(0.29, 0.54, 1.71, b, 0.42),
  p(-0.12, 0.29, 1.94, b, 0.34),
  p(-0.43, 0.09, 1.68, b, 0.32),
  p(-0.21, 0.31, 1.27, b, 0.31),
  p(0.04, 0.75, 1.16, R, 0.35),
];
const pulled: Path = [
  corner(0.13, -3.66, 1.52, L),
  p(0.21, -2.83, 1.58, L, 0.49),
  p(0.29, -1.6, 1.6, L, 0.64),
  p(0.29, -0.57, 1.65, L, 0.45),
  ...first,
  p(0.06, 1.57, 1.29, R, 0.53),
  p(0.07, 2.57, 1.44, R, 0.46),
  corner(0.06, 3.32, 1.57, R),
];

// Bring both corners forward to tie a second, smaller half-knot.
const down: Path = [
  corner(0.6, -2.96, 2.24, L),
  p(0.69, -1.87, 2.26, L, 0.6),
  p(0.62, -0.83, 2.27, L, 0.47),
  p(0.5, -0.17, 2.05, L, 0.36),
  ...first,
];
const forward: Path = [
  ...down,
  p(-0.08, 1.52, 1.63, R, 0.43),
  p(-0.21, 1.86, 2.49, R, 0.48),
  p(-0.37, 1.46, 3.22, R, 0.41),
  corner(-0.49, 0.61, 3.48, R),
];
const loose: Path = [
  ...down,
  p(-0.15, 0.97, 1.76, R, 0.39),
  p(-0.35, 0.73, 2.47, R, 0.41),
  p(-0.48, -0.21, 2.73, R, 0.58),
  p(-0.58, -1.22, 2.69, R, 0.48),
  corner(-0.61, -2.29, 2.61, R),
];

const second: Path = [
  corner(-0.34, -2.84, 2.48, L),
  p(-0.44, -1.85, 2.46, L, 0.54),
  p(-0.34, -0.88, 2.48, L, 0.42),
  p(0.03, -0.42, 2.45, [1, -0.69, 0], 0.31),
  p(0.38, -0.06, 2.16, L, 0.29),
  ...first,
  p(-0.13, 0.99, 1.75, R, 0.33),
  p(-0.39, 0.56, 2.39, R, 0.33),
  p(-0.09, -0.27, 2.83, [-1, -0.68, 0], 0.31),
];
const again: Path = [
  ...second,
  p(0.48, -0.91, 2.86, [-1, -0.6, 0], 0.41),
  p(0.65, -1.65, 2.76, R, 0.35),
  corner(0.62, -2.3, 2.73, R),
];
const curlAgain: Path = [
  ...second,
  p(0.43, -0.82, 2.86, [-1, -0.55, 0], 0.38),
  p(0.72, -1.53, 2.76, R, 0.32),
  corner(0.83, -1.74, 2.02, R),
];
const tuck: Path = [
  ...second,
  p(0.49, -0.87, 2.78, [-1, -0.77, 0], 0.3),
  p(0.79, -1.03, 2.41, [-1, -0.7, 0], 0.34),
  p(0.68, -0.82, 2, [-1, -0.77, 0], 0.32),
  corner(0.12, -0.19, 1.92, [-1, -0.7, 0]),
];
const thread: Path = [
  ...second,
  p(0.28, -0.67, 2.79, [-1, -0.66, 0], 0.29),
  p(0.51, -0.81, 2.48, [-1, -0.7, 0], 0.27),
  p(0.34, -0.61, 2.13, [-1, -0.72, 0], 0.26),
  p(0.01, -0.13, 2.08, [-1, -0.58, 0], 0.26),
  p(0.04, 0.42, 2.51, R, 0.29),
  p(0.09, 0.68, 3.03, R, 0.22),
  corner(0.14, 0.82, 3.52, R),
];
const tie: Path = [
  corner(-0.57, -2.28, 1.38, L),
  p(-0.46, -1.72, 1.48, L, 0.61),
  p(-0.37, -0.87, 1.82, L, 0.56),
  p(-0.08, -0.14, 2.18, [1, -0.58, 0], 0.29),
  p(0.47, 0.11, 1.98, [0.74, -0.69, 0], 0.25),
  ...first,
  p(-0.12, 0.84, 1.66, R, 0.31),
  p(-0.38, 0.47, 2.08, R, 0.31),
  p(-0.14, 0.09, 2.45, [-1, -0.64, 0], 0.28),
  p(0.28, -0.18, 2.52, [-1, -0.7, 0], 0.26),
  p(0.41, -0.23, 2.16, [-1, -0.7, 0], 0.28),
  p(0.16, -0.12, 1.86, [-1, -0.6, 0], 0.25),
  p(0.04, 0.29, 2.14, R, 0.24),
];
const out: Path = [
  ...tie,
  p(0.11, 0.44, 2.63, R, 0.29),
  p(0.35, 0.26, 3.7, R, 0.39),
  corner(0.53, -1.78, 4.18, R),
];
// Slide the bight along the fabric while the corner is pulled forward.
function tighten(t: number): Path {
  return thread.map(([x, y, z, u, w], i) => {
    const [a, b, c, v, h] = out[i];
    const mix = (s: number, e: number) => s + (e - s) * t;
    return p(
      mix(x, a),
      mix(y, b),
      mix(z, c),
      [mix(u[0], v[0]), mix(u[1], v[1]), mix(u[2], v[2])],
      mix(w, h),
    );
  });
}
const lower: Path = [
  ...tie,
  p(0.13, 0.48, 2.46, R, 0.37),
  p(0.45, 0.18, 2.94, R, 0.35),
  p(0.52, -0.78, 2.63, R, 0.5),
  p(0.44, -1.79, 1.66, R, 0.41),
  corner(0.32, -2.71, 1.43, R),
];

// Draw both turns in towards the chest. The released length drops into the two corners.
const snug: Path = [
  p(-0.48, -2.52, 1.31, [1, 0, 0], 0.045),
  p(-0.46, -1.76, 1.46, [1, 0.15, 0.4], 0.68),
  p(-0.39, -0.92, 1.49, [1, 0.16, -0.18], 0.59),
  p(-0.087, -0.19, 1.813, [1, -0.58, 0], 0.319),
  p(0.405, 0.045, 1.678, [0.74, -0.69, 0], 0.257),
  p(0.161, 0.048, 1.44, [1, 0.65, 0], 0.323),
  p(-0.156, 0.3, 1.366, [1, 0.65, 0], 0.38),
  p(-0.598, 0.459, 1.165, [0.741, 1, 0], 0.827),
  ...shawl,
  p(0.631, 0.482, 1.216, [-0.741, 1, 0], 0.846),
  p(0.268, 0.382, 1.48, [-1, 0.65, 0], 0.413),
  p(-0.106, 0.182, 1.63, [-1, 0.65, 0], 0.333),
  p(-0.38, 0.018, 1.457, [-1, 0.65, 0], 0.313),
  p(-0.188, 0.202, 1.155, [-1, 0.65, 0], 0.31),
  p(0.033, 0.592, 1.074, [-1, 0, 0], 0.343),
  p(-0.106, 0.66, 1.422, [-1, 0, 0], 0.339),
  p(-0.337, 0.34, 1.713, [-1, 0, 0], 0.332),
  p(-0.126, 0.011, 1.996, [-1, -0.64, 0], 0.287),
  p(0.237, -0.223, 2.052, [-1, -0.7, 0], 0.274),
  p(0.36, -0.273, 1.8, [-1, -0.7, 0], 0.273),
  p(0.146, -0.17, 1.586, [-1, -0.6, 0], 0.257),
  p(0.033, 0.168, 1.766, [-1, 0, 0], 0.254),
  p(0.116, 0.329, 2.006, [-1, 0, 0], 0.384),
  p(0.371, 0.065, 2.27, [-1, 0, 0], 0.393),
  p(0.42, -0.85, 1.67, [-1, 0.18, 0.14], 0.56),
  p(0.4, -1.81, 1.52, [-1, 0.12, -0.28], 0.52),
  p(0.31, -3.24, 1.3, [-1, 0, 0], 0.045),
];

export const nantucket: StyleDef = {
  id: "nantucket",
  name: "The Nantucket",
  category: "Square",
  color: "Denim",
  level: "Intermediate",
  summary: "A triangular drape over the shoulders with two pointed ends tied at the neck.",
  duration: 25,
  sideView: { degrees: 38, times: [17.5, 19.3, 21.85, 23.7] },
  steps: [
    {
      t: 0,
      title: "Start with a triangle",
      instruction:
        "Fold your scarf diagonally. Drape it around your neck with the point down your back and the ends even in front.",
    },
    {
      t: 5,
      title: "Cross and pull",
      instruction:
        "Cross the ends at the base of your neck. Bring one end up through the opening and pull the other straight down.",
    },
    {
      t: 13,
      title: "Secure the knot",
      instruction:
        "Bring the raised end down. Cross the ends again, tuck one through the loop and tighten the knot at the base of your neck.",
    },
  ],
  guides: [
    [0, start.map(([x, y, z, d, w]) => p(x * 1.07, y + 0.58, z * 1.07, d, w))],
    [3.7, start],
    [5, start],
    [6.35, lift],
    [7.7, crossed],
    [8.41, curl],
    [8.93, behind],
    [9.55, scoop],
    [10.7, through],
    [12.55, pulled],
    [13.05, pulled],
    [14.65, forward],
    [16.1, loose],
    [17.6, again],
    [18.4, curlAgain],
    [19.1, tuck],
    [20.4, thread],
    [20.7, tighten(0.16)],
    [20.9, tighten(0.32)],
    [21.1, tighten(0.5)],
    [21.3, tighten(0.68)],
    [21.5, tighten(0.86)],
    [21.8, out],
    [23.05, lower],
    [24.55, snug],
  ],
};
