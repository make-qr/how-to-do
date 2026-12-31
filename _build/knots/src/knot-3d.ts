// 3D knot lessons for the guides. Rope simulation adapted from behnamazimi/knots (MIT).
import { bowline } from "./engine/knots/bowline";
import { cloveHitch } from "./engine/knots/clove-hitch";
import { slipKnot } from "./engine/knots/slip-knot";
import { squareKnot } from "./engine/knots/square-knot";
import { Player } from "./engine/playback/player";
import { createKnotSession } from "./engine/session";
import { KnotViewer } from "./engine/render/viewer";
import { mountPalomar } from "./palomar";
import { mountPurse } from "./purse";

export interface Events { draw(): void; change(): void; fail(): void }
const knots = [bowline, cloveHitch, slipKnot, squareKnot];

export function mount(canvas: HTMLCanvasElement, id: string, color: string, on: Events) {
  if (id === "palomar-knot") return mountPalomar(canvas, on);
  if (id === "purse-handle") return mountPurse(canvas, color, on);
  const knot = knots.find((k) => k.id === id);
  if (!knot) throw new Error("Unknown knot: " + id);
  const player = Player.forKnot(knot), viewer = new KnotViewer(canvas);
  let session;
  try { session = createKnotSession(knot, player, undefined, on.fail); } catch (error) { viewer.dispose(); throw error; }
  viewer.show(session, on.draw);
  const stop = player.subscribe(on.change);
  return {
    player, zoom: (factor: number) => viewer.zoom(factor), reset: () => viewer.resetView(), setColor() {},
    dispose() { stop(); session.dispose(); viewer.dispose(); }
  };
}
