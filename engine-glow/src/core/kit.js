// Purana Glow kit: scenery (sky, clouds, Kailash, ridges, ground, diyas, bunting, falling leaves) + sacred figures
// (Shiva, Vishnu, Garuda, Nandi, Airavata, Hamsa, asuras, a veiled bride) + small graphics. All drawn in code, flat shapes with
// soft cloud gradients and a thin cream "glow rim" on every edge. Everything is a pure function of time (no state between frames).
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, TAU, circle, ell, line, poly, vgrad, rgrad, rim, fillRim } from './lib.js';
import { paperSky } from './storybook.js';
import { drawHanuman } from './hanuman.js';
export { C };
export { sunDisc, glints, updraft, ocean } from './storybook.js';
export function hanuman(x, y, s = 1, options = {}) {
  drawHanuman(x, y, s, options, S.sil);
}

const wrap = (v, m) => ((v % m) + m) % m;
const hexA = (h, a) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;
export const S = { sil: null };                       // silhouette colour: when set, figures draw flat in this colour
const F = (c) => S.sil || c;
/** draw fn with every figure fill replaced by one flat colour (the dark "reveal" look) */
export function silhouette(color, fn) { const o = S.sil; S.sil = color; try { fn(); } finally { S.sil = o; } }

// ══════════════════════════ SKY ══════════════════════════
export const MOODS = {
  dusk:  { sky: [[0, '#553252'], [0.30, '#A95547'], [0.55, '#F19C59'], [0.75, '#E7CB92'], [1, '#9C7A5C']], cloud: ['#DDBE8E', '#9C7A5C', '#5E4838', '#6E5760'], glow: 'rgba(255,238,190,0.55)' },
  dawn:  { sky: [[0, '#9F5279'], [0.35, '#F0A165'], [0.6, '#FFE49D'], [1, '#F19C59']], cloud: ['#F2E0B4', '#CBA574', '#A95547', '#9A7C6E'], glow: 'rgba(255,248,215,0.7)' },
  gold:  { sky: [[0, '#B98F58'], [0.3, '#DDB873'], [0.55, '#F2DEA8'], [1, '#D9B57A']], cloud: ['#F7EAC6', '#D6B684', '#A8855E', '#B79A86'], glow: 'rgba(255,250,225,0.8)' },
  night: { sky: [[0, '#121534'], [0.35, '#302559'], [0.7, '#5A3E3E'], [1, '#2B1D1A']], cloud: ['#7A5C54', '#4A3640', '#2C2029', '#3A2C3A'], glow: 'rgba(255,200,140,0.22)' },
  storm: { sky: [[0, '#25244B'], [0.4, '#494277'], [0.7, '#AC697B'], [1, '#4A3A34']], cloud: ['#8A7468', '#5E4C54', '#3A2E36', '#4A3A44'], glow: 'rgba(255,214,160,0.25)' },
};
export function sky(mood = 'dusk') {
  const m = MOODS[mood] || MOODS.dusk;
  ctx.fillStyle = vgrad(-300, 1500, m.sky); ctx.fillRect(-300, -300, W + 600, H + 600);
}
/** a drifting band of soft cloud blobs. tone 0..3 indexes the mood's cloud colours */
export function cloudBand(y, h, t, { seed = 1, speed = 8, tone = 1, alpha = 0.85, mood = 'dusk', n = 9, scale = 1 } = {}) {
  const col = (MOODS[mood] || MOODS.dusk).cloud[tone], span = W * 1.7;
  ctx.save();
  for (let i = 0; i < n; i++) {
    const x = wrap(rnd(seed * 17 + i) * span + t * speed * (0.6 + rnd(seed + i * 3)), span) - W * 0.35;
    const rx = (150 + rnd(seed * 5 + i * 7) * 190) * scale, ry = (h * 0.38 + rnd(seed * 9 + i) * h * 0.4) * scale, yy = y + (rnd(seed * 3 + i * 11) - 0.5) * h * 0.5;
    const g = ctx.createRadialGradient(x, yy, 0, x, yy, rx);
    g.addColorStop(0, col); g.addColorStop(0.55, col); g.addColorStop(1, hexA(col, 0));
    ctx.globalAlpha = alpha * (0.7 + rnd(i + seed) * 0.3);
    ctx.save(); ctx.translate(x, yy); ctx.scale(1, ry / rx); ctx.translate(-x, -yy); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, yy, rx, 0, TAU); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
/** soft light behind the peak (or anywhere): a warm radial bloom */
export function bloom(x, y, r, mood = 'dusk', a = 1) {
  const m = MOODS[mood] || MOODS.dusk; ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = rgrad(x, y, 0, r, [[0, m.glow], [1, 'rgba(255,230,170,0)']]); ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}
/** a few slanted beams of light from a point (sway slowly) */
export function rays(x, y, t, a = 0.12, n = 5, len = 1500, spread = 0.9) {
  ctx.save();
  for (let i = 0; i < n; i++) {
    const ang = Math.PI / 2 + (i / (n - 1) - 0.5) * spread + Math.sin(t * 0.3 + i * 1.7) * 0.03, w = 0.05 + rnd(i * 4 + 1) * 0.05;
    const g = ctx.createLinearGradient(x, y, x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    g.addColorStop(0, `rgba(255,236,180,${a})`); g.addColorStop(1, 'rgba(255,236,180,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang - w) * len, y + Math.sin(ang - w) * len); ctx.lineTo(x + Math.cos(ang + w) * len, y + Math.sin(ang + w) * len); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

// ══════════════════════════ MOUNTAIN + LAND ══════════════════════════
/** Mount Kailash: a lit cream peak with a shaded right face, a pale groove and faint snow strokes */
export function kailash(cx = 540, peakY = 270, baseY = 930, w = 940) {
  const h = baseY - peakY, L = cx - w / 2, R = cx + w / 2;
  const path = () => { ctx.beginPath(); ctx.moveTo(L, baseY); ctx.bezierCurveTo(cx - w * 0.30, baseY - h * 0.55, cx - w * 0.17, peakY + 40, cx - 36, peakY + 6);
    ctx.quadraticCurveTo(cx + 10, peakY - 14, cx + 62, peakY + 22); ctx.bezierCurveTo(cx + w * 0.2, peakY + 70, cx + w * 0.33, baseY - h * 0.5, R, baseY); ctx.closePath(); };
  ctx.save(); path(); ctx.fillStyle = vgrad(peakY, baseY, [[0, C.mtnLit], [0.6, C.mtnLit2], [1, C.mtnShade]]); ctx.fill(); ctx.clip();
  // shaded right face
  ctx.fillStyle = 'rgba(190,150,95,0.55)'; ctx.beginPath(); ctx.moveTo(cx - 6, peakY - 10); ctx.lineTo(cx + 70, peakY + 10); ctx.lineTo(R + 40, baseY + 10); ctx.lineTo(cx + 30, baseY + 10); ctx.closePath(); ctx.fill();
  // pale groove down the face
  ctx.fillStyle = 'rgba(214,170,140,0.65)'; ctx.beginPath(); ctx.moveTo(cx - 62, peakY + h * 0.18); ctx.lineTo(cx - 36, peakY + h * 0.16); ctx.lineTo(cx - 24, peakY + h * 0.52); ctx.lineTo(cx - 52, peakY + h * 0.54); ctx.closePath(); ctx.fill();
  // snow strokes
  ctx.strokeStyle = 'rgba(160,125,85,0.45)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++) { const yy = peakY + h * (0.16 + rnd(i * 3) * 0.5), xx = cx - w * 0.2 + rnd(i * 7) * w * 0.4; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + 30, yy - 8, xx + 60 + rnd(i) * 40, yy + 2); ctx.stroke(); }
  ctx.restore();
  path(); rim(0.8, 4, '#FFF3CF');
}
/** a jagged ridge. color fills down to the bottom of the screen, a rim line lights the top edge */
export function ridge(y, amp, color, seed = 1, { rimA = 0.6, rimW = 3, step = 54, fillTo = H + 300, shift = 0, soft = 0 } = {}) {
  const pts = []; for (let x = -120 - shift; x <= W + 160 - shift; x += step) pts.push([x + shift, y - Math.abs(Math.sin(x * 0.011 + seed * 3)) * amp * (0.35 + rnd(seed * 31 + Math.round(x / step)) * 0.75) * (soft ? 0.6 : 1)]);
  ctx.beginPath(); ctx.moveTo(pts[0][0], fillTo); pts.forEach(([x, yy]) => ctx.lineTo(x, yy)); ctx.lineTo(pts[pts.length - 1][0], fillTo); ctx.closePath();
  ctx.fillStyle = color; ctx.fill();
  ctx.beginPath(); pts.forEach(([x, yy], i) => (i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy))); rim(rimA, rimW);
}
/** the foreground ground: dark earth, a wavy cream horizon line, soft ripples of light */
export function ground(y = 1330, t = 0) {
  ctx.fillStyle = vgrad(y - 10, H + 100, [[0, C.ground0], [0.35, C.ground1], [1, C.groundDeep]]); ctx.fillRect(-300, y - 6, W + 600, H - y + 400);
  ctx.beginPath(); for (let x = -40; x <= W + 40; x += 20) { const yy = y + Math.sin(x * 0.045 + 1) * 3 + Math.sin(x * 0.013) * 5; x === -40 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } rim(0.75, 3);
  for (let i = 0; i < 9; i++) { const rx = 110 + rnd(i * 5) * 190, xx = rnd(i * 13) * W, yy = y + 50 + rnd(i * 17) * 480; ell(xx, yy, rx, rx * 0.075, `rgba(217,189,134,${0.10 + 0.05 * Math.sin(t * 0.8 + i)})`); }
}
/** one clay lamp with a flickering flame */
export function diya(x, y, s = 1, t = 0, seed = 0) {
  const fl = 1 + 0.12 * Math.sin(t * 9 + seed * 5) + 0.06 * Math.sin(t * 17 + seed);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = rgrad(0, -14, 0, 60 * fl, [[0, 'rgba(255,190,90,0.55)'], [1, 'rgba(255,190,90,0)']]); ctx.fillRect(-70, -80, 140, 140);
  ell(0, 4, 17, 6, '#8E5A30'); ell(0, 1, 15, 4.5, '#5C3820');
  ctx.beginPath(); ctx.moveTo(0, -24 * fl); ctx.quadraticCurveTo(8, -9, 0, -2); ctx.quadraticCurveTo(-8, -9, 0, -24 * fl); ctx.fillStyle = C.flame; ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, -15 * fl); ctx.quadraticCurveTo(3.5, -8, 0, -3); ctx.quadraticCurveTo(-3.5, -8, 0, -15 * fl); ctx.fillStyle = C.flameHot; ctx.fill();
  ctx.restore();
}
export function diyas(y = 1330, t = 0, { n = 12, x0 = 24, x1 = 1056, s = 1 } = {}) { for (let i = 0; i < n; i++) diya(lerp(x0, x1, i / (n - 1)), y + 8 + Math.sin(i * 2.1) * 3, s, t, i); }
/** a string of triangular festival flags across the frame */
export function bunting(y = 520, sag = 50, t = 0, { count = 18, x0 = -30, x1 = 1110 } = {}) {
  const pt = (u) => [lerp(x0, x1, u), y + Math.sin(u * Math.PI) * sag];
  ctx.beginPath(); for (let i = 0; i <= 40; i++) { const [x, yy] = pt(i / 40); i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.strokeStyle = '#3A2A22'; ctx.lineWidth = 3; ctx.stroke();
  const cols = ['#E8892E', '#F1E6CC', '#A5392B', '#E4B33C', '#F1E6CC'];
  for (let i = 0; i < count; i++) { const u = (i + 0.5) / count, [x, yy] = pt(u), sw = Math.sin(t * 2 + i) * 4;
    ctx.beginPath(); ctx.moveTo(x - 17, yy); ctx.lineTo(x + 17, yy); ctx.lineTo(x + sw, yy + 44); ctx.closePath(); ctx.fillStyle = cols[i % cols.length]; ctx.fill(); }
}
/** floating leaves and glowing dust, drawn in front of everything */
export function leaves(t = 0, { n = 26, seed = 1, motes = 18 } = {}) {
  const cols = [C.leafOr, C.leafRed, C.leafGold];
  for (let i = 0; i < n; i++) {
    const sp = 24 + rnd(seed * 3 + i) * 51, y = wrap(rnd(seed * 7 + i * 3) * (H + 300) + t * sp, H + 300) - 150;
    const x = rnd(seed * 11 + i * 5) * W + Math.sin(t * (0.5 + rnd(i) * 0.6) + i) * 50, a = t * (1 + rnd(i * 2)) + i;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(a * 1.3)));
    ell(0, 0, 11 + rnd(i * 9) * 8, 5.5, cols[i % 3]); line([[-10,0],[8,0]], C.goldLight, 1.1); ctx.restore();
  }
  for (let i = 0; i < motes; i++) { const x = rnd(seed * 19 + i) * W, y = wrap(rnd(seed * 23 + i * 2) * H - t * (8 + rnd(i) * 10), H), a = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2 + i * 3));
    circle(x, y, 1.6 + rnd(i * 4) * 1.6, `rgba(255,240,200,${a})`); }
}
/** the whole backdrop: sky, clouds, Kailash, dark foothills, cloud bank, misty ridge, ground, lamps. Turn parts off with options. */
export function scene({ t = 0, mood = 'dusk', mountain = true, ground: gr = true, lamps = true, flags = false, peak = [540, 270], base = 930, width = 940, groundY = 1330 } = {}) {
  sky(mood); bloom(peak[0], peak[1] + 160, 760, mood);
  cloudBand(190, 200, t, { seed: 2, speed: 5, tone: 2, alpha: 0.7, mood }); cloudBand(430, 170, t, { seed: 5, speed: 4, tone: 3, alpha: 0.55, mood });
  paperSky(t, mood);
  if (mountain) {
    kailash(peak[0], peak[1], base, width);
    ridge(base - 40, 150, vgrad(base - 200, base + 300, [[0, C.mtnDark], [1, C.mtnDark2]]), 3, { rimA: 0.5 });
    cloudBand(base + 190, 190, t, { seed: 9, speed: 6, tone: 3, alpha: 0.9, mood, n: 10, scale: 1.2 });
  } else cloudBand(base - 120, 220, t, { seed: 9, speed: 6, tone: 0, alpha: 0.8, mood, n: 10, scale: 1.2 });
  ridge(groundY - 150, 120, vgrad(groundY - 280, groundY + 40, [[0, mood === 'night' ? '#4C3A48' : '#A99099'], [1, mood === 'night' ? '#2A2029' : '#7C6670']]), 7, { rimA: 0.7, soft: 1 });
  if (gr) ground(groundY, t); if (gr && lamps) diyas(groundY, t);
  if (flags) bunting(1010, 60, t);
}
/** a plain golden sky for heavenly beats (Garuda, Vishnu): sky, glow, cloud layers, a low mountain line */
export function heaven({ t = 0, mood = 'gold', y = 1200 } = {}) {
  sky(mood); bloom(540, 760, 900, mood);
  cloudBand(360, 200, t, { seed: 21, speed: 6, tone: 1, alpha: 0.5, mood }); cloudBand(y - 80, 240, t, { seed: 4, speed: 7, tone: 2, alpha: 0.75, mood, n: 10, scale: 1.2 });
  paperSky(t, mood);
  ridge(y + 110, 110, vgrad(y, y + 400, [[0, '#A89098'], [1, '#7C6670']]), 5, { rimA: 0.8, soft: 1 });
  cloudBand(y + 260, 260, t, { seed: 8, speed: 5, tone: 1, alpha: 0.85, mood, n: 10, scale: 1.3 });
}

