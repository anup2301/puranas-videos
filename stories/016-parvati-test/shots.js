// PARVATI'S TEST (Shiva Purana, Rudra Samhita, Parvati Khanda). Purana Glow. One line = one shot. Cut = L(i) - 0.15. No music.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, circle, ell, line, poly, rgrad, fillRim, rim } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const TAU = Math.PI * 2;
const F = (c) => (K.S.sil ? K.S.sil : c);
const glow = (x, y, r, a, col = '255,226,160') => { ctx.save(); ctx.fillStyle = rgrad(x, y, 0, r, [[0, `rgba(${col},${a})`], [1, `rgba(${col},0)`]]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); };
const limb = (x1, y1, x2, y2, w, col) => { line([[x1, y1], [x2, y2]], 'rgba(246,226,170,0.4)', w + 5); line([[x1, y1], [x2, y2]], F(col), w); };
function bigText(txt, x, y, size, a, col = '#F6CF6B') { ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px Cinzel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(255,200,90,0.8)'; ctx.shadowBlur = 30; ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore(); }
const flash = (a, col = '255,248,220') => { ctx.save(); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); };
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
  // Dhoti
  ctx.fillStyle = F('#D09850');
  ctx.beginPath(); ctx.moveTo(-40, -130); ctx.lineTo(40, -130); ctx.lineTo(50, 0); ctx.lineTo(-50, 0); ctx.closePath(); ctx.fill();
  if (pose === 'walk') { ctx.fillStyle = F(shade); ctx.fillRect(-18 + sway * 0.5, -130, 20, 130); ctx.fillRect(10 - sway * 0.5, -130, 20, 130); }
  // Body
  ctx.translate(0, pose === 'walk' ? Math.abs(sway) * 0.3 : 0);
  ctx.beginPath(); ctx.moveTo(-32, -270); ctx.quadraticCurveTo(0, -282, 32, -270); ctx.lineTo(26, -132); ctx.lineTo(-26, -132); ctx.closePath(); fillRim(F(sk), 0.5, 2.5);
  ctx.fillStyle = F('#E8A040'); ctx.fillRect(-30, -145, 60, 16);
  if (!K.S.sil) for (let i = 0; i < 7; i++) { const ang = (i / 6) * Math.PI * 0.7 - 0.35; circle(Math.cos(ang) * 26 - 1, -258 + Math.sin(ang) * 8 + i * 10 - 30, 6, ['#FF7A9A', '#FFD166', '#FF6B8A'][i % 3]); }
  // Arms
  limb(-28, -264, -55, -210, 18, sk); limb(-55, -210, -58, -165, 16, sk);
  if (pose === 'aim') { limb(28, -264, 68, -212, 18, sk); limb(68, -212, 82, -192, 16, sk); circle(82, -186, 10, F(sk)); }
  else { limb(28, -264, 54, -208, 18, sk); limb(54, -208, 50, -156, 16, sk); circle(50, -150, 10, F(sk)); }
  // Flower bow (held in left hand area)
  flowerBow(-58, -165, 1, pose === 'aim' ? bowDrawn : 0);
  // Head
  ell(0, -308, 32, 36, F(sk)); rim(0.4, 2);
  ctx.fillStyle = F('#1A0F08'); ctx.beginPath(); ctx.ellipse(0, -316, 34, 27, 0, Math.PI, TAU); ctx.fill();
  if (!K.S.sil) [[-0.9, '#FF7A9A'], [-0.45, '#FFB347'], [0, '#FF6B8A'], [0.45, '#FFD166'], [0.9, '#FF7A9A']].forEach(([a, c]) => circle(Math.cos(a) * 32, -316 + Math.sin(a) * 24 - 5, 8, c));
  if (!K.S.sil) [-1, 1].forEach(sd => { ell(sd * 11, -310, 5, 6, '#F6EFDD'); circle(sd * 11 + 1, -309, 2.5, '#1A0F08'); });
  ctx.restore();
}

// ───────── Ash pile: a gray oval with a fallen flower bow ─────────
function ash(x, y, w = 220) {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.ellipse(0, -18, w * 0.5, 28, 0, 0, TAU); ctx.fillStyle = F('#686460'); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -16, w * 0.35, 18, 0, 0, TAU); ctx.fillStyle = F('#4A4642'); ctx.fill();
  // Fallen flower bow (gray, dead)
  if (!K.S.sil) {
    ctx.save(); ctx.rotate(0.4);
    ctx.beginPath(); ctx.arc(0, -30, 72, -1.3, 1.3); ctx.strokeStyle = '#5A5450'; ctx.lineWidth = 7; ctx.stroke();
    [[-1.0], [-0.5], [0], [0.5], [1.0]].forEach(([a]) => circle(Math.cos(a) * 72, -30 + Math.sin(a) * 72, 6, '#6A5A56'));
    ctx.restore();
  }
  ctx.restore();
}

