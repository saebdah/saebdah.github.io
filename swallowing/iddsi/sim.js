/* IDDSI testing simulator. Teaching drawings; volumes, sizes and timings of the samples are illustrative.
   Test criteria: IDDSI Framework and Descriptors 2.2 (April 2026), https://www.iddsi.org */
SwGate.ready.then(function () {
'use strict';
const $ = id => document.getElementById(id);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => a + (b - a) * k;
function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

/* ---------- samples ---------- */
// rem = mL left after 10 s. lump = [width, length] in mm. key = tests that justify the level.
const S = [
 { id: 'water', n: 'Water', kind: 'drink', c: '#bfe0ee', d: '#8fc3d8', rem: 0, drip: 'run', tilt: 'run', lv: '0', key: ['flow'] },
 { id: 'slight', n: 'Lightly thickened juice', kind: 'drink', c: '#f0b95a', d: '#d8932c', rem: 2.6, drip: 'run', tilt: 'run', lv: '1', key: ['flow'] },
 { id: 'mild', n: 'Thickened milk drink', kind: 'drink', c: '#f3e6d0', d: '#d9c4a0', rem: 6.2, drip: 'run', tilt: 'run', lv: '2', key: ['flow'] },
 { id: 'gravyhot', n: 'Gravy, tested hot', kind: 'drink', c: '#a5683a', d: '#7d4823', rem: 7, drip: 'run', tilt: 'run', lv: '2', key: ['flow'], note: 'Now test the cooled gravy. The same recipe can move to another level as it cools, so test at the temperature you will serve.' },
 { id: 'gravycool', n: 'The same gravy, cooled', kind: 'drink', c: '#96592f', d: '#6d3c1b', rem: 9, drip: 'dollop', tilt: 'pour', lv: '3', key: ['flow', 'drip', 'tilt'], note: 'The hot gravy was Level 2. Cooling thickened it. Always test at serving temperature.' },
 { id: 'smoothie', n: 'Very thick smoothie', kind: 'drink', c: '#d9799a', d: '#b45076', rem: 9.3, drip: 'dollop', tilt: 'pour', lv: '3', key: ['flow', 'drip', 'tilt'] },
 { id: 'puree', n: 'Smooth pumpkin purée', kind: 'food', shape: 'mound', c: '#eb9a3c', d: '#c87420', rem: 10, drip: 'tail', tilt: 'plop', press: 'pattern', lv: '4', key: ['drip', 'tilt'] },
 { id: 'mash', n: 'Sticky mashed potato', kind: 'food', shape: 'mound', c: '#f2e2b0', d: '#d3bd7c', rem: 10, drip: 'mound', tilt: 'stick', press: 'pattern', lv: 'X', key: ['tilt'], note: 'It is smooth like Level 4 but too sticky. Sticky food can stay in the mouth and throat. Add liquid or fat, mix, and test again.' },
 { id: 'mince', n: 'Minced chicken in thick sauce', kind: 'food', shape: 'mound', c: '#c99a67', d: '#a27242', lump: [2, 7], drip: 'lumps', tilt: 'slide', press: 'through', lv: '5', key: ['size', 'press', 'drip', 'tilt'] },
 { id: 'drymince', n: 'Minced beef, no sauce', kind: 'food', shape: 'mound', c: '#8d6046', d: '#69412b', lump: [2, 7], dry: 1, drip: 'crumb', tilt: 'scatter', press: 'crumble', lv: 'X', key: ['tilt'], note: 'The lump size is right for Level 5, but it is dry and falls apart. Add a thick, smooth sauce and test again.' },
 { id: 'carrot', n: 'Well-cooked carrot, diced', kind: 'food', shape: 'cube', c: '#ee8433', d: '#c96318', lump: [14, 14], drip: null, tilt: null, press: 'squash', lv: '6', lvChild: '7E', key: ['size', 'press'], note: 'Try the Adult and Child settings. 14 mm pieces fit Level 6 for an adult but are too big for a child, whose limit is 8 mm.' },
 { id: 'rawcarrot', n: 'Raw carrot, diced', kind: 'food', shape: 'cube', c: '#f58a2a', d: '#cf6410', lump: [14, 14], drip: null, tilt: null, press: 'hard', lv: '7R', key: ['press'], note: 'The size looks right for Level 6 in an adult, but size is not enough. The food must also be soft.' },
 { id: 'fish', n: 'Tender baked fish', kind: 'food', shape: 'slab', c: '#f3e9dc', d: '#d5c2a8', lump: [24, 42], drip: null, tilt: null, press: 'flake', lv: '7E', key: ['size', 'press'], note: 'Cut into pieces of 1.5 cm or less, the same fish could meet Level 6 for an adult.' },
 { id: 'steak', n: 'Grilled steak, chewy', kind: 'food', shape: 'slab', c: '#8a5140', d: '#5f3226', lump: [22, 40], drip: null, tilt: null, press: 'spring', lv: '7R', key: ['press'] },
 { id: 'wafer', n: 'Ice cream wafer', kind: 'food', shape: 'wafer', c: '#e6bf7c', d: '#bd8f47', lump: [15, 15], drip: null, tilt: null, press: 'snap', wet: 1, lv: 'T', key: ['wet'], note: 'It starts firm and crisp, then changes when it meets moisture. That is what makes it a transitional food.' }
];
const LV = {
 '0': ['0', 'Thin', '#ffffff', '#1c2733'], '1': ['1', 'Slightly Thick', '#8d949c', '#ffffff'], '2': ['2', 'Mildly Thick', '#d6397f', '#ffffff'],
 '3': ['3', 'Moderately Thick / Liquidised', '#f2d32c', '#1c2733'], '4': ['4', 'Extremely Thick / Pureed', '#3f8f3c', '#ffffff'],
 '5': ['5', 'Minced & Moist', '#e2711d', '#1c1208'], '6': ['6', 'Soft & Bite-Sized', '#1f62b5', '#ffffff'],
 '7E': ['7', 'Easy to Chew', '#1d1d1d', '#ffffff'], '7R': ['7', 'Regular', '#1d1d1d', '#ffffff'],
 'T': ['T', 'Transitional food', '#6d4c9f', '#ffffff'], 'X': ['!', 'Does not pass: change it and retest', '#a3142b', '#ffffff']
};

/* ---------- tests: what the examiner does, sees, assesses ---------- */
const T = {
 flow: { n: 'Flow test', sub: 'Drinks, Levels 0 to 3', dur: 10,
  does: ['Check that the 0 to 10 mL scale is 61.5 mm long.', 'Remove the plunger and hold the syringe upright.', 'Cover the nozzle with a finger and fill to 10 mL.', 'Release the nozzle and start the timer.', 'Cover the nozzle at 10 seconds and read what is left.'] },
 drip: { n: 'Fork drip', sub: 'Thick drinks and moist foods, Levels 3 to 5', dur: 6,
  does: ['Scoop the sample onto a fork.', 'Hold the fork level above the plate.', 'Watch what passes between the prongs.'] },
 tilt: { n: 'Spoon tilt', sub: 'Stickiness and holding together, Levels 3 to 5', dur: 5,
  does: ['Take a full spoonful.', 'Tilt the spoon, or turn it sideways. A very gentle flick is allowed.', 'Look at how it leaves the spoon and what stays behind.'] },
 size: { n: 'Piece size', sub: 'Foods, Levels 5 and 6', dur: 2,
  does: ['Put a typical piece beside the fork and a ruler.', 'Compare its width with the gap between the prongs, which is about 4 mm.', 'Measure its length. Check several pieces, not only the smallest.'] },
 press: { n: 'Fork pressure', sub: 'Foods, Levels 4 to 7', dur: 6,
  does: ['For Levels 6 and 7, take a sample of 1.5 × 1.5 cm.', 'Press with the fork, with your thumb on the prongs, until the thumbnail turns white. For minced food, press only lightly: the nail should not turn white.', 'Lift the fork and see if the food returns to its shape.'] },
 wet: { n: 'Water, then pressure', sub: 'Transitional foods', dur: 9,
  does: ['Take a sample of 1.5 × 1.5 cm.', 'Add 1 mL of water and wait 1 minute (shown faster here).', 'Press with the fork until the thumbnail turns white, then lift it.'] }
};
const SEES = {
 drip: {
  run: ['It runs straight through the prongs.', 'Too thin for Level 3. Use the flow test to find the level.'],
  dollop: ['It drips slowly in dollops through the prongs.', 'Fits Level 3.'],
  tail: ['It sits in a mound. A short tail forms below the fork but it does not keep dripping.', 'Fits Level 4.'],
  mound: ['It sits in a mound and nothing falls through.', 'Fits Level 4 on this test. Check stickiness with the spoon tilt.'],
  lumps: ['It sits in a pile with small lumps and does not easily fall through.', 'Fits Level 5 on this test.'],
  crumb: ['It sits in a loose pile and dry crumbs fall off.', 'It does not hold together. Check with the spoon tilt.'] },
 tilt: {
  run: ['It runs off the spoon at once.', 'A thin drink. Use the flow test to find the level.'],
  pour: ['It pours off easily and does not stick.', 'Fits Level 3.'],
  plop: ['The whole spoonful falls off together. Only a thin film stays.', 'Fits Level 4: it holds its shape and is not sticky.'],
  slide: ['It holds its shape, then slides off with very little left behind.', 'Fits Level 5: moist, holds together, not sticky.'],
  stick: ['It stays stuck to the spoon, even when the spoon is tilted steeply.', 'Fails for Levels 4 and 5: too sticky.'],
  scatter: ['It breaks into loose, dry crumbs.', 'Fails for Level 5: it does not hold together.'] },
 press: {
  pattern: ['The prongs leave a clear pattern on a smooth surface.', 'Fits Level 4 on this test.'],
  through: ['With light pressure the lumps separate and come through the prongs. The thumbnail stays pink.', 'Fits Level 5 on this test.'],
  crumble: ['The lumps separate into dry crumbs.', 'Soft enough, but it looks dry. Check with the spoon tilt.'],
  squash: ['The thumbnail turns white. The food squashes and does not return to its shape.', 'Soft enough for Level 6 or Level 7 Easy to Chew. Piece size decides between them.'],
  flake: ['The thumbnail turns white. The food flakes apart and does not return to its shape.', 'Soft enough for Level 6 or Level 7 Easy to Chew. Piece size decides between them.'],
  hard: ['The thumbnail turns white but the food keeps its shape.', 'Too hard for Level 6 and Level 7 Easy to Chew.'],
  spring: ['The thumbnail turns white. The food dips a little, then springs back.', 'Too firm for Level 6 and Level 7 Easy to Chew.'],
  snap: ['The dry food cracks into hard, sharp pieces.', 'This does not settle it. Some foods soften with moisture: try the water test.'] }
};

/* ---------- state ---------- */
let mode = 'learn', who = 'adult', cur = S[0], test = 'flow', phase = 'ready', t = 0, stopT = 0, raf = 0, last = 0;
let done = {}, quiz = null, answered = false;
const level = s => who === 'child' && s.lvChild ? s.lvChild : s.lv;

function blocked(s, k) {
 if (k === 'flow' && s.kind === 'food') return s.lump ? 'The flow test is only for liquids without lumps. This food would block the nozzle.' : 'Too thick for the flow test: nothing would come out. Use the fork drip and spoon tilt.';
 if ((k === 'drip' || k === 'tilt') && s.drip === null) return 'These are solid pieces. This test is for thick drinks, purées and minced food. Check piece size and softness instead.';
 if (k === 'size' && !s.lump) return s.kind === 'drink' ? 'There are no pieces to measure in a drink. Use the flow test.' : 'This food is smooth, with no pieces to measure. Use the fork drip and spoon tilt.';
 if (k === 'press' && s.kind === 'drink') return 'Fork pressure is for foods. Use the flow test for a drink.';
 if (k === 'wet' && !s.wet) return s.kind === 'drink' ? 'This test is for foods that change with moisture.' : 'A minute with 1 mL of water does not change this food. Use the other food tests.';
 return '';
}
function vol(s, tt) { // mL left. Water empties in 7 s; the rest follow a simple decay that reaches s.rem at 10 s.
 if (s.rem === 0) return tt >= 7 ? 0 : 10 * Math.pow(1 - tt / 7, 2);
 return 10 * Math.exp(-Math.log(10 / s.rem) / 10 * tt);
}
function sizeResult(s) {
 const [w, l] = s.lump, a = who === 'adult', mw = a ? 4 : 2, ml = a ? 15 : 8, b = a ? 15 : 8, p = a ? 'an adult' : 'a child';
 const see = `A typical piece is ${w} mm wide and ${l} mm long.`;
 if (w <= mw && l <= ml) return [see, `Fits Level 5 for ${p} (up to ${mw} mm wide and ${ml} mm long).`];
 if (l <= b) return [see, `Too big for Level 5, but fits Level 6 for ${p} (up to ${b} mm).`];
 return [see, `Bigger than the Level 6 limit for ${p} (${b} mm). Level 7 has no size limit.`];
}
function result() {
 if (test === 'flow') {
  const v = vol(cur, stopT), off = Math.abs(stopT - 10) > .5;
  const see = quiz && !answered ? 'Read the scale at the surface of the liquid.' : v < .05 ? 'The syringe is empty.' : `${v.toFixed(1)} mL is left in the syringe.`;
  if (off) return [see, `You stopped at ${stopT.toFixed(1)} seconds. The reading counts only at 10 seconds, so repeat the test.`, 1];
  const m = v < 1 ? 'Less than 1 mL left: Level 0.' : v < 4 ? 'Between 1 and 4 mL left: Level 1.' : v <= 8 ? 'Between 4 and 8 mL left: Level 2.' : 'More than 8 mL left: Level 3. Confirm with the fork drip and spoon tilt.';
  return [see, m];
 }
 if (test === 'size') return sizeResult(cur);
 if (test === 'wet') return ['After the water, it squashes and falls apart. It no longer looks like the original.', 'Fits a transitional food.'];
 return SEES[test][cur[test]];
}

/* ---------- drawing ---------- */
const DEFS = `<defs>
<linearGradient id="benchbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2f5"/><stop offset=".72" stop-color="#dfe6eb"/><stop offset=".721" stop-color="#c3cdd4"/><stop offset="1" stop-color="#aebac3"/></linearGradient>
<linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8fafb"/><stop offset=".45" stop-color="#b8c1c9"/><stop offset=".6" stop-color="#8b96a0"/><stop offset="1" stop-color="#d5dce1"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fb2bf" stop-opacity=".55"/><stop offset=".12" stop-color="#fff" stop-opacity=".7"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset=".85" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#8ea3b1" stop-opacity=".6"/></linearGradient>
<linearGradient id="liqshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".25" stop-color="#fff" stop-opacity=".25"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
<linearGradient id="glove" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb7e6"/><stop offset="1" stop-color="#5684bd"/></linearGradient>
<linearGradient id="skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b08c"/><stop offset="1" stop-color="#c08a64"/></linearGradient>
<radialGradient id="hi" cx=".35" cy=".25" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>
<radialGradient id="plate" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".72" stop-color="#f4f6f7"/><stop offset=".78" stop-color="#d9dfe3"/><stop offset="1" stop-color="#fbfcfc"/></radialGradient>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter></defs>`;
const txt = (x, y, s, o = '') => `<text x="${x}" y="${y}" font-family=""Hanken Grotesk",system-ui,sans-serif" font-size="15" fill="#1c2b39" ${o}>${s}</text>`;
const plate = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy + 12}" rx="${rx}" ry="${rx * .17}" fill="#53626e" opacity=".35" filter="url(#soft)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx * .17}" fill="url(#plate)" stroke="#c2cbd1"/>`;
function mound(cx, base, w, h, s, seed = 7) { // food heap standing on y = base
 if (h < 1 || w < 2) return '';
 const L = cx - w / 2, R = cx + w / 2;
 const p = `M${L} ${base} C${L - w * .03} ${base - h * .55} ${cx - w * .3} ${base - h} ${cx - w * .03} ${base - h} C${cx + w * .27} ${base - h * 1.02} ${R + w * .03} ${base - h * .5} ${R} ${base} Q${cx} ${base + h * .16} ${L} ${base}Z`;
 let o = `<path d="${p}" fill="${s.c}"/>`;
 if (s.lump) {
  const r = rng(seed), n = Math.round(w * h / 130);
  for (let i = 0; i < n; i++) {
   const u = r() * 2 - 1, top = h * Math.sqrt(1 - u * u) * .93, y = base - r() * top, x = cx + u * w * .47;
   o += `<rect x="${(x - 7).toFixed(1)}" y="${(y - 3.5).toFixed(1)}" width="14" height="6.5" rx="3" fill="${r() > .5 ? s.d : s.c}" stroke="${s.d}" stroke-width=".8" transform="rotate(${(r() * 150 - 75).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
 }
 return o + `<path d="${p}" fill="url(#hi)" ${s.dry ? 'opacity=".45"' : ''}/>`;
}
const drop = (x, y, r, s, st = 1) => `<path d="M${x} ${y - r * 1.7 * st} C${x + r * .4} ${y - r * .8} ${x + r} ${y - r * .3} ${x + r} ${y + r * .2} A${r} ${r} 0 0 1 ${x - r} ${y + r * .2} C${x - r} ${y - r * .3} ${x - r * .4} ${y - r * .8} ${x} ${y - r * 1.7 * st}Z" fill="${s.c}" stroke="${s.d}" stroke-width=".8"/>`;

function scene() {
 const why = blocked(cur, test);
 if (why || phase === 'ready' && test !== 'flow' && test !== 'size') return rest();
 return { flow: sFlow, drip: sDrip, tilt: sTilt, size: sSize, press: () => sPress(false), wet: () => sPress(true) }[test]();
}
function rest() { // the sample waiting on the bench
 let o = '';
 if (cur.kind === 'drink') {
  o = `<ellipse cx="320" cy="372" rx="84" ry="13" fill="#53626e" opacity=".4" filter="url(#soft)"/>
  <path d="M262 212 L272 358 Q320 374 368 358 L378 212Z" fill="${cur.c}"/><path d="M262 212 L272 358 Q320 374 368 358 L378 212Z" fill="url(#liqshade)"/>
  <ellipse cx="320" cy="212" rx="58" ry="10" fill="${cur.c}" stroke="${cur.d}"/>
  <path d="M252 150 L270 362 Q320 380 370 362 L388 150" fill="url(#glass)" stroke="#8ea3b1" stroke-width="2"/><ellipse cx="320" cy="150" rx="68" ry="12" fill="none" stroke="#8ea3b1" stroke-width="2"/>`;
 } else {
  o = plate(320, 336, 190);
  if (cur.shape === 'mound') o += mound(320, 342, 200, 84, cur);
  else if (cur.shape === 'cube') [[250, 330], [312, 322], [372, 334], [286, 350], [345, 354]].forEach(p => o += block(p[0], p[1], 44, 38, cur));
  else if (cur.shape === 'slab') o += block(320, 346, 210, 46, cur);
  else o += block(290, 338, 92, 11, cur) + block(352, 350, 92, 11, cur);
 }
 return o;
}
function block(cx, base, w, h, s, sq = 0, wetK = 0) { // a piece of solid food; sq 0..1 = how far it is squashed
 const hh = h * (1 - sq * .72), ww = w * (1 + sq * .55), x = cx - ww / 2, y = base - hh, k = Math.min(16, ww * .2), rr = Math.min(6, hh * .3);
 const c = wetK > .5 ? s.d : s.c;
 let o = `<ellipse cx="${cx + 4}" cy="${base + 2}" rx="${ww * .56}" ry="6" fill="#46535d" opacity=".3"/>
 <path d="M${x + rr} ${y} L${x + k} ${y - k * .55} H${x + ww + k * .6} L${x + ww} ${y}Z" fill="${c}"/><path d="M${x + rr} ${y} L${x + k} ${y - k * .55} H${x + ww + k * .6} L${x + ww} ${y}Z" fill="#fff" opacity=".25"/>
 <path d="M${x + ww} ${y} L${x + ww + k * .6} ${y - k * .55} V${base - k * .55} L${x + ww} ${base}Z" fill="${s.d}"/>
 <rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="${rr}" fill="${c}" stroke="${s.d}" stroke-width="1"/>`;
 const n = Math.max(2, Math.round(ww / 24));
 if (s.shape === 'slab') for (let i = 1; i < n; i++) { const X = x + ww * i / n; o += `<path d="M${X} ${y + 3} q${s.press === 'flake' ? 9 : 3} ${hh * .5} -2 ${hh - 6}" stroke="${s.d}" stroke-width="${s.press === 'flake' ? 1.6 : 2.6}" fill="none" opacity=".75"/>`; }
 if (s.shape === 'wafer') for (let i = 1; i < n * 2; i++) o += `<path d="M${x + ww * i / n / 2} ${y} v${hh}" stroke="${s.d}" stroke-width="1"/>`;
 return o;
}

/* flow test: 10 mL = 246 px, so 1 mm of the real scale = 4 px */
const SY = { x: 292, w: 58, top: 62, zero: 308 };
function sFlow() {
 const running = phase === 'run' || phase === 'done', tt = phase === 'done' ? stopT : t;
 const step = phase === 'ready' ? flowStep : 4, filled = step >= 2;
 const v = running ? vol(cur, tt) : filled ? 10 : 0, y = SY.zero - v * 24.6, cx = SY.x + SY.w / 2, noz = SY.zero + 22;
 let o = '';
 // beaker
 const got = running ? 10 - v : 0, by = 414 - got * 3.6;
 o += `<ellipse cx="${cx}" cy="420" rx="74" ry="10" fill="#53626e" opacity=".4" filter="url(#soft)"/>`;
 if (got > .05) o += `<path d="M${cx - 55} ${by} V410 Q${cx} 420 ${cx + 55} 410 V${by}Z" fill="${cur.c}"/><ellipse cx="${cx}" cy="${by}" rx="55" ry="5" fill="${cur.c}" stroke="${cur.d}" stroke-width=".8"/>`;
 // stream or drops
 if (phase === 'run' && v > .02) {
  const rate = (vol(cur, tt) - vol(cur, tt + .1)) * 10;
  if (rate > .3) { const w = clamp(Math.sqrt(rate) * 5, 2, 9); o += `<path d="M${cx - w / 2} ${noz + 14} L${cx - w * .32} ${by} H${cx + w * .32} L${cx + w / 2} ${noz + 14}Z" fill="${cur.c}" stroke="${cur.d}" stroke-width=".7"/>`; }
  else { const per = clamp(.13 / rate, .5, 2.4), f = (tt % per) / per, g = clamp((f - .7) / .3); o += drop(cx, mix(noz + 18, by - 4, g * g), 3 + 3 * clamp(f / .7), cur, 1 + clamp(f / .7)); }
 }
 o += `<path d="M${cx - 60} 356 V410 Q${cx} 422 ${cx + 60} 410 V356" fill="url(#glass)" stroke="#8ea3b1" stroke-width="2"/>`;
 // liquid in the barrel
 const nozzle = `M${SY.x} ${SY.zero} L${cx - 7} ${SY.zero + 10} V${noz + 12} H${cx + 7} V${SY.zero + 10} L${SY.x + SY.w} ${SY.zero}Z`;
 if (v > .02) o += `<path d="${nozzle}" fill="${cur.c}"/><rect x="${SY.x}" y="${y}" width="${SY.w}" height="${SY.zero - y + .5}" fill="${cur.c}"/><rect x="${SY.x}" y="${y}" width="${SY.w}" height="${SY.zero - y + .5}" fill="url(#liqshade)"/><ellipse cx="${cx}" cy="${y}" rx="${SY.w / 2}" ry="4" fill="${cur.c}" stroke="${cur.d}"/>`;
 else if (running) o += `<rect x="${SY.x}" y="${SY.top}" width="${SY.w}" height="${SY.zero - SY.top}" fill="${cur.c}" opacity=".16"/>`;
 o += `<path d="${nozzle}" fill="url(#glass)" stroke="#7f95a4" stroke-width="1.6"/><path d="M${SY.x - 22} 40 H${SY.x + SY.w + 22} V47 H${SY.x + SY.w} V${SY.zero} H${SY.x} V47 H${SY.x - 22}Z" fill="url(#glass)" stroke="#7f95a4" stroke-width="1.6"/>`;
 for (let i = 0; i <= 50; i++) { const Y = SY.zero - i * 4.92, big = i % 5 === 0; o += `<path d="M${SY.x + SY.w} ${Y} h${big ? -20 : -10}" stroke="#1c2b39" stroke-width="${big ? 1.6 : .8}"/>`; if (big) o += txt(SY.x + SY.w + 9, Y + 5, i / 5, 'font-weight="600"'); }
 o += txt(SY.x + SY.w + 38, SY.top + 5, 'mL');
 // plunger
 if (step < 1) o += `<g opacity=".95"><rect x="${cx - 7}" y="8" width="14" height="66" fill="#e9eef1" stroke="#9fb0bb"/><rect x="${cx - 26}" y="4" width="52" height="8" rx="4" fill="#dfe6ea" stroke="#9fb0bb"/><rect x="${SY.x + 2}" y="72" width="${SY.w - 4}" height="14" rx="4" fill="#3b444c"/></g>`;
 // ruler
 o += `<g><rect x="196" y="${SY.top - 8}" width="42" height="${SY.zero - SY.top + 16}" rx="3" fill="#f7e9b8" stroke="#c4ac5d"/>`;
 for (let i = 0; i <= 61; i++) o += `<path d="M238 ${SY.zero - i * 4} h${i % 10 ? i % 5 ? -7 : -11 : -16}" stroke="#5b4c17" stroke-width=".9"/>` + (i % 10 ? '' : `<text x="200" y="${SY.zero - i * 4 + 4}" font-size="12" font-family=""Hanken Grotesk",system-ui,sans-serif" fill="#5b4c17">${i}</text>`);
 o += `<path d="M242 ${SY.top} H${SY.x - 4} M242 ${SY.zero} H${SY.x - 4}" stroke="#a3142b" stroke-dasharray="4 3"/></g>` + txt(180, 190, '61.5 mm', 'text-anchor="end" font-weight="600"');
 // finger on nozzle
 if (step >= 1 && phase !== 'run') o += `<path d="M${cx - 15} ${noz + 27} Q${cx - 17} ${noz + 10} ${cx + 2} ${noz + 10} Q${cx + 20} ${noz + 10} ${cx + 42} ${noz + 16} L560 ${noz + 30} V${noz + 66} L${cx + 30} ${noz + 44} Q${cx - 10} ${noz + 42} ${cx - 15} ${noz + 27}Z" fill="url(#glove)" stroke="#456fa3"/>`;
 // timer
 const a = clamp(tt / 10), an = a * 2 * Math.PI, over = tt > 10.05;
 o += `<g transform="translate(520 130)"><rect x="-8" y="-68" width="16" height="14" rx="3" fill="#6b7883"/><circle r="55" fill="#fff" stroke="#6b7883" stroke-width="5"/>` + (running && a > 0 ? a >= 1 ? `<circle r="44" fill="none" stroke="${over ? '#a3142b' : '#18453b'}" stroke-width="7"/>` : `<path d="M0 -44 A44 44 0 ${a > .5 ? 1 : 0} 1 ${44 * Math.sin(an)} ${-44 * Math.cos(an)}" fill="none" stroke="#0b3a75" stroke-width="7"/>` : '') + `<text text-anchor="middle" y="8" font-family=""Hanken Grotesk",system-ui,sans-serif" font-size="25" font-weight="600" fill="#1c2b39">${(running ? tt : 0).toFixed(1)}</text><text text-anchor="middle" y="26" font-family=""Hanken Grotesk",system-ui,sans-serif" font-size="12" fill="#566170">seconds</text></g>`;
 return o;
}

/* fork held level, handle to the right, seen slightly from above */
const forkBack = `<path d="M396 192 Q420 176 470 184 L640 176 V194 L470 204 Q420 214 396 204Z" fill="url(#steel)" stroke="#75818b"/>`;
function tines(y0) { let o = ''; for (let i = 0; i < 4; i++) { const y = y0 + i * 9; o += `<path d="M206 ${y + 2} Q300 ${y - 2} 402 ${y} V${y + 5} Q300 ${y + 4} 206 ${y + 4}Z" fill="url(#steel)" stroke="#75818b" stroke-width=".8"/>`; } return o; }
function sDrip() {
 const k = clamp(t / T.drip.dur), b = cur.drip, base = 206;
 let o = plate(310, 372, 170), under = '', h = 70, w = 150, pool = 0;
 const xs = [262, 300, 338];
 if (b === 'run') {
  h = 60 * (1 - ease(k * 1.6)); w = 150 - 20 * k; pool = ease(k * 1.4);
  if (k < .62) xs.forEach((x, i) => under += `<path d="M${x - 5} 200 Q${x - 2} 280 ${x - 3} 366 H${x + 3} Q${x + 2} 280 ${x + 6} 200Z" fill="${cur.c}" stroke="${cur.d}" stroke-width=".7" opacity="${1 - clamp((k - .5) * 8)}"/>`);
 } else if (b === 'dollop') {
  h = mix(70, 44, k); pool = k * .75;
  xs.forEach((x, i) => { const f = ((t + i * .75) % 2.2) / 2.2, hang = clamp(f / .62), fall = clamp((f - .62) / .38), y = mix(214 + hang * 34, 362, fall * fall);
   if (t + i * .75 > .3) under += (fall ? '' : `<path d="M${x - 9} 200 Q${x - 3} ${y - 14} ${x - 3} ${y} H${x + 3} Q${x + 3} ${y - 14} ${x + 9} 200Z" fill="${cur.c}"/>`) + drop(x, y, 7 + 4 * hang, cur, 1 + hang * .5); });
 } else if (b === 'tail') { const l = 26 * ease(k * 1.6); under = `<path d="M286 204 Q296 ${212 + l * .4} 299 ${206 + l} Q303 ${212 + l} 306 ${206 + l} Q308 ${212 + l * .4} 322 204Z" fill="${cur.c}" stroke="${cur.d}" stroke-width=".8"/>`; h = 74; }
 else if (b === 'crumb') { h = mix(66, 56, k); w = 160; const r = rng(31); for (let i = 0; i < 16; i++) { const st = r() * .75, f = clamp((k - st) / .16), x = 238 + r() * 130, end = 362 + r() * 14; if (f > 0) under += `<rect x="${x - 6}" y="${mix(212, end, f * f)}" width="12" height="6" rx="3" fill="${cur.d}" transform="rotate(${r() * 90} ${x} ${mix(212, end, f * f)})"/>`; } }
 if (pool > .02) o += `<ellipse cx="302" cy="371" rx="${100 * Math.sqrt(pool)}" ry="${15 * Math.sqrt(pool)}" fill="${cur.c}" stroke="${cur.d}"/>`;
 return o + under + forkBack + tines(184) + mound(300, base, w, h, cur) + (h > 1 ? `<path d="M206 211 Q300 208 402 211 V216 Q300 213 206 213Z" fill="url(#steel)" stroke="#75818b" stroke-width=".8"/>` : '');
}

function sTilt() {
 const k = t / T.tilt.dur, a = -56 * ease(k / .42), b = cur.tilt, rad = a * Math.PI / 180;
 const px = 455, py = 150, up = 48, rot = (x, y) => [px + (x - px) * Math.cos(rad) - (y - py) * Math.sin(rad), py - up + (x - px) * Math.sin(rad) + (y - py) * Math.cos(rad)];
 const off = { run: .12, pour: .2, plop: .4, slide: .34, scatter: .22, stick: 9 }[b], f = clamp((k - off) / (b === 'pour' ? .55 : b === 'run' ? .35 : .22));
 const [tx] = [rot(250, 160)[0]], P = clamp(tx + 40, 250, 400), end = 374;
 let o = plate(355, 372, 185), on = '', fall = '', land = '';
 const spoon = `<path d="M226 150 Q236 190 290 192 Q344 190 366 156 L${px + 160} 142 V151 L372 165 Q346 204 290 206 Q228 204 218 150Z" fill="url(#steel)" stroke="#6f7b85"/>`;
 const load = (hh, op = 1) => `<g opacity="${op}"><path d="M227 152 Q238 190 290 192 Q344 190 364 157Z" fill="${cur.c}"/>${mound(295, 156, 134, hh, cur)}</g>`;
 const film = `<path d="M229 158 Q240 190 290 192 Q342 190 360 160 Q340 184 290 185 Q246 184 229 158Z" fill="${cur.c}" opacity=".6"/>`;
 const lip = rot(224, 152);
 if (b === 'stick') on = load(34);
 else if (b === 'run' || b === 'pour') {
  on = f < 1 ? load(26 * (1 - f), 1 - ease((f - .55) / .45)) : ''; on += film;
  if (f > 0 && f < 1) { const w = b === 'run' ? 7 : 15 * (1 - f * .6); fall = `<path d="M${lip[0] - w} ${lip[1] - 6} Q${lip[0] - w * .5} ${lip[1] + 50} ${lip[0] - w * .35} ${end} H${lip[0] + w * .35} Q${lip[0] + w * .6} ${lip[1] + 50} ${lip[0] + w * 1.4} ${lip[1] - 2}Z" fill="${cur.c}" stroke="${cur.d}" stroke-width=".7"/>`; }
  if (f > .1) land = `<ellipse cx="${lip[0]}" cy="${end - 2}" rx="${(b === 'run' ? 110 : 82) * Math.sqrt(f)}" ry="${(b === 'run' ? 13 : 16) * Math.sqrt(f)}" fill="${cur.c}" stroke="${cur.d}"/>`;
 } else if (b === 'scatter') {
  on = f < .5 ? load(34 * (1 - f * 2), 1 - f * 2) : ''; const r = rng(17);
  for (let i = 0; i < 46; i++) { const g = clamp(f * 1.8 - r() * .8), x0 = lip[0] + r() * 50, x1 = lip[0] - 90 + r() * 200, y0 = lip[1] + r() * 10, y1 = end - 12 + r() * 20, X = mix(x0, x1, g), Y = mix(y0, y1, g * g), q = r() * 180; if (g > 0) fall += `<rect x="${X - 7}" y="${Y - 3}" width="14" height="6.5" rx="3" fill="${r() > .5 ? cur.c : cur.d}" stroke="${cur.d}" stroke-width=".7" transform="rotate(${q} ${X} ${Y})"/>`; }
 } else {
  const g = f * f; if (f <= 0) on = load(34); else { on = film; const x = lip[0] + 26 * (1 - f), y = mix(lip[1] + 24, end + 2, g), sq = ease((f - .8) / .2); fall = mound(x, y, mix(108, 138, sq), mix(66, 50, sq), cur); }
 }
 return o + land + (f >= 1 ? fall : '') + `<g transform="translate(0 ${-up}) rotate(${a} ${px} ${py})">${on ? spoon.replace('url(#steel)', '#a9b4bd') + on : spoon}<path d="M218 150 Q228 204 290 206 Q346 204 372 165 L368 160 Q344 192 290 194 Q236 192 226 150Z" fill="url(#steel)" stroke="#6f7b85"/></g>` + (f < 1 ? fall : '');
}

/* piece size, from above: 1 mm = 11 px */
function sSize() {
 const M = 11, k = phase === 'ready' ? 0 : ease(t / T.size.dur), [w, l] = cur.lump, a = who === 'adult';
 let o = `<rect x="14" y="14" width="612" height="412" rx="12" fill="#fbfcfd"/>`;
 // fork: prongs 2.2 mm, gaps 4 mm
 for (let i = 0; i < 4; i++) { const y = 62 + i * 6.2 * M; o += `<path d="M20 ${y} H172 Q196 ${y + 4} 196 ${y + 12} Q196 ${y + 20} 172 ${y + 24.2} H20Z" fill="url(#steel)" stroke="#75818b"/>`; }
 const gy = 62 + 2.2 * M;
 o += `<path d="M120 ${gy + 1} V${gy + 4 * M - 1}" stroke="#a3142b" stroke-width="2"/><path d="M115 ${gy + 1} h10 M115 ${gy + 4 * M - 1} h10" stroke="#a3142b" stroke-width="2"/>` + txt(108, gy + 27, 'about 4 mm', 'text-anchor="end" font-weight="600"');
 // ruler
 o += `<rect x="215" y="352" width="400" height="46" rx="3" fill="#f7e9b8" stroke="#c4ac5d"/>`;
 for (let i = 0; i <= 35; i++) o += `<path d="M${222 + i * M} 352 v${i % 5 ? 9 : 17}" stroke="#5b4c17"/>` + (i % 5 ? '' : `<text x="${222 + i * M}" y="386" text-anchor="middle" font-size="13" font-family=""Hanken Grotesk",system-ui,sans-serif" fill="#5b4c17">${i}</text>`);
 o += txt(612, 414, 'mm', 'text-anchor="end" style="font-size:12px"');
 // limits
 const lim = a ? 15 : 8;
 o += `<path d="M${222 + lim * M} 60 V350" stroke="#1f62b5" stroke-dasharray="6 4" stroke-width="1.6"/>` + txt(222 + lim * M + 7, 52, `${lim} mm limit, ${a ? 'adult' : 'child'}`, 'fill="#1f62b5" font-weight="600"');
 // the piece moves from the tray to the ruler, longest side along it
 const W = Math.min(l * M, 396), H = w * M, y1 = 346 - H, x = 222, y = mix(Math.max(62, y1 - 90), y1, k), cut = l * M > 396;
 const r = Math.min(10, H * .35);
 o += `<rect x="${x + 4}" y="${y + 5}" width="${W}" height="${H}" rx="${r}" fill="#46535d" opacity=".25" filter="url(#soft)"/><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="${r}" fill="${cur.c}" stroke="${cur.d}" stroke-width="1.5"/>`;
 if (cur.shape === 'cube') o += `<circle cx="${x + W / 2}" cy="${y + H / 2}" r="${H * .3}" fill="none" stroke="${cur.d}" stroke-width="2" opacity=".45"/>`;
 if (cur.shape === 'slab') for (let i = 1; i < 9; i++) o += `<path d="M${x + W * i / 9} ${y + 6} q14 ${H * .45} -4 ${H - 12}" stroke="${cur.d}" stroke-width="2.4" fill="none" opacity=".6"/>`;
 if (cur.shape === 'wafer') for (let i = 1; i < 7; i++) o += `<path d="M${x + W * i / 7} ${y} v${H} M${x} ${y + H * i / 7} h${W}" stroke="${cur.d}" stroke-width="1.6" opacity=".7"/>`;
 o += `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="${r}" fill="url(#hi)"/>`;
 if (cut) o += `<path d="M${x + W} ${y + H / 2 - 9} l12 9 l-12 9Z" fill="${cur.d}"/>`;
 // the same width shown in the gap
 if (H <= 4 * M && k > 0) o += `<g opacity="${k}"><rect x="${30}" y="${gy + 6.2 * M + 22 - H / 2}" width="${Math.min(W, 150)}" height="${H}" rx="${r}" fill="${cur.c}" stroke="${cur.d}"/></g>`;
 return o;
}

function sPress(wet) {
 const D = wet ? 4 : 0, tt = t - D, light = cur.press === 'through' || cur.press === 'crumble' || cur.press === 'pattern';
 const down = ease(tt / 1.3), push = ease((tt - 1.3) / 1.7), up = ease((tt - 3.7) / 1.3), base = 350, p = push * (1 - up);
 const kind = wet ? 'melt' : cur.press, keep = { squash: 1, flake: 1, melt: 1, hard: 0, spring: .1, snap: .3 }[kind];
 const maxSq = { squash: .95, flake: .9, melt: 1, hard: .04, spring: .4, snap: .3 }[kind];
 const sq = maxSq === undefined ? 0 : maxSq * push * mix(1, keep, up);
 let o = plate(300, 346, 210), topY = 0;
 const cx = 280, wetK = wet ? ease(t / 3.4) : 0;
 if (light) {
  const h0 = 70, h = h0 * (1 - .42 * push), w = 190 + 40 * push; topY = base - h;
  o += mound(cx, base, w, h, cur);
  if (push > .3) for (let i = 0; i < 5; i++) { const x = cx - 56 + i * 28, op = clamp((push - .3) * 2);
   o += kind === 'pattern' ? `<path d="M${x} ${topY + 3 + Math.abs(i - 2) * 4} q3 14 -3 26" stroke="${cur.d}" stroke-width="7" stroke-linecap="round" fill="none" opacity="${op * .85}"/>`
    : `<rect x="${x - 7}" y="${topY - 9 * push + Math.abs(i - 2) * 5}" width="14" height="7" rx="3" fill="${i % 2 ? cur.d : cur.c}" stroke="${cur.d}" opacity="${op}" transform="rotate(${i * 31 - 50} ${x} ${topY})"/>`; }
  if (kind === 'crumble') { const r = rng(5); for (let i = 0; i < 12; i++) o += `<rect x="${cx - 150 + r() * 300}" y="${base - 6 + r() * 14}" width="12" height="6" rx="3" fill="${cur.d}" opacity="${push}"/>`; }
 } else {
  const H = cur.shape === 'wafer' ? 20 : 78, W = 84; topY = base - H * (1 - sq * .72);
  if (kind === 'flake' && push > .15) { const g = push * 20; [-1, 0, 1].forEach(i => o += `<g transform="rotate(${i * 9 * push} ${cx + i * 30} ${base})">` + block(cx + i * (29 + g), base, 27, H, { ...cur, shape: 'x' }, sq) + '</g>'); }
  else if (kind === 'snap' && push > .2) { o += `<g transform="rotate(${9 * push} ${cx - 32} ${base})">${block(cx - 32, base, 40, H, cur)}</g><g transform="rotate(${-11 * push} ${cx + 32} ${base})">${block(cx + 32, base - 2, 38, H, cur)}</g>`; }
  else if (kind === 'melt' && push > .1) { o += `<ellipse cx="${cx}" cy="${base - 2}" rx="${mix(50, 108, sq)}" ry="${mix(14, 11, sq)}" fill="${cur.d}"/>`; const r = rng(9); for (let i = 0; i < 26; i++) o += `<circle cx="${cx + (r() * 2 - 1) * mix(40, 96, sq)}" cy="${base - 8 + r() * 11}" r="${3 + r() * 5}" fill="${r() > .5 ? cur.c : cur.d}"/>`; }
  else { o += block(cx, base, W, H, cur, sq, wetK); if (kind === 'squash' && push > .4) o += `<path d="M${cx - 34} ${topY + 6} l8 12 l-6 9 M${cx + 4} ${topY + 3} l-6 14 M${cx + 36} ${topY + 5} l-7 14" stroke="${cur.d}" stroke-width="2.5" fill="none" opacity="${push}"/>`; }
 }
 if (wet && t < D) { // pipette and drops
  const f = clamp(t / 1.6); o += `<path d="M${cx - 6} 70 h12 v150 l-4 24 h-4 l-4 -24Z" fill="url(#glass)" stroke="#7f95a4"/><rect x="${cx - 6}" y="${mix(120, 220, f)}" width="12" height="${mix(100, 0, f)}" fill="#8fcbe6"/><rect x="${cx - 11}" y="34" width="22" height="40" rx="9" fill="#c4596a"/>`;
  if (f < 1) o += drop(cx, mix(252, topY - 4, (t * 2.5) % 1), 5, { c: '#a5d8ee', d: '#6fb1cd' });
  o += txt(430, 120, 'Water: 1 mL') + txt(430, 144, `Waiting: ${Math.round(60 * clamp((t - .4) / 3.4))} s of 60 s`, 'font-weight="600"');
 }
 if (tt > 0) { // fork from the side, pressed from above with the thumb
  const rest = 90, y = mix(rest, topY, down) - 4 - up * 130;
  o += `<g><path d="M${cx - 96} ${y + 6} Q${cx} ${y - 3} ${cx + 100} ${y - 6} Q${cx + 160} ${y - 44} 640 ${y - 62} V${y - 50} Q${cx + 170} ${y - 28} ${cx + 106} ${y + 3} Q${cx} ${y + 6} ${cx - 96} ${y + 8}Z" fill="url(#steel)" stroke="#6f7b85"/>
  <path d="M${cx + 14} ${y - 6} Q${cx + 4} ${y - 34} ${cx + 44} ${y - 40} L${cx + 190} ${y - 122} L${cx + 226} ${y - 74} L${cx + 84} ${y - 8} Q${cx + 44} ${y + 2} ${cx + 14} ${y - 6}Z" fill="url(#skin)" stroke="#9c6b48"/>
  <path d="M${cx + 13} ${y - 12} Q${cx + 9} ${y - 32} ${cx + 44} ${y - 38} Q${cx + 40} ${y - 22} ${cx + 13} ${y - 12}Z" fill="${nail(light ? .1 * p : p)}" stroke="#a97158"/></g>`;
  const b = light ? .1 * p : p;
  o += `<g transform="translate(552 330)"><circle r="62" fill="#fff" stroke="#6b7883" stroke-width="3"/><path d="M-30 58 V-8 Q-30 -42 0 -42 Q30 -42 30 -8 V58 Q0 66 -30 58Z" fill="url(#skin)"/><path d="M-21 24 V-10 Q-20 -34 0 -34 Q20 -34 21 -10 V24 Q0 34 -21 24Z" fill="${nail(b)}" stroke="#b27e66"/></g>` + txt(552, 412, b > .6 ? 'Thumbnail: white' : 'Thumbnail: pink', 'text-anchor="middle" font-weight="600"');
 }
 return o;
}
const nail = k => `rgb(${Math.round(mix(232, 253, k))},${Math.round(mix(150, 248, k))},${Math.round(mix(148, 242, k))})`;

/* ---------- interface ---------- */
let flowStep = 0;
const flowBtns = ['Remove the plunger and cover the nozzle', 'Fill to 10 mL', 'Release and start the timer'];
const badge = k => `<span class="lv" style="background:${LV[k][2]};color:${LV[k][3]}">${LV[k][0]}</span>`;
function paint() { $('stage').innerHTML = DEFS + '<rect width="640" height="440" fill="url(#benchbg)"/>' + scene(); }
function panels() {
 const why = blocked(cur, test), T0 = T[test], hide = quiz && !answered;
 $('testname').textContent = T0.n; $('testsub').textContent = T0.sub;
 $('does').innerHTML = T0.does.map(x => `<li>${x}</li>`).join('');
 const r = phase === 'done' && !why ? result() : null;
 $('sees').textContent = why || (r ? r[0] : phase === 'run' ? 'Watch closely…' : 'Run the test to see the result.');
 $('means').textContent = why ? 'Choose a test that suits this sample.' : r ? (hide && !r[2] ? 'You decide. Choose the level below when you have enough evidence.' : r[1]) : 'The meaning appears after the test.';
 const g = $('go'), st = $('stop'); st.hidden = !(test === 'flow' && phase === 'run' && !$('auto').checked);
 g.hidden = !!why || phase === 'run';
 g.textContent = phase === 'done' ? 'Repeat the test' : test === 'flow' ? flowBtns[flowStep] : 'Run the test';
 $('autowrap').hidden = test !== 'flow' || !!why;
 document.querySelectorAll('#tests button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.k === test); b.classList.toggle('did', !!done[b.dataset.k]); });
 document.querySelectorAll('#samples button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === cur.id));
 $('stage').setAttribute('aria-label', `Simulated drawing: ${T0.n}. ${$('sees').textContent}`);
 if (mode === 'learn') {
  const need = cur.key.filter(k => !done[k]), l = level(cur);
  $('verdict').innerHTML = need.length ? `<b>Still to run for this sample:</b> ${need.map(k => T[k].n).join(', ')}.` : `${badge(l)}<span><b>${l === 'X' ? LV[l][1] : (/\d/.test(LV[l][0]) ? 'Level ' + LV[l][0] + ', ' : '') + LV[l][1]}.</b> ${cur.note || ''}</span>`;
 }
}
function refresh() { paint(); panels(); }
function reset() { cancelAnimationFrame(raf); phase = 'ready'; t = 0; stopT = 0; flowStep = 0; }
function pick(k) { reset(); test = k; refresh(); }
function finish() { cancelAnimationFrame(raf); phase = 'done'; if (test === 'flow') stopT = t; else t = T[test].dur; if (test !== 'flow' || Math.abs(stopT - 10) <= .5) done[test] = 1; refresh(); $('go').focus({ preventScroll: true }); }
function tick(now) {
 t += Math.min(.25, (now - last) / 1000); last = now;
 if (test === 'flow') { if ($('auto').checked && t >= 10) { t = 10; return finish(); } if (t >= 20) return finish(); }
 else if (t >= T[test].dur) return finish();
 paint(); raf = requestAnimationFrame(tick);
}
$('go').onclick = () => {
 if (phase === 'done') { reset(); if (test === 'flow') return refresh(); }
 if (test === 'flow' && flowStep < 2) { flowStep++; return refresh(); }
 phase = 'run'; t = 0; last = performance.now(); panels(); raf = requestAnimationFrame(tick);
 if (!$('stop').hidden) $('stop').focus({ preventScroll: true });
};
$('stop').onclick = () => { if (phase === 'run') finish(); };
$('auto').onchange = () => { if (phase !== 'run') panels(); else $('stop').hidden = $('auto').checked; };
$('tests').innerHTML = Object.keys(T).map(k => `<button type="button" data-k="${k}">${T[k].n}</button>`).join('');
$('tests').onclick = e => { const b = e.target.closest('button'); if (b) pick(b.dataset.k); };
const group = kind => S.filter(s => s.kind === kind).map(s => `<button type="button" data-k="${s.id}"><i style="background:${s.c};border-color:${s.d}"></i>${s.n}</button>`).join('');
$('samples').innerHTML = `<h3>Drinks and sauces</h3>${group('drink')}<h3>Foods</h3>${group('food')}`;
$('samples').onclick = e => { const b = e.target.closest('button'); if (!b) return; cur = S.find(s => s.id === b.dataset.k); done = {}; reset(); test = cur.key[0]; refresh(); };
document.querySelectorAll('[name=who]').forEach(r => r.onchange = () => { who = r.value; refresh(); });

/* practice */
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function startQuiz() {
 const d = shuffle(S.filter(s => s.kind === 'drink')).slice(0, 2), f = shuffle(S.filter(s => s.kind === 'food')).slice(0, 4);
 quiz = { list: shuffle(d.concat(f)), i: 0, score: 0, full: 0 }; ask();
}
function ask() { cur = quiz.list[quiz.i]; done = {}; answered = false; reset(); test = cur.kind === 'drink' ? 'flow' : 'size'; drawQuiz(''); refresh(); }
function drawQuiz(fb) {
 $('quizhead').innerHTML = `<b>Mystery ${cur.kind === 'drink' ? 'drink' : 'food'}, ${quiz.i + 1} of ${quiz.list.length}</b><span>${quiz.score} correct so far</span>`;
 $('answers').innerHTML = Object.keys(LV).map(k => `<button type="button" data-k="${k}" ${answered ? 'disabled' : ''}>${badge(k)}${LV[k][1]}</button>`).join('');
 $('fb').innerHTML = fb;
}
$('answers').onclick = e => {
 const b = e.target.closest('button'); if (!b || answered) return;
 if (!Object.keys(done).length) { $('fb').innerHTML = '<p>Run at least one test first.</p>'; return; }
 if (phase === 'run') return;
 const l = level(cur), ok = b.dataset.k === l, miss = cur.key.filter(k => !done[k]); answered = true;
 if (ok) { quiz.score++; if (!miss.length) quiz.full++; }
 const end = quiz.i === quiz.list.length - 1;
 drawQuiz(`<p class="${ok ? 'ok' : 'no'}"><b>${ok ? 'Correct.' : 'Not this one.'}</b> This was ${cur.n.toLowerCase()}: ${badge(l)} ${LV[l][1]}.</p>`
  + (miss.length ? `<p>To be sure, you also needed: ${miss.map(k => T[k].n).join(', ')}.</p>` : '<p>You ran every test this decision needs.</p>') + (cur.note ? `<p>${cur.note}</p>` : '')
  + (end ? `<p><b>Finished: ${quiz.score} of ${quiz.list.length} levels correct, ${quiz.full} with full testing.</b></p>` : '') + `<button type="button" class="btn" id="next">${end ? 'Start a new set' : 'Next sample'}</button>`);
 $('next').onclick = () => { if (end) startQuiz(); else { quiz.i++; ask(); } $('bench').scrollIntoView({ block: 'start' }); };
 panels(); $('next').focus({ preventScroll: true });
};
document.querySelectorAll('[name=mode]').forEach(r => r.onchange = () => {
 mode = r.value; const q = mode === 'practice';
 $('samples').hidden = q; $('verdict').hidden = q; $('quizhead').hidden = !q; $('quiz').hidden = !q; $('lab').classList.toggle('q', q);
 if (q) startQuiz(); else { quiz = null; answered = false; cur = S[0]; done = {}; reset(); test = 'flow'; refresh(); }
});
document.querySelectorAll('[data-lv]').forEach(e => e.innerHTML = badge(e.dataset.lv));
refresh();
});
