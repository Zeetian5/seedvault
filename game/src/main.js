// SEEDVAULT entry: boot the world, stage the cover moment, wire
// keyboard + mouse, and run the animation loop.
import { createWorld } from './world.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const world = createWorld();
stageShot('cover', world);
const renderer = createRenderer(document.getElementById('c'));

addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  world.keys[key] = true;
  if (key === '1') world.decide(1);
  if (key === '2') world.decide(2);
  if (key === 'f') world.state.flaps = (world.state.flaps + 1) % 4;
  if (key === 'g') world.state.gear = !world.state.gear;
});
addEventListener('keyup', (e) => { world.keys[e.key.toLowerCase()] = false; });
addEventListener('mousemove', (e) => {
  world.state.x = (e.clientX / innerWidth - 0.5) * 1.6;
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  world.step(dt);
  renderer.draw(world.state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
