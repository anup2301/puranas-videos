import { ctx, W, H, TAU, lerp, seg, eio, eob, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le } from './core/timing.js';
import * as K from './core/kit.js';
const { P, GROUND } = K, INK = P.ink;
const HI = __HI__;
const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function pill(txt, x, y, s = 1, col = P.gold) { if (!txt) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.font = '900 44px Inter, NotoDev'; const tw = ctx.measureText(txt).width + 60; rr(-tw / 2, -32, tw, 64, 32); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 2); ctx.restore(); }
function umbrella(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 120); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 90, Math.PI, 0); ctx.closePath(); ctx.fillStyle = P.saffronDeep; ctx.fill(); ctx.stroke(); ctx.restore(); }
function foot(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.fillStyle = '#F4C9A0'; ctx.beginPath(); ctx.moveTo(-70, -260); ctx.lineTo(70, -260); ctx.lineTo(80, 0); ctx.quadraticCurveTo(160, 40, 150, 90); ctx.lineTo(-90, 90); ctx.quadraticCurveTo(-110, 20, -70, -60); ctx.closePath(); ctx.fill(); ctx.stroke(); for (let i = 0; i < 5; i++) circle(-70 + i * 52, 80, 20 - i * 1.5, INK), circle(-70 + i * 52, 80, 14 - i * 1.5, '#F4C9A0'); ctx.restore(); }
function globe(x, y, r) { circle(x, y, r + 7, INK); circle(x, y, r, '#8FD0F2'); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); for (const [ox, oy, w, h2] of [[-0.3, -0.2, 0.55, 0.35], [0.35, 0.3, 0.45, 0.3], [-0.2, 0.45, 0.3, 0.2]]) { ctx.beginPath(); ctx.ellipse(x + ox * r, y + oy * r, w * r, h2 * r, 0.3, 0, TAU); ctx.fillStyle = '#9ED68F'; ctx.fill(); } ctx.restore(); }
function pot(x, y, s = 1, tilt = 0, t = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.fillStyle = P.gold; ctx.beginPath(); ctx.ellipse(0, 0, 50, 42, 0, 0, TAU); ctx.fill(); ctx.stroke(); rr(-18, -78, 36, 40, 8); ctx.fill(); ctx.stroke(); ctx.restore(); if (tilt) { ctx.save(); ctx.strokeStyle = '#6EC6F5'; ctx.lineWidth = 8; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(x + 40, y + 30); ctx.lineTo(x + 40, y + 200); ctx.stroke(); ctx.restore(); } }
function noose(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 8; ctx.strokeStyle = '#8B5A2B'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(60, -50, 120, 40, 90, 90); ctx.stroke(); ctx.beginPath(); ctx.ellipse(90, 110, 28, 24, 0, 0, TAU); ctx.stroke(); ctx.restore(); }


