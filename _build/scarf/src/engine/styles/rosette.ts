import { p } from "./drape";
import type { Path, Station, StyleDef, Vec } from "./types";

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(t: number) {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
}

function between([x, y, z, u, w]: Station, [a, b, c, v, h]: Station, t: number): Station {
  return p(
    mix(x, a, t),
    mix(y, b, t),
    mix(z, c, t),
    [mix(u[0], v[0], t), mix(u[1], v[1], t), mix(u[2], v[2], t)],
    mix(w, h, t),
  );
}

// The two halves share a moving axis. The first part curls into a spiral
// from the collar outwards. Carry the remaining length forward in an arc
// so the loose ends can sweep around the outside without hitting the neck.
const turns = 3;
const twistRows = 19;
const freeRows = 12;
const initialRadius = 0.38;
const pitch = 0.027;
// Arc length of about 1 1/4 turns. Keep the eye open until the
// loose rows pass through, then cinch the coil around both strands.
const total = 3.76;
const startAngle = Math.atan(pitch / initialRadius);
const finalRadius = Math.sqrt(initialRadius ** 2 + 2 * pitch * total);

function axis(length: number, wound: number, lift: number) {
  const s = Math.min(wound, length);
  const radius = Math.sqrt(initialRadius ** 2 + 2 * pitch * s);
  const theta = startAngle + (radius - initialRadius) / pitch;
  const angle = theta - Math.atan(pitch / radius);
  const nx = Math.cos(angle),
    ny = -Math.sin(angle);
  const free = length - s;
  const tilt = lift * 1.29 * ease((total - wound) / 1.75);
  const bend = Math.min(tilt, free / 0.64);
  const straight = free - 0.64 * bend;
  const reach = 0.64 * Math.sin(bend) + straight * Math.cos(bend);
  const forward = 0.64 * (1 - Math.cos(bend)) + straight * Math.sin(bend);
  const x = -0.93 + radius * Math.cos(theta);
  const y = 1.435 - radius * Math.sin(theta);
  const z = 1.19 + 0.062 * (theta - startAngle);
  return {
    x: mix(0, x, lift) + ny * reach,
    y: mix(0.92, y, lift) - nx * reach,
    z: mix(1.57 + 0.31 * ease(length / 3), z, lift) + forward,
    // Orthogonal axes across the bundle and towards the viewer.
    offset(phase: number): Vec {
      const a = Math.cos(phase),
        b = Math.sin(phase);
      return [
        a * nx - b * ny * Math.sin(bend),
        a * ny + b * nx * Math.sin(bend),
        b * Math.cos(bend),
      ];
    },
  };
}