// ══════════════════════════ FIGURE HELPERS ══════════════════════════
/** a limb with a rim light behind it */
function limb(x1, y1, x2, y2, w, color) { line([[x1, y1], [x2, y2]], 'rgba(246,226,170,0.4)', w + 5); line([[x1, y1], [x2, y2]], F(color), w); }
function begin(x, y, s, dir) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); }
/** two-segment arm: a1 = upper arm angle from straight down (+ = outward), a2 = extra bend of the forearm. returns the hand position */
export function arm(side, sx, sy, a, color, { up = 112, fo = 106, w = 42, band = true } = {}) {
  const dx = (an) => side * Math.sin(an), dy = (an) => Math.cos(an), [a1, a2] = a;
  const ex = sx + dx(a1) * up, ey = sy + dy(a1) * up, hx = ex + dx(a1 + a2) * fo, hy = ey + dy(a1 + a2) * fo;
  limb(sx, sy, ex, ey, w, color); limb(ex, ey, hx, hy, w * 0.86, color); circle(ex, ey, w * 0.43, F(color)); circle(hx, hy, w * 0.52, F(color));
  if (band) { const bx = sx + dx(a1) * up * 0.5, by = sy + dy(a1) * up * 0.5; ctx.save(); ctx.translate(bx, by); ctx.rotate(Math.atan2(dy(a1), dx(a1)) + Math.PI / 2); ctx.fillStyle = F(C.bead); ctx.fillRect(-w * 0.55, -9, w * 1.1, 18); ctx.restore(); }
  return [hx, hy];
}
export const POSE = {
  stand: { L: [0.16, 0.12], R: [0.16, 0.12] }, hip: { L: [0.55, -1.2], R: [0.55, -1.2] }, hold: { L: [0.5, 0.25], R: [0.55, -1.2] },
  bless: { L: [0.16, 0.12], R: [1.0, 1.35] }, open: { L: [0.9, 0.2], R: [0.9, 0.2] }, namaste: { L: [0.5, -1.5], R: [0.5, -1.5] },
};
export const poseMix = (a, b, t) => ({ L: [lerp(a.L[0], b.L[0], t), lerp(a.L[1], b.L[1], t)], R: [lerp(a.R[0], b.R[0], t), lerp(a.R[1], b.R[1], t)] });
export function trident(x, y, s = 1, h = 880) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line([[0, 0], [0, -h]], 'rgba(246,226,170,0.35)', 12); line([[0, 0], [0, -h]], F('#3A2A22'), 8);
  ctx.beginPath(); ctx.moveTo(-46, -h - 62); ctx.quadraticCurveTo(-48, -h - 4, 0, -h - 4); ctx.quadraticCurveTo(48, -h - 4, 46, -h - 62); ctx.strokeStyle = F('#4A3A34'); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.stroke();
  line([[0, -h], [0, -h - 96]], F('#4A3A34'), 9); [[-46, -h - 62], [0, -h - 96], [46, -h - 62]].forEach(([px, py]) => poly([[px - 9, py + 2], [px + 9, py + 2], [px, py - 28]], F('#5A4A42')));
  poly([[-20, -h + 150], [20, -h + 150], [-12, -h + 196], [14, -h + 196]], F('#B8863A')); line([[0, -h + 190], [8, -h + 240]], F('#A5392B'), 6);   // damaru
  ctx.restore();
}
/** an arc of marigold beads (orange and cream) between two points, sagging by `sag` */
export function garland(x1, y1, x2, y2, sag = 60, r = 11, n = 16) {
  for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x1, x2, u), y = lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag; circle(x, y, r + 2, 'rgba(60,30,10,0.35)'); circle(x, y, r, F(i % 3 === 2 ? C.marigoldWhite : C.marigold)); }
}

