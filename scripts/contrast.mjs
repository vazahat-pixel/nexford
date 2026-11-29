// WCAG 2.x contrast audit for design tokens in src/styles/tokens.css.
// Usage: node scripts/contrast.mjs
import fs from 'node:fs';

const css = fs.readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const hex = {};
for (const m of css.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)) hex[m[1]] ??= m[2];

const lum = (h) => {
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const l = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2];
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// [foreground, background, minimum ratio, usage]
const pairs = [
  ['text', 'bg', 4.5, 'body text on warm white'],
  ['text', 'surface-3', 4.5, 'text on raised surface'],
  ['text-muted', 'bg', 4.5, 'secondary text on warm white'],
  ['text-muted', 'surface-2', 4.5, 'secondary text on panels'],
  ['text-muted', 'surface-3', 4.5, 'secondary text on raised surface'],
  ['text-faint', 'bg', 4.5, 'metadata on warm white'],
  ['text-faint', 'surface-1', 4.5, 'metadata on surface-1'],
  ['text-faint', 'surface-2', 4.5, 'metadata on surface-2'],
  ['accent-text', 'bg', 4.5, 'indigo text on warm white'],
  ['accent-text', 'surface-2', 4.5, 'indigo text on panels'],
  ['accent-2', 'bg', 4.5, 'sapphire text on warm white'],
  ['success', 'bg', 4.5, 'status text on warm white'],
  ['warning', 'bg', 4.5, 'status text on warm white'],
  ['accent', 'bg', 3, 'focus ring / UI component (non-text, 3:1)'],
  ['border-strong', 'bg', 1.2, 'hairline (decorative, informational only)'],
];

let failed = 0;
console.log('fg'.padEnd(14), 'bg'.padEnd(11), 'ratio'.padStart(6), ' min  result   usage');
for (const [fg, bg, min, use] of pairs) {
  const r = ratio(hex[fg], hex[bg]);
  const ok = r >= min;
  if (!ok) failed++;
  console.log(fg.padEnd(14), bg.padEnd(11), r.toFixed(2).padStart(6), String(min).padStart(4), ok ? ' PASS ' : ' FAIL ', ' ', use);
}

process.exitCode = failed ? 1 : 0;