// Pairs of material rows travel together. At first the free length
// hangs in a bight in front of the chest. Feed both tips under the band,
// raise them behind it and pull them forwards through the spiral.
function thread(sign: number, time: number): Path {
  const point = (x: number, y: number, z: number, spread = 0.135, width = 0.13, tilt = 0) =>
    p(x + sign * spread, y, z, [-sign, tilt, 0], width);
  const root = (x: number, y: number, z: number, dy: number, dx: number) =>
    p(x + sign * dx, y - sign * dy, z, [-0.45 * sign, -0.28 * sign, -sign], 0.13);
  const lift: Path = [
    root(-1.07, 0.74, 1.69, 0.105, 0.03),
    root(-1.2, 0.59, 1.68, 0.07, 0.08),
    point(-1.26, 0.39, 1.67),
    point(-1.28, 0.19, 1.64),
    point(-1.28, -0.01, 1.58),
    point(-1.26, -0.17, 1.44),
    point(-1.22, -0.24, 1.24),
    point(-1.17, -0.15, 1.055),
    point(-1.12, 0.045, 1.04),
    point(-1.07, 0.245, 1.01),
    point(-1.015, 0.45, 0.97),
    point(-0.97, 0.67, 0.92),
  ];
  const under: Path = [
    root(-1.07, 0.74, 1.69, 0.105, 0.03),
    root(-1.16, 0.58, 1.64, 0.055, 0.09),
    point(-1.2, 0.39, 1.6),
    point(-1.2, 0.22, 1.48),
    point(-1.17, 0.125, 1.31),
    point(-1.13, 0.17, 1.1),
    point(-1.08, 0.35, 0.96),
    point(-1.03, 0.535, 0.83),
    point(-1, 0.7, 0.68),
    point(-0.937, 0.91, 0.61),
    point(-0.84, 1.14, 0.58, 0.109, 0.1),
    point(-0.84, 1.375, 0.62, 0.112, 0.106),
  ];
  const eye: Path = [
    root(-1.07, 0.74, 1.67, 0.105, 0.03),
    root(-1.135, 0.59, 1.58, 0.05, 0.09),
    point(-1.15, 0.415, 1.45),
    point(-1.125, 0.35, 1.24),
    point(-1.07, 0.475, 1.02),
    point(-1.0, 0.67, 0.79),
    point(-0.93, 0.905, 0.625),
    point(-0.836, 1.145, 0.58, 0.11, 0.105),
    point(-0.841, 1.36, 0.63, 0.11, 0.105),
    point(-0.875, 1.5, 0.76),
    point(-0.9, 1.52, 0.98),
    point(-0.93, 1.515, 1.2),
  ];
  const through: Path = [
    root(-1.06, 0.77, 1.57, 0.085, 0.065),
    point(-1.065, 0.68, 1.37),
    point(-1.04, 0.65, 1.14),
    point(-1.01, 0.65, 0.9),
    point(-0.99, 0.74, 0.68),
    point(-0.94, 0.96, 0.62),
    point(-0.841, 1.2, 0.62, 0.11, 0.104),
    point(-0.86, 1.432, 0.741, 0.112, 0.104),
    point(-0.93, 1.445, 0.965),
    point(-0.93, 1.445, 1.235),
    point(-0.93, 1.445, 1.505),
    point(-0.93, 1.445, 1.77),
  ];
  const petals: Path = [
    root(-1.01, 0.78, 1.34, 0.074, 0.073),
    point(-1.02, 0.82, 1.11),
    point(-0.99, 0.79, 0.86),
    point(-0.96, 0.88, 0.65),
    point(-0.89, 1.12, 0.62, 0.11, 0.11),
    point(-0.835, 1.34, 0.74, 0.11, 0.11),
    point(-0.87, 1.365, 1.005, 0.09),
    point(-0.85, 1.37, 1.26, 0.09),
    point(-0.845, 1.4, 1.47, 0.11, 0.19),
    point(-0.85, 1.33, 1.635, 0.165, 0.27, 0.35),
    point(-0.86, 1.16, 1.68, 0.255, 0.41, 0.5),
    point(-0.87, 0.99, 1.635, 0.345, 0.56, 0.67),
  ];
  // Keep each row on its own strand through the entire feed.
  const raise = ease((time - 31.5) / 1.8);
  const enter = ease((time - 33.3) / 1.2);
  const pull = ease((time - 34.5) / 1.2);
  const fan = ease((time - 35.7) / 2.7);
  return lift.map((v, i) => {
    const behind = between(v, under[i], raise);
    const inside = between(behind, eye[i], enter);
    const outside = between(inside, through[i], pull);
    return between(outside, petals[i], fan);
  });
}

function arm(sign: number, time: number): Path {
  const lower = 1 - ease(time / 3.5);
  const gather = ease((time - 4) / 1.75);
  const progress = ease((time - 5.25) / 7.35);
  const lift = ease((time - 13) / 2.55);
  const wrap = ease((time - 15.55) / 13.05);
  // Each successive turn takes up more length as the radius grows.
  const radius = mix(initialRadius, finalRadius, wrap);
  const wound = (radius ** 2 - initialRadius ** 2) / (2 * pitch);
  const tuck = ease((time - 29) / 2.5);
  const path: Path = [];
  for (let i = 0; i <= twistRows + freeRows; i++) {
    const u = i / twistRows,
      tail = Math.max(0, (i - twistRows) / freeRows);
    const axisLength = Math.min(u, 1) * total + tail * mix(1.48, 1.83, lift);
    const line = axis(axisLength, wound, lift);
    // Advance the twisting hands from the neck to the hem. Everything
    // beyond their grip follows the rotation without acquiring extra turns.
    const phase = -2 * Math.PI * turns * Math.min(u, progress);
    const [dx, dy, dz] = line.offset(phase);
    const pinched = ease((progress - Math.min(1, u) + 0.15) / 0.15) * (1 - ease(tail));
    const r = mix(0.22, 0.098, pinched) + tail * 0.105;
    const across = line.offset(
      phase + mix(0.35 + 0.52 * lift, 1.42, pinched) - 0.91 * (1 - lift) * tail,
    );
    const neck = lift * ease(1 - i / 2);
    const ribbon = p(
      line.x + sign * r * dx,
      line.y + sign * r * dy,
      line.z + sign * r * dz,
      [-sign * mix(across[0], 1, neck), -sign * across[1], -sign * mix(across[2], 0.16, neck)],
      mix(0.33, 0.2 - 0.04 * lift + 0.047 * lift * ease(i / 7), pinched) +
        (0.25 - 0.235 * lift) * tail,
    );
    const drape = p(
      sign * (0.62 + 0.15 * ease(u * 2) + 0.08 * lower),
      0.92 + lower * 0.5 - i * 0.19,
      1.07 + 0.33 * ease(u * 2) + 0.11 * Math.sin(u * 3),
      [-sign, 0.18 * (1 - ease(u * 4)), 0.13 * Math.sin(u * 5)],
      0.46 + 0.24 * ease(u),
    );
    path.push(between(drape, ribbon, gather));
  }
  if (time <= 29) return path;
  const ends = thread(sign, time);
  const tighten = ease((time - 35.7) / 2.7);
  for (let i = 0; i <= twistRows; i++) {
    const v = path[i];
    v[0] += tighten * (0.08 - 0.32 * (v[0] + 0.93));
    v[1] += tighten * (-0.07 - 0.3 * (v[1] - 1.435));
    v[2] -= tighten * (0.095 + (0.19 * i) / twistRows);
    v[4] += 0.125 * tighten * ease(i / 5);
  }
  // Sweep the hems down and apart. Bow the middle of the fold
  // forward to keep it clear while the tips turn back toward the neck.
  for (let j = 0; j < freeRows; j++) {
    const i = twistRows + 1 + j;
    const tip = between(path[i], ends[j], tuck);
    const curl = ((j + 1) / freeRows) * Math.sin(Math.PI * tuck);
    tip[1] -= 0.9 * curl;
    tip[0] += (-0.24 + 0.25 * sign) * curl;
    tip[2] += 0.32 * Math.sin(Math.PI * tuck) * Math.sin((Math.PI * (j + 1)) / freeRows);
    path[i] = tip;
  }
  return path;
}