// ══════════════════════════ SHIVA ══════════════════════════
/** Shiva, front view. origin = between his feet, he stands ~880 px tall at s=1.
 *  pose: POSE.* or poseMix(a, b, t) · staff: true draws the trident in his left hand (viewer's left) · eyes: 'open' | 'closed' */
export function shiva({ x = 540, y = 1330, s = 1, dir = 1, pose = POSE.hold, staff = true, eyes = 'open', look = 0, glow = 0, bob = 0, t = 0 } = {}) {
  begin(x, y + bob, s, dir);
  if (glow) { ctx.fillStyle = rgrad(0, -520, 0, 520, [[0, `rgba(255,236,180,${0.5 * glow})`], [1, 'rgba(255,236,180,0)']]); ctx.fillRect(-520, -1040, 1040, 1040); }
  const skin = C.blue, sh = C.blueShade;
  // long hair falling behind the shoulders
  ctx.beginPath(); ctx.moveTo(-50, -790); ctx.bezierCurveTo(-96, -740, -112, -660, -94, -560); ctx.lineTo(-54, -600); ctx.lineTo(-36, -740); ctx.closePath(); ctx.fillStyle = F(C.jata); ctx.fill();
  // legs
  ctx.beginPath(); ctx.moveTo(-86, -390); ctx.lineTo(-18, -390); ctx.lineTo(-30, -26); ctx.lineTo(-68, -26); ctx.closePath(); fillRim(F(skin), 0.4, 3);
  ctx.beginPath(); ctx.moveTo(18, -390); ctx.lineTo(86, -390); ctx.lineTo(68, -26); ctx.lineTo(30, -26); ctx.closePath(); fillRim(F(sh), 0.4, 3);
  [[-49, -34], [49, -34]].forEach(([fx, fy]) => { ctx.fillStyle = F('#B8863A'); ctx.fillRect(fx - 22, fy - 20, 44, 12); ell(fx, fy + 4, 30, 12, F(C.blueDeep)); });
  // arms (back arm first = viewer's right, then body, then front arm)
  const aR = pose.R, aL = pose.L;
  arm(1, 98, -640, aR, skin);
  // torso
  ctx.beginPath(); ctx.moveTo(-112, -652); ctx.quadraticCurveTo(0, -690, 112, -652); ctx.quadraticCurveTo(100, -540, 74, -448); ctx.lineTo(-74, -448); ctx.quadraticCurveTo(-100, -540, -112, -652); ctx.closePath(); fillRim(F(skin), 0.5, 3);
  ctx.beginPath(); ctx.moveTo(30, -640); ctx.quadraticCurveTo(100, -540, 74, -448); ctx.lineTo(30, -448); ctx.closePath(); ctx.fillStyle = F(sh); ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1;
  // tiger-skin wrap + belt
  ctx.beginPath(); ctx.moveTo(-84, -462); ctx.lineTo(84, -462); ctx.lineTo(104, -352); ctx.quadraticCurveTo(70, -300, 20, -318); ctx.lineTo(-20, -296); ctx.quadraticCurveTo(-76, -312, -96, -352); ctx.closePath(); fillRim(F(C.tiger), 0.4, 3);
  if (!S.sil) { ctx.save(); ctx.clip(); for (let i = 0; i < 12; i++) { ctx.save(); ctx.translate(-80 + rnd(i * 3) * 160, -440 + rnd(i * 7) * 130); ctx.rotate(-0.7 + rnd(i) * 0.4); ell(0, 0, 14 + rnd(i * 5) * 8, 4, C.tigerMark); ctx.restore(); } ctx.restore(); }
  ctx.fillStyle = F('#3A2A22'); ctx.fillRect(-82, -468, 164, 16);
  // beads, sash, snake
  if (!S.sil) {
    for (let i = 0; i <= 14; i++) { const u = i / 14; circle(lerp(-62, 62, u), -652 + Math.sin(u * Math.PI) * 72, 7.5, C.bead); }
    for (let i = 0; i <= 12; i++) { const u = i / 12; circle(lerp(-46, 46, u), -640 + Math.sin(u * Math.PI) * 134, 8.5, '#9A5E34'); }
    line([[-88, -648], [62, -470]], 'rgba(247,235,203,0.9)', 5);
    ctx.beginPath(); ctx.moveTo(-34, -704); ctx.quadraticCurveTo(0, -660, 34, -704); ctx.strokeStyle = C.green; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(34, -704); ctx.bezierCurveTo(66, -720, 70, -690, 56, -672); ctx.stroke(); ell(60, -676, 11, 15, '#5E9E5E'); circle(60, -680, 2.4, '#1F1511');
  }
  // neck + head
  ctx.fillStyle = F(sh); ctx.fillRect(-21, -712, 42, 56);
  ctx.beginPath(); ctx.moveTo(-54, -820); ctx.bezierCurveTo(-60, -900, -34, -950, 0, -954); ctx.bezierCurveTo(34, -950, 60, -900, 54, -820); ctx.closePath(); ctx.fillStyle = F(C.jata); ctx.fill(); rim(0.4, 3);   // jata bun
  line([[-30, -905], [30, -905]], F('#3C2D28'), 4); line([[-38, -872], [38, -872]], F('#3C2D28'), 4);
  ell(-48, -756, 9, 17, F(skin)); ell(48, -756, 9, 17, F(sh));
  ctx.beginPath(); ctx.ellipse(0, -756, 47, 57, 0, 0, TAU); fillRim(F(skin), 0.5, 3);
  ctx.beginPath(); ctx.ellipse(0, -740, 46, 52, 0, 0.1, Math.PI - 0.1); ctx.fillStyle = F(sh); ctx.save(); ctx.globalAlpha *= 0.28; ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-47, -780); ctx.quadraticCurveTo(0, -840, 47, -780); ctx.quadraticCurveTo(0, -806, -47, -780); ctx.fillStyle = F(C.jata); ctx.fill();   // hairline
  if (!S.sil) {
    circle(-34, -884, 17, C.cream); circle(-26, -888, 15, C.jata);   // crescent
    [-798, -790, -782].forEach((yy) => line([[-25, yy + 8], [25, yy + 8]], 'rgba(247,235,203,0.85)', 3.4));
    ell(0, -800, 4.5, 11, '#C2432A');
    const ey = -760; [-1, 1].forEach((sd) => { const ex = sd * 19;
      if (eyes === 'closed' || (t + 1.3) % 4.8 < 0.14) { ctx.beginPath(); ctx.arc(ex, ey, 9, 0.15, Math.PI - 0.15); ctx.strokeStyle = '#1F1511'; ctx.lineWidth = 3.2; ctx.stroke(); }
      else { ell(ex, ey, 10, 6.4, C.cream); circle(ex + look * 3, ey, 4.4, '#1F1511'); circle(ex + look * 3 + 1.4, ey - 1.4, 1.4, '#fff'); ctx.beginPath(); ctx.moveTo(ex - 11, ey - 1); ctx.quadraticCurveTo(ex, ey - 9, ex + 11, ey - 1); ctx.strokeStyle = '#1F1511'; ctx.lineWidth = 2.6; ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(ex - sd * 13, ey - 14); ctx.quadraticCurveTo(ex, ey - 20, ex + sd * 12, ey - 14); ctx.strokeStyle = '#2A1D18'; ctx.lineWidth = 3.4; ctx.stroke(); });
    line([[0, -756], [-3, -738], [4, -737]], 'rgba(40,60,90,0.55)', 2.6);
    ctx.beginPath(); ctx.moveTo(-12, -716); ctx.quadraticCurveTo(0, -708, 12, -716); ctx.strokeStyle = '#3A1E22'; ctx.lineWidth = 3.2; ctx.stroke();
  }
  const hand = arm(-1, -98, -640, aL, skin);
  if (staff) trident(hand[0], -6, 1, 1085);
  ctx.restore();
}