// ───────── new helpers for 016 ─────────
function forest(t, mood = 'dawn') {
  K.scene({ t, mood, lamps: false, mountain: false });
  ctx.save();
  for (let i = 0; i < 9; i++) { const x = 40 + i * 125 + (rnd(i + 40) - 0.5) * 60, w = 40 + rnd(i + 41) * 34; ctx.fillStyle = `rgba(28,36,22,${0.5 + rnd(i + 42) * 0.25})`; ctx.fillRect(x, 340, w, 1020); circle(x + w / 2, 360, 130 + rnd(i + 43) * 60, 'rgba(40,62,30,0.5)'); }
  ctx.restore();
}
function oldman(x, y, s = 1.35, { dir = -1, eyes = 'open', glow: g = 0 } = {}) {
  boy(x, y, s, { pose: 'stand', dir, age: 'old', cloth: '#CDBA90', eyes, glow: g });
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  line([[60, 0], [54, -340]], F('#6A4A2A'), 9); ctx.beginPath(); ctx.arc(46, -340, 9, 0, TAU); ctx.strokeStyle = F('#6A4A2A'); ctx.lineWidth = 7; ctx.stroke();
  ctx.restore();
}
function parvati(x, y, s = 1.4, o = {}) { boy(x, y, s, { woman: true, cloth: '#B8432A', ...o }); }
function snake(x, y, s, t, a) {
  ctx.save(); ctx.globalAlpha *= a; const pts = []; for (let i = 0; i <= 36; i++) pts.push([x + i * 9 * s, y + Math.sin(i * 0.55 + t * 3) * 16 * s]);
  ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.strokeStyle = '#5E8F4A'; ctx.lineWidth = 15 * s; ctx.lineCap = 'round'; ctx.stroke();
  const [hx, hy] = pts[pts.length - 1]; circle(hx + 4, hy, 13 * s, '#5E8F4A'); circle(hx + 8, hy - 4, 3, '#FFF2C0'); line([[hx + 18 * s, hy], [hx + 34 * s, hy - 4]], '#D0402A', 3);
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const fade = (lt, a, b) => eo(seg(lt, a, b));

  // 1 · HOOK: Parvati doing penance in a forest; an old man walks in
  { const st = cut(0), pe = Wd('penance', 0) - st, ol = Wd('old', 0) - st, sp = Wd('stop', 0) - st;
    add({ id: 'P01', at: st, cam: [540, 1000], zoom: 0.08, note: 'forest dawn; Parvati kneels in penance with a soft halo; an old man with a staff walks in from the right; tag PARVATI',
      draw(lt, d, t) { forest(t, 'dawn'); K.halo(420, 1130, 380, 0.5, t); parvati(420, 1360, 1.45, { pose: 'kneel', dir: 1, eyes: 'closed', glow: 0.5 });
        const e = eo(seg(lt, ol - 0.3, sp + 0.2)); ctx.save(); ctx.globalAlpha = fade(lt, ol - 0.3, ol + 0.5); oldman(lerp(1180, 800, e), 1360, 1.35, { dir: -1 }); ctx.restore();
        K.tag('PARVATI', 540, 170, fade(lt, 0.2, 0.9), 34); K.leaves(t, { n: 10, seed: 2 }); } });
    cue(st + ol, 'pop', { gain: 0.4 }); cue(st + sp, 'tock', { gain: 0.5 }); }

  // 2 · she wants Shiva, but Shiva has shut himself away since Sati died
  { const st = cut(1), ma = Wd('marry', 1) - st, sa = Wd('Sati', 1) - st, sh = Wd('shut', 1) - st;
    add({ id: 'P02', at: st, cam: [540, 960], zoom: 0.08, note: 'mountain dusk; Shiva meditating high up; Parvati small below, looking up; a dark ring closes around Shiva at shut; tag SHE WANTED SHIVA',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', lamps: false }); K.shiva({ x: 700, y: 900, s: 0.5, pose: K.POSE.meditate, glow: 0.2, bob: 0 });
        const ri = fade(lt, sh - 0.2, sh + 0.9); ctx.save(); ctx.globalAlpha = ri * 0.85; ctx.strokeStyle = '#1A1412'; ctx.lineWidth = 26; ctx.beginPath(); ctx.ellipse(700, 740, 230 - 50 * ri, 300 - 60 * ri, 0, 0, TAU); ctx.stroke(); ctx.restore();
        parvati(260, 1360, 1.3, { pose: 'stand', dir: 1, glow: 0.3 });
        K.tag('SHE WANTED SHIVA', 540, 170, fade(lt, ma - 0.1, ma + 0.7), 30); K.leaves(t, { n: 8, seed: 5 }); } });
    cue(st + ma, 'pop', { gain: 0.4 }); cue(st + sh, 'thud', { gain: 0.6 }); }

  // 3 · Kama burned; so Parvati chooses penance
  { const st = cut(2), ar = Wd('arrow', 2) - st, as = Wd('ash', 2) - st, pn = Wd('penance', 2) - st;
    add({ id: 'P03', at: st, cam: [540, 1000], zoom: 0.08, note: 'Kama aims at Shiva (right); flash; only ash and a fallen bow remain; Parvati kneels in the middle: penance',
      draw(lt, d, t) { K.scene({ t, mood: 'night', lamps: false }); K.shiva({ x: 840, y: 1360, s: 0.7, pose: K.POSE.meditate, glow: 0, bob: 0 });
        if (lt < as) kama(250, 1360, 1.2, { dir: -1, pose: 'aim', t, bowDrawn: eo(seg(lt, ar - 0.8, ar)) }); else ash(250, 1360, 240);
        const fl = Math.max(0, 1 - Math.abs(lt - as) * 5); if (fl > 0) flash(0.55 * fl, '255,190,100');
        const pp = fade(lt, pn - 0.2, pn + 0.9); ctx.save(); ctx.globalAlpha = pp; K.halo(540, 1170, 330, 0.5, t); parvati(540, 1360, 1.3, { pose: 'kneel', dir: 1, eyes: 'closed', glow: 0.4 }); ctx.restore(); K.leaves(t, { n: 6, seed: 7 }); } });
    cue(st + ar, 'whoosh', { gain: 0.6 }); cue(st + as, 'thud', { gain: 0.8 }); cue(st + pn, 'sparkle', { dur: 1.0, gain: 0.4 }); }

  // 4 · fruit, then leaves, then nothing (time passes)
  { const st = cut(3), fr = Wd('fruit', 3) - st, lv = Wd('leaves', 3) - st, no = Wd('nothing', 3) - st;
    add({ id: 'P04', at: st, cam: [540, 1020], zoom: 0.08, note: 'time-lapse dawn to dusk; Parvati kneels; fruit at her knees, then leaves, then bare ground; labels FRUIT, LEAVES, NOTHING; her light grows',
      draw(lt, d, t) { forest(t, 'dawn'); ctx.save(); ctx.globalAlpha = eio(seg(lt, 0.2, d)); forest(t, 'dusk'); ctx.restore();
        K.halo(540, 1150, 300 + 220 * fade(lt, no - 0.1, no + 1.2), 0.45 + 0.4 * fade(lt, no - 0.1, no + 1.2), t); parvati(540, 1360, 1.5, { pose: 'kneel', dir: 1, eyes: 'closed', glow: 0.3 + 0.5 * fade(lt, no - 0.1, no + 1.2) });
        const fa = fade(lt, fr - 0.1, fr + 0.5) * (1 - fade(lt, lv - 0.1, lv + 0.4)); ctx.save(); ctx.globalAlpha = fa; for (let i = 0; i < 7; i++) circle(430 + i * 36, 1390 + (i % 2) * 12, 17, i % 2 ? '#E0502A' : '#E8A030'); ctx.restore();
        const la = fade(lt, lv - 0.1, lv + 0.5) * (1 - fade(lt, no - 0.1, no + 0.4)); ctx.save(); ctx.globalAlpha = la; for (let i = 0; i < 8; i++) { ctx.fillStyle = '#4E8A3A'; ctx.beginPath(); ctx.ellipse(420 + i * 34, 1392 + (i % 2) * 10, 20, 9, (i % 3) - 1, 0, TAU); ctx.fill(); } ctx.restore();
        bigText(lt < lv - 0.1 ? 'FRUIT' : (lt < no - 0.1 ? 'LEAVES' : 'NOTHING'), 540, 520, 78, 0.9, '#F6D78A'); K.leaves(t, { n: 6, seed: 9 }); } });
    cue(st + fr, 'pop', { gain: 0.4 }); cue(st + lv, 'pop', { gain: 0.4 }); cue(st + no, 'tock', { gain: 0.7 }); }

  // 5 · Shiva turns into an old Brahmin to test her
  { const st = cut(4), te = Wd('test', 4) - st, br = Wd('Brahmin', 4) - st, wa = Wd('walked', 4) - st;
    add({ id: 'P05', at: st, cam: [540, 1000], zoom: 0.09, note: 'Shiva stands glowing; he dissolves in light and an old Brahmin with a staff takes his place and walks into the forest; tag SHIVA, IN DISGUISE',
      draw(lt, d, t) { forest(t, 'dusk'); const sw = eo(seg(lt, br - 0.2, br + 0.9)); glow(540, 1050, 520 * (0.4 + Math.sin(sw * Math.PI)), 0.8 * Math.sin(sw * Math.PI), '255,230,170');
        ctx.save(); ctx.globalAlpha = (1 - sw) * fade(lt, 0, 0.6); K.shiva({ x: 400, y: 1360, s: 0.85, pose: K.POSE.bless, glow: 0.5, bob: Math.sin(t * 1.2) * 3 }); ctx.restore();
        ctx.save(); ctx.globalAlpha = sw; oldman(lerp(400, 780, eo(seg(lt, wa - 0.2, d))), 1360, 1.35, { dir: -1 }); ctx.restore();
        K.tag('SHIVA, IN DISGUISE', 540, 170, fade(lt, br - 0.1, br + 0.8), 30); K.leaves(t, { n: 8, seed: 12 }); } });
    cue(st + te, 'pop', { gain: 0.4 }); cue(st + br, 'sparkle', { dur: 1.2, gain: 0.7 }); }

  // 6 · he asks; her friend answers: to marry Shiva
  { const st = cut(5), as = Wd('asked', 5) - st, an = Wd('answered', 5) - st, ma = Wd('marry', 5) - st;
    add({ id: 'P06', at: st, cam: [540, 1020], zoom: 0.08, note: 'three figures: Parvati kneeling left, her friend standing beside her speaking, the old Brahmin at right facing them; tag TO MARRY SHIVA',
      draw(lt, d, t) { forest(t, 'dusk'); parvati(230, 1360, 1.35, { pose: 'kneel', dir: 1, eyes: 'closed' }); boy(470, 1360, 1.35, { woman: true, cloth: '#2E6B5A', pose: 'stand', dir: 1 });
        oldman(830, 1360, 1.4, { dir: -1 }); const sp = fade(lt, an - 0.1, an + 0.4); ctx.save(); ctx.globalAlpha = sp * 0.6; K.halo(470, 1040, 220, 0.5, t); ctx.restore();
        K.tag('TO MARRY SHIVA', 540, 170, fade(lt, ma - 0.1, ma + 0.7), 32); K.leaves(t, { n: 6, seed: 13 }); } });
    cue(st + as, 'pop', { gain: 0.3 }); cue(st + ma, 'tock', { gain: 0.6 }); }

  // 7 · the old man laughs and lists Shiva's faults
  { const st = cut(6), la = Wd('laughed', 6) - st, sn = Wd('snakes', 6) - st, as = Wd('ash', 6) - st, wn = Wd('want', 6) - st;
    add({ id: 'P07', at: st, cam: [540, 1000], zoom: 0.1, note: 'close on the laughing old man; a snake appears, then ash drifts in, then a big question mark at want',
      draw(lt, d, t) { forest(t, 'dusk'); oldman(560, 1440, 2.3, { dir: -1, eyes: 'closed' });
        snake(80, 640, 1.1, t, fade(lt, sn - 0.1, sn + 0.5));
        const aa = fade(lt, as - 0.1, as + 0.5); ctx.save(); ctx.globalAlpha = aa; for (let i = 0; i < 26; i++) circle(640 + rnd(i) * 360, 560 + ((lt * 60 + rnd(i + 5) * 500) % 520), 6 + rnd(i + 8) * 6, '#B8B2A8'); ctx.restore();
        bigText('?', 860, 760, 260, fade(lt, wn - 0.1, wn + 0.5)); K.leaves(t, { n: 6, seed: 14 }); } });
    cue(st + la, 'pop', { gain: 0.5 }); cue(st + sn, 'slide', { gain: 0.4, dur: 0.8 }); cue(st + wn, 'tock', { gain: 0.6 }); }

  // 8 · Parvati is furious: I will marry him or no one
  { const st = cut(7), fu = Wd('furious', 7) - st, ma = Wd('marry', 7) - st;
    add({ id: 'P08', at: st, cam: [540, 980], zoom: 0.09, note: 'Parvati stands tall, red glow behind her; the old man steps back; tag I WILL MARRY HIM, OR NO ONE',
      draw(lt, d, t) { forest(t, 'dusk'); const fa = fade(lt, fu - 0.1, fu + 0.6); glow(400, 1000, 640 * fa, 0.55 * fa, '255,90,60'); ctx.save(); ctx.fillStyle = `rgba(150,30,20,${0.18 * fa})`; ctx.fillRect(0, 0, W, H); ctx.restore();
        parvati(380, 1360, 1.7, { pose: 'stand', dir: 1, glow: 0.5 * fa }); oldman(lerp(780, 880, fa), 1360, 1.3, { dir: -1 });
        K.tag('I WILL MARRY HIM, OR NO ONE', 540, 170, fade(lt, ma - 0.1, ma + 0.7), 24); K.leaves(t, { n: 8, seed: 15 }); } });
    cue(st + fu, 'thud', { gain: 0.6 }); cue(st + ma, 'tock', { gain: 0.6 }); }

  // 9 · she turns to leave
  { const st = cut(8), tu = Wd('turned', 8) - st, ag = Wd('against', 8) - st;
    add({ id: 'P09', at: st, cam: [540, 1000], zoom: 0.08, note: 'Parvati walks away to the left; the old man stands at right watching her go',
      draw(lt, d, t) { forest(t, 'dusk'); const w = eo(seg(lt, tu - 0.1, d)); parvati(lerp(620, 200, w), 1360, 1.5, { pose: 'stand', dir: -1 }); oldman(820, 1360, 1.35, { dir: -1 }); K.leaves(t, { n: 12, seed: 16 }); } });
    cue(st + tu, 'slide', { gain: 0.4, dur: 1.2 }); }

  // 10 · he takes her hand; he is Shiva
  { const st = cut(9), ha = Wd('hand', 9) - st, ol = Wd('old', 9) - st, hi = Wd('himself', 9) - st;
    add({ id: 'P10', at: st, cam: [540, 960], zoom: 0.08, note: 'light bursts; the old man becomes Shiva in his real form with a huge halo; Parvati faces him, hand in his',
      draw(lt, d, t) { forest(t, 'dusk'); const rv = eo(seg(lt, ol + 0.1, hi + 0.5)); parvati(340, 1360, 1.4, { pose: 'stand', dir: 1, glow: 0.4 });
        ctx.save(); ctx.globalAlpha = 1 - rv; oldman(720, 1360, 1.4, { dir: -1 }); ctx.restore();
        if (rv > 0.02) { K.halo(720, 880, 760 * rv, 0.9 * rv, t); K.rays(720, 760, t, 0.3 * rv, 9, 1700, 2.2); ctx.save(); ctx.globalAlpha = rv; K.shiva({ x: 720, y: 1360, s: 0.95, pose: K.POSE.open, glow: 0.9, bob: Math.sin(t * 1.3) * 3 }); ctx.restore(); }
        const fl = Math.max(0, 1 - Math.abs(lt - (ol + 0.3)) * 4); if (fl > 0) flash(0.5 * fl); K.leaves(t, { n: 14, seed: 17 }); } });
    cue(st + ha, 'tock', { gain: 0.6 }); cue(st + ol + 0.2, 'sparkle', { dur: 1.4, gain: 0.8 }); }

  // 11 · FINALE: the insult was the test; Shiva says yes
  { const st = cut(10), ins = Wd('insult', 10) - st, ye = Wd('yes', 10) - st, fo = Wd('Follow', 10) - st;
    add({ id: 'P11', at: st, cam: [540, 960], zoom: 0.1, note: 'gold dawn; Shiva and Parvati stand together, shared halo; tag THE INSULT WAS THE TEST; lamps rise',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: true }); K.halo(560, 840, 760, 0.6, t); K.rays(540, 420, t, 0.14, 8, 1800, 1.2);
        K.shiva({ x: 440, y: 1360, s: 0.95, pose: K.POSE.bless, glow: 0.6, bob: Math.sin(t * 1.1) * 3 }); parvati(790, 1360, 1.45, { pose: 'stand', dir: -1, glow: 0.6, eyes: 'open' });
        K.tag('THE INSULT WAS THE TEST', 540, 170, fade(lt, ins - 0.1, ins + 0.7), 28);
        ctx.save(); ctx.globalAlpha = fade(lt, fo - 0.1, fo + 1.2); [[1380, 1.2, 14], [1440, 1.5, 10]].forEach(([yy, sc, n], r) => K.diyas(yy, t + r, { n, x0: 60 + r * 30, x1: 1020 - r * 30, s: sc })); ctx.restore(); K.leaves(t, { n: 22, seed: 4 }); } });
    cue(st + ins, 'tock', { gain: 0.6 }); cue(st + ye, 'sparkle', { dur: 1.4, gain: 0.8 }); cue(st + fo, 'sparkle', { dur: 1.6, gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
