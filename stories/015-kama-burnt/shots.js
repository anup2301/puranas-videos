// KAMA BURNT BY SHIVA'S THIRD EYE (Shiva Purana, Rudra Samhita). Purana Glow. 11 shots. No music.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, circle, ell, line, poly, rgrad, fillRim, rim } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const TAU = Math.PI * 2;
const F = (c) => (K.S.sil ? K.S.sil : c);
const glow = (x, y, r, a, col = '255,226,160') => { ctx.save(); ctx.fillStyle = rgrad(x, y, 0, r, [[0, `rgba(${col},${a})`], [1, `rgba(${col},0)`]]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); };
const limb = (x1, y1, x2, y2, w, col) => { line([[x1, y1], [x2, y2]], 'rgba(246,226,170,0.35)', w + 5); line([[x1, y1], [x2, y2]], F(col), w); };
const flash = (a, col = '255,248,220') => { ctx.save(); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); };

function flowerBow(bx, by, s, drawn = 0) {
  ctx.save(); ctx.translate(bx, by); ctx.scale(s, s); ctx.rotate(-0.18);
  ctx.beginPath(); ctx.arc(0, 0, 90, -1.35, 1.35);
  ctx.strokeStyle = F('#4A7020'); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.stroke();
  if (!K.S.sil) [[-1.1, '#FF7A9A'], [-0.55, '#FFB347'], [0, '#FF6B8A'], [0.55, '#FFD166'], [1.1, '#FF7A9A']].forEach(([a, c]) => circle(Math.cos(a) * 90, Math.sin(a) * 90, 8, c));
  const s1x = Math.cos(-1.35) * 90, s1y = Math.sin(-1.35) * 90, s2x = Math.cos(1.35) * 90, s2y = Math.sin(1.35) * 90;
  const mx = s1x + drawn * 44, my = (s1y + s2y) / 2;
  ctx.beginPath(); ctx.moveTo(s1x, s1y); ctx.lineTo(mx, my); ctx.lineTo(s2x, s2y);
  ctx.strokeStyle = F('#C8A050'); ctx.lineWidth = 4; ctx.stroke();
  if (drawn > 0.5) {
    line([[mx, my], [s1x - 90, my]], F('#8B5020'), 6);
    if (!K.S.sil) circle(s1x - 90, my, 10, '#FF6B8A');
  }
  ctx.restore();
}