// ══════════════════════════ VISHNU ══════════════════════════
/** Vishnu seated, four arms, tall crown. origin = seat centre. ~330 px tall at s=1 */
export function vishnu({ x = 540, y = 600, s = 1, glow = 1, t = 0 } = {}) {
  begin(x, y, s, 1);
  if (glow) { ctx.fillStyle = rgrad(0, -120, 0, 380, [[0, `rgba(255,244,200,${0.75 * glow})`], [1, 'rgba(255,244,200,0)']]); ctx.fillRect(-400, -520, 800, 800); }
  ctx.beginPath(); ctx.moveTo(-86, 0); ctx.quadraticCurveTo(0, -34, 86, 0); ctx.lineTo(70, 22); ctx.lineTo(-70, 22); ctx.closePath(); ctx.fillStyle = F(C.gold); ctx.fill();            // seat
  limb(-52, -68, -76, -150, 24, C.vishnuArm || '#4F7FB8'); limb(52, -68, 76, -150, 24, '#4F7FB8');
  [[-1, 2.35, 1.05], [-1, 2.9, 1.2], [1, 2.35, 1.05], [1, 2.9, 1.2]].forEach(([sd, a, l], i) => {   // four arms
    const sx = sd * 36, sy = -150, ang = i % 2 ? 0.55 : 1.15, ex = sx + sd * Math.sin(ang) * 66, ey = sy - Math.cos(ang) * 40 - (i % 2 ? 36 : 0); limb(sx, sy, ex, ey, 17, '#4F7FB8'); circle(ex, ey, 11, F('#4F7FB8')); if (!i && !S.sil) circle(ex, ey - 16, 15, C.gold);
  });
  ctx.beginPath(); ctx.moveTo(-50, -38); ctx.lineTo(50, -38); ctx.lineTo(60, -146); ctx.quadraticCurveTo(0, -164, -60, -146); ctx.closePath(); fillRim(F('#4F7FB8'), 0.5, 2.5);
  ctx.beginPath(); ctx.moveTo(-54, -34); ctx.lineTo(54, -34); ctx.lineTo(62, -4); ctx.lineTo(-62, -4); ctx.closePath(); ctx.fillStyle = F('#E3B33C'); ctx.fill();
  if (!S.sil) for (let i = 0; i <= 8; i++) { const u = i / 8; circle(lerp(-34, 34, u), -140 + Math.sin(u * Math.PI) * 42, 4.6, C.cream); }
  ctx.fillStyle = F('#4F7FB8'); ctx.fillRect(-10, -178, 20, 24);
  ell(0, -200, 29, 33, F('#4F7FB8')); rim(0.3);
  ctx.beginPath(); ctx.moveTo(-33, -216); ctx.lineTo(-24, -276); ctx.lineTo(0, -314); ctx.lineTo(24, -276); ctx.lineTo(33, -216); ctx.closePath(); fillRim(F(C.gold), 0.5, 2.5);
  if (!S.sil) { circle(-11, -204, 2.6, '#1F1511'); circle(11, -204, 2.6, '#1F1511'); ell(0, -222, 2.2, 6, '#C2432A'); line([[-7, -186], [7, -186]], '#3A1E22', 2.2); }
  ctx.restore();
}

