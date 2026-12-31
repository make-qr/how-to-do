import type { StyleDef } from "../styles/types";
import { bake } from "./bake";
self.onmessage = (e: MessageEvent<StyleDef>) =>
  bake(e.data, (chunk) => self.postMessage(chunk, { transfer: [chunk.frames.buffer] }));
