// Small toon-3D toolkit. Parts are baked into one mesh with vertex colours plus one
// ink-outline mesh, so a whole city costs only a handful of draw calls.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const C = {
  ink: '#1C1424', white: '#FFFFFF', cream: '#FFF8EE', orange: '#FF5A1F', sun: '#FFC93C', grape: '#6A4BFF',
  mint: '#16C08C', rose: '#FF5C8A', sky: '#3B8CFF', peach: '#FFD2B0', lilac: '#D9CEFF', mintSoft: '#BDF0DA',
  sunSoft: '#FFE89A', road: '#4A4058', walk: '#EADCC8', grass: '#A9E07F', leaf: '#3FB56B', leaf2: '#7ACB4F', wood: '#A8683A', tyre: '#2A2233', glass: '#BFE6FF',
};

let ramp;
export function toonRamp() {
  if (!ramp) {
    ramp = new THREE.DataTexture(new Uint8Array([165, 215, 255]), 3, 1, THREE.RedFormat);
    ramp.minFilter = ramp.magFilter = THREE.NearestFilter;
    ramp.needsUpdate = true;
  }
  return ramp;
}

export const toonMaterial = (opts = {}) => new THREE.MeshToonMaterial({ gradientMap: toonRamp(), vertexColors: true, ...opts });

export function inkMaterial(color = C.ink) {
  const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float thick;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += normal * thick;');
  };
  return m;
}

const M = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const EU = new THREE.Euler();
const V = new THREE.Vector3();
const S = new THREE.Vector3();
const COL = new THREE.Color();

function strip(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  return g;
}

export class Kit {
  constructor() { this.solid = []; this.ink = []; this.lit = []; this.dim = []; this.stack = [new THREE.Matrix4()]; }

  /** Everything added inside fn is placed relative to this position / Y rotation / scale. */
  at(x, y, z, ry, fn, scale = 1) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(scale, scale, scale));
    this.stack.push(this.stack[this.stack.length - 1].clone().multiply(m));
    fn(this);
    this.stack.pop();
    return this;
  }

  add(geo, color, { p = [0, 0, 0], r = [0, 0, 0], s = 1, line = 0.045, into = 'solid' } = {}) {
    M.compose(V.set(...p), Q.setFromEuler(EU.set(...r)), Array.isArray(s) ? S.set(...s) : S.set(s, s, s));
    M.premultiply(this.stack[this.stack.length - 1]);
    const g = strip(geo.clone()).applyMatrix4(M);
    if (into !== 'solid') { g.deleteAttribute('normal'); this[into].push(g); return this; }
    COL.set(color);
    const n = g.attributes.position.count;
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { col[i * 3] = COL.r; col[i * 3 + 1] = COL.g; col[i * 3 + 2] = COL.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.solid.push(g);
    if (line) {
      // Weld corners so the hull grows evenly and hard-edged boxes keep closed outlines.
      const o = new THREE.BufferGeometry();
      o.setAttribute('position', g.attributes.position.clone());
      const w = mergeVertices(o, 1e-3);
      w.computeVertexNormals();
      const f = w.toNonIndexed();
      f.setAttribute('thick', new THREE.BufferAttribute(new Float32Array(f.attributes.position.count).fill(line), 1));
      this.ink.push(f);
    }
    return this;
  }

  box(w, h, d, color, o = {}) { return this.add(new THREE.BoxGeometry(w, h, d), color, o); }
  round(w, h, d, color, o = {}) { return this.add(new RoundedBoxGeometry(w, h, d, 2, o.rad ?? Math.min(w, h, d) * 0.28), color, o); }
  cyl(rt, rb, h, color, o = {}) { return this.add(new THREE.CylinderGeometry(rt, rb, h, o.seg ?? 20), color, o); }
  ball(r, color, o = {}) { return this.add(new THREE.SphereGeometry(r, 18, 12), color, o); }
  blob(r, color, o = {}) { return this.add(new THREE.IcosahedronGeometry(r, 1), color, o); }
  torus(r, t, color, o = {}) { return this.add(new THREE.TorusGeometry(r, t, 10, 24, o.arc ?? Math.PI * 2), color, o); }
  wheel(r, w, x, y, z) {
    this.cyl(r, r, w, C.tyre, { p: [x, y, z], r: [0, 0, Math.PI / 2] });
    return this.cyl(r * 0.5, r * 0.5, w + 0.05, C.white, { p: [x, y, z], r: [0, 0, Math.PI / 2], line: 0 });
  }
  /** Flat window pane; 'lit' panes glow at night, 'dim' ones stay dark. */
  pane(w, h, p, ry, lit) { return this.add(new THREE.PlaneGeometry(w, h), null, { p, r: [0, ry, 0], into: lit ? 'lit' : 'dim' }); }
  shape(shape, depth, color, o = {}) {
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2, curveSegments: 14 });
    g.center();
    return this.add(g, color, o);
  }

  build(mats, { shadow = true } = {}) {
    const group = new THREE.Group();
    const put = (list, mat, sh) => {
      if (!list.length) return;
      const mesh = new THREE.Mesh(mergeGeometries(list), mat);
      mesh.castShadow = mesh.receiveShadow = sh;
      group.add(mesh);
      list.forEach((g) => g.dispose());
    };
    put(this.solid, mats.toon, shadow);
    put(this.ink, mats.ink, false);
    put(this.lit, mats.lit, false);
    put(this.dim, mats.dim, false);
    return group;
  }
}

export const makeMaterials = () => ({
  toon: toonMaterial(),
  ink: inkMaterial(),
  lit: new THREE.MeshBasicMaterial({ color: '#7CC4F5' }),
  dim: new THREE.MeshBasicMaterial({ color: '#5E8FC4' }),
});

/** Sticker sign drawn on a canvas. */
export function signTexture(text, { bg = C.white, fg = C.ink, w = 512, h = 128, size = 78 } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, w, h);
  x.fillStyle = fg;
  x.textAlign = 'center'; x.textBaseline = 'middle';
  let px = size;
  do { x.font = `800 ${px}px "Plus Jakarta Sans", system-ui, sans-serif`; px -= 4; } while (x.measureText(text).width > w * 0.88 && px > 20);
  x.fillText(text, w / 2, h / 2 + px * 0.05);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function disposeTree(root) {
  root.traverse((o) => {
    o.geometry?.dispose();
    const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    ms.forEach((m) => { m.map?.dispose(); m.dispose(); });
  });
}

export function rng(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
