import type { StyleDef } from "../styles/types";
import { frameCount, type Chunk } from "../sim/bake";
import { ClothSim, FPS, STRIDE } from "../sim/cloth";
import SimulationWorker from "../sim/worker?worker&inline";

export class Timeline {
  private frames: Float32Array;
  private out = new Float32Array(STRIDE);
  private worker: Worker;
  readonly preview: Float32Array;
  ready = 0;
  constructor(style: StyleDef, progress: (ready: number) => void, fail?: (reason: string) => void) {
    const total = frameCount(style);
    this.frames = new Float32Array(total * STRIDE);
    this.preview = new ClothSim(style, true).x;
    this.frames.set(new ClothSim(style).x);
    const worker = (this.worker = new SimulationWorker());
    worker.onmessage = (event: MessageEvent<Chunk>) => {
      const { start, frames } = event.data;
      this.frames.set(frames, start * STRIDE);
      const count = start + frames.length / STRIDE;
      this.ready = (count - 1) / FPS;
      if (count >= total) worker.terminate();
      progress(this.ready);
    };
    worker.onerror = (e) => { worker.terminate(); fail?.(e.message || "Simulation could not start."); };
    worker.postMessage(style);
  }
  sample(time: number) {
    const f = Math.max(0, Math.min(time, this.ready)) * FPS;
    const i = Math.floor(f),
      t = f - i;
    const a = i * STRIDE,
      b = Math.min(a + STRIDE, this.frames.length - STRIDE);
    for (let j = 0; j < STRIDE; j++)
      this.out[j] = this.frames[a + j] * (1 - t) + this.frames[b + j] * t;
    return this.out;
  }
  dispose() {
    this.worker.terminate();
  }
}
