import type { StyleDef } from "./styles/types";
import type { Player } from "./playback/player";
import { Timeline } from "./playback/timeline";

export function createSession(style: StyleDef, player: Player, fail?: (reason: string) => void) {
  const timeline = new Timeline(style, player.setReady, fail);
  return { style, timeline, player, dispose: () => timeline.dispose() };
}
export type Session = ReturnType<typeof createSession>;