function kama(x, y, s = 1, { dir = 1, pose = 'walk', glow: g = 0, t = 0, bowDrawn = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  if (g > 0) glow(0, -180, 300, 0.6 * g, '255,220,120');
  const sk = '#E8D2A0', shade = '#C4A87E';
  const sway = pose === 'walk' ? Math.sin(t * 3.8) * 10 : 0;
  ctx.fillStyle = F('#D09850');
  ctx.beginPath(); ctx.moveTo(-40, -130); ctx.lineTo(40, -130); ctx.lineTo(50, 0); ctx.lineTo(-50, 0); ctx.closePath(); ctx.fill();
  if (pose === 'walk') { ctx.fillStyle = F(shade); ctx.fillRect(-18 + sway * 0.5, -130, 20, 130); ctx.fillRect(10 - sway * 0.5, -130, 20, 130); }
  ctx.translate(0, pose === 'walk' ? Math.abs(sway) * 0.3 : 0);
  ctx.beginPath(); ctx.moveTo(-32, -270); ctx.quadraticCurveTo(0, -282, 32, -270); ctx.lineTo(26, -132); ctx.lineTo(-26, -132); ctx.closePath(); fillRim(F(sk), 0.5, 2.5);
  ctx.fillStyle = F('#E8A040'); ctx.fillRect(-30, -145, 60, 16);
  if (!K.S.sil) for (let i = 0; i < 7; i++) { const ang = (i / 6) * Math.PI * 0.7 - 0.35; circle(Math.cos(ang) * 26 - 1, -258 + Math.sin(ang) * 8 + i * 10 - 30, 6, ['#FF7A9A', '#FFD166', '#FF6B8A'][i % 3]); }
  limb(-28, -264, -55, -210, 18, sk); limb(-55, -210, -58, -165, 16, sk);
  if (pose === 'aim') { limb(28, -264, 68, -212, 18, sk); limb(68, -212, 82, -192, 16, sk); circle(82, -186, 10, F(sk)); }
  else { limb(28, -264, 54, -208, 18, sk); limb(54, -208, 50, -156, 16, sk); circle(50, -150, 10, F(sk)); }
  flowerBow(-58, -165, 1, pose === 'aim' ? bowDrawn : 0);
  ell(0, -308, 32, 36, F(sk)); rim(0.4, 2);
  ctx.fillStyle = F('#1A0F08'); ctx.beginPath(); ctx.ellipse(0, -316, 34, 27, 0, Math.PI, TAU); ctx.fill();
  if (!K.S.sil) [[-0.9, '#FF7A9A'], [-0.45, '#FFB347'], [0, '#FF6B8A'], [0.45, '#FFD166'], [0.9, '#FF7A9A']].forEach(([a, c]) => circle(Math.cos(a) * 32, -316 + Math.sin(a) * 24 - 5, 8, c));
  if (!K.S.sil) [-1, 1].forEach(sd => { ell(sd * 11, -310, 5, 6, '#F6EFDD'); circle(sd * 11 + 1, -309, 2.5, '#1A0F08'); });
  ctx.restore();
}

function ash(x, y, w = 220) {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.ellipse(0, -18, w * 0.5, 28, 0, 0, TAU); ctx.fillStyle = F('#686460'); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -16, w * 0.35, 18, 0, 0, TAU); ctx.fillStyle = F('#4A4642'); ctx.fill();
  if (!K.S.sil) {
    ctx.save(); ctx.rotate(0.4);
    ctx.beginPath(); ctx.arc(0, -30, 72, -1.3, 1.3); ctx.strokeStyle = '#5A5450'; ctx.lineWidth = 7; ctx.stroke();
    [[-1.0], [-0.5], [0], [0.5], [1.0]].forEach(([a]) => circle(Math.cos(a) * 72, -30 + Math.sin(a) * 72, 6, '#6A5A56'));
    ctx.restore();
  }
  ctx.restore();
}

