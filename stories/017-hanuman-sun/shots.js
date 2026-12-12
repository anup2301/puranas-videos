// HANUMAN AND THE SUN (Valmiki Ramayana, Uttara Kanda, Sarga 35). Purana Glow. One line = one shot. Cut = L(i) - 0.15. No music.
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
function rahu(x, y, s = 1, t = 0, dir = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  ctx.beginPath(); ctx.moveTo(-40, 20); ctx.bezierCurveTo(-120, 60 + Math.sin(t * 4) * 12, -170, 0, -230, 50); ctx.strokeStyle = F('#2A1A38'); ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.stroke();
  ell(0, 0, 72, 66, F('#3A2548')); rim(0.4, 3);
  poly([[-46, -50], [-70, -112], [-22, -62]], F('#CDBA90')); poly([[46, -50], [70, -112], [22, -62]], F('#CDBA90'));
  if (!K.S.sil) { ell(0, 24, 38, 24, '#12080F'); poly([[-26, 12], [-18, 36], [-10, 12]], '#F6EFDD'); poly([[10, 12], [18, 36], [26, 12]], '#F6EFDD'); [-1, 1].forEach((sd) => { ell(sd * 28, -12, 14, 9, '#FFD2B8'); circle(sd * 28, -12, 5, '#FF3B2A'); line([[sd * 46, -30], [sd * 12, -20]], '#0E0610', 6); }); }
  ctx.restore();
}
function cave(x, y, s = 1, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-240, 0); ctx.lineTo(-240, -260); ctx.quadraticCurveTo(-230, -420, 0, -440); ctx.quadraticCurveTo(230, -420, 240, -260); ctx.lineTo(240, 0); ctx.closePath(); fillRim(F('#4A3E3A'), 0.35, 3);
  ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(-170, -250); ctx.quadraticCurveTo(-160, -350, 0, -366); ctx.quadraticCurveTo(160, -350, 170, -250); ctx.lineTo(170, 0); ctx.closePath(); ctx.fillStyle = F('#0A0608'); ctx.fill();
  ctx.restore();
}
function swirls(cx, cy, w, a, t, n = 5, col = '210,235,245') {
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const yy = cy + (i - n / 2) * 46, ph = t * 2 + i * 1.3; ctx.strokeStyle = `rgba(${col},0.75)`; ctx.lineWidth = 7; ctx.beginPath(); for (let k = 0; k <= 24; k++) { const px = cx - w / 2 + (k / 24) * w, py = yy + Math.sin(k * 0.5 + ph) * 16; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  ctx.restore();
}
function lying(x, y, s, rot, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); boy(0, 0, s, o); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const fade = (lt, a, b) => eo(seg(lt, a, b));

  // 1 · HOOK: the name means broken jaw; baby struck by a thunderbolt, the world goes dark
  { const st = cut(0), br = Wd('broken', 0) - st, ba = Wd('baby', 0) - st, wo = Wd('world', 0) - st;
    add({ id: 'H01', at: st, cam: [540, 960], zoom: 0.09, note: 'storm; baby Hanuman tumbling through the sky, a golden thunderbolt strikes; the world dims at world; tag HANUMAN MEANS BROKEN JAW',
      draw(lt, d, t) { K.scene({ t, mood: 'storm', lamps: false });
        const fall = eo(seg(lt, ba - 0.3, wo + 0.6)); const bp = fade(lt, ba - 0.6, ba + 0.2);
        bolt(700, 100, 540, lerp(500, 820, fall), 0.9 * bp * (1 - fade(lt, ba + 0.3, ba + 1.0)), 3);
        hanuman(540 - fall * 40, lerp(640, 1180, fall), 1.5, { pose: 'jump', rot: fall * 2.4, t, glow: 0.6, mark: lt > br });
        const dk = fade(lt, wo - 0.1, wo + 1.0); ctx.save(); ctx.fillStyle = `rgba(6,4,8,${0.55 * dk})`; ctx.fillRect(0, 0, W, H); ctx.restore();
        flash(0.5 * Math.max(0, 1 - Math.abs(lt - (ba + 0.3)) * 5), '255,240,190');
        K.tag('HANUMAN MEANS BROKEN JAW', 540, 170, fade(lt, br - 0.2, br + 0.6), 28); K.leaves(t, { n: 8, seed: 3 }); } });
    cue(st + ba + 0.3, 'thud', { gain: 0.9 }); cue(st + wo, 'tock', { gain: 0.6 }); }

  // 2 · hungry baby sees the red sun and thinks it is a fruit
  { const st = cut(1), va = Wd('Vayu', 1) - st, hu = Wd('hungry', 1) - st, su = Wd('sun', 1) - st, fr = Wd('fruit', 1) - st;
    add({ id: 'H02', at: st, cam: [540, 980], zoom: 0.08, note: 'dawn on a hilltop; baby Hanuman sits, hungry; a huge red sun rises; Vayu a faint wind figure behind; a thought bubble with a fruit',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: false }); const rs = eo(seg(lt, su - 0.4, su + 1.0)); sunDisc(760, lerp(1180, 760, rs), 150, t, rs);
        const vp = fade(lt, va - 0.2, va + 0.7); ctx.save(); ctx.globalAlpha = 0.45 * vp; boy(300, 1340, 1.6, { age: 'adult', cloth: '#4C8CA8', eyes: 'closed' }); ctx.restore(); swirls(300, 900, 420, 0.7 * vp, t, 4);
        hanuman(430, 1345, 1.5, { pose: 'sit', t, eyes: lt > hu ? 'open' : 'open' });
        const fb = fade(lt, fr - 0.1, fr + 0.5); ctx.save(); ctx.globalAlpha = fb; circle(560, 930, 96, 'rgba(255,248,230,0.92)'); circle(455, 1010, 20, 'rgba(255,248,230,0.92)'); circle(430, 1060, 11, 'rgba(255,248,230,0.92)'); circle(560, 930, 60, '#E8602A'); circle(545, 915, 16, 'rgba(255,230,160,0.7)'); line([[560, 870], [568, 846]], '#4A7A30', 8); ctx.restore();
        K.leaves(t, { n: 8, seed: 5 }); } });
    cue(st + va, 'pop', { gain: 0.4 }); cue(st + fr, 'pop', { gain: 0.5 }); }

  // 3 · he jumps; Vayu cools the air so the sun cannot burn him
  { const st = cut(2), ju = Wd('jumped', 2) - st, co = Wd('cooled', 2) - st, bu = Wd('burn', 2) - st;
    add({ id: 'H03', at: st, cam: [540, 900], zoom: 0.1, note: 'baby Hanuman shoots up toward a giant sun; cool white-blue wind swirls wrap around him; the sun cannot burn',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: false, mountain: false }); sunDisc(540, 420, 230, t);
        const up = eo(seg(lt, ju - 0.2, d)); const hy = lerp(1340, 760, up);
        for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = 0.25 * (1 - i / 6) * fade(lt, ju - 0.2, ju + 0.5); hanuman(540, hy + 50 + i * 55, 1.5, { pose: 'jump', t }); ctx.restore(); }
        hanuman(540, hy, 1.5, { pose: 'jump', t, glow: 0.4 }); swirls(540, hy - 140, 460, fade(lt, co - 0.2, co + 0.6), t, 6);
        const hot = fade(lt, ju, bu); ctx.save(); ctx.strokeStyle = `rgba(255,200,120,${0.35 * hot})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(540, 420, 290 + Math.sin(t * 5) * 10, 0, TAU); ctx.stroke(); ctx.restore(); K.leaves(t, { n: 6, seed: 6 }); } });
    cue(st + ju, 'whoosh', { gain: 0.8 }); cue(st + co, 'sparkle', { dur: 1.2, gain: 0.5 }); }

  // 4 · Rahu comes for the sun; the baby grabs at him; Rahu flees to Indra
  { const st = cut(3), ra = Wd('Rahu', 3) - st, ec = Wd('eclipses', 3) - st, gr = Wd('grabbed', 3) - st, fl = Wd('fled', 3) - st;
    add({ id: 'H04', at: st, cam: [540, 960], zoom: 0.09, note: 'sun at top; dark Rahu with horns and fangs closes in from the left; baby reaches at him; Rahu runs off bottom right; tag RAHU, THE ECLIPSE DEMON',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', lamps: false, mountain: false }); sunDisc(620, 420, 190, t);
        const ap = eo(seg(lt, ra - 0.3, ra + 1.0)), fe = eo(seg(lt, fl - 0.1, d)); const rx = lerp(-120, 330, ap) + fe * 560, ry = lerp(560, 620, ap) + fe * 560;
        rahu(rx, ry, 1.0, t, 1); const gp = fade(lt, gr - 0.2, gr + 0.5); hanuman(560, 1180, 1.5, { pose: lt > gr - 0.1 ? 'reach' : 'jump', t, glow: 0.5 * gp });
        K.tag('RAHU, THE ECLIPSE DEMON', 540, 170, fade(lt, ec - 0.3, ec + 0.5), 28); K.leaves(t, { n: 6, seed: 8 }); } });
    cue(st + ra, 'thud', { gain: 0.7 }); cue(st + gr, 'whoosh', { gain: 0.6 }); cue(st + fl, 'slide', { gain: 0.5, dur: 1.0 }); }

  // 5 · Indra rides out on his white elephant; the thunderbolt strikes the baby's jaw
  { const st = cut(4), el = Wd('elephant', 4) - st, hu = Wd('hurled', 4) - st, th = Wd('thunderbolt', 4) - st;
    add({ id: 'H05', at: st, cam: [540, 960], zoom: 0.09, note: 'storm clouds; Indra on his white elephant at right; baby at left reaches for it; Indra hurls a golden thunderbolt; white flash; baby jolts back',
      draw(lt, d, t) { K.scene({ t, mood: 'storm', lamps: false, mountain: false });
        const ind = eo(seg(lt, el - 0.5, el + 0.7)); K.elephant({ x: lerp(1250, 800, ind), y: 1230, s: 0.62, dir: -1, walk: 0 });
        const hit = eo(seg(lt, hu, hu + 0.35)); hanuman(300 - hit * 60, 1180 - hit * 40, 1.5, { pose: 'reach', rot: -hit * 0.7, t, mark: lt > hu + 0.3 });
        const bp = fade(lt, hu - 0.3, hu + 0.1) * (1 - fade(lt, hu + 0.4, hu + 0.9)); bolt(760, 820, lerp(760, 340, eo(seg(lt, hu - 0.2, hu + 0.25))), lerp(820, 1080, eo(seg(lt, hu - 0.2, hu + 0.25))), bp, 7);
        flash(0.6 * Math.max(0, 1 - Math.abs(lt - (hu + 0.25)) * 4), '255,246,210'); K.leaves(t, { n: 8, seed: 9 }); } });
    cue(st + el, 'slide', { gain: 0.5, dur: 1.0 }); cue(st + hu, 'whoosh', { gain: 0.8 }); cue(st + hu + 0.25, 'thud', { gain: 1.0 }); }

  // 6 · he falls onto a mountain; Vayu in grief carries him into a cave and stops blowing
  { const st = cut(5), fe = Wd('fell', 5) - st, gr = Wd('grief', 5) - st, ca = Wd('cave', 5) - st, bl = Wd('blowing', 5) - st;
    add({ id: 'H06', at: st, cam: [540, 1000], zoom: 0.09, note: 'baby falls onto a mountain; Vayu (teal) cradles him and walks into a dark cave at right; the wind swirls fade away at blowing',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', lamps: false }); cave(840, 1360, 1.0, fade(lt, gr - 0.4, gr + 0.6));
        const fp = eo(seg(lt, fe - 0.3, fe + 0.7)); if (lt < gr) hanuman(lerp(260, 380, fp), lerp(300, 1345, fp), 1.5, { pose: 'sit', rot: lerp(2.0, 1.4, fp), t, mark: true, eyes: 'closed' });
        const wk = eo(seg(lt, gr, ca + 0.8)); if (lt >= gr) { const vx = lerp(300, 780, wk); boy(vx, 1345, 1.6, { age: 'adult', cloth: '#4C8CA8', dir: 1, eyes: 'closed', pose: 'stand' }); hanuman(vx + 60, 1255, 0.8, { pose: 'sit', rot: 1.3, eyes: 'closed', mark: true, glow: 0.4 }); }
        swirls(540, 760, 700, 1 - fade(lt, bl - 0.3, bl + 0.4), t, 5); K.leaves(t, { n: 8 * (1 - fade(lt, bl - 0.2, bl + 0.4)) | 0, seed: 10 }); } });
    cue(st + fe, 'thud', { gain: 0.7 }); cue(st + ca, 'slide', { gain: 0.4, dur: 1.2 }); cue(st + bl, 'tock', { gain: 0.8 }); }

  // 7 · no wind: the whole world begins to suffocate
  { const st = cut(6), wi = Wd('wind', 6) - st, br = Wd('breathe', 6) - st, su = Wd('suffocate', 6) - st;
    add({ id: 'H07', at: st, cam: [540, 1020], zoom: 0.08, note: 'grey still world; no moving leaves; people lie on the ground gasping, a drooping tree; bigText NO WIND',
      draw(lt, d, t) { K.scene({ t: 0, mood: 'dusk', lamps: false }); const gy = fade(lt, wi - 0.2, su); ctx.save(); ctx.fillStyle = `rgba(70,66,72,${0.6 * gy})`; ctx.fillRect(0, 0, W, H); ctx.restore();
        ctx.fillStyle = 'rgba(30,24,20,0.7)'; ctx.fillRect(110, 640, 44, 700); ctx.strokeStyle = 'rgba(30,24,20,0.7)'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(132, 700); ctx.quadraticCurveTo(250, 720, 300, 880); ctx.moveTo(132, 760); ctx.quadraticCurveTo(10, 800, -20, 940); ctx.stroke();
        const sp = fade(lt, br - 0.2, su + 0.6); lying(300, 1340, 1.3, lerp(0, -1.5, sp), { age: 'adult', cloth: '#D9C9A0' }); lying(620, 1350, 1.2, lerp(0, 1.5, sp), { woman: true, cloth: '#B8432A' }); lying(860, 1340, 1.0, lerp(0, -1.4, sp), { cloth: '#E8DDBF' });
        bigText('NO WIND', 540, 560, 100, fade(lt, wi - 0.1, wi + 0.5), '#E8DCC0'); } });
    cue(st + wi, 'tock', { gain: 0.8 }); cue(st + su, 'slide', { gain: 0.4, dur: 1.2 }); }

  // 8 · the gods run to Brahma; he comes to the cave and wakes the baby
  { const st = cut(7), br = Wd('Brahma', 7) - st, ca = Wd('cave', 7) - st, wo = Wd('woke', 7) - st;
    add({ id: 'H08', at: st, cam: [540, 960], zoom: 0.09, note: 'gold light from above; Brahma on his swan comes down into the dark cave; Vayu sits holding the baby; the baby glows and opens his eyes',
      draw(lt, d, t) { K.scene({ t, mood: 'night', lamps: false, mountain: false }); cave(540, 1380, 1.7); ctx.fillStyle = 'rgba(8,4,6,0.55)'; ctx.fillRect(0, 0, W, H);
        const bp = eo(seg(lt, br - 0.3, ca + 0.5)); const gl = fade(lt, ca - 0.1, ca + 0.8); K.halo(540, 640, 520 * gl, 0.7 * gl, t); ctx.save(); ctx.globalAlpha = bp; K.hamsa({ x: 540, y: lerp(260, 640, bp), s: 0.6, t }); ctx.restore();
        boy(420, 1355, 1.7, { age: 'adult', cloth: '#4C8CA8', pose: 'kneel', eyes: 'closed' }); const aw = fade(lt, wo - 0.2, wo + 0.6);
        hanuman(600, 1300, 1.4, { pose: 'sit', rot: lerp(1.45, 0.1, aw), eyes: aw > 0.5 ? 'open' : 'closed', glow: 0.3 + 0.9 * aw, mark: true, t }); flash(0.4 * Math.max(0, 1 - Math.abs(lt - wo - 0.2) * 4), '255,240,190'); } });
    cue(st + br, 'pop', { gain: 0.4 }); cue(st + ca, 'sparkle', { dur: 1.2, gain: 0.6 }); cue(st + wo, 'sparkle', { dur: 1.4, gain: 0.8 }); }

  // 9 · Vayu blows again; the gods give gifts; Indra: harder than the thunderbolt
  { const st = cut(8), bl = Wd('blow', 8) - st, gi = Wd('gifts', 8) - st, ha = Wd('harder', 8) - st;
    add({ id: 'H09', at: st, cam: [540, 960], zoom: 0.09, note: 'wind and leaves rush back; baby stands glowing with four gift-lights orbiting him; tag HARDER THAN THE THUNDERBOLT with a gold bolt',
      draw(lt, d, t) { K.heaven({ t, mood: 'gold', y: 1300 }); K.halo(540, 900, 600, 0.6, t); const wp = fade(lt, bl - 0.1, bl + 0.6); swirls(540, 760, 900, wp, t, 7, '255,245,220'); K.leaves(t, { n: (30 * wp) | 0, seed: 11 });
        hanuman(540, 1345, 1.7, { pose: 'sit', t, glow: 0.7, mark: true });
        const gp = fade(lt, gi - 0.2, gi + 0.7); ['#F6D060', '#F4F0E4', '#6FA8DC', '#E8602A'].forEach((c, i) => { const an = t * 1.4 + i * (TAU / 4); const ox = 540 + Math.cos(an) * 250 * gp, oy = 1000 + Math.sin(an) * 90 * gp - 60; glow(ox, oy, 70, 0.8 * gp, c === '#F4F0E4' ? '255,255,240' : '255,210,110'); circle(ox, oy, 16, c); });
        const hb = fade(lt, ha - 0.1, ha + 0.6); if (hb > 0) { ctx.save(); ctx.globalAlpha = hb; bolt(540, 330, 540, 560, 0.9, 5); ctx.restore(); K.tag('HARDER THAN THE THUNDERBOLT', 540, 190, hb, 26); } } });
    cue(st + bl, 'whoosh', { gain: 0.7 }); cue(st + gi, 'sparkle', { dur: 1.2, gain: 0.6 }); cue(st + ha, 'thud', { gain: 0.7 }); }

  // 10 · the scar gave him his name: hanu means jaw
  { const st = cut(9), sc = Wd('scar', 9) - st, na = Wd('name', 9) - st, hn = Wd('Hanu', 9) - st;
    add({ id: 'H10', at: st, cam: [540, 940], zoom: 0.07, note: 'close-up of baby Hanuman face with a golden lightning scar on the jaw; label HANU with a line pointing to the jaw; bigText HANU = JAW',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: false, mountain: false }); K.halo(540, 900, 520, 0.6, t); hanuman(540, 1500, 3.2, { pose: 'sit', t, glow: 0.4, mark: lt > sc - 0.2, eyes: 'open' });
        const lp = fade(lt, hn - 0.2, hn + 0.5); ctx.save(); ctx.globalAlpha = lp; line([[640, 1020], [800, 1100]], 'rgba(246,226,170,0.9)', 5); circle(640, 1020, 9, '#F6D78A'); ctx.restore(); bigText('HANU = JAW', 540, 400, 96, fade(lt, hn - 0.1, hn + 0.5), '#F6D78A'); K.tag('THE NAME HANUMAN', 540, 180, fade(lt, na - 0.2, na + 0.5), 26); } });
    cue(st + sc, 'sparkle', { dur: 1.0, gain: 0.6 }); cue(st + hn, 'tock', { gain: 0.7 }); }

  // 11 · FINALE: adult Hanuman; he forgets his strength; next story
  { const st = cut(10), cu = Wd('cursed', 10) - st, wh = Wd('Why', 10) - st, fo = Wd('Follow', 10) - st;
    add({ id: 'H11', at: st, cam: [540, 960], zoom: 0.1, note: 'sunrise gold; adult Hanuman with a mace stands tall on a rock; a big ? appears at Why; tag WHY DID HE FORGET HIS STRENGTH; lamps rise',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: true }); sunDisc(540, 640, 170, t, 0.8); K.rays(540, 640, t, 0.14, 9, 1700, 1.2);
        hanuman(540, 1360, 2.2, { pose: 'sit', adult: true, t, glow: 0.5, dir: 1 }); const cp = fade(lt, cu - 0.2, cu + 0.9); ctx.save(); ctx.fillStyle = `rgba(10,6,12,${0.35 * cp})`; ctx.fillRect(0, 0, W, H); ctx.restore();
        bigText('?', 540, 520, 300, fade(lt, wh - 0.1, wh + 0.5)); K.tag('WHY DID HE FORGET HIS STRENGTH?', 540, 170, fade(lt, wh - 0.1, wh + 0.6), 24);
        ctx.save(); ctx.globalAlpha = fade(lt, fo - 0.1, fo + 1.2); [[1380, 1.2, 14], [1440, 1.5, 10]].forEach(([yy, sc, n], r) => K.diyas(yy, t + r, { n, x0: 60 + r * 30, x1: 1020 - r * 30, s: sc })); ctx.restore(); K.leaves(t, { n: 20, seed: 4 }); } });
    cue(st + cu, 'thud', { gain: 0.6 }); cue(st + wh, 'tock', { gain: 0.7 }); cue(st + fo, 'sparkle', { dur: 1.6, gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
