// The scroll journey: a toon city whose camera is driven only by scroll progress.
import * as THREE from 'three';
import { C, Kit, makeMaterials, signTexture, disposeTree, rng } from './kit';
import { models } from './models';

const PI = Math.PI;
const UP = new THREE.Vector3(0, 1, 0);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { const x = clamp(t); return x * x * (3 - 2 * x); };

const PATH = [[0, 26], [0, 10], [5, -10], [-1, -30], [-11, -50], [-5, -70], [7, -90], [5, -110], [-7, -130], [-4, -150], [0, -168], [0, -192]];
const ROAD_W = 6;
const LANE = 1.35; // India drives on the left

// kind: roof model · side: which side of the road the shop stands on (1 = right)
export const STOPS = [
  { kind: 'taxi', ride: 'taxi', side: 1, u: 0.17, sign: 'TAXI STAND', wall: C.sunSoft, trim: C.orange, pin: C.orange },
  { kind: 'burger', ride: 'scooter', side: -1, u: 0.29, sign: 'RESTAURANT', wall: '#FFC2CF', trim: C.rose, pin: C.rose },
  { kind: 'basket', ride: 'van', side: 1, u: 0.41, sign: 'DARK STORE', wall: C.mintSoft, trim: C.mint, pin: C.mint },
  { kind: 'parcel', ride: 'truck', side: -1, u: 0.53, sign: 'PORTER HUB', wall: '#BCD8FF', trim: C.sky, pin: C.sky },
  { kind: 'wrench', ride: 'serviceVan', side: 1, u: 0.65, sign: 'HOME SERVICE', wall: C.lilac, trim: C.grape, pin: C.grape },
  { kind: 'bed', ride: 'taxi', side: -1, u: 0.77, sign: 'HOTEL', wall: C.peach, trim: C.orange, pin: C.sun },
];
const U0 = 0.075;
const U_END = 0.9;

// Morning → day → sunset → night, spread over the whole scroll.
const SKY = [
  { t: 0, sky: '#FFE9C9', sun: '#FFF3DC', amb: '#FFF1E0', si: 2.5, ai: 1.75, night: 0 },
  { t: 0.22, sky: '#BFE4FF', sun: '#FFFFFF', amb: '#F1F6FF', si: 2.6, ai: 1.8, night: 0 },
  { t: 0.52, sky: '#A9DBFF', sun: '#FFFBEF', amb: '#F1F6FF', si: 2.6, ai: 1.75, night: 0 },
  { t: 0.7, sky: '#FFB27A', sun: '#FFB45E', amb: '#FFD9C2', si: 2.4, ai: 1.45, night: 0.45 },
  { t: 0.86, sky: '#4B3A86', sun: '#A79BFF', amb: '#8E84D8', si: 1.5, ai: 1.35, night: 1 },
  { t: 1, sky: '#241A44', sun: '#9C92FF', amb: '#7F78CC', si: 1.35, ai: 1.3, night: 1 },
].map((s) => ({ ...s, sky: new THREE.Color(s.sky), sun: new THREE.Color(s.sun), amb: new THREE.Color(s.amb) }));

