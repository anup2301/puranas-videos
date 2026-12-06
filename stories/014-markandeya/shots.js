// MARKANDEYA AND YAMA (Shaiva tradition of Shiva as Kalantaka). Purana Glow. One line = one shot. Cut = L(i) - 0.15.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, circle, ell, line, poly, rgrad, fillRim, rim } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const TAU = Math.PI * 2;
const F = (c) => (K.S.sil ? K.S.sil : c);
const glow = (x, y, r, a, col = '255,226,160') => { ctx.save(); ctx.fillStyle = rgrad(x, y, 0, r, [[0, `rgba(${col},${a})`], [1, `rgba(${col},0)`]]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); };
const limb = (x1, y1, x2, y2, w, col) => { line([[x1, y1], [x2, y2]], 'rgba(246,226,170,0.4)', w + 5); line([[x1, y1], [x2, y2]], F(col), w); };
function bigText(txt, x, y, size, a, col = '#F6CF6B') { ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px Cinzel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(255,200,90,0.8)'; ctx.shadowBlur = 30; ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore(); }

// ───────── the linga: a dark stone on a round base, three white ash lines, marigold garland; can crack and split open ─────────
function lingaShape() { ctx.beginPath(); ctx.moveTo(-115, -70); ctx.lineTo(-115, -385); ctx.quadraticCurveTo(-115, -450, 0, -450); ctx.quadraticCurveTo(115, -450, 115, -385); ctx.lineTo(115, -70); ctx.closePath(); }
function lingaBody(g) {
  lingaShape(); const gr = ctx.createLinearGradient(-115, 0, 115, 0); gr.addColorStop(0, '#5A4A40'); gr.addColorStop(0.35, '#2E2723'); gr.addColorStop(1, '#14100E'); ctx.fillStyle = F(gr); ctx.fill();
  ctx.save(); ctx.strokeStyle = 'rgba(246,226,170,0.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-112, -100); ctx.lineTo(-112, -380); ctx.stroke();
  if (!K.S.sil) { ctx.strokeStyle = 'rgba(240,232,210,0.9)'; ctx.lineWidth = 9; [-310, -282, -254].forEach((yy) => { ctx.beginPath(); ctx.moveTo(-100, yy); ctx.quadraticCurveTo(0, yy + 14, 100, yy); ctx.stroke(); }); }
  ctx.restore();
  if (g > 0) { lingaShape(); ctx.fillStyle = rgrad(0, -260, 0, 240, [[0, `rgba(255,235,170,${0.85 * g})`], [1, 'rgba(255,235,170,0)']]); ctx.fill(); }
}
function crackLines(a, t) {
  const pts = []; for (let i = 0; i <= 9; i++) pts.push([(i === 0 || i === 9 ? 0 : (rnd(i + 3) - 0.5) * 36), -440 + i * 38 * a * 1.0]);
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  [[22, 0.22], [10, 0.5], [4, 1]].forEach(([w, al]) => { ctx.strokeStyle = `rgba(255,240,190,${al * Math.min(1, a * 1.4)})`; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); });
  ctx.restore();
}
function linga(x, y, s = 1, { split = 0, glow: g = 0, crack = 0, t = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, -28, 262, 54, 0, 0, TAU); fillRim(F('#4A3A30'), 0.5, 3);
  ctx.beginPath(); ctx.roundRect(-210, -92, 420, 68, 18); fillRim(F('#3A2C25'), 0.5, 3);
  ctx.beginPath(); ctx.ellipse(0, -92, 210, 26, 0, 0, TAU); fillRim(F('#5A463A'), 0.5, 3);
  if (split <= 0) { lingaBody(g); if (crack > 0) crackLines(crack, t); if (!K.S.sil && g < 0.9) K.garland(-104, -200, 104, -200, 46, 9, 14); }
  else {
    const off = 78 * split;
    ctx.save(); const gg = ctx.createLinearGradient(-off - 18, 0, off + 18, 0); gg.addColorStop(0, 'rgba(255,248,215,0)'); gg.addColorStop(0.3, 'rgba(255,250,230,1)'); gg.addColorStop(0.7, 'rgba(255,250,230,1)'); gg.addColorStop(1, 'rgba(255,248,215,0)'); ctx.fillStyle = gg; ctx.fillRect(-off - 18, -470, 2 * off + 36, 400); ctx.restore();
    [-1, 1].forEach((sd) => { ctx.save(); ctx.beginPath(); ctx.rect(sd < 0 ? -400 : 0, -600, 400, 600); ctx.clip(); ctx.translate(sd * off, 0); lingaBody(g); ctx.restore(); });
  }
  ctx.restore();
}

