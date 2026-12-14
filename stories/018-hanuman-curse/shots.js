// HANUMAN FORGETS HIS STRENGTH (Valmiki Ramayana, Uttara Kanda, Sarga 36; Kishkindha Kanda, Sarga 66). Purana Glow. One line = one shot. Cut = L(i) - 0.15. No music.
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

// ───────── Hanuman: a golden monkey child (adult = bigger, crowned, with a mace). origin = feet ─────────
function hanuman(x, y, s = 1, { dir = 1, pose = 'sit', adult = false, eyes = 'open', glow: g = 0, rot = 0, mark = false, t = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.translate(0, -90); ctx.rotate(rot); ctx.translate(0, 90);
  if (g) glow(0, -110, 260, 0.55 * g);
  const fur = '#D68B3B', furD = '#B06A28', face = '#EDB98C', red = '#C94A32', sw = Math.sin(t * 3) * 6;
  ctx.beginPath(); ctx.moveTo(-26, -50); ctx.bezierCurveTo(-90, -60, -100, -150 + sw, -62, -190); ctx.strokeStyle = F(fur); ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.stroke();
  [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.ellipse(sd * 17, -28, 14, 30, 0, 0, TAU); fillRim(F(furD), 0.4, 2.5); });
  ctx.beginPath(); ctx.ellipse(0, -92, 38, 48, 0, 0, TAU); fillRim(F(fur), 0.5, 3);
  if (pose === 'jump') [-1, 1].forEach((sd) => { limb(sd * 30, -112, sd * 62, -176, 17, fur); circle(sd * 64, -182, 11, F(face)); });
  else if (pose === 'reach') { limb(30, -112, 78, -150, 17, fur); circle(82, -153, 11, F(face)); limb(-30, -112, -50, -70, 17, fur); }
  else { [-1, 1].forEach((sd) => { limb(sd * 32, -112, sd * 40, -78, 17, fur); circle(sd * 38, -72, 10, F(face)); }); }
  ell(0, -168, 41, 39, F(fur)); rim(0.4, 2.5);
  [-1, 1].forEach((sd) => circle(sd * 42, -172, 12, F(face)));
  ell(0, -158, 29, 27, F(face));
  if (!K.S.sil) {
    [-1, 1].forEach((sd) => { if (eyes === 'open') { ell(sd * 13, -170, 6, 7, '#FFF6E0'); circle(sd * 13, -169, 3.4, '#2A1408'); } else { ctx.beginPath(); ctx.arc(sd * 13, -172, 6, 0.2, Math.PI - 0.2); ctx.strokeStyle = '#2A1408'; ctx.lineWidth = 3; ctx.stroke(); } });
    circle(-20, -152, 6, 'rgba(201,74,50,0.5)'); circle(20, -152, 6, 'rgba(201,74,50,0.5)');
    ctx.beginPath(); ctx.arc(0, -150, 8, 0.2, Math.PI - 0.2); ctx.strokeStyle = '#6A2A1A'; ctx.lineWidth = 3; ctx.stroke();
    if (mark) { line([[10, -136], [16, -146], [11, -146], [18, -158]], '#FFE9A0', 4); }
  }
  if (adult) { poly([[-30, -200], [30, -200], [24, -226], [8, -212], [0, -234], [-8, -212], [-24, -226]], F(C.gold)); line([[70, -70], [88, -270]], F('#8A6A3A'), 10); circle(90, -282, 26, F(C.goldDark)); }
  ctx.restore();
}
function sunDisc(x, y, r, t, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; glow(x, y, r * 2.6, 0.7, '255,170,70'); const g = ctx.createRadialGradient(x, y, r * 0.1, x, y, r); g.addColorStop(0, '#FFF3B0'); g.addColorStop(0.55, '#FFB347'); g.addColorStop(1, '#E8602A'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r + Math.sin(t * 2) * 4, 0, TAU); ctx.fill(); ctx.restore();
}
function bolt(x1, y1, x2, y2, a, seed = 1) {
  const pts = [[x1, y1]]; for (let i = 1; i < 7; i++) pts.push([lerp(x1, x2, i / 7) + (rnd(i + seed) - 0.5) * 70, lerp(y1, y2, i / 7) + (rnd(i + seed + 9) - 0.5) * 40]); pts.push([x2, y2]);
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; [[26, 0.25], [12, 0.6], [5, 1]].forEach(([w, al]) => { ctx.strokeStyle = `rgba(255,236,150,${al * a})`; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); }); ctx.restore();
}
function forest(t, mood = 'dawn') {
  K.scene({ t, mood, lamps: false, mountain: false });
  ctx.save();
  for (let i = 0; i < 9; i++) { const x = 40 + i * 125 + (rnd(i + 40) - 0.5) * 60, w = 40 + rnd(i + 41) * 34; ctx.fillStyle = `rgba(28,36,22,${0.5 + rnd(i + 42) * 0.25})`; ctx.fillRect(x, 340, w, 1020); circle(x + w / 2, 360, 130 + rnd(i + 43) * 60, 'rgba(40,62,30,0.5)'); }
  ctx.restore();
}
function jambavan(x, y, s = 1, { dir = 1, t = 0, glow: g = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  if (g) glow(0, -160, 260, 0.4 * g);
  const fur = '#6B4A32', furL = '#8A6446';
  [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.ellipse(sd * 26, -36, 20, 38, 0, 0, TAU); fillRim(F('#4E3524'), 0.35, 2.5); });
  ctx.beginPath(); ctx.ellipse(0, -130, 66, 92, 0, 0, TAU); fillRim(F(fur), 0.5, 3);
  limb(-52, -170, -78, -110, 24, fur); circle(-80, -102, 14, F(furL)); limb(52, -170, 96, -224, 24, fur); circle(100, -232, 14, F(furL));
  ell(0, -262, 50, 46, F(fur)); rim(0.4, 2.5); [-1, 1].forEach((sd) => circle(sd * 40, -296, 16, F(fur)));
  ell(0, -246, 28, 22, F(furL)); poly([[-34, -232], [34, -232], [18, -196], [0, -182], [-18, -196]], F('#E8E2D0'));
  if (!K.S.sil) { [-1, 1].forEach((sd) => { ell(sd * 18, -272, 6, 6, '#FFF6E0'); circle(sd * 18, -272, 3, '#1A0F08'); }); circle(0, -250, 7, '#1A0F08'); }
  ctx.restore();
}
function ocean(t, y0 = 1010, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; const g = ctx.createLinearGradient(0, y0, 0, 1500); g.addColorStop(0, '#3E7F8C'); g.addColorStop(1, '#0E2F3C'); ctx.fillStyle = g; ctx.fillRect(0, y0, W, 1500 - y0);
  ctx.strokeStyle = 'rgba(255,240,200,0.28)'; ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { const yy = y0 + 30 + i * 52; ctx.beginPath(); for (let k = 0; k <= 30; k++) { const px = (k / 30) * W, py = yy + Math.sin(k * 0.6 + t * 1.6 + i) * 8; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  ctx.restore();
}
function lanka(x, y, s = 1, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#1A1218';
  ctx.beginPath(); ctx.moveTo(-200, 0); ctx.lineTo(-200, -40); ctx.lineTo(-150, -70); ctx.lineTo(-90, -40); ctx.lineTo(-40, -120); ctx.lineTo(-20, -60); ctx.lineTo(30, -150); ctx.lineTo(60, -70); ctx.lineTo(110, -100); ctx.lineTo(150, -40); ctx.lineTo(200, -60); ctx.lineTo(200, 0); ctx.closePath(); ctx.fill();
  [[-40, -126], [30, -156], [110, -106]].forEach(([px, py]) => circle(px, py + 30, 5, '#FFC060')); ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const fade = (lt, a, b) => eo(seg(lt, a, b));

  // 1 · HOOK: the strongest warrior did not know he was strong
  { const st = cut(0), sw = Wd('strongest', 0) - st, kn = Wd('know', 0) - st, cu = Wd('curse', 0) - st;
    add({ id: 'C01', at: st, cam: [540, 980], zoom: 0.09, note: 'ocean shore at dawn; a huge faint ghost of Hanuman leaping over the sea; the real Hanuman sits small and hunched, looking at his own hands; a ? appears at know; tag HE DID NOT KNOW HIS OWN STRENGTH',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: false, mountain: false }); ocean(t, 1060); const gh = fade(lt, sw - 0.1, sw + 0.9); ctx.save(); ctx.globalAlpha = 0.28 * gh; hanuman(620, 980, 4.2, { pose: 'jump', adult: true, rot: -0.5, t, glow: 0.6 }); ctx.restore();
        hanuman(330, 1345, 1.5, { pose: 'sit', adult: true, eyes: 'open', t }); bigText('?', 700, 470, 280, fade(lt, kn - 0.1, kn + 0.6));
        const dk = fade(lt, cu - 0.1, cu + 0.9); ctx.save(); ctx.fillStyle = `rgba(20,10,30,${0.3 * dk})`; ctx.fillRect(0, 0, W, H); ctx.restore();
        K.tag('HE DID NOT KNOW HIS OWN STRENGTH', 540, 170, fade(lt, sw - 0.2, sw + 0.6), 24); K.leaves(t, { n: 8, seed: 3 }); } });
    cue(st + sw, 'pop', { gain: 0.4 }); cue(st + kn, 'tock', { gain: 0.6 }); cue(st + cu, 'thud', { gain: 0.6 }); }

  // 2 · the gods' gifts
  { const st = cut(1), gi = Wd('gifts', 1) - st, we = Wd('weapon', 1) - st, str = Wd('strength', 1) - st;
    add({ id: 'C02', at: st, cam: [540, 960], zoom: 0.09, note: 'gold heaven; baby Hanuman glowing, four gift-lights orbit him; at weapon a shield-like ring flashes; at strength a bolt icon above; tag GIFTS FROM THE GODS',
      draw(lt, d, t) { K.heaven({ t, mood: 'gold', y: 1300 }); K.halo(540, 900, 600, 0.6, t); hanuman(540, 1345, 1.7, { pose: 'sit', t, glow: 0.8, mark: true });
        const gp = fade(lt, gi - 0.2, gi + 0.7); ['#F6D060', '#F4F0E4', '#6FA8DC', '#E8602A'].forEach((c, i) => { const an = t * 1.4 + i * (TAU / 4); const ox = 540 + Math.cos(an) * 260 * gp, oy = 1000 + Math.sin(an) * 100 * gp - 60; glow(ox, oy, 70, 0.8 * gp, '255,214,120'); circle(ox, oy, 16, c); });
        const wp = fade(lt, we - 0.1, we + 0.5); ctx.save(); ctx.globalAlpha = 0.7 * wp; ctx.strokeStyle = '#F6E7B0'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(540, 1050, 330, 0, TAU); ctx.stroke(); ctx.restore();
        const sp = fade(lt, str - 0.1, str + 0.5); ctx.save(); ctx.globalAlpha = sp; bolt(540, 300, 540, 560, 0.9, 4); ctx.restore(); K.tag('GIFTS FROM THE GODS', 540, 190, fade(lt, gi - 0.2, gi + 0.6), 30); K.leaves(t, { seed: 4 }); } });
    cue(st + gi, 'sparkle', { dur: 1.2, gain: 0.6 }); cue(st + we, 'tock', { gain: 0.6 }); cue(st + str, 'thud', { gain: 0.6 }); }

  // 3 · pranks on the sages: he snatches their ritual tools and scatters offerings
  { const st = cut(2), pr = Wd('pranks', 2) - st, sn = Wd('snatched', 2) - st, sa = Wd('sages', 2) - st;
    add({ id: 'C03', at: st, cam: [540, 1000], zoom: 0.09, note: 'forest hermitage; two old sages by a small sacred fire; baby Hanuman grabs their bowl and sticks and throws them about; offerings fly',
      draw(lt, d, t) { forest(t, 'dusk'); const fl = 0.7 + 0.3 * Math.sin(t * 9); glow(540, 1300, 200 * fl, 0.7, '255,170,60'); poly([[500, 1360], [540, 1250 - 20 * fl], [580, 1360]], '#F0802A'); poly([[520, 1360], [540, 1290], [560, 1360]], '#FFD060');
        boy(250, 1360, 1.35, { age: 'old', cloth: '#E8B060', pose: 'kneel', eyes: 'closed' }); boy(840, 1360, 1.35, { age: 'old', cloth: '#E8B060', pose: 'kneel', dir: -1, eyes: 'closed' });
        const sp = eo(seg(lt, sn - 0.2, sn + 0.9)); hanuman(lerp(540, 540, sp), lerp(1380, 1170, Math.sin(sp * Math.PI)), 1.4, { pose: 'jump', t, mark: true });
        const th = fade(lt, sn, sn + 0.4); ctx.save(); ctx.globalAlpha = th; for (let i = 0; i < 9; i++) { const k = (lt * 1.2 + i * 0.37) % 1.4; circle(540 + (rnd(i) - 0.5) * 900 * (0.3 + k), 1180 - Math.sin(k * 2.2) * 420 + k * 260, 11 + rnd(i + 3) * 8, i % 3 ? '#E8A030' : '#C9A36A'); } ctx.restore();
        K.tag('NO ONE COULD STOP HIM', 540, 170, fade(lt, pr - 0.1, pr + 0.6), 28); K.leaves(t, { n: 8, seed: 5 }); } });
    cue(st + pr, 'pop', { gain: 0.4 }); cue(st + sn, 'whoosh', { gain: 0.7 }); }

  // 4 · they asked him to stop; his father Kesari warned him too; he did not listen
  { const st = cut(3), as = Wd('asked', 3) - st, ke = Wd('Kesari', 3) - st, li = Wd('listen', 3) - st;
    add({ id: 'C04', at: st, cam: [540, 1000], zoom: 0.08, note: 'two sages hold up hands to stop him; his father Kesari points a finger in warning; baby Hanuman sits, arms crossed, looking away',
      draw(lt, d, t) { forest(t, 'dusk'); const sp = fade(lt, as - 0.1, as + 0.6); ctx.save(); ctx.globalAlpha = sp; boy(200, 1360, 1.35, { age: 'old', cloth: '#E8B060', dir: 1, pose: 'stand' }); ctx.restore();
        const kp = fade(lt, ke - 0.2, ke + 0.6); ctx.save(); ctx.globalAlpha = kp; boy(840, 1360, 1.5, { age: 'adult', cloth: '#8A7A4A', dir: -1, pose: 'stand' }); ctx.restore();
        hanuman(520, 1345, 1.5, { pose: 'sit', dir: li > 0 && lt > li ? -1 : -1, t, eyes: 'closed' }); const nl = fade(lt, li - 0.1, li + 0.5); ctx.save(); ctx.globalAlpha = nl; ctx.strokeStyle = '#E8DCC0'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(470, 1050); ctx.lineTo(600, 1130); ctx.moveTo(600, 1050); ctx.lineTo(470, 1130); ctx.stroke(); ctx.restore();
        K.tag('EVEN HIS FATHER WARNED HIM', 540, 170, fade(lt, ke - 0.1, ke + 0.6), 26); K.leaves(t, { n: 6, seed: 6 }); } });
    cue(st + as, 'pop', { gain: 0.4 }); cue(st + ke, 'pop', { gain: 0.4 }); cue(st + li, 'tock', { gain: 0.7 }); }

  // 5 · the sages were patient; they knew where his power came from; they had to stop him
  { const st = cut(4), pa = Wd('patient', 4) - st, po = Wd('power', 4) - st, sp2 = Wd('stop', 4) - st;
    add({ id: 'C05', at: st, cam: [540, 960], zoom: 0.1, note: 'close on the sages, calm, eyes closed, a soft light between their hands; a line of light runs from the gods in the sky down to Hanuman at power; the sages lift their hands at stop',
      draw(lt, d, t) { forest(t, 'dawn'); const lp = fade(lt, po - 0.2, po + 0.8); ctx.save(); ctx.globalAlpha = 0.6 * lp; ctx.strokeStyle = 'rgba(255,230,160,0.9)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(540, 140); ctx.lineTo(540, 1000); ctx.stroke(); ctx.restore();
        boy(250, 1380, 1.9, { age: 'old', cloth: '#E8B060', pose: 'kneel', eyes: 'closed', glow: 0.4 * fade(lt, pa, pa + 0.8) }); boy(830, 1380, 1.9, { age: 'old', cloth: '#E8B060', pose: 'kneel', dir: -1, eyes: 'closed', glow: 0.4 * fade(lt, pa, pa + 0.8) });
        hanuman(540, 1345, 1.2, { pose: 'sit', t, glow: 0.4 * lp }); const hs = fade(lt, sp2 - 0.2, sp2 + 0.6); glow(540, 1050, 520 * hs, 0.5 * hs, '255,214,120'); K.tag('THE SAGES WERE PATIENT', 540, 170, fade(lt, pa - 0.1, pa + 0.6), 26); K.leaves(t, { n: 6, seed: 7 }); } });
    cue(st + pa, 'pop', { gain: 0.3 }); cue(st + po, 'sparkle', { dur: 1.0, gain: 0.5 }); cue(st + sp2, 'tock', { gain: 0.7 }); }

  // 6 · the gentle curse: forget all his strength until someone reminds him
  { const st = cut(5), cu = Wd('cursed', 5) - st, fo = Wd('forget', 5) - st, re = Wd('reminded', 5) - st;
    add({ id: 'C06', at: st, cam: [540, 980], zoom: 0.09, note: 'a drifting golden-grey mist leaves the sages and settles on Hanuman; his glow shrinks to nothing at forget; at reminded a tiny spark remains',
      draw(lt, d, t) { forest(t, 'dusk'); boy(180, 1360, 1.5, { age: 'old', cloth: '#E8B060', pose: 'stand', dir: 1 }); boy(900, 1360, 1.5, { age: 'old', cloth: '#E8B060', pose: 'stand', dir: -1 });
        const gl = 1 - fade(lt, fo - 0.1, fo + 1.1); hanuman(540, 1345, 1.6, { pose: 'sit', t, glow: 0.9 * gl, eyes: 'open' });
        const mp = eo(seg(lt, cu - 0.2, fo + 0.4)); ctx.save(); for (let i = 0; i < 16; i++) { const u = (mp * 1.2 + i * 0.05) % 1; ctx.globalAlpha = 0.5 * Math.sin(u * Math.PI) * mp; circle(lerp(i % 2 ? 900 : 180, 540, u), lerp(1100, 1150, u) + Math.sin(t * 3 + i) * 30, 24 + rnd(i) * 22, 'rgba(190,170,210,0.8)'); } ctx.restore();
        const sp = fade(lt, re - 0.1, re + 0.5); glow(540, 1120, 90 * sp, 0.9 * sp, '255,226,160'); bigText('FORGET', 540, 520, 120, fade(lt, fo - 0.1, fo + 0.5), '#D8C8E8'); K.leaves(t, { n: 6, seed: 8 }); } });
    cue(st + cu, 'slide', { gain: 0.5, dur: 1.2 }); cue(st + fo, 'tock', { gain: 0.9 }); cue(st + re, 'sparkle', { dur: 1.0, gain: 0.4 }); }

  // 7 · an ordinary monkey: he forgot how to fly, lift mountains, shrug off weapons
  { const st = cut(6), or = Wd('ordinary', 6) - st, fl = Wd('fly', 6) - st, mo = Wd('mountains', 6) - st, we = Wd('weapons', 6) - st;
    add({ id: 'C07', at: st, cam: [540, 1000], zoom: 0.08, note: 'Hanuman sits among ordinary vanaras by a fire, small and quiet; three labels FLY, MOUNTAINS, WEAPONS appear and fade one by one; his faint power-ghost stays out of reach',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', lamps: false }); [[250, 1.1], [820, 1.2]].forEach(([px, sc], i) => { ctx.save(); ctx.globalAlpha = fade(lt, or - 0.2, or + 0.6); hanuman(px, 1350, sc * 1.3, { pose: 'sit', dir: i ? -1 : 1, t }); ctx.restore(); });
        hanuman(540, 1360, 1.6, { pose: 'sit', t, eyes: 'closed' }); const item = (w, y, a, b) => { const v = fade(lt, a - 0.1, a + 0.4) * (1 - fade(lt, b, b + 0.5)); bigText(w, 540, y, 70, v, '#F6D78A'); ctx.save(); ctx.globalAlpha = v; ctx.strokeStyle = '#D8C8E8'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(300, y + 6); ctx.lineTo(780, y - 6); ctx.stroke(); ctx.restore(); };
        item('FLY', 430, fl, mo - 0.2); item('MOUNTAINS', 560, mo, we - 0.2); item('WEAPONS', 690, we, d); K.leaves(t, { n: 6, seed: 9 }); } });
    cue(st + or, 'pop', { gain: 0.3 }); cue(st + fl, 'tock', { gain: 0.5 }); cue(st + mo, 'tock', { gain: 0.5 }); cue(st + we, 'tock', { gain: 0.5 }); }

  // 8 · years later: Sita in Lanka across the ocean; the monkey army cannot cross
  { const st = cut(7), si = Wd('Sita', 7) - st, la = Wd('Lanka', 7) - st, sh = Wd('shore', 7) - st, cr = Wd('cross', 7) - st;
    add({ id: 'C08', at: st, cam: [540, 960], zoom: 0.09, note: 'wide dusk ocean; far away the dark towers of Lanka with tiny lit windows; on the near shore a long line of dark monkey silhouettes staring across; tag SITA WAS IN LANKA',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', lamps: false, mountain: false }); ocean(t, 900); lanka(820, 900, 1.25, fade(lt, la - 0.3, la + 0.7)); const ap = fade(lt, sh - 0.3, sh + 0.8);
        ctx.save(); ctx.globalAlpha = ap; for (let i = 0; i < 9; i++) { K.silhouette('#140E10', () => hanuman(60 + i * 118, 1380 + (i % 2) * 18, 0.95 + (i % 3) * 0.1, { pose: 'sit', dir: 1, t: t + i, adult: false })); } ctx.restore();
        K.tag('SITA WAS IN LANKA', 540, 170, fade(lt, si - 0.1, si + 0.6), 30); const xq = fade(lt, cr - 0.1, cr + 0.5); bigText('?', 540, 600, 220, xq * 0.8, '#E8DCC0'); K.leaves(t, { n: 6, seed: 10 }); } });
    cue(st + si, 'pop', { gain: 0.4 }); cue(st + la, 'thud', { gain: 0.5 }); cue(st + cr, 'tock', { gain: 0.6 }); }

  // 9 · Jambavan, the old bear, reminds him of the sun, the thunderbolt, the gifts
  { const st = cut(8), ja = Wd('Jambavan', 8) - st, si = Wd('silence', 8) - st, su = Wd('sun', 8) - st, th = Wd('thunderbolt', 8) - st, gi = Wd('gifts', 8) - st;
    add({ id: 'C09', at: st, cam: [540, 980], zoom: 0.09, note: 'shore at dusk; Jambavan the old bear speaks to Hanuman, who sits silent with head down; memory-lights rise from Hanuman: a sun, a bolt, then gifts',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', lamps: false, mountain: false }); ocean(t, 1000); const jp = fade(lt, ja - 0.2, ja + 0.7); ctx.save(); ctx.globalAlpha = jp; jambavan(220, 1370, 1.4, { dir: 1, t, glow: 0.4 }); ctx.restore();
        hanuman(740, 1360, 1.6, { pose: 'sit', adult: true, dir: -1, eyes: 'closed', t });
        const m = (a, f) => fade(lt, a - 0.1, a + 0.6) * f; const s1 = m(su, 1); if (s1 > 0) { ctx.save(); ctx.globalAlpha = s1; sunDisc(700, 700, 70, t); ctx.restore(); }
        const b1 = m(th, 1); if (b1 > 0) { ctx.save(); ctx.globalAlpha = b1; bolt(850, 520, 800, 760, 0.9, 6); ctx.restore(); }
        const g1 = m(gi, 1); if (g1 > 0) { ['#F6D060', '#F4F0E4', '#6FA8DC'].forEach((c, i) => { ctx.save(); ctx.globalAlpha = g1; glow(560 + i * 70, 600 + (i % 2) * 40, 50, 0.8, '255,214,120'); circle(560 + i * 70, 600 + (i % 2) * 40, 14, c); ctx.restore(); }); }
        K.tag('JAMBAVAN, THE OLD BEAR', 540, 170, fade(lt, ja - 0.1, ja + 0.6), 28); K.leaves(t, { n: 6, seed: 11 }); } });
    cue(st + ja, 'pop', { gain: 0.4 }); cue(st + su, 'sparkle', { dur: 0.8, gain: 0.4 }); cue(st + th, 'thud', { gain: 0.6 }); cue(st + gi, 'sparkle', { dur: 1.0, gain: 0.5 }); }

  // 10 · he remembers; his body grows to fill the shore; one leap across the ocean
  { const st = cut(9), re = Wd('remembered', 9) - st, gr = Wd('grow', 9) - st, lp = Wd('leap', 9) - st;
    add({ id: 'C10', at: st, cam: [540, 940], zoom: 0.08, note: 'Hanuman opens his eyes; a golden aura flares; his body grows huge; then he leaps and flies out over the ocean toward Lanka, trailing light',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: false, mountain: false }); ocean(t, 1050); lanka(900, 1050, 0.8, 0.9);
        const rp = fade(lt, re - 0.1, re + 0.6), gp = eo(seg(lt, gr - 0.1, gr + 1.2)), lv = eo(seg(lt, lp - 0.1, lp + 1.2));
        K.halo(540, 900, 700 * rp, 0.9 * rp, t); K.rays(540, 800, t, 0.25 * rp, 10, 1900, 2.2);
        const sc = lerp(1.6, 3.4, gp); const hx = lerp(380, 1000, lv), hy = lerp(1380, 520, lv) + (1 - gp) * 0; for (let i = 0; i < 5; i++) { ctx.save(); ctx.globalAlpha = 0.22 * (1 - i / 5) * lv; hanuman(hx - i * 110, hy + i * 40, sc * 0.9, { pose: 'jump', adult: true, rot: -0.6, t }); ctx.restore(); }
        hanuman(hx, hy, sc * 0.9, { pose: lv > 0.05 ? 'jump' : 'sit', adult: true, rot: -0.6 * lv, eyes: rp > 0.3 ? 'open' : 'closed', glow: 0.5 + rp, t }); flash(0.45 * Math.max(0, 1 - Math.abs(lt - re - 0.2) * 5), '255,240,190'); K.leaves(t, { n: 14, seed: 12 }); } });
    cue(st + re, 'sparkle', { dur: 1.4, gain: 0.8 }); cue(st + gr, 'thud', { gain: 0.8 }); cue(st + lp, 'whoosh', { gain: 1.0 }); }

  // 11 · FINALE: the greatest leap in the Ramayana
  { const st = cut(10), gr = Wd('greatest', 10) - st, rm = Wd('remind', 10) - st, fo = Wd('Follow', 10) - st;
    add({ id: 'C11', at: st, cam: [540, 960], zoom: 0.1, note: 'sunrise over the ocean; Hanuman, golden, flying across toward the tiny dark towers of Lanka; tag THE GREATEST LEAP IN THE RAMAYANA; light trail on the water',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: false, mountain: false }); sunDisc(540, 760, 150, t, 0.85); K.rays(540, 760, t, 0.14, 9, 1700, 1.2); ocean(t, 1060); lanka(800, 1060, 0.55, 0.9);
        const y = 760 + Math.sin(t * 1.4) * 14; hanuman(430, y + 260, 2.2, { pose: 'jump', adult: true, rot: -0.55, t, glow: 0.9 });
        K.tag('THE GREATEST LEAP IN THE RAMAYANA', 540, 170, fade(lt, gr - 0.1, gr + 0.7), 24); ctx.save(); ctx.globalAlpha = fade(lt, rm - 0.1, rm + 0.8) * 0.9; glow(540, 1180, 360, 0.5, '255,226,160'); ctx.restore(); K.leaves(t, { n: 20, seed: 13 }); } });
    cue(st + gr, 'sparkle', { dur: 1.2, gain: 0.7 }); cue(st + fo, 'sparkle', { dur: 1.6, gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