function rati(x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sk = '#C8A87A', cloth = '#8B2240';
  ctx.fillStyle = F(cloth); ctx.beginPath(); ctx.ellipse(0, -60, 54, 48, 0.3, 0, TAU); ctx.fill();
  limb(28, -58, 90, -26, 18, sk); limb(90, -26, 130, -10, 16, sk); circle(130, -6, 10, F(sk));
  limb(-28, -58, -60, -24, 18, sk); limb(-60, -24, -80, -8, 16, sk); circle(-80, -4, 10, F(sk));
  ell(60, -18, 28, 24, F(sk)); rim(0.3, 2);
  ctx.fillStyle = F('#1A0F08'); ctx.beginPath(); ctx.ellipse(60, -22, 30, 22, -0.4, 0, Math.PI); ctx.fill();
  if (!K.S.sil) { circle(42, -38, 12, '#1A0F08'); circle(78, -34, 10, '#1A0F08'); circle(60, -44, 10, '#1A0F08'); }
  ctx.fillStyle = F('#6B1830'); ctx.beginPath(); ctx.moveTo(-28, -68); ctx.quadraticCurveTo(-80, -30, -120, 10); ctx.lineTo(-100, 15); ctx.quadraticCurveTo(-60, -20, -20, -56); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const fade = (lt, a, b) => eo(seg(lt, a, b));

  { const st = cut(0), gd = Wd('god', 0) - st, bk = Wd('back', 0) - st;
    add({ id: 'K01', at: st, cam: [600, 1000], zoom: 0.08, note: 'dark forest; Kama walks left toward Shiva silhouette on distant peak; tag HE KNEW HE WOULD NOT COME BACK',
      draw(lt, d, t) {
        K.scene({ t, mood: 'dusk', lamps: false });
        ctx.save(); ctx.globalAlpha = 0.35; for (let i = 0; i < 7; i++) { const tx = rnd(i + 20) * 1080, th = 320 + rnd(i + 21) * 400, tw = 50 + rnd(i + 22) * 60; ctx.fillStyle = '#1A1210'; ctx.fillRect(tx, 1360 - th, tw, th); } ctx.restore();
        ctx.save(); ctx.globalAlpha = 0.55; K.silhouette('#2A1E16', () => K.shiva({ x: 820, y: 870, s: 0.26, pose: K.POSE.meditate, glow: 0 })); ctx.restore();
        const e = fade(lt, gd - 0.3, gd + 0.9); kama(lerp(-80, 290, e), 1360, 1.5, { dir: -1, pose: 'walk', t, glow: 0.3 * e });
        K.tag('HE KNEW HE WOULD NOT COME BACK', 540, 180, fade(lt, bk - 0.3, bk + 0.7), 26);
        K.leaves(t, { n: 8, seed: 2 });
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + gd, 'pop', { gain: 0.3 }); }

  { const st = cut(1), sa = Wd('Sati', 1) - st, ta = Wd('Taraka', 1) - st;
    add({ id: 'K02', at: st, cam: [540, 1000], zoom: 0.09, note: 'Kailash night; Shiva still as stone; cold sky; at Taraka a blood-red storm appears',
      draw(lt, d, t) {
        K.scene({ t, mood: 'night', lamps: false });
        ctx.fillStyle = '#181214'; ctx.fillRect(0, 1300, W, H - 1300);
        ctx.save(); ctx.globalAlpha = 0.9; K.shiva({ x: 540, y: 1360, s: 0.95, pose: K.POSE.meditate, glow: 0, bob: 0 }); ctx.restore();
        const pa = fade(lt, sa - 0.2, sa + 0.6);
        ctx.save(); ctx.globalAlpha = 0.18 * pa; ell(820, 1200, 90, 160, '#D9C8A8'); ctx.restore();
        const ta2 = fade(lt, ta - 0.1, ta + 1.0);
        ctx.save(); ctx.fillStyle = `rgba(100,10,10,${0.28 * ta2})`; ctx.fillRect(0, 0, W, H); ctx.restore();
        ctx.save(); ctx.globalAlpha = ta2; K.asura({ x: 900, y: 450, s: 0.5, kind: 'dark', dance: t }); ctx.restore();
        K.leaves(t, { n: 4, seed: 7 });
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + ta, 'thud', { gain: 0.6 }); }

  { const st = cut(2), wk = Wd('wake', 2) - st;
    add({ id: 'K03', at: st, cam: [540, 980], zoom: 0.11, note: 'extreme stillness; Shiva close, no glow; word WAKE appears',
      draw(lt, d, t) {
        K.scene({ t, mood: 'night', lamps: false, mountain: false }); ctx.fillStyle = '#0E0A0C'; ctx.fillRect(0, 0, W, H);
        K.shiva({ x: 540, y: 1360, s: 1.1, pose: K.POSE.meditate, glow: 0, bob: 0 });
        const wa = fade(lt, wk - 0.2, wk + 0.6);
        ctx.save(); ctx.globalAlpha = wa; ctx.font = `900 ${170}px Cinzel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = `rgba(246,215,120,${wa})`; ctx.shadowColor = 'rgba(255,180,80,0.8)'; ctx.shadowBlur = 40; ctx.fillText('WAKE', 540, 440); ctx.restore();
      } });
    cue(st + wk, 'tock', { gain: 0.7 }); }

  { const st = cut(3), ka = Wd('Kama', 3) - st, or = Wd('order', 3) - st;
    add({ id: 'K04', at: st, cam: [540, 1000], zoom: 0.08, note: 'dawn; Brahma/Vishnu small left; Kama large right, flower bow visible, eyes on the forest',
      draw(lt, d, t) {
        K.scene({ t, mood: 'dawn', lamps: false });
        ctx.save(); ctx.globalAlpha = 0.7 * fade(lt, 0.1, 0.9); K.shiva({ x: 150, y: 1360, s: 0.44, pose: K.POSE.bless, glow: 0 }); ctx.restore();
        ctx.save(); ctx.globalAlpha = 0.7 * fade(lt, 0.1, 0.9); K.shiva({ x: 300, y: 1360, s: 0.44, pose: K.POSE.open, glow: 0 }); ctx.restore();
        const ka2 = fade(lt, ka - 0.2, ka + 0.9);
        ctx.save(); ctx.globalAlpha = ka2; kama(760, 1360, 1.3, { dir: -1, pose: 'walk', t, glow: 0.1 }); ctx.restore();
        glow(760, 1200, 180 * fade(lt, or - 0.1, or + 0.7), 0.5 * fade(lt, or - 0.1, or + 0.7), '255,200,120');
        K.leaves(t, { seed: 5 });
      } });
    cue(st + ka, 'pop', { gain: 0.4 }); cue(st + or, 'whoosh', { gain: 0.4 }); }

  { const st = cut(4), cr = Wd('crept', 4) - st, re = Wd('released', 4) - st;
    add({ id: 'K05', at: st, cam: [520, 1050], zoom: 0.1, note: 'dark forest; Kama behind a tree, bow drawn, aiming at distant Shiva in a shaft of light',
      draw(lt, d, t) {
        K.scene({ t, mood: 'night', lamps: false });
        for (let i = 0; i < 5; i++) { ctx.fillStyle = F('#141010'); ctx.fillRect(60 + rnd(i) * 900, 500, 46 + rnd(i + 1) * 30, 900); }
        ctx.save(); ctx.fillStyle = rgrad(820, 800, 0, 420, [[0, 'rgba(246,220,160,0.22)'], [1, 'rgba(246,220,160,0)']]); ctx.fillRect(600, 400, 500, 1000); ctx.restore();
        ctx.save(); ctx.globalAlpha = 0.5; K.silhouette('#2A1E14', () => K.shiva({ x: 820, y: 1360, s: 0.52, pose: K.POSE.meditate, glow: 0, bob: 0 })); ctx.restore();
        const cr2 = eo(seg(lt, cr - 0.1, cr + 0.9)); const bd = eo(seg(lt, cr + 0.3, re));
        ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * cr2;
        kama(380, 1360, 1.4, { dir: -1, pose: 'aim', t, bowDrawn: bd });
        ctx.fillStyle = F('#1A0E0A'); ctx.fillRect(170, 600, 68, 800); ctx.restore();
        const tg = eo(seg(lt, re - 0.5, re)); glow(320, 1150, 100 * tg, 0.6 * tg, '255,200,120');
        K.leaves(t, { n: 6, seed: 3 });
      } });
    cue(st + cr, 'slide', { gain: 0.4, dur: 0.8 }); cue(st + re, 'whoosh', { gain: 0.9 }); }

  { const st = cut(5), fe = Wd('felt', 5) - st;
    add({ id: 'K06', at: st, cam: [540, 820], zoom: 0.12, note: 'extreme quiet; Shiva fills the frame, eyes closed; leaves freeze mid-fall',
      draw(lt, d, t) {
        K.scene({ t, mood: 'night', lamps: false, mountain: false }); ctx.fillStyle = '#0A0608'; ctx.fillRect(0, 0, W, H);
        K.shiva({ x: 540, y: 1360, s: 1.4, pose: K.POSE.meditate, glow: 0, bob: 0 });
        const freeze = eo(seg(lt, fe - 0.1, fe + 0.4));
        const fT = freeze > 0.8 ? T * (1 - freeze) + fe * freeze : T;
        for (let i = 0; i < 10; i++) {
          const lx = 150 + rnd(i) * 780, lBase = ((fT * 80 + rnd(i + 2) * 1400) % 1400) + 200;
          const ly = freeze > 0.8 ? 200 + rnd(i + 3) * 900 : lBase;
          circle(lx, ly, 9, '#8B6020');
        }
        const vib = Math.sin(t * 60) * 2 * Math.max(0, 1 - (lt - fe) * 4);
        ctx.save(); ctx.translate(vib, 0); K.halo(540, 940, 480, 0.08 * fade(lt, fe, fe + 0.5), t); ctx.restore();
      } });
    cue(st + fe, 'tock', { gain: 1.0 }); }

  { const st = cut(6), op = Wd('opened', 6) - st;
    add({ id: 'K07', at: st, cam: [540, 820], zoom: 0.1, note: 'Shiva with the third eye erupting between his brows; fire; K.rays()',
      draw(lt, d, t) {
        K.scene({ t, mood: 'night', lamps: false }); ctx.fillStyle = '#080408'; ctx.fillRect(0, 0, W, H);
        const ey = eo(seg(lt, op - 0.1, op + 0.6));
        K.shiva({ x: 540, y: 1360, s: 1.1, pose: K.POSE.meditate, glow: ey * 0.4, bob: 0 });
        if (ey > 0.05) {
          K.rays(540, 820, t, 0.7 * ey, 10, 2200, 2.5);
          glow(540, 820, 900 * ey, 0.85 * ey, '255,160,20');
          glow(540, 820, 300 * ey, ey, '255,230,100');
          ctx.save(); ctx.translate(540, 820);
          const ew = 18 * ey, eh = 60 * ey;
          ctx.beginPath(); ctx.ellipse(0, 0, ew, eh, 0, 0, TAU);
          const eg = ctx.createRadialGradient(0, 0, 0, 0, 0, eh); eg.addColorStop(0, '#FFFFFF'); eg.addColorStop(0.3, '#FFE060'); eg.addColorStop(0.7, '#FF6000'); eg.addColorStop(1, 'rgba(255,60,0,0)');
          ctx.fillStyle = eg; ctx.fill();
          ctx.restore();
        }
        flash(0.6 * eo(seg(lt, op + 0.3, op + 0.9)), '255,240,180');
      } });
    cue(st + op, 'thud', { gain: 1.0 }); cue(st + op + 0.1, 'sparkle', { dur: 1.5, gain: 0.9 }); }

  { const st = cut(7), fi = Wd('Fire', 7) - st;
    add({ id: 'K08', at: st, cam: [540, 980], zoom: 0.08, note: 'blinding fire wall; Kama silhouette for half a second then ash and smoke',
      draw(lt, d, t) {
        K.scene({ t, mood: 'night', lamps: false });
        const fb = eo(seg(lt, fi - 0.05, fi + 0.3));
        const fd = eo(seg(lt, fi + 0.4, fi + 1.2));
        if (lt < fi + 0.25) { ctx.save(); ctx.globalAlpha = Math.max(0, 1 - lt * 8); K.silhouette('#FF8020', () => kama(540, 1360, 1.3, { dir: -1, pose: 'aim', t, bowDrawn: 1 })); ctx.restore(); }
        ctx.save(); ctx.globalAlpha = fb;
        const fg = ctx.createRadialGradient(540, 980, 0, 540, 980, 820); fg.addColorStop(0, '#FFFFFF'); fg.addColorStop(0.2, '#FFEC60'); fg.addColorStop(0.5, '#FF8020'); fg.addColorStop(1, 'rgba(255,40,0,0)'); ctx.fillStyle = fg; ctx.fillRect(0, 0, W, H); ctx.restore();
        ctx.save(); ctx.globalAlpha = fd; for (let i = 0; i < 20; i++) { const sx = 300 + rnd(i) * 480, sy = 1300 - rnd(i + 1) * 800, sr = 30 + rnd(i + 2) * 80; ctx.fillStyle = `rgba(80,70,65,${0.3 * rnd(i + 3)})`; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, TAU); ctx.fill(); } ctx.restore();
        flash(fb * (1 - fd * 0.5), '255,240,160');
      } });
    cue(st + fi, 'thud', { gain: 1.0 }); cue(st + fi + 0.08, 'whoosh', { gain: 0.7 }); }

  { const st = cut(8), as = Wd('ash', 8) - st;
    add({ id: 'K09', at: st, cam: [540, 1200], zoom: 0.07, note: 'dark and still; just an ash pile with a fallen flower bow; no glow',
      draw(lt, d, t) {
        K.scene({ t, mood: 'night', lamps: false });
        ctx.fillStyle = '#0C090B'; ctx.fillRect(0, 1200, W, 300);
        const sm = Math.max(0, 1 - lt * 0.6); for (let i = 0; i < 12; i++) { const sx = 220 + rnd(i) * 660, sy = 1100 - rnd(i + 1) * 350 - sm * 100; ctx.save(); ctx.globalAlpha = sm * rnd(i + 2) * 0.4; ctx.fillStyle = '#5A5050'; ctx.beginPath(); ctx.arc(sx, sy, 40 + rnd(i + 3) * 50, 0, TAU); ctx.fill(); ctx.restore(); }
        ash(540, 1360, 300 * fade(lt, as - 0.2, as + 1.0));
        K.leaves(t, { n: 3, seed: 9 });
      } });
    cue(st, 'tock', { gain: 0.4 }); }

  { const st = cut(9), ra = Wd('Rati', 9) - st, mv = Wd('move', 9) - st;
    add({ id: 'K10', at: st, cam: [540, 1180], zoom: 0.08, note: 'dark; Rati slumped over the ash pile; cold light; no glow',
      draw(lt, d, t) {
        K.scene({ t, mood: 'night', lamps: false }); ctx.fillStyle = '#0A0608'; ctx.fillRect(0, 0, W, H);
        ash(560, 1360, 220);
        const ra2 = eo(seg(lt, ra - 0.1, ra + 1.0));
        ctx.save(); ctx.globalAlpha = ra2; rati(560, 1310, 1.4, t); ctx.restore();
        K.leaves(t, { n: 4, seed: 11 });
      } });
    cue(st + ra, 'slide', { gain: 0.3, dur: 1.2 }); cue(st + mv, 'tock', { gain: 0.5 }); }

  { const st = cut(10), pa = Wd('Parvati', 10) - st, wo = Wd('work', 10) - st, fo = Wd('Follow', 10) - st;
    add({ id: 'K11', at: st, cam: [540, 940], zoom: 0.08, note: 'gold dawn; Shiva eyes open; Parvati stands across from him, calm; tag LOVE THAT OUTLASTS DEATH',
      draw(lt, d, t) {
        K.scene({ t, mood: 'dawn', lamps: true }); K.halo(540, 860, 820, 0.65, t); K.rays(540, 450, t, 0.14, 8, 1800, 1.3);
        K.shiva({ x: 350, y: 1360, s: 0.95, pose: K.POSE.open, glow: 0.6, bob: Math.sin(t * 1.1) * 3 });
        const pe = eo(seg(lt, pa - 0.1, pa + 1.0));
        ctx.save(); ctx.globalAlpha = pe;
        ctx.fillStyle = F('#E8C8A0'); ctx.fillRect(760, 1240, 24, 120); ctx.fillRect(790, 1240, 24, 120);
        ctx.beginPath(); ctx.moveTo(740, 1250); ctx.quadraticCurveTo(790, 1265, 840, 1250); ctx.lineTo(835, 1360); ctx.lineTo(745, 1360); ctx.closePath(); fillRim(F('#A02860'), 0.5, 2.5);
        ctx.fillStyle = F('#E8C8A0'); ctx.fillRect(750, 1230, 80, 28);
        ell(790, 1198, 32, 36, F('#E8C8A0')); rim(0.4, 2);
        ctx.fillStyle = F('#1A0E0A'); ctx.beginPath(); ctx.ellipse(790, 1205, 34, 26, 0, Math.PI, TAU); ctx.fill();
        K.halo(790, 1180, 180, 0.6, t);
        ctx.restore();
        const tg = fade(lt, wo - 0.3, wo + 0.6); K.tag('LOVE THAT OUTLASTS DEATH', 540, 190, tg, 29);
        ctx.save(); ctx.globalAlpha = fade(lt, fo - 0.1, fo + 1.2);
        [[1380, 1.2, 14], [1440, 1.5, 10]].forEach(([yy, sc, n], r) => K.diyas(yy, t + r, { n, x0: 60 + r * 30, x1: 1020 - r * 30, s: sc }));
        ctx.restore(); K.leaves(t, { n: 20, seed: 4 });
      } });
    cue(st + pa, 'sparkle', { dur: 1.2, gain: 0.6 }); cue(st + wo, 'sparkle', { dur: 1.4, gain: 0.7 }); }

  return { shots: S, cues: CUES };
}