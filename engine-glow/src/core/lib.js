// Purana Glow engine: canvas, palette, math and drawing primitives.
// Every drawing function in the kit uses the shared `ctx` exported here (set once by main.js).
export const W = 1080, H = 1920, FPS = 30;
export let ctx = null;
export function setCtx(c) { ctx = c; }

// The style sheet palette. Warm sepia world, glowing cream light, jewel colours only on the sacred figures.
export const C = {
  // sky + clouds
  sky0: '#E9CC92', sky1: '#C79D66', sky2: '#8A6648', sky3: '#4A382C', skyDeep: '#241913',
  cloudLight: '#DDBE8E', cloudMid: '#9C7A5C', cloudDark: '#5E4838', cloudPurple: '#6E5760',
  // mountain + land
  mtnLit: '#F5E5BC', mtnLit2: '#E7CD93', mtnShade: '#D2B079', mtnDark: '#4B3B35', mtnDark2: '#30262A',
  mist: '#B49CA6', mistBlue: '#9DB0C6',
  ground0: '#5B4132', ground1: '#2B1E18', groundDeep: '#1A120E', rim: '#F6E2AA', ripple: '#D9BD86',
  // light
  flame: '#FFB347', flameHot: '#FFE6A3', gold: '#E2AA3C', goldLight: '#F4DA8E', goldDark: '#A9741F', cream: '#F7EBCB',
  leafOr: '#E0912F', leafRed: '#B8472A', leafGold: '#D9B04A', ink: '#1F1511', white: '#FFFFFF',
  // sacred figures
  blue: '#5F8EBC', blueShade: '#4A76A3', blueDeep: '#355A82', tiger: '#C98A2B', tigerMark: '#2A1A10', jata: '#2B1E1A', bead: '#7A4A2A',
  nandi: '#EAE6DC', nandiShade: '#C7C0B2', blanket: '#9B2D20', blanketDark: '#7C2118',
  skin: '#A8693F', skinShade: '#8C5530', skinLight: '#C48658', lehenga: '#B8432A', lehengaShade: '#8E3220', veil: '#7A1F1A', veilDark: '#5E1612',
  garuda: '#D8A942', garudaLight: '#E8C060', garudaRed: '#A5392B', horn: '#EBDAB6',
  asuraBrown: '#9A6A45', asuraRust: '#B0623A', asuraGrey: '#6F86A0', marigold: '#F08A24', marigoldWhite: '#F6EFDD',
  green: '#4E8A52', red: '#B3322A',
};

// ---------- math ----------
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / ((b - a) || 1e-6));
export const eo = (t) => 1 - Math.pow(1 - t, 3);
export const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const eob = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const TAU = Math.PI * 2;

// ---------- primitives ----------
export function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
export function circle(x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
export function ell(x, y, rx, ry, fill, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
export function line(pts, color, w) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}
export function poly(pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
export function fillAll(color) { ctx.fillStyle = color; ctx.fillRect(-300, -300, W + 600, H + 600); }
export function vgrad(y0, y1, stops) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
export function rgrad(x, y, r0, r1, stops) { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
/** a soft cream edge light on the path just built (the "glow rim" every figure and ridge carries) */
export function rim(alpha = 0.55, w = 3, color = C.rim) { ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
/** fill the current path then give it the rim */
export function fillRim(fill, alpha = 0.5, w = 3) { ctx.fillStyle = fill; ctx.fill(); rim(alpha, w); }