// ---- colourful scene backgrounds + props (Divine Lines figures stay white with black ink) ----
function grad(c1, c2, c3) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); if (c3) g.addColorStop(0.55, c2); g.addColorStop(1, c3 || c2); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); }
function waves(t, y0, cols) { cols.forEach((c, r) => { ctx.beginPath(); ctx.moveTo(-300, H + 300); for (let x = -300; x <= W + 300; x += 20) ctx.lineTo(x, y0 + r * 70 + Math.sin(x * 0.012 + t * 1.6 + r * 1.3) * (14 + r * 4)); ctx.lineTo(W + 300, H + 300); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); }); }
function sun(x, y, r, c = '#FFE29A') { circle(x, y, r + 20, 'rgba(255,255,255,0.25)'); circle(x, y, r, c); }
function mountain(x, y, s = 1, tilt = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(-40, -520); ctx.lineTo(40, -520); ctx.lineTo(260, 0); ctx.closePath(); ctx.fillStyle = '#B98B5E'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-60, -440); ctx.lineTo(-40, -520); ctx.lineTo(40, -520); ctx.lineTo(70, -430); ctx.closePath(); ctx.fillStyle = '#7CC27A'; ctx.fill(); ctx.stroke(); ctx.restore(); }
function serpent(x0, x1, y, t, amp = 34) { ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); for (let x = x0; x <= x1; x += 16) { const yy = y + Math.sin(x * 0.03 + t * 3) * amp; x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.strokeStyle = INK; ctx.lineWidth = 50; ctx.stroke(); ctx.strokeStyle = '#8E6AD0'; ctx.lineWidth = 36; ctx.stroke(); ctx.setLineDash([10, 26]); ctx.strokeStyle = '#CDB8F5'; ctx.lineWidth = 12; ctx.stroke(); ctx.restore(); circle(x1 + 10, y + Math.sin(x1 * 0.03 + t * 3) * amp, 42, INK); circle(x1 + 10, y + Math.sin(x1 * 0.03 + t * 3) * amp, 34, '#8E6AD0'); circle(x1 + 22, y + Math.sin(x1 * 0.03 + t * 3) * amp - 8, 6, '#FFFFFF'); }
function tortoise(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 8; ctx.strokeStyle = INK; for (const lx of [-170, 130]) { rr(lx, -30, 60, 70, 20); ctx.fillStyle = '#7CC27A'; ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.ellipse(0, 0, 260, 150, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#4B8A3E'; ctx.fill(); ctx.stroke(); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.arc(i * 90, -60, 40, 0, TAU); ctx.strokeStyle = '#2E5E2A'; ctx.lineWidth = 6; ctx.stroke(); } circle(300, -20, 52, INK); circle(300, -20, 45, '#7CC27A'); circle(318, -30, 7, INK); ctx.restore(); }
function poison(x, y, t, s = 1) { for (let i = 0; i < 9; i++) { const a = i * 0.9 + t * 1.2, r = (60 + (i % 3) * 40) * s; circle(x + Math.cos(a) * 110 * s, y - i * 38 * s + Math.sin(a * 1.3) * 25, r, i % 2 ? '#3E1F5E' : '#2C6B3A'); } }
function amritaPot(x, y, s = 1, t = 0) { K.burst(x, y - 40 * s, 220 * s + 10 * Math.sin(t * 4), P.gold, 0.55); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.fillStyle = P.gold; ctx.beginPath(); ctx.ellipse(0, 0, 90, 80, 0, 0, TAU); ctx.fill(); ctx.stroke(); rr(-36, -118, 72, 50, 12); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -118, 44, 14, 0, 0, TAU); ctx.fillStyle = '#FFF1D6'; ctx.fill(); ctx.stroke(); ctx.restore(); }
function cow(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 7; ctx.strokeStyle = INK; for (const lx of [-70, -30, 30, 70]) { rr(lx - 9, 0, 18, 70, 6); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.ellipse(0, -10, 100, 60, 0, 0, TAU); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke(); circle(110, -30, 38, INK); circle(110, -30, 32, '#FFFFFF'); ctx.beginPath(); ctx.moveTo(100, -62); ctx.lineTo(90, -90); ctx.moveTo(124, -62); ctx.lineTo(136, -88); ctx.stroke(); circle(122, -36, 5, INK); ctx.restore(); }
function whiteElephant(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 7; ctx.strokeStyle = INK; for (const lx of [-60, -20, 30, 70]) { rr(lx - 14, 0, 28, 75, 10); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.ellipse(0, -30, 110, 70, 0, 0, TAU); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke(); circle(115, -60, 46, INK); circle(115, -60, 40, '#FFFFFF'); ctx.beginPath(); ctx.moveTo(145, -40); ctx.quadraticCurveTo(175, 10, 150, 50); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#FFFFFF'; ctx.stroke(); circle(125, -70, 5, INK); ctx.restore(); }
function horse(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 7; ctx.strokeStyle = INK; for (const lx of [-70, -35, 40, 75]) { rr(lx - 9, 0, 18, 80, 6); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.ellipse(0, -15, 100, 50, 0, 0, TAU); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(70, -40); ctx.lineTo(130, -120); ctx.lineTo(175, -100); ctx.lineTo(140, -50); ctx.closePath(); ctx.fill(); ctx.stroke(); circle(150, -100, 5, INK); ctx.restore(); }


function bubble(x, y, txt, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.font = '900 40px Inter, NotoDev'; const tw = ctx.measureText(txt).width + 50; rr(-tw / 2, -40, tw, 80, 28); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-20, 40); ctx.lineTo(-40, 80); ctx.lineTo(10, 40); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 2); ctx.restore(); }
function fish(x, y, s = 1, dir = 1, col = '#F2B84B') { ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-170, 0); ctx.quadraticCurveTo(-30, -110, 120, -20); ctx.quadraticCurveTo(60, 70, -30, 70); ctx.quadraticCurveTo(-120, 70, -170, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(-250, -60); ctx.lineTo(-240, 50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-20, -75); ctx.quadraticCurveTo(10, -140, 50, -60); ctx.fill(); ctx.stroke(); circle(70, -20, 14, INK); circle(74, -23, 5, '#FFFFFF'); ctx.beginPath(); ctx.moveTo(100, -60); ctx.lineTo(160, -140); ctx.stroke(); ctx.restore(); }
function boat(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 8); ctx.rotate(Math.sin(t * 1.5) * 0.03); ctx.scale(s, s); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.fillStyle = '#B98B5E'; ctx.beginPath(); ctx.moveTo(-230, -40); ctx.lineTo(230, -40); ctx.lineTo(170, 60); ctx.lineTo(-170, 60); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, -260); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -250); ctx.lineTo(120, -80); ctx.lineTo(0, -80); ctx.closePath(); ctx.fillStyle = '#FFF1D6'; ctx.fill(); ctx.stroke(); ctx.restore(); }


function tree(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.fillStyle = '#8B5A2B'; rr(-26, -420, 52, 460, 10); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(10, -300); ctx.lineTo(220, -360); ctx.lineWidth = 30; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 18; ctx.strokeStyle = '#8B5A2B'; ctx.stroke(); for (const [ox, oy, r] of [[0, -480, 130], [-110, -400, 100], [110, -410, 100]]) { circle(ox, oy, r, INK); circle(ox, oy, r - 8, '#7CC27A'); } ctx.restore(); }
function hood(x, y, s = 1, t = 0, col = '#8E6AD0', droop = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 3 + x) * 0.05 + droop); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.fillStyle = col; rr(-24, 40, 48, 90, 20); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-22, 70); ctx.bezierCurveTo(-150, 20, -130, -130, -50, -150); ctx.quadraticCurveTo(0, -175, 50, -150); ctx.bezierCurveTo(130, -130, 150, 20, 22, 70); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(-28, 10, 26, 0.2, 2.9); ctx.arc(28, 10, 26, 0.2, 2.9, true); ctx.lineWidth = 5; ctx.strokeStyle = '#E8D8FF'; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = INK; circle(-30, -70, 12, '#FFFFFF'); circle(30, -70, 12, '#FFFFFF'); circle(-28, -70, 5, INK); circle(32, -70, 5, INK); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 30); ctx.moveTo(0, 30); ctx.lineTo(-8, 44); ctx.moveTo(0, 30); ctx.lineTo(8, 44); ctx.lineWidth = 4; ctx.strokeStyle = '#E0457B'; ctx.stroke(); ctx.restore(); }
function kaliya(x, y, s, t, n = 7, droop = 0) { for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2); hood(x + o * 112 * s, y - Math.abs(o) * 26 * s + Math.sin(t * 2.5 + i) * 10 * (1 - droop), s * 0.82 * (1 - Math.abs(o) * 0.05), t + i, ['#8E6AD0', '#7B57C2', '#9D7BDB'][i % 3], droop * (o >= 0 ? 0.6 : -0.6)); } }
function bird(x, y, rot, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(0, 0, 40, 22, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-10, -8); ctx.quadraticCurveTo(-30, -70, -60, -50); ctx.quadraticCurveTo(-30, -30, 0, -6); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(34, -4); ctx.lineTo(60, 2); ctx.lineTo(34, 8); ctx.closePath(); ctx.fillStyle = '#F2B84B'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(18, -12); ctx.lineTo(28, -2); ctx.moveTo(28, -12); ctx.lineTo(18, -2); ctx.stroke(); ctx.restore(); }
function lying(x, y, h, kind, f, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(-1.45 * f); K.being({ x: 0, y: 0, h, kind, t, mood: 'shock' }); ctx.restore(); }
const KRI = '#4C7FD6';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  // 1 hook: a boy leaps above a many-hooded serpent in a dark teal river
  add({ id: 'K01', at: cut(0), cam: [540, 850], zoom: 0.26, note: 'boy leaps down toward the hooded serpent (push-in)', draw(lt, d, t) {
    grad('#0B3B4A', '#14677A', '#2C8FA3'); waves(t, 1220, ['#1F7C91', '#14677A']); kaliya(540, 1230, 1.15, t, 7);
    const f = eio(seg(lt, 0.2, 2.2)); K.burst(540, lerp(420, 800, f), 140, '#9AD1FF', 0.4); K.being({ x: 540, y: lerp(560, 960, f), h: 330, kind: 'god', glow: KRI, t, mood: 'bless', arms: K.ARMS.bless });
    pill(HI ? '' : 'THE BOY WHO JUMPED IN', 540, 230, 0.95);
  } }); cue(0.2, 'whoosh'); cue(1.8, 'thud', { gain: 0.5 });
  // 2 the poisoned river; birds fall
  add({ id: 'K02', at: cut(1), cam: [540, 900], zoom: 0.16, note: 'toxic green river, birds fall dead', draw(lt, d, t) {
    grad('#3A4A1F', '#5E7A2A', '#7A9A34'); for (let i = 0; i < 8; i++) circle(120 + i * 130, 500 + (i % 3) * 60, 60 + (i % 2) * 20, 'rgba(60,40,90,0.45)'); waves(t, 1100, ['#7DB43F', '#5E9A2C', '#3F7A1F']);
    for (let i = 0; i < 12; i++) circle((i * 91 + t * 20) % W, 1500 - ((i * 173 + t * 80) % 380), 10 + (i % 3) * 6, 'rgba(180,255,120,0.7)');
    for (const [bx, i] of [[200, 0], [520, 1], [840, 2]]) { const f = eio(seg(lt, 0.3 + i * 0.35, 2.8 + i * 0.2)); bird(bx - f * 80, lerp(260, 1050, f), lerp(0, 2.4, f), 1.5); }
    pill(HI ? '' : 'THE POISONED YAMUNA', 540, 200, 0.95, '#C9F0A8');
  } }); cue(cut(1), 'whoosh'); cue(cut(1) + 2.2, 'thud', { gain: 0.4 });
  // 3 boys and cows drink, collapse
  add({ id: 'K03', at: cut(2), cam: [540, 950], zoom: 0.12, note: 'boys and cows collapse by the poisoned water', draw(lt, d, t) {
    grad('#B9D88A', '#8FB85A', '#5E8A2C'); line([[-300, GROUND], [W + 300, GROUND]], INK, 5); const f = eio(seg(lt, 1.3, 2.4)); waves(t, GROUND - 5, ['#7DB43F', '#5E9A2C']);
    for (const [bx, i] of [[160, 0], [330, 1], [500, 2]]) lying(bx + 100, GROUND + 30, 300, 'human', f, t);
    ctx.save(); ctx.translate(760, GROUND - 40); ctx.rotate(-0.7 * f); cow(0, 0, 1.0); ctx.restore(); ctx.save(); ctx.translate(980, GROUND - 40); ctx.rotate(-0.7 * f); cow(0, 0, 0.8); ctx.restore();
    pill(HI ? '' : 'THEY DRANK THE WATER', 540, 240, 0.95, '#C9F0A8');
  } }); cue(cut(2), 'whoosh'); cue(cut(2) + 2.0, 'thud', { gain: 0.5 });
  // 4 one glance brings them back
  add({ id: 'K04', at: cut(3), cam: [700, 800], zoom: 0.22, note: 'golden glance; boys and cows rise', draw(lt, d, t) {
    grad('#FFE29A', '#FFD27A', '#BFE8A0'); line([[-300, GROUND], [W + 300, GROUND]], INK, 5); const f = 1 - eio(seg(lt, 0.8, 2.2)); K.burst(820, GROUND - 600, 420 + 14 * Math.sin(t * 4), '#FFFFFF', 0.45);
    K.being({ x: 820, y: GROUND, h: 900, kind: 'god', glow: KRI, t, mood: 'bless', arms: K.ARMS.bless, aura: 1 });
    for (const [bx, i] of [[120, 0], [260, 1], [400, 2]]) lying(bx + 80, GROUND + 30, 300, 'human', f, t);
    ctx.save(); ctx.translate(560, GROUND - 40); ctx.rotate(-0.7 * f); cow(0, 0, 0.9); ctx.restore(); pill(HI ? '' : 'ONE LOVING GLANCE', 540, 220, 1.0);
  } }); cue(cut(3), 'whoosh'); cue(cut(3) + 0.9, 'sparkle', { gain: 0.7 });
  // 5 tree, belt, leap (low camera)
  add({ id: 'K05', at: cut(4), cam: [540, 1100], zoom: 0.2, note: 'boy climbs the tree and leaps in an arc', draw(lt, d, t) {
    grad('#FF9E7A', '#FFC48C', '#9AD8E8'); sun(820, 520, 160); waves(t, 1250, ['#6CC3D5', '#4FA3C7']); tree(260, 1250, 1.5);
    const a = eio(seg(lt, 1.3, 2.7)); const px = lerp(500, 760, a), py = lerp(760, 1250, a) - Math.sin(a * Math.PI) * 330; K.being({ x: px, y: py, h: 340, kind: 'god', glow: KRI, t, mood: 'bless', arms: K.ARMS.bless });
    pill(HI ? '' : 'HE TIGHTENED HIS BELT', 540, 230, 0.9);
  } }); cue(cut(4), 'whoosh'); cue(cut(4) + 2.7, 'thud', { gain: 0.6 });
  // 6 Kaliya coils round him
  add({ id: 'K06', at: cut(5), cam: [540, 900], zoom: 0.24, note: 'purple coils tighten around the boy', draw(lt, d, t) {
    grad('#1B1240', '#3B2475', '#5B3FA0'); const f = eio(seg(lt, 0.3, 2.0)); K.being({ x: 540, y: 1280, h: 420, kind: 'god', glow: KRI, t, mood: 'shock' });
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.lineWidth = 56; ctx.strokeStyle = INK; ctx.beginPath(); ctx.ellipse(540, 1170 - i * 60, lerp(420, 150, f) + (i % 2) * 20, 44, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 40; ctx.strokeStyle = '#8E6AD0'; ctx.stroke(); ctx.restore(); }
    kaliya(540, 700, 1.3, t, 7); bubble(820, 330, 'ROAR!', 1.2); pill(HI ? '' : 'KALIYA', 540, 220, 1.1, '#E0D0FF');
  } }); cue(cut(5), 'whoosh'); cue(cut(5) + 1.5, 'thud', { gain: 0.6 });
  // 7 the shore: people cry out (wide, pan)
  add({ id: 'K07', at: cut(6), cam: [540, 900], zoom: 0.06, note: 'wide: crowd on the shore, boy far in the water', draw(lt, d, t) {
    grad('#FFB7A0', '#E8A0C0', '#7A6AB0'); const pan = lerp(80, -80, eio(seg(lt, 0, d))); ctx.save(); ctx.translate(pan, 0); sun(900, 520, 120);
    waves(t, GROUND - 120, ['#6A5AA8', '#4A3A88']); circle(860, GROUND - 130, 120, 'rgba(142,106,208,0.7)'); K.being({ x: 860, y: GROUND - 70, h: 220, kind: 'god', glow: KRI, t, mood: 'shock' });
    ctx.restore(); ctx.fillStyle = '#7CC27A'; ctx.fillRect(-100, GROUND - 60, 560, 200); line([[-100, GROUND - 60], [460, GROUND - 60]], INK, 6);
    for (const [bx, i] of [[80, 0], [220, 1], [360, 2]]) K.being({ x: bx, y: GROUND - 10, h: 460, kind: 'human', t, mood: 'shock', arms: K.ARMS.pray }); bubble(260, 300, 'KRISHNA!', 1.2);
  } }); cue(cut(6), 'whoosh');
  // 8 grows, breaks free
  add({ id: 'K08', at: cut(7), cam: [540, 780], zoom: 0.3, note: 'boy grows, coils burst outward', draw(lt, d, t) {
    grad('#1B1240', '#3B2475', '#7A5FC0'); const g = eio(seg(lt, 0.4, 2.0)); K.burst(540, 760, 300 + g * 300, '#FFE29A', 0.5);
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.lineWidth = 56; ctx.strokeStyle = INK; ctx.beginPath(); ctx.ellipse(540, 1170 - i * 60, 150 + g * 380, 44, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 40; ctx.strokeStyle = '#8E6AD0'; ctx.stroke(); ctx.restore(); }
    K.being({ x: 540, y: 1300, h: lerp(420, 1100, g), kind: 'god', glow: KRI, t, mood: 'bless', arms: K.ARMS.four, aura: g > 0.3 ? 1 : 0 }); pill(HI ? '' : 'HE BROKE FREE', 540, 220, 1.1);
  } }); cue(cut(7), 'whoosh'); cue(cut(7) + 1.2, 'sparkle', { gain: 0.7 });
  // 9 the dance on the hoods
  add({ id: 'K09', at: cut(8), cam: [540, 950], zoom: 0.22, note: 'boy dances on the hoods; dizzy serpent droops', draw(lt, d, t) {
    grad('#2A1A5E', '#5B3FA0', '#B565A7'); const dr = eio(seg(lt, 1.5, 3.2)); K.burst(540, 760, 380, '#FFE29A', 0.3); kaliya(540, 1250, 1.3, t, 7, dr);
    ctx.save(); ctx.translate(540 + Math.sin(t * 5) * 40, 0); ctx.rotate(Math.sin(t * 5) * 0.08); K.being({ x: 0, y: 1130 + Math.abs(Math.sin(t * 5)) * -30, h: 640, kind: 'god', glow: KRI, t, mood: 'bless', arms: K.ARMS.bless }); ctx.restore();
    if (dr > 0.4) for (let i = 0; i < 5; i++) { const a = t * 3 + i * 1.3; ctx.font = '900 54px Inter'; ctx.fillStyle = '#FFE29A'; ctx.textAlign = 'center'; ctx.fillText('★', 540 + Math.cos(a) * 420, 1150 + Math.sin(a * 1.4) * 60); }
    pill(HI ? '' : 'THE DANCE', 540, 210, 1.1, '#FFE29A');
  } }); cue(cut(8), 'whoosh'); cue(cut(8) + 0.8, 'thud', { gain: 0.4 }); cue(cut(8) + 2.2, 'thud', { gain: 0.5 });
  // 10 the wives beg; Krishna spares him
  add({ id: 'K10', at: cut(9), cam: [540, 820], zoom: 0.16, note: 'serpent wives bow; Krishna blesses', draw(lt, d, t) {
    grad('#FFD1DC', '#E4D1FF', '#BFEAF5'); line([[-300, GROUND], [W + 300, GROUND]], INK, 5); K.burst(780, GROUND - 480, 330, '#FFFFFF', 0.4);
    K.being({ x: 780, y: GROUND, h: 860, kind: 'god', glow: KRI, t, mood: 'bless', arms: K.ARMS.bless, aura: 1 });
    for (const bx of [150, 300, 440]) K.being({ x: bx, y: GROUND, h: 420, kind: 'human', t, mood: 'shock', arms: K.ARMS.pray, glow: '#E0457B' }); kaliya(300, GROUND - 480, 0.45, t, 5, 1);
    pill(HI ? '' : 'SPARED', 540, 230, 1.1);
  } }); cue(cut(9), 'whoosh'); cue(cut(9) + 1.2, 'sparkle', { gain: 0.6 });
  // 11 close: clean river at sunrise
  add({ id: 'K11', at: cut(10), cam: [540, 820], zoom: 0.06, note: 'pure blue river, sunrise; name card', draw(lt, d, t) {
    grad('#FFB199', '#FFD6A5', '#9AD8E8'); sun(540, 820, 230); waves(t, 1010, ['#BFE6FA', '#8FD0F2', '#5BB6E8']);
    K.being({ x: 540, y: GROUND - 20, h: 820, kind: 'god', glow: KRI, t, mood: 'bless', arms: K.ARMS.four, aura: 1 }); for (let i = 0; i < 3; i++) bird(160 + i * 380, 360 + (i % 2) * 90, -0.1, 1.2);
    K.nameCard(HI ? '' : 'BHAGAVATA PURANA', HI ? '' : 'CANTO 10 · KALIYA', 540, 120, 1.0);
  } }); cue(cut(10), 'whoosh'); cue(cut(10) + 0.6, 'sparkle', { gain: 0.5 });
  return { shots: S, cues: CUES };
}