// ══════════════════════════ GARUDA ══════════════════════════
/** Garuda flying toward us, wings spread, with an optional rider (Vishnu). origin = body centre. ~960 px wingspan at s=1 */
export function garuda({ x = 540, y = 800, s = 1, t = 0, flap = 0.12, rider = true, glow = 1 } = {}) {
  begin(x, y, s, 1);
  const fl = Math.sin(t * 2.4) * flap;
  [-1, 1].forEach((sd) => {
    ctx.save(); ctx.scale(sd, 1); ctx.translate(34, -40); ctx.rotate(-fl);
    const tipX = 440, tipY = -26;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(130, -62, 300, -60, tipX, tipY);
    const n = 9; for (let i = 0; i <= n; i++) { const u = i / n, px = lerp(tipX, 24, u), py = lerp(tipY + 30, 124, Math.pow(u, 0.8)); ctx.lineTo(px + 8, py + 34); ctx.lineTo(px - 14, py + 112 - u * 22); }
    ctx.lineTo(0, 118); ctx.closePath(); ctx.fillStyle = vgrad(-70, 190, [[0, F(C.garudaLight)], [1, F(C.garuda)]]); ctx.fill(); rim(0.6, 3);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(130, -62, 300, -60, tipX, tipY); ctx.lineTo(tipX - 12, tipY + 26); ctx.bezierCurveTo(290, -26, 150, -30, 4, 40); ctx.closePath(); ctx.fillStyle = F(C.garudaRed); ctx.fill();
    if (!S.sil) for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(60 + i * 80, 10 + i * 4); ctx.quadraticCurveTo(110 + i * 80, 30 - i * 3, 200 + i * 70, 24 - i * 8); ctx.strokeStyle = 'rgba(150,100,30,0.45)'; ctx.lineWidth = 4; ctx.stroke(); }
    ctx.restore();
  });
  // tail + legs + body
  poly([[-30, 130], [30, 130], [46, 250], [0, 226], [-46, 250]], F(C.garuda));
  [-1, 1].forEach((sd) => { line([[sd * 14, 150], [sd * 20, 214]], F('#B8863A'), 10); line([[sd * 20, 214], [sd * 30, 240]], F('#B8863A'), 7); });
  ctx.beginPath(); ctx.moveTo(-34, -40); ctx.quadraticCurveTo(-44, 70, -22, 150); ctx.lineTo(22, 150); ctx.quadraticCurveTo(44, 70, 34, -40); ctx.closePath(); ctx.fillStyle = vgrad(-40, 150, [[0, F(C.garudaLight)], [1, F(C.garuda)]]); ctx.fill(); rim(0.6, 3);
  // head: a golden face with a downward beak under the rider's seat
  ell(0, -46, 30, 30, F(C.garuda)); rim(0.4);
  poly([[-16, -36], [16, -36], [0, 4]], F('#E3B33C'));
  if (!S.sil) { circle(-12, -52, 4, '#1F1511'); circle(12, -52, 4, '#1F1511'); }
  if (rider) { ctx.fillStyle = F('#E3B33C'); ctx.fillRect(-46, -78, 92, 14); vishnu({ x: 0, y: -64, s: 0.82, glow, t }); }
  ctx.restore();
}