function pose(time: number): Path {
  // 32 rows on each arm, joined by 4 + 15 + 6 rows around the neck.
  const left = arm(-1, time),
    right = arm(1, time);
  const rise = 0.5 * (1 - ease(time / 3.5));
  const nape: Path = [];
  for (let i = 0; i <= 14; i++) {
    const angle = mix(-0.45, Math.PI + 0.45, i / 14);
    nape.push(
      p(
        -0.86 * Math.cos(angle),
        1.38 + 0.12 * Math.sin(angle) + rise,
        -0.86 * Math.sin(angle),
        [0.35 * Math.cos(angle), 1, 0],
        0.52,
      ),
    );
  }
  function join(root: Station, neck: Station, count: number, sign: number): Path {
    const result: Path = [];
    for (let j = 1; j < count; j++) {
      const u = j / count;
      const [x, y, z, , width] = between(root, neck, u);
      const bow = Math.sin(Math.PI * u);
      result.push(
        p(
          x + sign * 0.13 * bow,
          y - 0.07 * bow,
          z + (0.14 - 0.19 * ease((time - 13) / 2.55)) * bow,
          [-sign * (1 - u), 0.38 + u, 0],
          width,
        ),
      );
    }
    return result;
  }
  // Lift the band away from the neck, keeping the return channel
  // behind it clear until both ends come through the centre.
  const close = ease((time - 35.7) / 2.7);
  const band: Path = [
    p(-0.69, 1.24, 1.04 - 0.07 * close, [0.72, 1, -0.35], 0.19),
    p(-0.89, 1.095, 0.96 - 0.145 * close, [-0.1, 1, -0.12], 0.26),
    p(-1.168, 1.105, 0.855 - 0.135 * close, [0.22, 1, 0], 0.32),
    p(-1.175, 1.215, 0.587 - 0.065 * close, [0.16, 1, 0.05], 0.32),
  ];
  const bridge = join(left[0], nape[0], 5, -1).map((v, i) =>
    between(v, band[i], ease((time - 17) / 6)),
  );
  return [
    ...left.toReversed(),
    ...bridge,
    ...nape,
    ...join(right[0], nape[14], 7, 1).reverse(),
    ...right,
  ];
}

// Generate the dense guides only when this lesson is opened.
let guides: StyleDef["guides"] | undefined;
export const rosette: StyleDef = {
  id: "rosette",
  name: "The Rosette",
  category: "Oblong",
  skinny: true,
  sampling: "rows",
  level: "Intermediate",
  color: "Wine",
  duration: 39,
  summary: "Turn a slim scarf into a flower that sits just to one side of your neck.",
  steps: [
    {
      t: 0,
      title: "Even out the ends",
      instruction:
        "Drape a long, skinny scarf around the back of your neck. Let both ends hang evenly in front.",
    },
    {
      t: 4,
      title: "Twist the ends together",
      instruction:
        "Start near your neck and twist the two ends together. Leave the last few inches loose.",
    },
    {
      t: 13,
      title: "Coil the twist",
      instruction:
        "Lift the twist to one side of your neck. Wind it around its base, leaving the center open.",
    },
    {
      t: 29,
      title: "Thread the spiral",
      instruction:
        "Slip both ends up under the neck band and forward through the eye of the spiral. Pull snug, then fan out the tips like petals.",
    },
  ],
  collar: [31, 57],
  previewFrom: 29,
  closeUp: [28.5, 31.3],
  sideView: { front: -35, degrees: -72, times: [28, 31.2, 33.3, 37.4] },
  get guides(): StyleDef["guides"] {
    return (guides ??= Array.from({ length: 38.5 * 4 + 1 }, (_, i) => [i / 4, pose(i / 4)]));
  },
};
