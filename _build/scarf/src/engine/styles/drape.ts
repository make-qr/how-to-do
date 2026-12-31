import type { Path, Station, Vec } from "./types";

export const L: Vec = [1, 0, 0];
export const R: Vec = [-1, 0, 0];
export const U: Vec = [0, 1, 0];
export const D: Vec = [0, -1, 0];

export function p(x: number, y: number, z: number, across: Vec = U, w = 0.84): Station {
  return [x, y, z, across, w];
}

export function tail(x: number, y: number, z: number, dir: Vec = R, w = 1.06): Station {
  return p(x, y, z, dir, w);
}

export const nape: Path = [
  p(-0.83, 1.26, 0.45, [0.56, 0.9, -0.26]),
  p(-0.83, 1.46, -0.25),
  p(-0.54, 1.51, -0.7),
  p(0.03, 1.52, -0.83),
  p(0.64, 1.46, -0.61),
  p(0.83, 1.36, -0.14),
  p(0.8, 1.19, 0.54, [-0.48, 0.9, -0.2]),
];

export function left(y = -2.45, x = -0.75): Path {
  return [
    tail(x, y, 1.28, [1, 0.08, 0.18]),
    tail(x - 0.08, y * 0.45, 1.37, [1, 0, 0.28]),
    p(-0.74, 0.13, 1.1, [1, 0.12, 0.12], 0.98),
    p(-0.68, 0.77, 0.88, [0.92, 0.46, -0.12]),
  ];
}
export function right(y = -2.34, x = 0.77): Path {
  return [
    p(0.74, 0.71, 0.94, [-0.9, 0.52, -0.18]),
    p(0.75, 0.1, 1.16, [-1, 0.12, 0.15], 0.96),
    tail(x + 0.08, y * 0.48, 1.38, [-1, 0, 0.22]),
    tail(x, y, 1.27, [-1, 0.07, 0.1]),
  ];
}

export function raised(path: Path, amount = 0.56): Path {
  return path.map(([x, y, z, a, w]) => p(x * 1.15, y + amount, z * 1.13, a, w));
}

export const drape: Path = [...left(), ...nape, ...right()];