// ══════════════════════════ NANDI + ELEPHANT + HAMSA ══════════════════════════
/** Nandi the white bull, side view facing right (dir -1 mirrors). origin = ground under the belly. ~560 px long at s=1 */
export function nandi({ x = 540, y = 1330, s = 1, dir = 1, walk = 0, blanket = true, bob = 0 } = {}) {
  begin(x, y + bob, s, dir);
  const sw = (ph) => Math.sin(walk + ph) * 14;
  const leg = (lx, ph, dark) => { const top = -250, off = sw(ph); ctx.beginPath(); ctx.moveTo(lx - 22, top); ctx.lineTo(lx + 22, top); ctx.lineTo(lx + 15 + off, -20); ctx.lineTo(lx - 15 + off, -20); ctx.closePath(); fillRim(F(dark ? C.nandiShade : C.nandi), 0.5, 3);
    ctx.fillStyle = F(C.gold); ctx.fillRect(lx - 17 + off, -46, 34, 11); ctx.fillStyle = F('#3A2A22'); ctx.fillRect(lx - 17 + off, -22, 34, 22); };
  leg(-130, Math.PI, 1); leg(120, 0, 1);
  line([[-206, -312], [-232, -230], [-238, -170]], F(C.nandiShade), 12); ell(-238, -160, 12, 26, F('#8C8478'));   // tail
  ctx.beginPath(); ctx.ellipse(0, -300, 214, 100, 0, 0, TAU); fillRim(F(C.nandi), 0.55, 3);
  ctx.beginPath(); ctx.ellipse(80, -378, 96, 58, -0.15, 0, TAU); fillRim(F(C.nandi), 0.55, 3);
  ctx.beginPath(); ctx.ellipse(0, -250, 200, 52, 0, 0.1, Math.PI - 0.1); ctx.fillStyle = F(C.nandiShade); ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1;
  leg(-86, 0, 0); leg(160, Math.PI, 0);
  ctx.beginPath(); ctx.moveTo(150, -380); ctx.quadraticCurveTo(250, -400, 292, -340); ctx.quadraticCurveTo(318, -290, 292, -250); ctx.lineTo(210, -250); ctx.closePath(); fillRim(F(C.nandi), 0.55, 3);   // neck + head
  ctx.beginPath(); ctx.ellipse(300, -282, 56, 40, 0.28, 0, TAU); fillRim(F(C.nandi), 0.55, 3);
  ctx.beginPath(); ctx.ellipse(204, -378, 30, 18, 0.5 + 0.24*Math.sin(walk*1.6), 0, TAU); ctx.fillStyle = F(C.nandiShade); ctx.fill();   // ear
  [[236, -394, 262, -468, 302, -476], [250, -396, 280, -450, 322, -438]].forEach(([a, b, c, d, e, f], i) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(c, d, e, f); ctx.strokeStyle = F(C.horn); ctx.lineWidth = 16 - i * 3; ctx.lineCap = 'round'; ctx.stroke(); });
  if (!S.sil) { circle(278, -308, 6.5, '#1F1511'); circle(280, -310, 2, '#fff'); ell(330, -276, 7, 4.4, '#8C8478'); ell(262, -352, 9, 15, '#B3322A', 0.4); }
  if (blanket) { ctx.beginPath(); ctx.roundRect(-96, -410, 190, 98, 14); ctx.fillStyle = F(C.blanket); ctx.fill(); ctx.strokeStyle = F(C.blanketGold || '#D9A441'); ctx.lineWidth = 6; ctx.stroke(); if (!S.sil) [-48, 0, 48].forEach((cx2) => { circle(cx2 - 2, -360, 15, '#D9A441'); circle(cx2 - 2, -360, 9, C.blanketDark); circle(cx2 - 2, -360, 4, '#D9A441'); }); }
  garland(176, -330, 246, -310, 64, 9, 11);
  ctx.restore();
}
/** Airavata the white elephant, side view facing right, with an optional rider */
export function elephant({ x = 540, y = 1330, s = 1, dir = 1, walk = 0, rider = true, t = walk / 3 } = {}) {
  begin(x, y, s, dir);
  const sw = (ph) => Math.sin(walk + ph) * 12;
  const leg = (lx, ph, dk) => { ctx.beginPath(); ctx.moveTo(lx - 42, -240); ctx.lineTo(lx + 42, -240); ctx.lineTo(lx + 36 + sw(ph), -16); ctx.lineTo(lx - 36 + sw(ph), -16); ctx.closePath(); fillRim(F(dk ? C.nandiShade : C.nandi), 0.5, 3); ell(lx + sw(ph), -14, 44, 14, F('#8C8478')); };
  leg(-140, Math.PI, 1); leg(120, 0, 1);
  ctx.beginPath(); ctx.ellipse(0, -330, 236, 150, 0, 0, TAU); fillRim(F(C.nandi), 0.55, 3);
  leg(-70, 0, 0); leg(190, Math.PI, 0);
  ctx.beginPath(); ctx.ellipse(250, -380, 112, 108, 0, 0, TAU); fillRim(F(C.nandi), 0.55, 3);
  ctx.beginPath(); ctx.ellipse(196, -380, 63 + 9*Math.sin(t*3), 98, 0.15 + 0.17*Math.sin(t*3), 0, TAU); ctx.fillStyle = F(C.nandiShade); ctx.fill(); rim(0.4);
  ctx.beginPath(); ctx.moveTo(330, -340); ctx.bezierCurveTo(400, -300, 370 + Math.sin(t*2.6)*44, -111, 414 + Math.sin(t*2.6-0.5)*48, -136 + 24*Math.cos(t*2.6)); ctx.lineWidth = 52; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(246,226,170,0.4)'; ctx.stroke(); ctx.lineWidth = 46; ctx.strokeStyle = F(C.nandi); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(318, -318); ctx.quadraticCurveTo(402, -300, 420, -224); ctx.strokeStyle = F(C.horn); ctx.lineWidth = 14; ctx.stroke();
  if (!S.sil) {
    if ((t+1.1)%4.3 < 0.14) line([[280,-402],[290,-398],[300,-402]], C.ink, 4);
    else {
      circle(290,-404,15,C.white); circle(293,-404,10,C.ink);
      circle(296,-408,3.4,C.white);
    }
    ell(285,-377,17,9,'#E6A58C');
    line([[245,-479],[283,-466],[327,-459]],C.gold,10);
    circle(281,-460,10,C.red); circle(281,-460,5,C.goldLight);
  }
  ctx.beginPath(); ctx.roundRect(-130, -498, 240, 120, 20); ctx.fillStyle = F(C.blanket); ctx.fill(); ctx.strokeStyle = F('#D9A441'); ctx.lineWidth = 6; ctx.stroke();
  if (rider) { ctx.fillStyle = F('#D9A441'); ctx.fillRect(-60, -532, 130, 40); ctx.beginPath(); ctx.moveTo(-34, -534); ctx.lineTo(34, -534); ctx.lineTo(28, -640); ctx.quadraticCurveTo(0, -660, -28, -640); ctx.closePath(); fillRim(F(C.blanket), 0.5, 3);
    ell(0, -668, 25, 28, F(C.skinLight)); poly([[-24, -682], [0, -742], [24, -682]], F(C.gold)); if (!S.sil) { circle(-8, -668, 2.4, '#1F1511'); circle(8, -668, 2.4, '#1F1511'); } }
  ctx.restore();
}
/** Hamsa the swan, side view facing right, with an optional rider (Brahma) */
export function hamsa({ x = 540, y = 800, s = 1, dir = 1, t = 0, rider = true } = {}) {
  begin(x, y + Math.sin(t * 1.6) * 8, s, dir);
  ctx.beginPath(); ctx.moveTo(-210, -40); ctx.quadraticCurveTo(-120, 70, 60, 54); ctx.quadraticCurveTo(190, 40, 214, -60); ctx.quadraticCurveTo(100, -30, -40, -34); ctx.closePath(); fillRim(F(C.nandi), 0.6, 3);
  ctx.beginPath(); ctx.moveTo(-210, -40); ctx.quadraticCurveTo(-270, -130, -230, -190); ctx.quadraticCurveTo(-190, -120, -120, -70); ctx.closePath(); ctx.fillStyle = F(C.nandiShade); ctx.fill();
  ctx.beginPath(); ctx.moveTo(150, -30); ctx.bezierCurveTo(250, -60, 232, -190, 210, -230); ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(246,226,170,0.4)'; ctx.stroke(); ctx.lineWidth = 40; ctx.strokeStyle = F(C.nandi); ctx.stroke();
  ell(222, -246, 32, 26, F(C.nandi)); poly([[246, -252], [300, -238], [246, -226]], F('#E58A2C')); if (!S.sil) circle(226, -254, 4.5, '#1F1511');
  if (rider) { ctx.beginPath(); ctx.moveTo(-34, -34); ctx.lineTo(34, -34); ctx.lineTo(28, -130); ctx.quadraticCurveTo(0, -150, -28, -130); ctx.closePath(); fillRim(F(C.blanket), 0.5, 3); ell(0, -166, 25, 28, F(C.skinLight)); poly([[-24, -178], [0, -240], [24, -178]], F(C.gold)); if (!S.sil) { circle(-8, -166, 2.4, '#1F1511'); circle(8, -166, 2.4, '#1F1511'); } }
  ctx.restore();
}