function ribbon(curve, from, to, half, y, off = 0, steps = 260) {
  const pos = [];
  const idx = [];
  const p = new THREE.Vector3();
  const t = new THREE.Vector3();
  for (let i = 0; i <= steps; i++) {
    const u = lerp(from, to, i / steps);
    curve.getPointAt(u, p); curve.getTangentAt(u, t);
    const rx = -t.z; const rz = t.x; // right of travel
    pos.push(p.x + rx * (off - half), y, p.z + rz * (off - half), p.x + rx * (off + half), y, p.z + rz * (off + half));
    if (i < steps) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function building(k, r, w, h, d, wall, trim) {
  k.box(w, h, d, wall, { p: [0, h / 2, 0], line: 0.06 });
  k.box(w + 0.24, 0.28, d + 0.24, trim, { p: [0, h, 0], line: 0.05 });
  const floors = Math.max(1, Math.floor((h - 1.1) / 1.15));
  const cols = Math.max(2, Math.floor(w / 1.15));
  const deep = Math.max(2, Math.floor(d / 1.15));
  for (let f = 0; f < floors; f++) {
    const y = 1.55 + f * 1.15;
    for (let i = 0; i < cols; i++) k.pane(0.56, 0.66, [(i - (cols - 1) / 2) * (w / cols), y, d / 2 + 0.03], 0, r() < 0.62);
    for (let i = 0; i < deep; i++) {
      const z = (i - (deep - 1) / 2) * (d / deep);
      k.pane(0.56, 0.66, [w / 2 + 0.03, y, z], PI / 2, r() < 0.62);
      k.pane(0.56, 0.66, [-w / 2 - 0.03, y, z], -PI / 2, r() < 0.62);
    }
  }
  const x = (r() - 0.5) * w * 0.4;
  if (r() < 0.45) k.cyl(0.42, 0.42, 0.7, C.ink, { p: [x, h + 0.5, 0], seg: 14, line: 0.03 }); // the black water tank on every Indian roof
  else if (r() < 0.6) k.box(0.8, 0.5, 0.6, C.white, { p: [x, h + 0.38, 0], line: 0.03 });
}

function shop(k, s) {
  const w = 6.2; const h = 3.5; const d = 4.6;
  k.box(w + 1.4, 0.16, d + 3, C.walk, { p: [0, 0.1, 0.8], line: 0.04 });
  k.box(w, h, d, s.wall, { p: [0, h / 2 + 0.1, 0], line: 0.07 });
  k.box(w + 0.3, 0.34, d + 0.3, s.trim, { p: [0, h + 0.15, 0], line: 0.06 });
  k.pane(1.9, 1.35, [-1.75, 1.35, d / 2 + 0.04], 0, true).pane(1.9, 1.35, [1.75, 1.35, d / 2 + 0.04], 0, true);
  k.box(1.05, 1.95, 0.12, s.trim, { p: [0, 1.1, d / 2 + 0.05], line: 0.04 });
  for (let i = 0; i < 10; i++) k.box(w / 10, 0.1, 1.15, i % 2 ? C.white : s.trim, { p: [(i - 4.5) * (w / 10), 2.32, d / 2 + 0.5], r: [0.42, 0, 0], line: 0.035 });
  for (const x of [-2.9, 2.9]) { k.cyl(0.34, 0.26, 0.5, C.wood, { p: [x, 0.4, d / 2 + 1.3], line: 0.03 }); k.blob(0.45, C.leaf, { p: [x, 0.95, d / 2 + 1.3], line: 0.04 }); }
  k.at(0, h + 0.32, -0.35, s.kind === 'bed' ? 0.35 + PI : 0.35, (q) => models[s.kind](q), s.kind === 'taxi' ? 1.15 : 1.35);
}

export function createCity(canvas, { mobile = false, onStop } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  let dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.shadowMap.enabled = !mobile;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = SKY[0].sky.clone();
  scene.fog = new THREE.Fog(scene.background, 34, 92);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.3, 160);

  const amb = new THREE.HemisphereLight('#ffffff', '#E8D8C6', 1.8);
  const sun = new THREE.DirectionalLight('#ffffff', 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 80 });
  sun.shadow.bias = -0.0015; sun.shadow.normalBias = 0.16;
  scene.add(amb, sun, sun.target);

  const mats = makeMaterials();
  const curve = new THREE.CatmullRomCurve3(PATH.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  curve.arcLengthDivisions = 600;
  const P = (u) => curve.getPointAt(clamp(u));
  const T = (u) => curve.getTangentAt(clamp(u));
  const rightOf = (t) => new THREE.Vector3(-t.z, 0, t.x);
  const samples = Array.from({ length: 241 }, (_, i) => P(i / 240));
  const roadDist = (x, z) => samples.reduce((m, s) => Math.min(m, Math.hypot(s.x - x, s.z - z)), 1e9);

  /* ---- ground, road, route line ---- */
  const flat = (geo, color, extra = {}) => { const m = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ color, side: THREE.DoubleSide, gradientMap: mats.toon.gradientMap, ...extra })); m.receiveShadow = true; scene.add(m); return m; };
  const ground = flat(new THREE.PlaneGeometry(260, 420), C.grass);
  ground.rotation.x = -PI / 2; ground.position.set(0, -0.02, -80);
  flat(ribbon(curve, 0, 1, ROAD_W / 2 + 1.5, 0.02), C.ink);
  flat(ribbon(curve, 0, 1, ROAD_W / 2 + 1.4, 0.035), C.walk);
  flat(ribbon(curve, 0, 1, ROAD_W / 2, 0.05), C.road);
  for (let i = 0; i < 74; i++) flat(ribbon(curve, i / 74 + 0.002, i / 74 + 0.0075, 0.09, 0.065, 0, 3), C.white);
  const ROUTE_STEPS = 420;
  const route = new THREE.Mesh(ribbon(curve, U0, U_END + 0.03, 0.26, 0.075, -LANE, ROUTE_STEPS), new THREE.MeshBasicMaterial({ color: C.orange, side: THREE.DoubleSide }));
  scene.add(route);

  /* ---- shops at the stops ---- */
  const city = new Kit();
  const signs = [];
  const pins = [];
  const shopAt = STOPS.map((s) => {
    const t = T(s.u + 0.012);
    const pos = P(s.u + 0.012).addScaledVector(rightOf(t), s.side * 8.4);
    const face = P(s.u + 0.012).sub(pos);
    const ry = Math.atan2(face.x, face.z);
    city.at(pos.x, 0, pos.z, ry, (k) => shop(k, s));
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.95), new THREE.MeshBasicMaterial({ map: signTexture(s.sign, { bg: C.ink, fg: C.white, w: 620 }) }));
    sg.position.copy(pos).addScaledVector(face.normalize(), 2.36).setY(3.12);
    sg.rotation.y = ry;
    signs.push(sg); scene.add(sg);
    const pin = new Kit(); models.pin(pin, s.pin);
    const pm = pin.build(mats); pm.scale.setScalar(0.85);
    pm.position.copy(pos).setY(8.4); scene.add(pm); pins.push(pm);
    return pos;
  });

  /* ---- Nexford tower at the end of the road ---- */
  const hq = P(0.985).clone();
  city.at(hq.x, 0, hq.z - 6, 0, (k) => {
    k.cyl(9, 9, 0.24, C.walk, { p: [0, 0.12, 0], seg: 40 });
    k.box(8, 13, 6.5, C.orange, { p: [0, 6.6, 0], line: 0.09 }).box(8.5, 0.5, 7, C.sun, { p: [0, 13.2, 0], line: 0.08 });
    k.box(5, 4, 4.5, C.grape, { p: [0, 15.4, 0], line: 0.08 }).box(5.4, 0.4, 4.9, C.sun, { p: [0, 17.5, 0], line: 0.06 });
    k.cyl(0.08, 0.12, 3.4, C.ink, { p: [0, 19.3, 0], line: 0 }).ball(0.4, C.sun, { p: [0, 21, 0] });
    for (let f = 0; f < 7; f++) for (let i = 0; i < 6; i++) k.pane(0.8, 0.95, [(i - 2.5) * 1.22, 2.6 + f * 1.4, 3.29], 0, (f * 7 + i * 3) % 5 !== 0);
    for (let f = 0; f < 7; f++) for (let i = 0; i < 4; i++) for (const s of [-1, 1]) k.pane(0.8, 0.95, [s * 4.04, 2.6 + f * 1.4, (i - 1.5) * 1.4], s * PI / 2, (f + i) % 3 !== 0);
    k.box(2.6, 1.8, 0.3, C.ink, { p: [0, 1.1, 3.3] });
  });
  const big = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 1.7), new THREE.MeshBasicMaterial({ map: signTexture('NEXFORD', { bg: C.sun, fg: C.ink, w: 760, h: 170, size: 150 }) }));
  big.position.set(hq.x, 12.1, hq.z - 6 + 3.34); scene.add(big);

  /* ---- everything else in town ---- */
  const r = rng(11);
  const walls = [C.sunSoft, C.peach, C.lilac, C.mintSoft, '#FFC2CF', C.white, '#BCD8FF', C.cream, '#FFD977'];
  const trims = [C.orange, C.grape, C.mint, C.rose, C.sky, C.sun];
  const placed = shopAt.map((p) => ({ x: p.x, z: p.z, r: 6.4 }));
  placed.push({ x: hq.x, z: hq.z - 6, r: 14 });
  const free = (x, z, rad) => roadDist(x, z) > rad + ROAD_W / 2 + 1.3 && placed.every((q) => Math.hypot(q.x - x, q.z - z) > q.r + rad * 0.92);
  const rows = mobile ? [[8.2, 2.6, 4], [14.5, 4.5, 7.5]] : [[8.2, 2.6, 4], [14.2, 4.5, 7.5], [21.5, 6.5, 12]];
  for (const [off, lo, hi] of rows) {
    for (let u = 0.01; u < 0.99; u += 0.021) {
      for (const side of [-1, 1]) {
        const t = T(u); const p = P(u).addScaledVector(rightOf(t), side * (off + r() * 1.4));
        const w = 3.2 + r() * 1.5; const d = 3 + r() * 1.4; const rad = Math.max(w, d) * 0.6;
        if (!free(p.x, p.z, rad)) continue;
        placed.push({ x: p.x, z: p.z, r: rad });
        const f = P(u).sub(p);
        city.at(p.x, 0, p.z, Math.atan2(f.x, f.z), (k) => building(k, r, w, lo + r() * (hi - lo), d, walls[Math.floor(r() * walls.length)], trims[Math.floor(r() * trims.length)]));
      }
    }
  }
  const lamps = [];
  for (let i = 0; i < 46; i++) {
    const u = 0.02 + i * 0.0208; const side = i % 2 ? 1 : -1;
    const t = T(u); const p = P(u).addScaledVector(rightOf(t), side * 3.95);
    const near = STOPS.some((s) => Math.abs(s.u - u) < 0.035);
    // Keep the camera's view of the opening shot and of every stop clear.
    if (near && i % 3 === 0) continue;
    if (u < 0.13 || STOPS.some((s) => s.side !== side && u > s.u - 0.08 && u < s.u + 0.025)) continue;
    if (i % 3 === 0) {
      const inward = rightOf(t).multiplyScalar(-side);
      city.cyl(0.06, 0.09, 3.6, C.ink, { p: [p.x, 1.8, p.z], seg: 8, line: 0 });
      city.box(0.16, 0.12, 0.16, C.ink, { p: [p.x + inward.x * 0.3, 3.62, p.z + inward.z * 0.3], line: 0 });
      city.ball(0.2, C.sunSoft, { p: [p.x + inward.x * 0.55, 3.55, p.z + inward.z * 0.55], line: 0.03 });
      lamps.push([p.x + inward.x * 0.9, p.z + inward.z * 0.9]);
    } else if (!near) city.at(p.x, 0, p.z, r() * 6, (k) => models.tree(k, 0.8 + r() * 0.35, r() < 0.5 ? C.leaf : C.leaf2));
  }
  for (let i = 0; i < 70; i++) {
    const x = (r() - 0.5) * 74; const z = 24 - r() * 215;
    if (free(x, z, 0.6)) city.at(x, 0, z, 0, (k) => models.tree(k, 1 + r() * 0.7, r() < 0.5 ? C.leaf : C.leaf2));
  }
  // people waiting outside the shops
  STOPS.forEach((s, i) => {
    const f = P(s.u + 0.012).sub(shopAt[i]).normalize(); const side = rightOf(f);
    [-1.7, 1.2, 2.1].forEach((o, j) => {
      const q = shopAt[i].clone().addScaledVector(f, 3.6).addScaledVector(side, o);
      const c = [C.grape, C.orange, C.sky, C.rose, C.mint][(i + j) % 5];
      city.cyl(0.18, 0.3, 0.85, c, { p: [q.x, 0.6, q.z], seg: 12, line: 0.035 }).ball(0.23, '#C98B5E', { p: [q.x, 1.24, q.z], line: 0.03 }).add(new THREE.SphereGeometry(0.245, 14, 8, 0, PI * 2, 0, PI / 2), C.ink, { p: [q.x, 1.28, q.z], line: 0 });
    });
  });
  scene.add(city.build(mats));

  // warm pools of lamp light, faded in at night
  const pool = new THREE.InstancedMesh(new THREE.CircleGeometry(1.7, 22), new THREE.MeshBasicMaterial({ color: '#FFD977', transparent: true, opacity: 0, depthWrite: false }), lamps.length);
  lamps.forEach(([x, z], i) => pool.setMatrixAt(i, new THREE.Matrix4().makeRotationX(-PI / 2).setPosition(x, 0.09, z)));
  scene.add(pool);

  /* ---- clouds, stars ---- */
  const clouds = [];
  for (let i = 0; i < 13; i++) {
    const k = new Kit();
    [[0, 0, 1.5], [1.5, -0.2, 1.1], [-1.5, -0.25, 1], [0.5, 0.7, 1]].forEach(([x, y, s]) => k.blob(s, C.white, { p: [x, y, 0], line: 0.05 }));
    const c = k.build(mats, { shadow: false });
    c.position.set((r() - 0.5) * 66, 15 + r() * 8, 14 - i * 16);
    c.scale.setScalar(0.8 + r() * 0.6);
    c.userData.s = 0.25 + r() * 0.4;
    clouds.push(c); scene.add(c);
  }
  const starPos = Array.from({ length: 260 }, () => { const a = r() * PI * 2; return [Math.cos(a) * 95, 14 + r() * 70, Math.sin(a) * 95]; }).flat();
  const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3)), new THREE.PointsMaterial({ color: '#FFF3C4', size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0, fog: false }));
  scene.add(stars);

  /* ---- the hero vehicle: one per kind, swapped with a pop between stops ---- */
  const rides = {};
  const hero = new THREE.Group();
  for (const name of ['taxi', 'scooter', 'van', 'truck', 'serviceVan']) {
    const k = new Kit(); models[name](k);
    rides[name] = k.build(mats); rides[name].visible = false; hero.add(rides[name]);
  }
  hero.scale.setScalar(1.12);
  scene.add(hero);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.5, 5.5, 22, 1, true).translate(0, -2.75, 0).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#FFE89A', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.set(0, 0.7, 1.7); hero.add(beam);

  const traffic = [];
  const tk = [C.white, C.rose, C.sky, C.mint, C.lilac, C.orange];
  for (let i = 0; i < (mobile ? 5 : 8); i++) {
    const k = new Kit(); const c = tk[i % tk.length];
    k.round(1.5, 0.6, 2.8, c, { p: [0, 0.62, 0], rad: 0.18 }).round(1.25, 0.6, 1.4, c, { p: [0, 1.08, -0.1], rad: 0.2 }).box(1.05, 0.34, 1.44, C.glass, { p: [0, 1.12, -0.1], line: 0 });
    for (const s of [-1, 1]) k.wheel(0.32, 0.24, s * 0.68, 0.32, 0.85).wheel(0.32, 0.24, s * 0.68, 0.32, -0.85);
    const m = k.build(mats); m.userData.u = i / (mobile ? 5 : 8); traffic.push(m); scene.add(m);
  }

  /* ---- scroll → pose ---- */
  const N = STOPS.length;
  const SEG = N + 1.6; // intro, one per stop, finale
  // For progress p: which stop, how far the vehicle is, how "arrived" we are.
  function timeline(p) {
    const s = clamp(p) * SEG;
    const k = Math.min(N, Math.floor(s)); // segment k drives from stop k-1 to stop k
    const f = k === N ? clamp((s - N) / 0.95) : s - k;
    const from = k === 0 ? U0 : STOPS[k - 1].u;
    const to = k === N ? U_END : STOPS[k].u;
    const drive = smooth((f - 0.16) / 0.5);
    return { k, f, u: lerp(from, to, drive), drive };
  }
  // Camera poses relative to the vehicle: az 0 = behind it.
  const wide = () => camera.aspect > 1;
  function poseAt(p) {
    const { k, f, u, drive } = timeline(p);
    const arrive = (i) => (i < 0 ? 0 : i >= N ? 0 : STOPS[i].side);
    const prev = k === 0 ? { az: wide() ? 2.55 : 2.75, d: wide() ? 9.2 : 12.5, h: 3.1, shop: 0, side: 0 } : { az: -arrive(k - 1) * 0.5, d: wide() ? 12.5 : 16, h: 4.6, shop: 1, side: arrive(k - 1) };
    const next = k === N ? { az: 0.42, d: wide() ? 40 : 50, h: 21, shop: 0, side: 0 } : { az: -arrive(k) * 0.5, d: wide() ? 12.5 : 16, h: 4.6, shop: 1, side: arrive(k) };
    const t = smooth(k === 0 ? (f - 0.05) / 0.68 : (f - 0.14) / 0.56);
    const hop = Math.sin(t * PI);
    return {
      k, f, u, drive,
      az: lerp(prev.az, next.az, t) + (f - 0.7) * 0.12 * (next.side || 1),
      d: lerp(prev.d, next.d, t) - (k === N ? 0 : hop * 2.2),
      h: lerp(prev.h, next.h, t) + (k === N ? 0 : hop * 1.5),
      leave: prev.shop * (1 - t), reach: next.shop * t, fin: k === N ? t : 0, intro: k === 0 ? 1 - t : 0,
      shift: prev.side * (1 - t) + next.side * t,
    };
  }

  const cur = { p: 0 };
  let target = 0;
  let w = 1; let h = 1;
  const eye = new THREE.Vector3(); const look = new THREE.Vector3(); const tmp = new THREE.Vector3(); const col = new THREE.Color();
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const day = { lit: new THREE.Color('#8FD0F7'), litN: new THREE.Color('#FFD25E'), dim: new THREE.Color('#6FA9DC'), dimN: new THREE.Color('#2E2658') };
  let lastRide = ''; let popT = 1; let lastStop = null;

  function frame(dt, time) {
    cur.p += (target - cur.p) * (1 - Math.exp(-dt * 7));
    if (Math.abs(target - cur.p) < 1e-5) cur.p = target;
    mouse.x += (mouse.tx - mouse.x) * 0.06; mouse.y += (mouse.ty - mouse.y) * 0.06;
    const q = poseAt(cur.p);

    // vehicle
    const t = T(q.u); const right = rightOf(t);
    hero.position.copy(P(q.u)).addScaledVector(right, -LANE);
    tmp.copy(hero.position).add(t); hero.lookAt(tmp);
    const moving = clamp(Math.abs(target - cur.p) * 60);
    hero.position.y = 0.06 + Math.abs(Math.sin(time * 9)) * 0.05 * (0.35 + moving);
    hero.rotateX(-moving * 0.05 * Math.sign(target - cur.p || 1));
    const want = q.k >= N ? 'taxi' : q.drive > 0.32 || q.k === 0 ? STOPS[q.k].ride : STOPS[q.k - 1].ride;
    if (want !== lastRide) { Object.entries(rides).forEach(([n, m]) => { m.visible = n === want; }); if (lastRide) popT = 0; lastRide = want; }
    popT = Math.min(1, popT + dt * 1.9);
    const e = 1 - popT; const spring = 1 - Math.cos(popT * 9) * e * e * 0.9;
    rides[want].scale.set(2 - spring, spring, 2 - spring).clampScalar(0.05, 1.6);
    rides[want].rotation.y = e * e * PI * 2;
    route.geometry.setDrawRange(Math.floor(clamp((q.u - U0) / (U_END + 0.03 - U0)) * ROUTE_STEPS) * 6, Infinity);

    // camera
    const head = Math.atan2(t.x, t.z);
    const a = head + PI + q.az - mouse.x * 0.09;
    eye.set(hero.position.x + Math.sin(a) * q.d, q.h + mouse.y * 0.5, hero.position.z + Math.cos(a) * q.d);
    look.copy(hero.position).addScaledVector(t, 3.2 * (1 - q.intro)).setY(1.5);
    if (q.leave) look.lerp(tmp.copy(shopAt[q.k - 1]).setY(3.1), 0.52 * q.leave);
    if (q.reach && q.k < N) look.lerp(tmp.copy(shopAt[q.k]).setY(3.1), 0.52 * q.reach);
    if (q.fin) look.lerp(tmp.set(hq.x, 7.5, hq.z - 6), q.fin);
    camera.position.copy(eye); camera.lookAt(look);
    // slide the picture away from the text card
    const sx = wide() ? (q.intro * -0.2) + q.shift * -0.17 : 0;
    const sy = wide() ? 0 : lerp(0.17 * (1 - q.fin * 0.5), -0.21, q.intro);
    camera.setViewOffset(w, h, sx * w, sy * h, w, h);

    // time of day
    let i = 0; while (i < SKY.length - 2 && cur.p > SKY[i + 1].t) i++;
    const A = SKY[i]; const B = SKY[i + 1]; const m = clamp((cur.p - A.t) / (B.t - A.t));
    scene.background.lerpColors(A.sky, B.sky, m); scene.fog.color.copy(scene.background);
    scene.fog.near = lerp(30, 58, q.fin); scene.fog.far = lerp(88, 150, q.fin);
    sun.color.lerpColors(A.sun, B.sun, m); sun.intensity = lerp(A.si, B.si, m);
    amb.color.lerpColors(A.amb, B.amb, m); amb.intensity = lerp(A.ai, B.ai, m);
    const night = lerp(A.night, B.night, m);
    mats.lit.color.lerpColors(day.lit, day.litN, night); mats.dim.color.lerpColors(day.dim, day.dimN, night);
    pool.material.opacity = night * 0.4; stars.material.opacity = Math.max(0, night - 0.45) * 1.7; beam.material.opacity = night * 0.24;
    stars.position.copy(camera.position).setY(0);
    sun.target.position.copy(hero.position);
    const sa = lerp(-0.9, 1.1, cur.p);
    sun.position.set(hero.position.x + Math.sin(sa) * 20, 26, hero.position.z + Math.cos(sa) * 14);

    // life
    pins.forEach((pin, j) => { pin.position.y = 9.1 + Math.sin(time * 2 + j) * 0.35; pin.rotation.y = time * 0.9 + j; });
    clouds.forEach((c) => { c.position.x += c.userData.s * dt; if (c.position.x > 40) c.position.x = -40; });
    traffic.forEach((c) => {
      c.userData.u -= dt * 0.017; if (c.userData.u < 0.14) c.userData.u = 0.955;
      c.scale.setScalar(Math.max(0.01, Math.min(1, (c.userData.u - 0.14) * 40, (0.955 - c.userData.u) * 40)));
      const tt = T(c.userData.u); c.position.copy(P(c.userData.u)).addScaledVector(rightOf(tt), LANE);
      c.lookAt(tmp.copy(c.position).sub(tt));
    });

    const stop = q.k === 0 && q.f < 0.2 ? -1 : q.k === N ? (q.f > 0.55 ? N : q.f < 0.14 ? N - 1 : null) : q.f > 0.6 ? q.k : q.k > 0 && q.f < 0.14 ? q.k - 1 : null;
    if (stop !== lastStop) { lastStop = stop; onStop?.(stop); }
    renderer.render(scene, camera);
  }

  /* ---- loop with automatic quality step-down ---- */
  let raf = 0; let last = 0; let slow = 0; let n = 0; let warm = 0;
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    frame(dt, now / 1000);
    if (warm < 40) { warm++; return; }
    n++; if (dt > 0.03) slow++;
    if (n >= 60) {
      if (slow > 30) {
        if (dpr > 1) { dpr = Math.max(1, dpr - 0.4); renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); }
        else if (renderer.shadowMap.enabled) { renderer.shadowMap.enabled = false; sun.castShadow = false; mats.toon.needsUpdate = true; scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); }
      }
      n = 0; slow = 0;
    }
  };

  const api = {
    segments: SEG,
    /** Scroll progress at which stop i is fully in view (used by the stop buttons). */
    progressOf: (i) => (i < 0 ? 0 : i >= N ? 1 : (i + 0.86) / SEG),
    setProgress(p, now) { target = clamp(p); if (now) cur.p = target; },
    pointer(x, y) { mouse.tx = x; mouse.ty = y; },
    resize(cw, ch) {
      w = Math.max(1, cw); h = Math.max(1, ch);
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.fov = camera.aspect > 1 ? 42 : 50; camera.updateProjectionMatrix();
    },
    start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } },
    stop() { cancelAnimationFrame(raf); raf = 0; },
    renderOnce() { frame(0.016, performance.now() / 1000); },
    info: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, dpr, shadows: renderer.shadowMap.enabled }),
    dispose() { api.stop(); disposeTree(scene); mats.toon.dispose(); renderer.dispose(); },
  };
  return api;
}
