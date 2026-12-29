// Every model is drawn in code with the Kit. Vehicles face +z and stand on y = 0.
import * as THREE from 'three';
import { C } from './kit';

const PI = Math.PI;

export const models = {
  taxi(k) {
    k.round(1.7, 0.62, 3.3, C.sun, { p: [0, 0.68, 0], rad: 0.2 });
    k.round(1.45, 0.68, 1.75, C.sun, { p: [0, 1.24, -0.15], rad: 0.22 });
    k.box(1.2, 0.42, 0.05, C.glass, { p: [0, 1.26, 0.73], line: 0.02 });
    k.box(1.2, 0.4, 0.05, C.glass, { p: [0, 1.26, -1.03], line: 0.02 });
    for (const s of [-1, 1]) {
      k.box(0.05, 0.4, 0.62, C.glass, { p: [s * 0.725, 1.26, 0.22], line: 0.02 });
      k.box(0.05, 0.4, 0.62, C.glass, { p: [s * 0.725, 1.26, -0.52], line: 0.02 });
      for (let i = 0; i < 8; i++) k.box(0.03, 0.12, 0.17, i % 2 ? C.ink : C.white, { p: [s * 0.86, 0.72, -1.05 + i * 0.3], line: 0 });
      k.wheel(0.36, 0.28, s * 0.78, 0.36, 1.02).wheel(0.36, 0.28, s * 0.78, 0.36, -1.02);
      k.ball(0.15, C.white, { p: [s * 0.55, 0.76, 1.63], s: [1, 1, 0.5], line: 0.025 });
      k.box(0.32, 0.14, 0.06, C.rose, { p: [s * 0.55, 0.78, -1.65], line: 0.02 });
    }
    k.box(1.5, 0.14, 0.12, C.ink, { p: [0, 0.48, 1.66], line: 0 });
    k.round(0.7, 0.26, 0.3, C.white, { p: [0, 1.74, -0.1], rad: 0.07, line: 0.035 });
    k.box(0.5, 0.1, 0.32, C.ink, { p: [0, 1.74, -0.1], line: 0 });
  },

  scooter(k) {
    k.wheel(0.34, 0.22, 0, 0.34, 0.95).wheel(0.34, 0.22, 0, 0.34, -0.8);
    k.round(0.62, 0.16, 1.1, C.rose, { p: [0, 0.48, 0.15], rad: 0.07 });
    k.round(0.66, 0.6, 0.85, C.rose, { p: [0, 0.72, -0.68], rad: 0.2 });
    k.round(0.62, 0.95, 0.2, C.rose, { p: [0, 0.98, 0.74], r: [-0.22, 0, 0], rad: 0.09 });
    k.cyl(0.05, 0.05, 1.0, C.ink, { p: [0, 1.5, 0.62], r: [0, 0, PI / 2], line: 0 });
    k.ball(0.15, C.white, { p: [0, 1.36, 0.82], line: 0.03 });
    k.round(0.5, 0.16, 0.8, C.ink, { p: [0, 1.08, -0.55], rad: 0.07, line: 0 });
    // rider
    k.round(0.62, 0.78, 0.42, C.orange, { p: [0, 1.55, -0.38], r: [0.12, 0, 0], rad: 0.17 });
    for (const s of [-1, 1]) {
      k.cyl(0.1, 0.09, 0.95, C.orange, { p: [s * 0.36, 1.62, 0.08], r: [1.25, 0, 0], line: 0.03 });
      k.cyl(0.13, 0.12, 0.7, C.ink, { p: [s * 0.2, 0.9, 0.02], r: [0.6, 0, 0], line: 0 });
    }
    k.ball(0.33, C.white, { p: [0, 2.2, -0.32] });
    k.box(0.46, 0.17, 0.12, C.ink, { p: [0, 2.2, -0.03], line: 0 });
    // delivery box
    k.round(0.95, 0.88, 0.8, C.sun, { p: [0, 1.56, -1.12], rad: 0.08 });
    k.round(1.0, 0.16, 0.85, C.orange, { p: [0, 2.02, -1.12], rad: 0.06 });
  },

  van(k, body = C.mint) {
    k.round(1.75, 1.5, 2.5, body, { p: [0, 1.22, -0.42], rad: 0.2 });
    k.round(1.7, 0.85, 1.1, C.white, { p: [0, 0.86, 1.18], rad: 0.2 });
    k.box(1.4, 0.62, 0.06, C.glass, { p: [0, 1.52, 0.86], line: 0.025 });
    for (const s of [-1, 1]) {
      k.box(0.05, 0.42, 0.55, C.glass, { p: [s * 0.88, 1.5, 0.3], line: 0.02 });
      k.wheel(0.38, 0.28, s * 0.8, 0.38, 1.0).wheel(0.38, 0.28, s * 0.8, 0.38, -1.05);
      k.ball(0.14, C.sun, { p: [s * 0.58, 0.84, 1.73], s: [1, 1, 0.5], line: 0.025 });
      k.ball(0.3, C.white, { p: [s * 0.9, 1.3, -0.72], s: [0.12, 1, 1], line: 0.02 });
    }
    k.box(1.76, 0.16, 2.0, C.white, { p: [0, 0.78, -0.5], line: 0 });
  },
  serviceVan(k) {
    models.van(k, C.grape);
    k.cyl(0.05, 0.05, 2.4, C.sun, { p: [-0.35, 2.12, -0.4], r: [PI / 2, 0, 0], line: 0.02 });
    k.cyl(0.05, 0.05, 2.4, C.sun, { p: [0.35, 2.12, -0.4], r: [PI / 2, 0, 0], line: 0.02 });
    for (let i = 0; i < 6; i++) k.box(0.7, 0.05, 0.08, C.sun, { p: [0, 2.12, -1.4 + i * 0.4], line: 0.015 });
  },

  truck(k) {
    k.round(1.75, 1.3, 1.1, C.sky, { p: [0, 1.18, 1.32], rad: 0.2 });
    k.box(1.4, 0.55, 0.06, C.glass, { p: [0, 1.42, 1.88], line: 0.025 });
    k.box(1.6, 0.2, 3.5, C.ink, { p: [0, 0.55, 0], line: 0 });
    k.box(1.8, 0.12, 2.5, C.wood, { p: [0, 0.72, -0.62] });
    for (const s of [-1, 1]) {
      k.box(0.08, 0.45, 2.5, C.sky, { p: [s * 0.88, 0.98, -0.62], line: 0.03 });
      k.wheel(0.4, 0.3, s * 0.78, 0.4, 1.25).wheel(0.4, 0.3, s * 0.78, 0.4, -1.1);
      k.ball(0.14, C.sun, { p: [s * 0.58, 0.88, 1.9], s: [1, 1, 0.5], line: 0.025 });
    }
    k.box(0.95, 0.85, 0.95, '#E0A468', { p: [-0.32, 1.24, -1.2] }).box(0.2, 0.87, 0.97, C.sun, { p: [-0.32, 1.24, -1.2], line: 0 });
    k.box(0.8, 0.7, 0.8, '#D08F52', { p: [0.42, 1.16, -0.2], r: [0, 0.2, 0] });
    k.box(0.7, 0.6, 0.7, '#E0A468', { p: [-0.25, 1.96, -1.05], r: [0, 0.35, 0] });
    k.cyl(0.24, 0.24, 1.1, C.rose, { p: [-0.42, 1.34, -0.1] });
  },

  burger(k) {
    k.cyl(1.0, 0.86, 0.4, '#E89A45', { p: [0, 0.2, 0], seg: 28 });
    k.cyl(1.12, 1.12, 0.12, C.leaf2, { p: [0, 0.46, 0], seg: 9 });
    k.cyl(1.04, 1.04, 0.3, '#7A3E22', { p: [0, 0.67, 0], seg: 28 });
    k.box(1.62, 0.08, 1.62, C.sun, { p: [0, 0.87, 0], r: [0, 0.5, 0] });
    k.cyl(1.0, 1.0, 0.14, '#E8402C', { p: [0, 0.98, 0], seg: 28 });
    k.add(new THREE.SphereGeometry(1.08, 28, 14, 0, PI * 2, 0, PI / 2), '#F0A64E', { p: [0, 1.06, 0], s: [1, 0.82, 1] });
    for (let i = 0; i < 16; i++) {
      const a = i * 2.4;
      const t = 0.2 + (i / 16) * 0.85;
      k.ball(0.065, C.cream, { p: [Math.cos(a) * Math.sin(t) * 1.08, 1.07 + Math.cos(t) * 0.89, Math.sin(a) * Math.sin(t) * 1.08], s: [1, 0.7, 1.5], line: 0.012 });
    }
  },

  basket(k) {
    k.box(2, 1.05, 1.35, '#D99A5B', { p: [0, 0.55, 0] });
    for (const y of [0.3, 0.62]) k.box(2.04, 0.07, 1.39, '#B87637', { p: [0, y, 0], line: 0 });
    k.box(0.52, 1.35, 0.46, C.white, { p: [-0.58, 1.35, 0.05] }).box(0.54, 0.36, 0.48, C.sky, { p: [-0.58, 1.2, 0.05], line: 0 });
    k.cyl(0.05, 0.36, 0.3, C.sky, { p: [-0.58, 2.16, 0.05], seg: 4, r: [0, PI / 4, 0] });
    k.ball(0.36, '#E8402C', { p: [0.1, 1.22, 0.3] }).cyl(0.03, 0.03, 0.18, C.wood, { p: [0.1, 1.62, 0.3], line: 0.015 });
    k.cyl(0.27, 0.05, 1.3, C.orange, { p: [0.62, 1.4, 0.1], r: [0, 0, -0.3], seg: 14 });
    for (let i = 0; i < 4; i++) k.cyl(0.02, 0.09, 0.6, C.leaf, { p: [0.8 + i * 0.07, 2.22, 0.1 + (i % 2) * 0.1], r: [0.2 * (i - 1.5), 0, -0.25 + 0.2 * (1.5 - i)], line: 0.02, seg: 8 });
    k.blob(0.42, C.leaf, { p: [0.12, 1.3, -0.32] });
  },

  wrench(k) {
    const s = new THREE.Shape();
    s.moveTo(-0.24, -1.3); s.lineTo(-0.24, 0.62);
    s.bezierCurveTo(-0.95, 0.95, -0.8, 1.85, -0.28, 2.0);
    s.lineTo(-0.28, 1.35); s.lineTo(0, 1.15); s.lineTo(0.28, 1.35); s.lineTo(0.28, 2.0);
    s.bezierCurveTo(0.8, 1.85, 0.95, 0.95, 0.24, 0.62);
    s.lineTo(0.24, -1.3);
    s.absarc(0, -1.3, 0.24, 0, -PI, true);
    k.shape(s, 0.3, C.sun, { p: [0, 1.5, 0], r: [0, 0, -0.45] });
    k.torus(0.5, 0.2, C.grape, { p: [0.75, 0.75, 0.4] });
  },

  bed(k) {
    k.round(2.5, 0.45, 1.7, C.wood, { p: [0, 0.45, 0], rad: 0.1 });
    k.round(2.35, 0.42, 1.6, C.white, { p: [0, 0.82, 0], rad: 0.16 });
    k.round(1.55, 0.36, 1.68, C.grape, { p: [0.42, 0.95, 0], rad: 0.14 });
    k.round(0.24, 1.6, 1.8, C.wood, { p: [-1.25, 0.95, 0], rad: 0.1 });
    k.round(0.5, 0.28, 0.65, C.sunSoft, { p: [-0.8, 1.13, 0.38], rad: 0.13 }).round(0.5, 0.28, 0.65, C.sunSoft, { p: [-0.8, 1.13, -0.38], rad: 0.13 });
  },

  parcel(k) {
    k.box(2, 1.7, 2, '#E0A468', { p: [0, 0.85, 0] });
    k.box(0.36, 1.73, 2.03, C.sun, { p: [0, 0.85, 0], line: 0 });
    k.box(0.7, 0.4, 0.03, C.white, { p: [0.55, 0.6, 1.01], line: 0.02 });
    k.box(1.15, 0.95, 1.15, '#D08F52', { p: [0.2, 2.2, -0.1], r: [0, 0.4, 0] });
    k.at(0.2, 2.2, -0.1, 0.4, (q) => q.box(0.22, 0.97, 1.17, C.orange, { line: 0 }));
  },

  pin(k, color = C.orange) {
    k.cyl(0.62, 0.02, 1.35, color, { p: [0, 0.68, 0], seg: 24 });
    k.ball(0.78, color, { p: [0, 1.65, 0] });
    k.ball(0.36, C.white, { p: [0, 1.65, 0.55], s: [1, 1, 0.75], line: 0.03 });
  },

  phone(k) {
    k.round(1.5, 3, 0.26, C.ink, { p: [0, 1.6, 0], rad: 0.12, line: 0.06 });
    k.round(1.34, 2.82, 0.06, C.cream, { p: [0, 1.6, 0.13], rad: 0.03, line: 0 });
    k.round(1.18, 0.75, 0.16, C.orange, { p: [0, 2.35, 0.22], rad: 0.06, line: 0.025 });
    k.ball(0.16, C.sun, { p: [-0.32, 2.35, 0.36], line: 0.02 });
    k.round(0.52, 0.52, 0.2, C.grape, { p: [-0.33, 1.6, 0.24], rad: 0.08, line: 0.025 }).round(0.52, 0.52, 0.2, C.mint, { p: [0.33, 1.6, 0.24], rad: 0.08, line: 0.025 });
    k.round(0.52, 0.52, 0.2, C.sun, { p: [-0.33, 0.98, 0.24], rad: 0.08, line: 0.025 }).round(0.52, 0.52, 0.2, C.rose, { p: [0.33, 0.98, 0.24], rad: 0.08, line: 0.025 });
    k.round(1.1, 0.28, 0.16, C.ink, { p: [0, 0.45, 0.22], rad: 0.07, line: 0 });
    k.at(1.05, 1.55, 0.5, -0.3, (q) => models.pin(q, C.orange), 0.5);
  },

  laptop(k) {
    k.round(3.1, 0.18, 2, C.lilac, { p: [0, 0.1, 0.35], rad: 0.07 });
    k.box(2.7, 0.03, 0.9, C.ink, { p: [0, 0.2, 0.1], line: 0 }).box(0.8, 0.03, 0.45, C.white, { p: [0, 0.2, 0.95], line: 0 });
    k.at(0, 0.15, -0.65, 0, (q) => {
      q.round(3.1, 2.1, 0.16, C.ink, { p: [0, 1.06, -0.12], r: [-0.14, 0, 0], rad: 0.07, line: 0.05 });
      q.box(2.84, 1.82, 0.04, C.cream, { p: [0, 1.07, -0.03], r: [-0.14, 0, 0], line: 0 });
      q.box(0.55, 1.82, 0.06, C.grape, { p: [-1.14, 1.07, -0.01], r: [-0.14, 0, 0], line: 0 });
      [0.5, 0.85, 0.65, 1.15].forEach((h, i) => q.box(0.26, h, 0.18, [C.orange, C.sun, C.mint, C.rose][i], { p: [-0.5 + i * 0.42, 0.3 + h / 2, 0.12 - h * 0.07], r: [-0.14, 0, 0], line: 0.025 }));
      q.torus(0.24, 0.09, C.sky, { p: [1.02, 1.6, -0.02], r: [-0.14, 0, 0], line: 0.02 });
    });
  },

  chat(k) {
    k.round(2.6, 1.7, 0.6, '#1FBF62', { p: [0, 1.75, 0], rad: 0.28 });
    k.add(new THREE.ConeGeometry(0.4, 0.8, 4), '#1FBF62', { p: [-0.75, 0.75, 0], r: [PI, PI / 4, 0] });
    for (let i = -1; i <= 1; i++) k.ball(0.19, C.white, { p: [i * 0.62, 1.75, 0.34], line: 0.025 });
    k.round(1.6, 1.05, 0.5, C.sun, { p: [1.05, 0.62, 0.55], rad: 0.22 });
    k.box(0.95, 0.12, 0.08, C.ink, { p: [1.05, 0.76, 0.82], line: 0 }).box(0.65, 0.12, 0.08, C.ink, { p: [0.9, 0.48, 0.82], line: 0 });
  },

  tower(k) {
    k.box(2.2, 0.3, 2.2, C.walk, { p: [0, 0.15, 0] });
    k.box(1.5, 2.6, 1.5, C.orange, { p: [0, 1.6, 0] }).box(1.7, 0.2, 1.7, C.sun, { p: [0, 3, 0] });
    for (let f = 0; f < 4; f++) for (let i = -1; i <= 1; i++) for (const r of [0, PI / 2, PI, -PI / 2]) k.add(new THREE.BoxGeometry(0.28, 0.36, 0.04), C.glass, { p: [Math.sin(r) * 0.76 + Math.cos(r) * i * 0.42, 0.8 + f * 0.58, Math.cos(r) * 0.76 - Math.sin(r) * i * 0.42], r: [0, r, 0], line: 0.015 });
    k.cyl(0.05, 0.05, 0.9, C.ink, { p: [0, 3.5, 0], line: 0 }).box(0.6, 0.36, 0.04, C.grape, { p: [0.32, 3.75, 0], line: 0.025 });
    k.blob(0.42, C.leaf, { p: [1.15, 0.75, 1.0] }).blob(0.36, C.leaf2, { p: [-1.15, 0.7, 1.0] });
  },

  gears(k) {
    const gear = (r, teeth, col, p) => {
      k.cyl(r, r, 0.45, col, { p, r: [PI / 2, 0, 0], seg: 28 });
      for (let i = 0; i < teeth; i++) { const a = (i / teeth) * PI * 2; k.box(r * 0.36, r * 0.4, 0.43, col, { p: [p[0] + Math.cos(a) * r * 1.08, p[1] + Math.sin(a) * r * 1.08, p[2]], r: [0, 0, a + PI / 2] }); }
      k.cyl(r * 0.4, r * 0.4, 0.5, C.white, { p, r: [PI / 2, 0, 0], line: 0.02 });
    };
    gear(0.95, 10, C.grape, [-0.5, 1.35, 0]);
    gear(0.62, 8, C.orange, [1.2, 2.1, 0.05]);
    gear(0.45, 7, C.sun, [1.0, 0.6, 0.1]);
  },

  rocket(k) {
    k.add(new THREE.LatheGeometry([[0, 0.4], [0.5, 0.4], [0.72, 1.1], [0.72, 1.8], [0.45, 2.7], [0, 3.3]].map(([x, y]) => new THREE.Vector2(x, y)), 26), C.white, {});
    k.add(new THREE.ConeGeometry(0.5, 0.85, 26), C.orange, { p: [0, 3.0, 0] });
    k.cyl(0.28, 0.28, 0.14, C.sky, { p: [0, 1.95, 0.68], r: [PI / 2, 0, 0] });
    for (let i = 0; i < 3; i++) { const a = (i / 3) * PI * 2 + PI / 2; k.at(Math.cos(a) * 0.72, 0.65, Math.sin(a) * 0.72, -a, (q) => q.box(0.62, 0.8, 0.13, C.grape, { r: [0, 0, 0.45] })); }
    k.add(new THREE.ConeGeometry(0.36, 0.95, 16), C.sun, { p: [0, -0.1, 0], r: [PI, 0, 0] });
    k.add(new THREE.ConeGeometry(0.2, 0.6, 16), C.orange, { p: [0, 0.05, 0.22], r: [PI, 0, 0], line: 0 });
  },

  stack(k) {
    [[C.grape, 0.35], [C.mint, 1.0], [C.sun, 1.65], [C.orange, 2.3]].forEach(([c, y], i) => {
      k.at(0, y, 0, i * 0.22, (q) => { q.round(2.3, 0.45, 2.3, c, { rad: 0.14 }); q.ball(0.09, C.white, { p: [-0.8, 0, 1.17], line: 0.015 }); q.box(0.7, 0.08, 0.05, C.white, { p: [0.4, 0, 1.17], line: 0 }); });
    });
  },
  doc(k) {
    k.round(2, 2.7, 0.2, C.white, { p: [0, 1.5, 0], rad: 0.08 });
    k.box(1.1, 0.22, 0.06, C.orange, { p: [-0.3, 2.45, 0.13], line: 0 });
    for (let i = 0; i < 4; i++) k.box(i === 3 ? 0.9 : 1.5, 0.11, 0.05, C.ink, { p: [i === 3 ? -0.3 : 0, 2.0 - i * 0.3, 0.12], line: 0 });
    k.cyl(0.42, 0.42, 0.14, C.mint, { p: [0.55, 0.62, 0.17], r: [PI / 2, 0, 0], line: 0.03 });
    k.at(1.15, 1.2, 0.35, 0, (q) => { q.cyl(0.12, 0.12, 1.7, C.sun, { r: [0, 0, -0.35] }); q.add(new THREE.ConeGeometry(0.12, 0.3, 14), C.wood, { p: [-0.34, -0.94, 0], r: [PI, 0, -0.35], line: 0.03 }); });
  },
  heart(k) {
    const s = new THREE.Shape();
    s.moveTo(0, -1.1); s.bezierCurveTo(-1.9, 0.1, -1.3, 1.35, -0.6, 1.25); s.bezierCurveTo(-0.25, 1.2, 0, 0.9, 0, 0.7);
    s.bezierCurveTo(0, 0.9, 0.25, 1.2, 0.6, 1.25); s.bezierCurveTo(1.3, 1.35, 1.9, 0.1, 0, -1.1);
    k.shape(s, 0.5, C.rose, { p: [0, 1.3, 0] });
    k.box(0.9, 0.28, 0.16, C.white, { p: [0, 1.4, 0.3], line: 0.02 }).box(0.28, 0.9, 0.17, C.white, { p: [0, 1.4, 0.3], line: 0.02 });
  },
  coins(k) {
    for (let i = 0; i < 4; i++) k.cyl(0.8, 0.8, 0.24, i % 2 ? '#FFB81F' : C.sun, { p: [-0.7 + (i % 2) * 0.08, 0.13 + i * 0.27, -0.2], seg: 28 });
    k.at(0.65, 1.15, 0.35, -0.2, (q) => {
      q.cyl(1.05, 1.05, 0.26, C.sun, { r: [Math.PI / 2, 0, 0], seg: 32 }).cyl(0.82, 0.82, 0.3, '#FFDD7A', { r: [Math.PI / 2, 0, 0], seg: 32, line: 0 });
      const b = (w, x, y, r = 0) => q.box(w, 0.12, 0.08, C.ink, { p: [x, y, 0.17], r: [0, 0, r], line: 0 });
      b(0.8, 0, 0.45); b(0.8, 0, 0.17); b(0.62, -0.1, -0.12); b(0.75, 0.04, -0.42, -0.85); q.torus(0.24, 0.06, C.ink, { p: [0.05, 0.16, 0.17], r: [0, 0, -Math.PI / 2], arc: Math.PI, line: 0 });
    });
  },
  cap(k) {
    k.round(2.2, 0.36, 1.6, C.grape, { p: [0, 0.2, 0], rad: 0.1 }).box(2.05, 0.2, 1.62, C.white, { p: [0.1, 0.2, 0], line: 0 });
    k.round(2, 0.34, 1.5, C.orange, { p: [0.05, 0.57, 0], r: [0, 0.2, 0], rad: 0.1 });
    k.cyl(0.62, 0.7, 0.5, C.ink, { p: [0, 1.05, 0], line: 0.03 }).box(1.75, 0.12, 1.75, C.ink, { p: [0, 1.38, 0], r: [0, Math.PI / 4, 0], line: 0.03 });
    k.cyl(0.03, 0.03, 0.7, C.sun, { p: [1.0, 1.08, 0.2], line: 0.01 }).ball(0.12, C.sun, { p: [1.0, 0.72, 0.2], line: 0.02 }).box(1.0, 0.04, 0.05, C.sun, { p: [0.5, 1.46, 0.1], r: [0, -0.2, 0], line: 0 });
  },
  tree(k, big = 1, col = C.leaf) {
    k.cyl(0.1, 0.14, 0.9 * big, C.wood, { p: [0, 0.45 * big, 0], seg: 8, line: 0.03 });
    k.blob(0.68 * big, col, { p: [0, 1.35 * big, 0] }).blob(0.45 * big, col, { p: [0.35 * big, 1.75 * big, 0.1] });
  },
};