// ══════════════════════════ ASURAS + THE BRIDE ══════════════════════════
export const ASURA = { brown: [C.asuraBrown, '#7C5236'], rust: [C.asuraRust, '#8A4A2A'], grey: [C.asuraGrey, '#52667E'] };
/** a small horned celebrant (chibi). origin = between his feet, ~200 px tall at s=1. dance = time in seconds for the arm wave */
export function asura({ x = 540, y = 1330, s = 1, kind = 'brown', dance = 0, phase = 0, spiky = true, sad = false } = {}) {
  begin(x, y, s, 1);
  const [skin, shade] = ASURA[kind] || ASURA.brown, bounce = Math.abs(Math.sin(dance * 5 + phase)) * 10, aw = Math.sin(dance * 5 + phase);
  ctx.translate(0, -bounce);
  [-1, 1].forEach((sd) => { ctx.fillStyle = F(shade); ctx.fillRect(sd * 22 - 11, -52, 22, 52 + bounce); });
  [-1, 1].forEach((sd) => { const a = sd * (2.3 + aw * 0.5 * sd); limb(sd * 36, -118, sd * 36 + Math.sin(a) * 62, -118 - Math.cos(a) * -62 * 0 + (-Math.abs(Math.cos(a)) * 54), 20, skin); });
  ctx.beginPath(); ctx.moveTo(-42, -60); ctx.lineTo(42, -60); ctx.lineTo(34, -138); ctx.lineTo(-34, -138); ctx.closePath(); fillRim(F(skin), 0.5, 2.5);
  ctx.beginPath(); ctx.moveTo(-44, -64); ctx.lineTo(44, -64); ctx.lineTo(40, -34); ctx.lineTo(-40, -34); ctx.closePath(); ctx.fillStyle = F(kind === 'grey' ? '#B0623A' : '#6B2A20'); ctx.fill();
  if (spiky && !S.sil) [-26, -8, 12, 28].forEach((hx, i) => poly([[hx - 9, -178], [hx + 9, -178], [hx + (i - 1.5) * 4, -208 - (i % 2) * 8]], '#241913'));
  ell(0, -164, 38, 36, F(skin)); rim(0.4, 2.5);
  [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(sd * 24, -192); ctx.quadraticCurveTo(sd * 52, -206, sd * 48, -234); ctx.quadraticCurveTo(sd * 36, -210, sd * 18, -196); ctx.fillStyle = F(C.horn); ctx.fill(); });
  if (!S.sil) { [-1, 1].forEach((sd) => { ell(sd * 14, -168, 7, 8, '#F6EFDD'); circle(sd * 14 + 1, -167, 3.4, '#1F1511'); line([[sd * 22, -184 + (sad ? 0 : 6)], [sd * 7, -180 + (sad ? 6 : 0)]], '#241913', 3); });
    ctx.beginPath(); ctx.arc(0, sad ? -140 : -150, 14, sad ? Math.PI * 1.1 : 0.15, sad ? Math.PI * 1.9 : Math.PI - 0.15); ctx.strokeStyle = '#3A1E22'; ctx.lineWidth = 3; ctx.stroke(); }
  ctx.restore();
}
/** the veiled bride, front view. origin = between her feet, ~880 px tall at s=1. garland: true holds the marigold garland low */
export function bride({ x = 540, y = 1330, s = 1, sway = 0, garland: g = true, glow = 0 } = {}) {
  begin(x, y, s, 1); ctx.rotate(sway * 0.01);
  if (glow) { ctx.fillStyle = rgrad(0, -480, 0, 520, [[0, `rgba(255,226,160,${0.4 * glow})`], [1, 'rgba(255,226,160,0)']]); ctx.fillRect(-520, -1000, 1040, 1040); }
  // long veil, one dark shape each side of her
  [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(sd * 30, -800); ctx.bezierCurveTo(sd * 150, -780, sd * 176, -600, sd * 160, -380); ctx.lineTo(sd * 96, -340); ctx.bezierCurveTo(sd * 110, -520, sd * 100, -690, sd * 50, -740); ctx.closePath(); fillRim(F(C.veil), 0.45, 3); });
  // skirt
  ctx.beginPath(); ctx.moveTo(-72, -440); ctx.lineTo(72, -440); ctx.quadraticCurveTo(130, -200, 196, -8); ctx.lineTo(-196, -8); ctx.quadraticCurveTo(-130, -200, -72, -440); ctx.closePath(); fillRim(F(C.lehenga), 0.5, 3);
  if (!S.sil) { for (let i = -3; i <= 3; i++) line([[i * 12, -430], [i * 31, -14]], 'rgba(120,40,24,0.5)', 3.5); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-196, -8); ctx.lineTo(196, -8); ctx.lineTo(190, -34); ctx.lineTo(-190, -34); ctx.closePath(); ctx.fill(); ctx.fillStyle = C.lehengaShade; ctx.fillRect(-190, -46, 380, 12); }
  // arms to the garland, torso, choli
  [-1, 1].forEach((sd) => { limb(sd * 70, -636, sd * 96, -520, 34, C.skin); limb(sd * 96, -520, sd * 38, -410, 30, C.skin); circle(sd * 38, -410, 17, F(C.skin)); });
  ctx.beginPath(); ctx.moveTo(-84, -660); ctx.quadraticCurveTo(0, -690, 84, -660); ctx.lineTo(62, -440); ctx.lineTo(-62, -440); ctx.closePath(); fillRim(F(C.skin), 0.5, 3);
  ctx.beginPath(); ctx.moveTo(-84, -660); ctx.quadraticCurveTo(0, -690, 84, -660); ctx.lineTo(74, -552); ctx.quadraticCurveTo(0, -520, -74, -552); ctx.closePath(); ctx.fillStyle = F(C.lehenga); ctx.fill();
  line([[-60, -664], [70, -460]], F(C.gold), 6);
  if (g) garland(-40, -410, 40, -410, 96, 11, 18);
  // head
  ctx.fillStyle = F(C.skinShade); ctx.fillRect(-18, -712, 36, 50);
  ctx.beginPath(); ctx.moveTo(-58, -770); ctx.quadraticCurveTo(0, -880, 58, -770); ctx.lineTo(60, -690); ctx.lineTo(-60, -690); ctx.closePath(); ctx.fillStyle = F(C.veil); ctx.fill(); rim(0.4, 3);
  ctx.beginPath(); ctx.ellipse(0, -754, 40, 50, 0, 0, TAU); fillRim(F(C.skin), 0.5, 3);
  ctx.beginPath(); ctx.moveTo(-44, -770); ctx.quadraticCurveTo(0, -830, 44, -770); ctx.quadraticCurveTo(0, -798, -44, -770); ctx.fillStyle = F(C.veilDark); ctx.fill();
  if (!S.sil) {
    ctx.beginPath(); ctx.moveTo(-44, -772); ctx.quadraticCurveTo(0, -808, 44, -772); ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.stroke(); line([[0, -800], [0, -784]], C.gold, 3); circle(0, -778, 5, '#C2432A');
    [-1, 1].forEach((sd) => { ell(sd * 16, -754, 8.5, 5.2, C.cream); circle(sd * 16, -754, 3.8, '#1F1511'); ctx.beginPath(); ctx.moveTo(sd * 16 - 11, -758); ctx.quadraticCurveTo(sd * 16, -766, sd * 16 + 11, -758); ctx.strokeStyle = '#1F1511'; ctx.lineWidth = 2.6; ctx.stroke(); circle(sd * 42, -736, 4, C.gold); });
    line([[0, -750], [-2, -734], [4, -733]], 'rgba(100,50,25,0.5)', 2.4); ctx.beginPath(); ctx.moveTo(-9, -716); ctx.quadraticCurveTo(0, -710, 9, -716); ctx.strokeStyle = '#8E2F2A'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-34, -684); ctx.quadraticCurveTo(0, -652, 34, -684); ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.stroke();
  }
  ctx.restore();
}

