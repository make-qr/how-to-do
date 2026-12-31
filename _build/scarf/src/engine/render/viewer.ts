import type { Session } from "../session";
import { createStage } from "./stage";
import { DressForm } from "./form";
import { ScarfMesh } from "./scarfMesh";

export class ScarfViewer {
  private stage;
  private scarf;
  constructor(canvas: HTMLCanvasElement, session: Session, color: string, onDraw: () => void) {
    const stage = (this.stage = createStage(canvas));
    const scarf = (this.scarf = new ScarfMesh(color, session.style.category, session.style.skinny)),
      body = new DressForm();
    stage.scene.add(body, scarf);
    const { player, timeline } = session;
    let last = performance.now(),
      shown = NaN,
      first = true;
    stage.renderer.setAnimationLoop((now) => {
      if (!document.hidden) player.tick(Math.min((now - last) * 0.001, 0.15));
      last = now;
      const { time, preview } = player.getSnapshot();
      const next = preview ? -1 : Math.min(time, timeline.ready);
      if (next !== shown) {
        const grid = preview ? timeline.preview : timeline.sample(next);
        stage.frame(grid, next, session.style);
        body.shade(grid);
        scarf.update(grid);
      }
      stage.render(shown !== next);
      shown = next;
      if (first) {
        first = false;
        onDraw();
      }
    });
  }
  reset() {
    this.stage.reset();
  }
  zoom(factor: number) {
    this.stage.zoom(factor);
  }
  setColor(color: string) {
    this.scarf.material.color.set(color);
    this.stage.render(true);
  }
  dispose() {
    this.stage.renderer.setAnimationLoop(null);
    this.stage.dispose();
  }
}
