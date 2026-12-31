// 3D scarf lessons. Cloth simulation and lessons adapted from github.com/factotumXD/scarf-tying (MIT).
import { styles } from "./engine/styles";
import { colors, type Shade } from "./engine/styles/types";
import { Player } from "./engine/playback/player";
import { createSession } from "./engine/session";
import { ScarfViewer } from "./engine/render/viewer";

export function mount(canvas: HTMLCanvasElement, id: string, shade: string, on: { draw(): void; change(): void; fail(): void }) {
  const style = styles.find((s) => s.id === id);
  if (!style) throw new Error("Unknown scarf style: " + id);
  const player = Player.forStyle(style);
  const session = createSession(style, player, on.fail);
  let viewer: ScarfViewer;
  try {
    viewer = new ScarfViewer(canvas, session, colors[shade as Shade] ?? colors[style.color], on.draw);
  } catch (error) {
    session.dispose();
    throw error;
  }
  const stop = player.subscribe(on.change);
  return {
    player,
    zoom: (factor: number) => viewer.zoom(factor),
    reset: () => viewer.reset(),
    setColor: (name: string) => viewer.setColor(colors[name as Shade]),
    dispose() { stop(); session.dispose(); viewer.dispose(); }
  };
}