// ───────── Markandeya (a boy), his parents, an old man. origin = feet; ~330 px tall at s=1 ─────────
function boy(x, y, s = 1, { pose = 'stand', dir = 1, glow: g = 0, age = 'boy', cloth = '#E8DDBF', woman = false, reach = [110, -210], eyes = 'open' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  if (g) glow(0, -200, 320, 0.5 * g);
  const kneel = pose === 'kneel', old = age === 'old', sk = old ? '#B98258' : C.skin, shade = C.skinShade, hair = old ? '#D6D2C6' : '#1F1511', up = kneel ? 88 : 0;
  if (kneel) { ctx.beginPath(); ctx.ellipse(0, -44, 92, 46, 0, 0, TAU); fillRim(F(cloth), 0.5, 3); }
  else { [-1, 1].forEach((sd) => { ctx.fillStyle = F(shade); ctx.fillRect(sd * 18 - 11, -92, 22, 92); }); ctx.beginPath(); ctx.moveTo(-46, -150); ctx.lineTo(46, -150); ctx.lineTo(56, -62); ctx.lineTo(-56, -62); ctx.closePath(); fillRim(F(cloth), 0.5, 3); }
  ctx.translate(0, up);
  ctx.beginPath(); ctx.moveTo(-44, -248); ctx.quadraticCurveTo(0, -266, 44, -248); ctx.lineTo(36, -150); ctx.lineTo(-36, -150); ctx.closePath(); fillRim(F(woman ? C.lehenga : sk), 0.5, 3);
  ctx.fillStyle = F('#D9822B'); ctx.fillRect(-40, -158, 80, 14);
  if (!K.S.sil && !woman) line([[-36, -246], [30, -152]], 'rgba(245,235,205,0.9)', 4);
  ctx.fillStyle = F(shade); ctx.fillRect(-12, -270, 24, 26);
  // arms
  if (pose === 'stand') [-1, 1].forEach((sd) => { limb(sd * 44, -244, sd * 58, -190, 20, sk); limb(sd * 58, -190, sd * 54, -132, 18, sk); circle(sd * 54, -126, 11, F(sk)); });
  else if (pose === 'kneel' || pose === 'pray') { [-1, 1].forEach((sd) => { limb(sd * 44, -244, sd * 32, -208, 20, sk); limb(sd * 32, -208, sd * 4, -212, 18, sk); }); circle(0, -212, 13, F(sk)); }
  else if (pose === 'hug') {
    limb(30, -240, reach[0] * 0.55, reach[1] - 24, 20, sk); limb(reach[0] * 0.55, reach[1] - 24, reach[0], reach[1], 18, sk); circle(reach[0], reach[1], 12, F(sk));
    limb(-30, -236, reach[0] * 0.45, reach[1] + 22, 20, sk); limb(reach[0] * 0.45, reach[1] + 22, reach[0] + 12, reach[1] + 10, 18, sk); circle(reach[0] + 12, reach[1] + 10, 12, F(sk));
  }
  // head
  ell(0, -296, 38, 40, F(sk)); rim(0.4, 2.5);
  ctx.fillStyle = F(hair); ctx.beginPath(); ctx.ellipse(0, -306, 40, 36, 0, Math.PI, TAU); ctx.fill();
  if (woman) circle(-30, -334, 18, F(hair)); else if (!old) circle(0, -350, 16, F(hair));
  if (old) poly([[-26, -282], [26, -282], [14, -230], [0, -212], [-14, -230]], F('#E8E2D0'));
  if (!K.S.sil) {
    [-1, 1].forEach((sd) => { if (eyes === 'open') { ell(sd * 14, -298, 6, 7, '#F6EFDD'); circle(sd * 14 + 1, -297, 3, '#1F1511'); } else { ctx.beginPath(); ctx.arc(sd * 14, -300, 7, 0.2, Math.PI - 0.2); ctx.strokeStyle = '#2A1810'; ctx.lineWidth = 3; ctx.stroke(); } });
    [-327, -321, -315].forEach((yy) => line([[-14, yy], [14, yy]], 'rgba(245,235,205,0.9)', 3));
    ctx.beginPath(); ctx.arc(0, -276, 9, 0.2, Math.PI - 0.2); ctx.strokeStyle = '#3A1E22'; ctx.lineWidth = 3; ctx.stroke();
  }
  ctx.restore();
}

// ───────── Yama on his buffalo, with a noose and a mace. origin = under the buffalo, facing right at dir=1 ─────────
function yama(x, y, s = 1, { dir = 1, t = 0, glow: g = 0, rot = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.translate(0, -250); ctx.rotate(rot); ctx.translate(0, 250);
  if (g) glow(0, -420, 520, 0.5 * g, '255,70,40');
  const bob = Math.sin(t * 5) * 6;
  [[-170, 0], [-110, 1], [120, 1], [180, 0]].forEach(([lx, ph]) => { ctx.fillStyle = F('#241E24'); ctx.beginPath(); ctx.roundRect(lx - 16, -170, 32, 170 + (ph ? bob : -bob) * 0.5, 10); ctx.fill(); ctx.fillStyle = F('#CDBA90'); ctx.fillRect(lx - 17, -10, 34, 10); });
  ctx.beginPath(); ctx.moveTo(-190, -300); ctx.quadraticCurveTo(-285, -240, -268, -150); ctx.strokeStyle = F('#241E24'); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.stroke(); circle(-268, -146, 16, F('#241E24'));
  ctx.beginPath(); ctx.ellipse(0, -240, 235, 108, 0, 0, TAU); const bg = ctx.createLinearGradient(0, -350, 0, -130); bg.addColorStop(0, '#3E3944'); bg.addColorStop(1, '#1E1A22'); fillRim(F(bg), 0.5, 3);
  ctx.beginPath(); ctx.moveTo(170, -320); ctx.lineTo(262, -260); ctx.lineTo(300, -160); ctx.lineTo(206, -170); ctx.closePath(); fillRim(F('#2E2A34'), 0.45, 3);
  ctx.beginPath(); ctx.ellipse(312, -185, 76, 50, 0.5, 0, TAU); fillRim(F('#322E38'), 0.5, 3);
  ctx.beginPath(); ctx.ellipse(366, -146, 40, 32, 0.4, 0, TAU); fillRim(F('#26222B'), 0.45, 3);
  ctx.beginPath(); ctx.moveTo(292, -232); ctx.quadraticCurveTo(250, -340, 150, -322); ctx.strokeStyle = F('#CDBA90'); ctx.lineWidth = 22; ctx.stroke();
  if (!K.S.sil) circle(324, -206, 6, '#FF6A4A');
  // rider
  ctx.beginPath(); ctx.moveTo(-60, -340); ctx.lineTo(60, -340); ctx.lineTo(52, -530); ctx.quadraticCurveTo(0, -552, -52, -530); ctx.closePath(); fillRim(F('#2E5A50'), 0.5, 3);
  ctx.fillStyle = F(C.gold); ctx.fillRect(-58, -446, 116, 14); ctx.fillRect(-56, -402, 112, 12); circle(-56, -520, 26, F(C.gold)); circle(56, -520, 26, F(C.gold));
  limb(-10, -346, 62, -292, 34, '#2E5A50');
  limb(52, -515, 118, -470, 26, '#2E5A50'); limb(118, -470, 150, -560, 24, '#2E5A50'); circle(150, -566, 16, F('#3A6E62'));
  if (!K.S.sil) [0, 1, 2].forEach((i) => { ctx.beginPath(); ctx.ellipse(152, -592 + i * 7, 30, 22, 0, 0, TAU); ctx.strokeStyle = i % 2 ? '#C9A36A' : '#8A6A3F'; ctx.lineWidth = 7; ctx.stroke(); });
  limb(-52, -515, -100, -450, 26, '#2E5A50'); limb(-100, -450, -96, -560, 24, '#2E5A50');
  line([[-96, -380], [-100, -690]], F('#4A3A2A'), 10); circle(-100, -702, 28, F(C.goldDark));
  ell(0, -584, 46, 50, F('#35695C')); rim(0.4, 2.5);
  poly([[-44, -620], [44, -620], [40, -690], [20, -652], [0, -724], [-20, -652], [-40, -690]], F(C.gold)); rim(0.5, 2.5); circle(0, -642, 8, F('#C23A2A'));
  if (!K.S.sil) { [-1, 1].forEach((sd) => { ell(sd * 18, -590, 10, 6, '#FFD2B8'); circle(sd * 18, -590, 4.5, '#FF3B2A'); line([[sd * 32, -612], [sd * 8, -600]], '#141010', 5); }); poly([[-12, -556], [-4, -556], [-8, -544]], '#F6EFDD'); poly([[4, -556], [12, -556], [8, -544]], '#F6EFDD'); }
  ctx.restore();
}

// ───────── the noose: a rope that flies in and closes around the boy and the linga ─────────
function ropeStroke(pts) { ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#5B3C20'; ctx.lineWidth = 15; ctx.stroke(); ctx.strokeStyle = '#C9A36A'; ctx.lineWidth = 5; ctx.stroke(); }
function loopHalf(cx, cy, rx, ry, front, a) { ctx.save(); ctx.globalAlpha *= a; const pts = []; for (let i = 0; i <= 28; i++) { const an = (front ? 0 : Math.PI) + (i / 28) * Math.PI; pts.push([cx + Math.cos(an) * rx, cy + Math.sin(an) * ry]); } ropeStroke(pts); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const fade = (lt, a, b) => eo(seg(lt, a, b));

  // 1 · HOOK: storm over a linga, a boy hugging it, Yama looming; the stone cracks with light
  { const st = cut(0), de = Wd('Death', 0) - st, sp = Wd('split', 0) - st;
    add({ id: 'M01', at: st, cam: [640, 980], zoom: 0.1, note: 'storm; a huge dark Yama on his buffalo above; the boy hugs the linga; light cracks through the stone; tag THE BOY WHO HELD ON',
      draw(lt, d, t) { K.scene({ t, mood: 'storm', lamps: true }); const ya = 0.62 * fade(lt, de - 0.1, de + 1.0);
        ctx.save(); ctx.globalAlpha = ya; K.silhouette('#140E0E', () => yama(640, 770, 0.74, { dir: -1, t })); ctx.restore();
        ctx.save(); ctx.globalAlpha = ya; glow(640 - 0.74 * 18, 770 - 0.74 * 590, 70, 0.9, '255,50,40'); glow(640 - 0.74 * -18, 770 - 0.74 * 590, 70, 0.9, '255,50,40'); ctx.restore();
        const cr = eo(seg(lt, sp - 0.3, sp + 0.9)); linga(640, 1330, 1.0, { crack: cr, glow: 0.55 * cr, t }); K.halo(640, 1060, 560 * cr, 0.8 * cr, t);
        boy(470, 1330, 0.95, { pose: 'hug', dir: 1, reach: [64, -208], eyes: 'closed', t }); K.tag('THE BOY WHO HELD ON', 540, 170, fade(lt, 0.3, 1.1), 30); K.leaves(t, { n: 12, seed: 3 }); } });
    cue(st + 0.2, 'whoosh', { gain: 0.5 }); cue(st + de, 'thud', { gain: 0.6 }); cue(st + sp, 'sparkle', { dur: 1.2, gain: 0.7 }); }

  // 2 · Markandeya's parents pray to Shiva for a son
  { const st = cut(1), nm = Wd('Markandeya', 1) - st, sh = Wd('Shiva', 1) - st, so = Wd('son', 1) - st;
    add({ id: 'M02', at: st, cam: [540, 900], zoom: 0.08, note: 'Shiva in blessing; a father and a mother kneel with joined hands; tag MARKANDEYA; a light blooms at son',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', lamps: true }); K.halo(540, 860, 560, 0.7 * fade(lt, sh - 0.3, sh + 0.7), t);
        K.shiva({ x: 540, y: 1330, s: 0.82, pose: K.POSE.bless, glow: 0.5, bob: Math.sin(t * 1.2) * 3 });
        boy(250, 1345, 1.15, { pose: 'kneel', dir: 1, age: 'adult', cloth: '#D9C9A0', eyes: 'closed' }); boy(830, 1345, 1.1, { pose: 'kneel', dir: -1, cloth: '#B8432A', woman: true, eyes: 'closed' });
        const sg = fade(lt, so - 0.1, so + 0.9); glow(540, 1180, 220 * sg, 0.9 * sg); K.tag('MARKANDEYA', 540, 170, fade(lt, nm - 0.2, nm + 0.6), 34); K.leaves(t, { seed: 5 }); } });
    cue(st + 0.1, 'whoosh', { gain: 0.4 }); cue(st + nm, 'pop', { gain: 0.4 }); cue(st + so, 'sparkle', { dur: 1.0, gain: 0.6 }); }

  // 3 · the choice: a wise son who lives 16 years, or a foolish son who lives long
  { const st = cut(2), wi = Wd('wise', 2) - st, fo = Wd('foolish', 2) - st, si = Wd('sixteen', 2) - st;
    add({ id: 'M03', at: st, cam: [540, 1000], zoom: 0.08, note: 'split picture: left a glowing wise boy with 16; right an old man with a long life',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', lamps: false, mountain: false }); ctx.save(); ctx.strokeStyle = 'rgba(246,226,170,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(540, 520); ctx.lineTo(540, 1300); ctx.stroke(); ctx.restore();
        const a = 0.3 + 0.7 * fade(lt, wi - 0.2, wi + 0.8); ctx.save(); ctx.globalAlpha = a; K.halo(270, 1000, 400, 0.9 * fade(lt, wi - 0.2, wi + 0.8), t); boy(270, 1330, 1.5, { pose: 'stand', glow: 0.7 }); ctx.restore(); bigText('16', 270, 700, 190, fade(lt, si - 0.2, si + 0.7)); bigText('YEARS', 270, 810, 40, fade(lt, si - 0.2, si + 0.7), '#EBD7A4');
        const b = 0.3 + 0.7 * fade(lt, fo - 0.2, fo + 0.8); ctx.save(); ctx.globalAlpha = b * 0.9; boy(810, 1330, 1.5, { pose: 'stand', age: 'old', cloth: '#A39880' }); ctx.restore(); bigText('A LONG LIFE', 810, 760, 46, fade(lt, fo + 0.3, fo + 1.2), '#CDBF98'); K.leaves(t, { seed: 6 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + wi, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.3 }); }

  // 4 · they chose the wise one; he grows up worshipping Shiva (a day passes)
  { const st = cut(3), wi = Wd('wise', 3) - st, wo = Wd('worshipping', 3) - st;
    add({ id: 'M04', at: st, cam: [600, 1000], zoom: 0.1, note: 'dawn turns to dusk; the boy kneels before the linga, marigolds at its base, petals falling',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: true }); ctx.save(); ctx.globalAlpha = eio(seg(lt, 0.3, d)); K.scene({ t, mood: 'dusk', lamps: true }); ctx.restore();
        K.halo(700, 1100, 420, 0.4 * fade(lt, wi, wi + 1), t); linga(700, 1330, 0.95, { glow: 0.2, t });
        for (let i = 0; i < 12; i++) circle(700 + (rnd(i) - 0.5) * 330, 1322 - rnd(i + 9) * 16, 12, rnd(i + 4) > 0.4 ? C.marigold : C.marigoldWhite);
        boy(400, 1345, 1.2, { pose: 'kneel', dir: 1, eyes: 'closed', glow: 0.35 });
        const pa = fade(lt, wo - 0.2, wo + 0.6); ctx.save(); ctx.globalAlpha = pa; for (let i = 0; i < 16; i++) { const px = 380 + rnd(i) * 520 + Math.sin(t * 1.5 + i) * 18, py = ((lt * 110 + rnd(i + 3) * 900) % 950) + 430; circle(px, py, 8, i % 2 ? C.marigold : C.leafOr); } ctx.restore(); K.leaves(t, { seed: 7 }); } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + wi, 'pop', { gain: 0.4 }); cue(st + wo, 'sparkle', { dur: 1.0, gain: 0.4 }); }

  // 5 · the last day: Yama's messengers cannot come near; Yama rises himself
  { const st = cut(4), me = Wd('messengers', 4) - st, ne = Wd('near', 4) - st, hs = Wd('himself', 4) - st;
    add({ id: 'M05', at: st, cam: [540, 1000], zoom: 0.08, note: 'storm; a glow protects the praying boy; three grey servants advance then recoil; a huge dark Yama rises behind',
      draw(lt, d, t) { K.scene({ t, mood: 'storm', lamps: true }); K.halo(560, 1150, 560, 0.85, t); linga(700, 1330, 0.85, { glow: 0.35, t }); boy(430, 1345, 1.1, { pose: 'kneel', dir: 1, eyes: 'closed', glow: 0.5 });
        const adv = eo(seg(lt, me - 0.2, me + 0.9)), rec = eo(seg(lt, ne - 0.3, ne + 0.6));
        K.asura({ x: lerp(-60, 150, adv) - rec * 230, y: 1345, s: 1.0, kind: 'grey', dance: t, sad: true }); K.asura({ x: lerp(1150, 940, adv) + rec * 230, y: 1345, s: 1.0, kind: 'grey', dance: t, phase: 1, sad: true }); K.asura({ x: lerp(1260, 1010, adv) + rec * 260, y: 1250, s: 0.8, kind: 'grey', dance: t, phase: 2, sad: true });
        const p = eo(seg(lt, hs - 0.2, hs + 1.1)); ctx.save(); ctx.globalAlpha = 0.85 * p; K.silhouette('#120C0C', () => yama(540, 800 + (1 - p) * 140, 0.95, { dir: -1, t })); ctx.restore();
        ctx.save(); ctx.globalAlpha = p; glow(540 - 0.95 * 18, 800 + (1 - p) * 140 - 0.95 * 590, 60, 0.9, '255,50,40'); glow(540 + 0.95 * 18, 800 + (1 - p) * 140 - 0.95 * 590, 60, 0.9, '255,50,40'); ctx.restore(); K.leaves(t, { n: 10, seed: 8 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + me, 'slide', { dur: 1.0, gain: 0.4 }); cue(st + hs, 'thud', { gain: 0.8 }); }

  // 6 · Yama speaks: your time is over
  { const st = cut(5), ya = Wd('Yama', 5) - st, co = Wd('Come', 5) - st;
    add({ id: 'M06', at: st, cam: [640, 900], zoom: 0.09, note: 'blood-red storm; Yama large on his buffalo, noose in hand; the boy and the linga small at the left',
      draw(lt, d, t) { K.scene({ t, mood: 'storm', lamps: true }); ctx.save(); ctx.fillStyle = `rgba(130,20,15,${0.2 + 0.08 * Math.sin(t * 3)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
        linga(130, 1330, 0.5, { t }); boy(255, 1345, 0.6, { pose: 'kneel', dir: -1, eyes: 'closed' });
        const e = fade(lt, ya - 0.2, ya + 0.9); yama(790 + (1 - e) * 120, 1330, 1.1, { dir: -1, t, glow: 0.8 * e }); K.leaves(t, { n: 10, seed: 9 }); } });
    cue(st + ya, 'thud', { gain: 0.7 }); cue(st + co, 'tock', { gain: 0.6 }); }

  // 7 · Markandeya wraps his arms around the linga
  { const st = cut(6), wr = Wd('wrapped', 6) - st, le = Wd('let', 6) - st;
    add({ id: 'M07', at: st, cam: [620, 1050], zoom: 0.1, note: 'close: the boy clings to the great linga, eyes shut; the stone begins to glow inside',
      draw(lt, d, t) { K.scene({ t, mood: 'night', lamps: false, mountain: false, groundY: 1420 }); ctx.save(); ctx.fillStyle = rgrad(540, 1000, 200, 1100, [[0, 'rgba(10,5,5,0)'], [1, 'rgba(10,5,5,0.55)']]); ctx.fillRect(0, 0, W, H); ctx.restore();
        const gl = 0.2 + 0.5 * fade(lt, le - 0.3, le + 1.2); linga(700, 1420, 1.35, { glow: gl, t }); K.halo(700, 1050, 520, 0.5 * gl, t);
        const h = eo(seg(lt, wr - 0.2, wr + 0.9)); boy(470, 1420, 1.6, { pose: 'hug', dir: 1, reach: [lerp(40, 112, h), lerp(-250, -212, h)], eyes: 'closed' }); K.leaves(t, { n: 8, seed: 4 }); } });
    cue(st + wr, 'pop', { gain: 0.5 }); cue(st + le, 'sparkle', { dur: 1.2, gain: 0.5 }); }

  // 8 · the noose flies and closes around the boy and the linga
  { const st = cut(7), th = Wd('threw', 7) - st, fe = Wd('fell', 7) - st;
    add({ id: 'M08', at: st, cam: [600, 900], zoom: 0.08, note: 'Yama (dark, top left) hurls a rope; it loops over the boy and the linga together and tightens',
      draw(lt, d, t) { K.scene({ t, mood: 'storm', lamps: false }); linga(640, 1330, 0.95, { glow: 0.3, t });
        const p1 = eo(seg(lt, th - 0.1, th + 0.9)), p2 = eo(seg(lt, fe - 0.1, fe + 0.6)), cx = 580, cy = 1090, rx = lerp(270, 190, p2), ry = lerp(80, 56, p2);
        ctx.save(); ctx.globalAlpha = 0.85; K.silhouette('#140E0E', () => yama(170, 600, 0.55, { dir: 1, t })); ctx.restore();
        const P0 = [215, 290], P1 = [cx - rx, cy], Cc = [250, 760]; const pts = []; for (let i = 0; i <= 30; i++) { const u = (i / 30) * p1; pts.push([(1 - u) * (1 - u) * P0[0] + 2 * u * (1 - u) * Cc[0] + u * u * P1[0], (1 - u) * (1 - u) * P0[1] + 2 * u * (1 - u) * Cc[1] + u * u * P1[1]]); }
        if (p1 > 0.02) ropeStroke(pts); const la = seg(p1, 0.8, 1); loopHalf(cx, cy, rx, ry, false, la);
        boy(483, 1330, 0.95, { pose: 'hug', dir: 1, reach: [118, -205], eyes: 'closed' }); loopHalf(cx, cy, rx, ry, true, la);
        const fl = Math.max(0, 1 - Math.abs(lt - fe) * 5); if (fl > 0) { ctx.save(); ctx.fillStyle = `rgba(255,70,40,${0.25 * fl})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } K.leaves(t, { n: 10, seed: 10 }); } });
    cue(st + th, 'whoosh', { gain: 0.8 }); cue(st + fe, 'thud', { gain: 0.8 }); }

  // 9 · the linga splits; Shiva steps out in fury; Yama is thrown back
  { const st = cut(8), sp = Wd('split', 8) - st, sh = Wd('Shiva', 8) - st, ki = Wd('kicked', 8) - st;
    add({ id: 'M09', at: st, cam: [540, 900], zoom: 0.07, note: 'a blinding light; the stone parts; Shiva rises from it with a huge halo; Yama is hurled away; the boy kneels, safe',
      draw(lt, d, t) { K.scene({ t, mood: 'storm', lamps: false }); const sA = eo(seg(lt, sp - 0.1, sp + 0.7));
        K.halo(540, 950, 1000, 0.9 * sA, t); K.rays(540, 900, t, 0.3 * sA, 9, 1800, 2.2); linga(540, 1330, 0.95, { split: sA, glow: sA, t });
        const sv = eo(seg(lt, sh - 0.2, sh + 1.0)); ctx.save(); ctx.globalAlpha = sv; K.shiva({ x: 540, y: 1330 + (1 - sv) * 110, s: 0.7 + 0.25 * sv, pose: K.POSE.open, glow: 0.9, bob: Math.sin(t * 1.4) * 3 }); ctx.restore();
        boy(215, 1345, 1.0, { pose: 'kneel', dir: 1, eyes: 'closed', glow: 0.6 });
        const kp = eio(seg(lt, ki - 0.05, ki + 0.95)); yama(lerp(860, 1560, kp), lerp(1330, 380, kp), 0.7, { dir: -1, t, rot: kp * 1.3 }); K.leaves(t, { n: 14, seed: 11 }); } });
    cue(st + sp, 'thud', { gain: 0.9 }); cue(st + sp, 'sparkle', { dur: 1.4, gain: 0.8 }); cue(st + ki, 'whoosh', { gain: 0.8 }); cue(st + ki + 0.25, 'thud', { gain: 0.6 }); }

  // 10 · the gods beg; Yama lives again; the boy stays sixteen
  { const st = cut(9), go = Wd('gods', 9) - st, ba = Wd('back', 9) - st, si = Wd('sixteen', 9) - st;
    add({ id: 'M10', at: st, cam: [540, 880], zoom: 0.08, note: 'gold heaven; Brahma on his swan, Vishnu on Garuda and Indra on Airavata bow to Shiva; Yama is raised up; the boy glows; tag SIXTEEN FOREVER',
      draw(lt, d, t) { K.heaven({ t, mood: 'gold', y: 1300 }); K.halo(540, 840, 640, 0.7, t); K.shiva({ x: 540, y: 1330, s: 0.78, pose: K.POSE.bless, glow: 0.5, bob: Math.sin(t * 1.2) * 3 });
        const g = fade(lt, go - 0.2, go + 0.8); ctx.save(); ctx.globalAlpha = g; K.hamsa({ x: 190, y: 560 - (1 - g) * 40, s: 0.38, t }); K.garuda({ x: 900, y: 540 - (1 - g) * 40, s: 0.36, t, flap: 0.1, glow: 0.7 }); K.elephant({ x: 120, y: 1330, s: 0.38, dir: 1, walk: 0 }); ctx.restore();
        const u = eo(seg(lt, ba - 0.1, ba + 1.1)); ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * u; K.halo(870, 1150, 300 * u, 0.7 * u, t); yama(870, 1345, 0.5, { dir: -1, t, rot: -(1 - u) * 0.9 }); ctx.restore();
        const s16 = fade(lt, si - 0.2, si + 0.8); boy(380, 1345, 0.85, { pose: 'kneel', dir: 1, eyes: 'closed', glow: 0.5 + 0.5 * s16 }); K.tag('SIXTEEN FOREVER', 540, 170, s16, 32); K.leaves(t, { seed: 12 }); } });
    cue(st + go, 'sparkle', { dur: 1.2, gain: 0.5 }); cue(st + ba, 'whoosh', { gain: 0.5 }); cue(st + si, 'sparkle', { dur: 1.2, gain: 0.7 }); }

  // 11 · FINALE: night Kailash, Shiva and the boy together, lamps rise
  { const st = cut(10), he = Wd('held', 10) - st, fo = Wd('Follow', 10) - st;
    add({ id: 'M11', at: st, cam: [540, 960], zoom: 0.1, note: 'night; Shiva with the boy standing close beside him, a shared glow; tag KALANTAKA, ENDER OF DEATH; lamps rise',
      draw(lt, d, t) { K.scene({ t, mood: 'night', lamps: true }); K.halo(560, 820, 720, 0.55, t); K.rays(540, 340, t, 0.14, 7, 1600, 1.1); K.shiva({ x: 500, y: 1330, s: 0.95, pose: K.POSE.bless, glow: 0.5, bob: Math.sin(t * 1.1) * 3 });
        boy(800, 1345, 1.05, { pose: 'stand', glow: 0.6, eyes: 'open' }); K.tag('KALANTAKA, ENDER OF DEATH', 540, 190, fade(lt, he - 0.3, he + 0.6), 28);
        const la = fade(lt, fo - 0.2, fo + 1.2); ctx.save(); ctx.globalAlpha = la; [[1376, 1.2, 16], [1436, 1.6, 12], [1510, 2.1, 9]].forEach(([yy, sc, n], r) => K.diyas(yy, t + r, { n, x0: -10 + r * 20, x1: 1090 - r * 20, s: sc })); ctx.restore(); K.leaves(t, { n: 36, seed: 8 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + he, 'sparkle', { dur: 1.4, gain: 0.6 }); cue(st + fo, 'sparkle', { dur: 1.6, gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