// ══════════════════════════ SMALL GRAPHICS ══════════════════════════
/** a quiet chapter tag: gold serif small text between two fine rules (e.g. "SHIVA PURANA · RUDRA SAMHITA") */
export function tag(text, x = 540, y = 330, a = 1, size = 34) {
  ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px Cinzel`; ctx.letterSpacing = `${size * 0.18}px`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(text).width;
  ctx.translate(x, y); const fit = Math.min(1, 914 / (w + 140)); ctx.scale(fit, fit);
  x = y = 0;
  ctx.fillStyle = 'rgba(44,21,36,0.84)'; ctx.beginPath();
  ctx.roundRect(-w/2-28, -size*0.93, w+56, size*1.86, size*0.88); ctx.fill();
  ctx.shadowColor = 'rgba(20,10,5,0.6)'; ctx.shadowBlur = 12; ctx.fillStyle = '#EBD7A4'; ctx.fillText(text, x, y);
  ctx.shadowColor = 'transparent'; ctx.strokeStyle = 'rgba(235,215,164,0.7)'; ctx.lineWidth = 2; [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(x + sd * (w / 2 + 38), y); ctx.lineTo(x + sd * (w / 2 + 70), y); ctx.stroke(); circle(x + sd * (w / 2 + 27), y, 3.5, '#EBD7A4'); });
  ctx.restore();
}
/** a golden glow that pulses behind a sacred figure */
export function halo(x, y, r = 300, a = 1, t = 0) { ctx.save(); ctx.globalAlpha = a * (0.85 + 0.15 * Math.sin(t * 2)); ctx.fillStyle = rgrad(x, y, 0, r, [[0, 'rgba(255,240,190,0.85)'], [0.5, 'rgba(255,220,150,0.35)'], [1, 'rgba(255,220,150,0)']]); ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
