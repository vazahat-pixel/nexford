// One toon model on a transparent canvas. It turns with the page scroll and leans to the pointer.
import * as THREE from 'three';
import { Kit, makeMaterials, disposeTree } from './kit';
import { models } from './models';

export function createModelView(canvas, name) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const sun = new THREE.DirectionalLight('#ffffff', 2.6); sun.position.set(3, 6, 5);
  scene.add(new THREE.HemisphereLight('#ffffff', '#FFE3C8', 1.8), sun);
  const mats = makeMaterials();
  const k = new Kit(); (models[name] || models.phone)(k);
  const m = k.build(mats, { shadow: false });
  const box = new THREE.Box3().setFromObject(m);
  const c = box.getCenter(new THREE.Vector3()); const size = box.getSize(new THREE.Vector3());
  m.position.sub(c);
  const pivot = new THREE.Group(); pivot.add(m); scene.add(pivot);
  const rad = size.length() / 2;
  let raf = 0; let last = 0; let grow = 0; let spin = 0; let sy = window.scrollY; let px = 0; let py = 0; let tx = 0; let ty = 0;
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    grow = Math.min(1, grow + dt * 1.3);
    const e = 1 - grow; const s = 1 - Math.cos(grow * 8) * e * e;
    spin += (window.scrollY - sy) * 0.006; sy = window.scrollY;
    px += (tx - px) * 0.08; py += (ty - py) * 0.08;
    const t = now / 1000;
    pivot.rotation.set(0.16 + py * 0.3, -0.5 + Math.sin(t * 0.7) * 0.4 + spin + px * 0.6 + e * e * 5, Math.sin(t * 1.1) * 0.04);
    pivot.position.y = Math.sin(t * 1.6) * rad * 0.045;
    pivot.scale.setScalar(Math.max(0.01, s));
    renderer.render(scene, camera);
  };
  return {
    pointer(x, y) { tx = x; ty = y; },
    resize(w, h) {
      renderer.setSize(w, h, false); camera.aspect = w / h;
      const f = Math.tan((camera.fov * Math.PI) / 360);
      camera.position.set(0, 0, (rad * 0.98) / (f * Math.min(1, camera.aspect))); camera.updateProjectionMatrix();
    },
    start() { if (!raf) { last = performance.now(); sy = window.scrollY; raf = requestAnimationFrame(loop); } },
    stop() { cancelAnimationFrame(raf); raf = 0; },
    dispose() { cancelAnimationFrame(raf); raf = 0; disposeTree(scene); renderer.dispose(); },
  };
}
