import type { StyleDef } from "../styles/types";
import { ClothSim, FPS, STRIDE } from "./cloth";
export type Chunk = { start: number; frames: Float32Array };
export const frameCount = (style: StyleDef) => Math.round(style.duration * FPS) + 1;
export function bake(style: StyleDef, emit: (c: Chunk) => void) {
  const sim = new ClothSim(style),
    total = frameCount(style);
  for (let start = 0; start < total; start += 15) {
    const count = Math.min(15, total - start);
    const frames = new Float32Array(count * STRIDE);
    for (let i = 0; i < count; i++) {
      if (i + start > 0) sim.step();
      frames.set(sim.x, i * STRIDE);
    }
    emit({ start, frames });
  }
}
