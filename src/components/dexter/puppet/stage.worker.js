// Dexter's own thread. Opening WebGL can wait a second or more on a busy
// graphics chip while a page loads; here that never holds the page up, and the
// page never makes Dexter stutter. The page side is useDexterStage.js.
import { createDexterStage } from "./stage";

let stage;

async function start({ canvas, settings }) {
  canvas.addEventListener("webglcontextlost", () => self.postMessage({ failed: true }));
  try {
    stage = await createDexterStage(canvas, settings);
    if (settings.follow) stage.onHead = (...head) => self.postMessage({ head });
    // Ready once his first frame is really on the canvas.
    self.requestAnimationFrame(() => self.requestAnimationFrame(() => self.postMessage({ ready: true })));
  } catch {
    self.postMessage({ failed: true });
  }
}

self.onmessage = ({ data }) => {
  if (data.canvas) start(data);
  else stage?.[data.call](...data.args);
};
