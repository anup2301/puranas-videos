// HANUMAN AND THE THREE TESTS OF THE SEA (Valmiki Ramayana, Sundara Kanda, Sarga 1). Purana Glow. One line = one shot. Cut = L(i) - 0.15. No music.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, circle, ell, line, poly, rgrad, fillRim, rim } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const TAU = Math.PI * 2;
const F = (c) => (K.S.sil ? K.S.sil : c);
const glow = (x, y, r, a, col = '255,226,160') => { ctx.save(); ctx.fillStyle = rgrad(x, y, 0, r, [[0, `rgba(${col},${a})`], [1, `rgba(${col},0)`]]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); };
const limb = (x1, y1, x2, y2, w, col) => { line([[x1, y1], [x2, y2]], 'rgba(246,226,170,0.4)', w + 5); line([[x1, y1], [x2, y2]], F(col), w); };
function bigText(txt, x, y, size, a, col = '#F6CF6B') { ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px Cinzel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(255,200,90,0.8)'; ctx.shadowBlur = 30; ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore(); }
const flash = (a, col = '255,248,220') => { ctx.save(); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); };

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

// ───────── new for 019: the three-test bar, golden Mainaka, Surasa, Simhika ─────────
function testBar(n, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 3; i++) {
    const x = 330 + i * 210, y = 300, lit = clamp(n - i, 0, 1), col = `rgba(246,215,138,${0.25 + 0.75 * lit})`;
    ctx.beginPath(); ctx.arc(x, y, 62, 0, TAU); ctx.fillStyle = 'rgba(20,14,22,0.55)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = col; ctx.strokeStyle = col;
    if (i === 0) { ctx.beginPath(); ctx.moveTo(x - 34, y + 26); ctx.lineTo(x - 8, y - 26); ctx.lineTo(x + 8, y - 4); ctx.lineTo(x + 22, y - 22); ctx.lineTo(x + 38, y + 26); ctx.closePath(); ctx.fill(); }
    else if (i === 1) { ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 30, y + 10); ctx.bezierCurveTo(x - 10, y - 40, x + 10, y + 40, x + 30, y - 10); ctx.stroke(); }
    else { ctx.beginPath(); ctx.ellipse(x, y + 16, 34, 12, 0, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
function mainaka(x, y, s = 1, { glowA = 0.6, wings = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -220, 420, 0.6 * glowA, '255,214,120');
  if (wings > 0) [-1, 1].forEach((sd) => { ctx.save(); ctx.scale(sd, 1); ctx.globalAlpha *= wings; ctx.beginPath(); ctx.moveTo(60, -260); ctx.bezierCurveTo(200, -420, 380, -380, 430, -230); for (let i = 0; i < 5; i++) ctx.lineTo(400 - i * 70, -230 + (i % 2) * 24); ctx.closePath(); ctx.fillStyle = '#F3E9D2'; ctx.fill(); ctx.strokeStyle = 'rgba(246,226,170,0.6)'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); });
  ctx.beginPath(); ctx.moveTo(-300, 0); ctx.lineTo(-170, -230); ctx.lineTo(-90, -190); ctx.lineTo(0, -380); ctx.lineTo(90, -210); ctx.lineTo(170, -250); ctx.lineTo(300, 0); ctx.closePath();
  const g = ctx.createLinearGradient(0, -380, 0, 0); g.addColorStop(0, '#FFE49A'); g.addColorStop(0.5, '#D9A640'); g.addColorStop(1, '#7A5A28'); fillRim(g, 0.6, 4);
  ctx.restore();
}
function surasa(x, y, s = 1, { open = 0.5, calm = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  [[-170, -240, 0.9], [0, -300, 1.1], [170, -240, 0.9]].forEach(([hx, hy, k]) => { ctx.beginPath(); ctx.ellipse(hx, hy, 120 * k, 170 * k, 0, 0, TAU); fillRim('#2F6A55', 0.4, 4); ctx.beginPath(); ctx.ellipse(hx, hy + 10, 60 * k, 110 * k, 0, 0, TAU); ctx.fillStyle = 'rgba(190,220,120,0.3)'; ctx.fill(); });
  ctx.beginPath(); ctx.ellipse(0, -140, 190, 220, 0, 0, TAU); fillRim('#3E8A6E', 0.5, 5);
  [-1, 1].forEach((sd) => { ell(sd * 72, -230, 28, 18, '#FFF1B8'); circle(sd * 72, -230, calm ? 6 : 9, calm ? '#2A1A10' : '#C22A1A'); });
  const mh = 30 + 260 * open * (1 - calm), mw = 150 + 90 * open * (1 - calm);
  if (!calm) { ctx.beginPath(); ctx.ellipse(0, -80 + mh * 0.2, mw, mh, 0, 0, TAU); ctx.fillStyle = '#2A0810'; ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -60 + mh * 0.45, mw * 0.55, mh * 0.5, 0, 0, TAU); ctx.fillStyle = '#8A1A28'; ctx.fill(); [-1, 1].forEach((sd) => poly([[sd * 60, -80 - mh * 0.55], [sd * 84, -80 - mh * 0.55], [sd * 72, -40 - mh * 0.3]], '#F6EFDD')); }
  else { ctx.beginPath(); ctx.arc(0, -100, 62, 0.15, Math.PI - 0.15); ctx.strokeStyle = '#2A0810'; ctx.lineWidth = 8; ctx.stroke(); glow(0, -140, 420, 0.6, '255,230,160'); }
  ctx.restore();
}
function simhika(x, y, s = 1, { t = 0, open = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, -40, 150, 300, 0, 0, TAU); fillRim('#2A1830', 0.4, 4);
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(-60 + i * 20, -300); ctx.bezierCurveTo(-200 + i * 60, -200 + Math.sin(t * 2 + i) * 30, -220 + i * 70, 0, -120 + i * 40, 160); ctx.strokeStyle = '#120A18'; ctx.lineWidth = 10; ctx.stroke(); }
  ell(0, -260, 92, 100, '#4A2A5A'); rim(0.4, 3);
  [-1, 1].forEach((sd) => { ell(sd * 34, -276, 16, 10, '#FFD2B8'); circle(sd * 34, -276, 6, '#FF3B2A'); });
  const mh = 14 + 80 * open; ctx.beginPath(); ctx.ellipse(0, -216, 46 + 30 * open, mh, 0, 0, TAU); ctx.fillStyle = '#12060C'; ctx.fill(); poly([[-24, -226], [-14, -200], [-6, -226]], '#F6EFDD'); poly([[6, -226], [14, -200], [24, -226]], '#F6EFDD');
  ctx.restore();
}
function swirls(cx, cy, w, a, t, n = 5, col = '210,235,245') {
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const yy = cy + (i - n / 2) * 46, ph = t * 2 + i * 1.3; ctx.strokeStyle = `rgba(${col},0.75)`; ctx.lineWidth = 7; ctx.beginPath(); for (let k = 0; k <= 24; k++) { const px = cx - w / 2 + (k / 24) * w, py = yy + Math.sin(k * 0.5 + ph) * 16; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  ctx.restore();
}
const fly = (x, y, s, t, o = {}) => hanuman(x, y, s, { pose: 'jump', adult: true, rot: -0.35, t, glow: 0.7, ...o });

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const fade = (lt, a, b) => eo(seg(lt, a, b));
  const sea = (t, mood = 'dusk', y0 = 1050) => { K.scene({ t, mood, lamps: false, mountain: false }); ocean(t, y0); };

  // 1 · HOOK: halfway across the ocean, the sea itself tries to stop him, three times
  { const st = cut(0), oc = Wd('ocean', 0) - st, sp = Wd('stop', 0) - st, th = Wd('Three', 0) - st;
    add({ id: 'T01', at: st, cam: [540, 960], zoom: 0.09, note: 'wide dusk sea; Hanuman small and golden flies over an endless ocean; waves rise like hands at stop; the three-test bar lights up at Three; tag THE SEA TRIED TO STOP HIM',
      draw(lt, d, t) { sea(t, 'dusk', 1000); const fl = fade(lt, 0, 0.8); ctx.save(); ctx.globalAlpha = fl; fly(lerp(220, 620, eo(seg(lt, 0, d))), 930 + Math.sin(t * 2) * 12, 1.1, t); ctx.restore();
        const wv = fade(lt, sp - 0.2, sp + 0.8); ctx.save(); ctx.globalAlpha = 0.5 * wv; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(120 + i * 200, 1040); ctx.bezierCurveTo(140 + i * 200, 900 - wv * 140, 220 + i * 200, 900 - wv * 140, 240 + i * 200, 1040); ctx.fillStyle = '#7FB8C0'; ctx.fill(); } ctx.restore();
        testBar(0, fade(lt, th - 0.3, th + 0.5)); K.tag('THE SEA TRIED TO STOP HIM', 540, 170, fade(lt, oc - 0.2, oc + 0.6), 26); K.leaves(t, { n: 6, seed: 3 }); } });
    cue(st + oc, 'whoosh', { gain: 0.5 }); cue(st + sp, 'thud', { gain: 0.6 }); cue(st + th, 'tock', { gain: 0.8 }); }

  // 2 · first test: a golden mountain rises and blocks his path; it is Mainaka
  { const st = cut(1), fi = Wd('First', 1) - st, ma = Wd('Mainaka', 1) - st, de = Wd('debt', 1) - st;
    add({ id: 'T02', at: st, cam: [540, 980], zoom: 0.09, note: 'a huge golden mountain bursts up out of the waves in front of flying Hanuman; spray; test bar shows 1; tag MAINAKA, THE GOLDEN MOUNTAIN',
      draw(lt, d, t) { sea(t, 'dusk', 1050); const rs = eo(seg(lt, fi - 0.1, fi + 1.2)); mainaka(700, lerp(1500, 1180, rs), 1.15, { glowA: 0.4 + 0.5 * fade(lt, ma, ma + 0.8) });
        const sp = fade(lt, fi, fi + 0.6) * (1 - fade(lt, fi + 1, fi + 1.8)); ctx.save(); ctx.globalAlpha = 0.6 * sp; for (let i = 0; i < 20; i++) circle(420 + rnd(i) * 560, 1120 - ((lt * 220 + rnd(i + 3) * 300) % 400), 8 + rnd(i + 5) * 10, '#DFF2F4'); ctx.restore();
        fly(260, 880 + Math.sin(t * 2) * 10, 1.15, t); testBar(fade(lt, ma, ma + 0.6), 1); K.tag('MAINAKA, THE GOLDEN MOUNTAIN', 540, 170, fade(lt, ma - 0.2, ma + 0.6), 26); const db = fade(lt, de - 0.1, de + 0.5); bigText('A DEBT', 540, 520, 84, db, '#F6D78A'); K.leaves(t, { n: 6, seed: 4 }); } });
    cue(st + fi, 'thud', { gain: 0.8 }); cue(st + ma, 'pop', { gain: 0.4 }); cue(st + de, 'tock', { gain: 0.6 }); }

  // 3 · flashback: Indra cut the mountains' wings; Vayu hid Mainaka in the sea
  { const st = cut(2), wi = Wd('wings', 2) - st, ma = Wd('Mainaka', 2) - st, va = Wd('Vayu', 2) - st, se = Wd('sea', 2) - st;
    add({ id: 'T03', at: st, cam: [540, 960], zoom: 0.09, note: 'warm old-photograph flashback; winged mountains in the sky; a thunderbolt cuts off their wings; one mountain, Mainaka, tumbles; wind swirls catch it and drop it safely into the sea',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: false, mountain: false }); ocean(t, 1150);
        const cutw = fade(lt, wi - 0.1, wi + 0.4); mainaka(250, 760, 0.6, { glowA: 0.2, wings: 1 - cutw }); mainaka(840, 700, 0.5, { glowA: 0.2, wings: 1 - cutw });
        ctx.save(); ctx.globalAlpha = cutw * (1 - fade(lt, wi + 0.6, wi + 1.4)); for (let i = 0; i < 8; i++) { const k = (lt - wi) * 1.2; circle(130 + i * 100, 560 + k * 380 + rnd(i) * 80, 14 + rnd(i + 2) * 10, '#F3E9D2'); } ctx.restore();
        const bp = fade(lt, wi - 0.3, wi + 0.05) * (1 - fade(lt, wi + 0.3, wi + 0.8)); bolt(540, 60, 250, 640, 0.9 * bp, 5); bolt(540, 60, 840, 580, 0.9 * bp, 8);
        const fall = eo(seg(lt, va - 0.1, se + 0.9)); mainaka(540, lerp(520, 1180, fall), 0.7, { glowA: 0.5, wings: 0 }); swirls(540, lerp(420, 1000, fall), 520, fade(lt, va - 0.1, va + 0.5) * (1 - fade(lt, se + 0.8, se + 1.5)), t, 5);
        ctx.save(); ctx.fillStyle = 'rgba(120,80,40,0.3)'; ctx.fillRect(0, 0, W, H); ctx.restore(); flash(0.5 * Math.max(0, 1 - Math.abs(lt - wi) * 5), '255,246,210'); K.tag('LONG AGO', 540, 170, fade(lt, 0, 0.5), 30); } });
    cue(st + wi, 'thud', { gain: 1.0 }); cue(st + va, 'whoosh', { gain: 0.7 }); cue(st + se, 'slide', { gain: 0.5, dur: 1.0 }); }

  // 4 · Mainaka only wanted to help; Hanuman touches him, thanks him, flies on
  { const st = cut(3), re = Wd('rest', 3) - st, th = Wd('thanked', 3) - st, sp = Wd('stop', 3) - st, si = Wd('Sita', 3) - st;
    add({ id: 'T04', at: st, cam: [540, 980], zoom: 0.09, note: 'Hanuman hovers by Mainaka\'s peak; the mountain glows warmly and offers rest; Hanuman touches the peak with his hand, bows, and flies on to the right; a tiny light for Sita appears far ahead',
      draw(lt, d, t) { sea(t, 'dawn', 1050); mainaka(300, 1180, 1.0, { glowA: 0.8 }); const mv = eo(seg(lt, th, d)); const hx = lerp(520, 960, mv), hy = lerp(860, 760, mv);
        hanuman(hx, hy + Math.sin(t * 2) * 8, 1.15, { pose: lt < th ? 'reach' : 'jump', adult: true, rot: lerp(0, -0.35, mv), t, glow: 0.7 });
        const rp = fade(lt, re - 0.1, re + 0.6); glow(300, 900, 300 * rp, 0.5 * rp, '255,230,160'); const sl = fade(lt, si - 0.2, si + 0.8); glow(980, 640, 90 * sl, 0.9 * sl, '255,240,200'); testBar(1, 1); K.tag('HE HAD PROMISED NOT TO STOP', 540, 170, fade(lt, sp - 0.2, sp + 0.6), 24); K.leaves(t, { n: 6, seed: 5 }); } });
    cue(st + re, 'pop', { gain: 0.3 }); cue(st + th, 'sparkle', { dur: 1.0, gain: 0.5 }); cue(st + si, 'tock', { gain: 0.6 }); }

  // 5 · the water shakes; Surasa, mother of serpents, rises, sent by the gods to test him
  { const st = cut(4), wa = Wd('water', 4) - st, gi = Wd('giant', 4) - st, su = Wd('Surasa', 4) - st, te = Wd('test', 4) - st;
    add({ id: 'T05', at: st, cam: [540, 960], zoom: 0.09, note: 'the sea trembles; a giant serpent-mother with cobra hoods rises out of the water, mouth wide; tiny Hanuman hovers in front; test bar shows 2; tag SURASA, MOTHER OF SERPENTS',
      draw(lt, d, t) { sea(t, 'storm', 1050); const sh = Math.sin(t * 40) * 3 * fade(lt, wa - 0.1, wa + 0.3) * (1 - fade(lt, gi, gi + 0.5)); ctx.save(); ctx.translate(sh, 0);
        const rs = eo(seg(lt, gi - 0.2, gi + 1.3)); surasa(620, lerp(1700, 1180, rs), 1.15, { open: 0.5 + 0.3 * fade(lt, su, su + 1) }); ocean(t, 1180, 1); ctx.restore();
        fly(210, 760 + Math.sin(t * 2) * 10, 0.95, t); testBar(1 + fade(lt, su, su + 0.6), 1); K.tag('SURASA, MOTHER OF SERPENTS', 540, 170, fade(lt, su - 0.2, su + 0.6), 26); const tp = fade(lt, te - 0.1, te + 0.5); glow(210, 700, 160 * tp, 0.6 * tp, '255,230,160'); K.leaves(t, { n: 6, seed: 6 }); } });
    cue(st + wa, 'slide', { gain: 0.6, dur: 1.0 }); cue(st + gi, 'thud', { gain: 0.9 }); cue(st + su, 'pop', { gain: 0.4 }); }

  // 6 · she says: no one passes without entering my mouth
  { const st = cut(5), pa = Wd('passes', 5) - st, mo = Wd('mouth', 5) - st;
    add({ id: 'T06', at: st, cam: [540, 940], zoom: 0.08, note: 'close on Surasa\'s open mouth filling the frame; tiny Hanuman hangs before it; bigText ENTER MY MOUTH',
      draw(lt, d, t) { K.scene({ t, mood: 'storm', lamps: false, mountain: false }); surasa(540, 1420, 1.5, { open: 0.75 }); fly(540, 760, 0.55, t); bigText('ENTER MY MOUTH', 540, 330, 78, fade(lt, mo - 0.1, mo + 0.5), '#E8B8B0'); const pp = fade(lt, pa - 0.1, pa + 0.5); ctx.save(); ctx.globalAlpha = 0.4 * pp; ctx.fillStyle = '#A01820'; ctx.fillRect(0, 0, W, H); ctx.restore(); } });
    cue(st + pa, 'thud', { gain: 0.7 }); cue(st + mo, 'tock', { gain: 0.7 }); }

  // 7 · he grows, she opens wider, again and again
  { const st = cut(6), fi = Wd('fight', 6) - st, gr = Wd('grew', 6) - st, ag = Wd('again', 6) - st;
    add({ id: 'T07', at: st, cam: [540, 960], zoom: 0.08, note: 'a growing contest: Hanuman gets bigger in steps and Surasa\'s mouth opens wider each time; they grow until the frame is nearly filled',
      draw(lt, d, t) { K.scene({ t, mood: 'storm', lamps: false, mountain: false }); const g1 = eo(seg(lt, gr - 0.1, gr + 0.9)), g2 = eo(seg(lt, ag - 0.1, ag + 0.9)); const sc = 0.55 + 0.6 * g1 + 0.7 * g2;
        surasa(540, 1500, 1.2 + 0.4 * g1 + 0.5 * g2, { open: 0.5 + 0.25 * g1 + 0.25 * g2 }); fly(540, lerp(980, 1180, g2) + Math.sin(t * 3) * 6, sc, t, { glow: 0.9 });
        const kk = fade(lt, fi - 0.1, fi + 0.5); ctx.save(); ctx.globalAlpha = kk * 0.7; ctx.strokeStyle = '#F6E7B0'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(300, 420); ctx.lineTo(420, 540); ctx.moveTo(420, 420); ctx.lineTo(300, 540); ctx.stroke(); ctx.restore(); K.leaves(t, { n: 6, seed: 7 }); } });
    cue(st + gr, 'whoosh', { gain: 0.7 }); cue(st + ag, 'whoosh', { gain: 0.8 }); }

  // 8 · in one breath he becomes thumb-sized, slips into her mouth and out again
  { const st = cut(7), br = Wd('breath', 7) - st, sm = Wd('small', 7) - st, sl = Wd('slipped', 7) - st, cl = Wd('close', 7) - st;
    add({ id: 'T08', at: st, cam: [540, 960], zoom: 0.08, note: 'Surasa\'s mouth huge in the middle; Hanuman shrinks to a bright speck, darts in and comes out the other side; the mouth snaps shut on nothing; tag AS SMALL AS A THUMB',
      draw(lt, d, t) { K.scene({ t, mood: 'storm', lamps: false, mountain: false }); const sp = eo(seg(lt, sl - 0.1, sl + 0.9)), sn = fade(lt, cl - 0.2, cl + 0.2); surasa(540, 1500, 1.7, { open: lerp(0.95, 0.1, sn) });
        const shr = eo(seg(lt, br - 0.1, sm + 0.4)); const px = lerp(240, 840, sp), py = lerp(1000, 960, Math.sin(sp * Math.PI)) + 0; const k = lerp(1.0, 0.07, shr); if (sp < 1) hanuman(px, py + 120 * k, 1.1 * k + 0.05, { pose: 'jump', adult: true, rot: -0.3, t, glow: 1.2 }); glow(px, py, 120 * (1 - sp * 0.2), 0.9, '255,240,180');
        const sp2 = fade(lt, sl + 0.8, sl + 1.4); ctx.save(); ctx.globalAlpha = sp2; fly(840, 800, 0.9, t); ctx.restore(); K.tag('AS SMALL AS A THUMB', 540, 170, fade(lt, sm - 0.2, sm + 0.5), 28); } });
    cue(st + br, 'tock', { gain: 0.6 }); cue(st + sl, 'whoosh', { gain: 0.8 }); cue(st + cl, 'thud', { gain: 0.9 }); }

  // 9 · he bows; Surasa smiles and blesses him
  { const st = cut(8), bo = Wd('bowed', 8) - st, wd = Wd('word', 8) - st, su = Wd('Surasa', 8) - st, bl = Wd('blessed', 8) - st;
    add({ id: 'T09', at: st, cam: [540, 980], zoom: 0.09, note: 'Surasa now calm and golden-lit, smiling; Hanuman bows to her with joined hands; light flows from her to him; tag SHE BLESSED HIM',
      draw(lt, d, t) { sea(t, 'dawn', 1050); const cp = fade(lt, su - 0.1, su + 0.9); K.halo(620, 900, 600 * cp, 0.6 * cp, t); surasa(640, 1300, 1.05, { open: 0.3, calm: cp });
        hanuman(260, 980 + Math.sin(t * 2) * 8, 1.3, { pose: 'sit', adult: true, t, glow: 0.8 }); const bp = fade(lt, bo - 0.1, bo + 0.5); ctx.save(); ctx.globalAlpha = bp * 0.8; ctx.strokeStyle = '#F6E7B0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(260, 700, 60, 0.4, Math.PI - 0.4); ctx.stroke(); ctx.restore();
        const bs = fade(lt, bl - 0.1, bl + 0.9); glow(260, 840, 360 * bs, 0.8 * bs, '255,226,140'); testBar(2, 1); K.tag('SHE BLESSED HIM', 540, 170, fade(lt, bl - 0.2, bl + 0.6), 30); K.leaves(t, { n: 8, seed: 9 }); } });
    cue(st + bo, 'pop', { gain: 0.4 }); cue(st + su, 'sparkle', { dur: 1.0, gain: 0.5 }); cue(st + bl, 'sparkle', { dur: 1.4, gain: 0.7 }); }

  // 10 · the third is no test: Simhika grabs his shadow and he cannot move
  { const st = cut(9), th = Wd('third', 9) - st, si = Wd('Simhika', 9) - st, sh = Wd('shadows', 9) - st, gb = Wd('grabbed', 9) - st, mv = Wd('move', 9) - st;
    add({ id: 'T10', at: st, cam: [540, 980], zoom: 0.09, note: 'darker dusk sea; Hanuman flying, his shadow sliding over the water; a dark demoness rises and a black chain of shadow-water grabs his shadow; he freezes in the air; test bar shows 3; tag SIMHIKA, THE SHADOW-CATCHER',
      draw(lt, d, t) { sea(t, 'storm', 1100); const hx = lerp(200, 560, eo(seg(lt, 0, gb))) , hy = 760; const rs = eo(seg(lt, si - 0.2, si + 1.1)); simhika(760, lerp(1500, 1180, rs), 1.15, { t, open: fade(lt, gb, gb + 0.8) }); ocean(t, 1180, 1);
        const sx = hx, sy = 1130; ctx.save(); ctx.fillStyle = 'rgba(6,10,20,0.6)'; ctx.beginPath(); ctx.ellipse(sx, sy, 150, 26, 0, 0, TAU); ctx.fill(); ctx.restore();
        const ch = fade(lt, gb - 0.2, gb + 0.4); if (ch > 0) { ctx.save(); ctx.globalAlpha = ch; ctx.strokeStyle = '#1A0E24'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(700, 1130); ctx.quadraticCurveTo((700 + sx) / 2, 1230, sx, sy); ctx.stroke(); ctx.restore(); }
        fly(hx + Math.sin(t * 40) * 3 * ch, hy + Math.sin(t * 2) * 6 * (1 - ch), 1.0, t); testBar(2 + fade(lt, si, si + 0.6), 1); K.tag('SIMHIKA, THE SHADOW-CATCHER', 540, 170, fade(lt, si - 0.2, si + 0.6), 26); const fz = fade(lt, mv - 0.1, mv + 0.5); ctx.save(); ctx.globalAlpha = 0.25 * fz; ctx.fillStyle = '#7FA8E0'; ctx.fillRect(0, 0, W, H); ctx.restore(); K.leaves(t, { n: 6, seed: 10 }); } });
    cue(st + th, 'tock', { gain: 0.5 }); cue(st + si, 'thud', { gain: 0.8 }); cue(st + gb, 'slide', { gain: 0.7, dur: 0.8 }); cue(st + mv, 'tock', { gain: 0.8 }); }

  // 11 · he does it again: huge, then tiny, inside, and the demoness is finished; the sea goes silent
  { const st = cut(10), ag = Wd('again', 10) - st, hu = Wd('huge', 10) - st, sk = Wd('shrank', 10) - st, en = Wd('ended', 10) - st, si = Wd('silent', 10) - st;
    add({ id: 'T11', at: st, cam: [540, 980], zoom: 0.08, note: 'Hanuman swells huge, Simhika opens wide, Hanuman shrinks to a spark and flashes in; a white flash; then the sea turns calm and silent, dark with a single ripple',
      draw(lt, d, t) { sea(t, 'storm', 1100); const g = eo(seg(lt, hu - 0.1, hu + 0.8)), sh = eo(seg(lt, sk - 0.1, sk + 0.5)), dn = fade(lt, en, en + 0.8); const sc = lerp(1.0, 2.4, g) * lerp(1, 0.08, sh);
        ctx.save(); ctx.globalAlpha = 1 - dn; simhika(740, 1180, 1.25, { t, open: g * (1 - sh * 0.3) }); ctx.restore(); ocean(t, 1180, 1);
        if (dn < 0.95) fly(lerp(420, 700, sh), lerp(860, 1000, sh) + 40 * sc, sc, t, { glow: 1.0 }); flash(0.8 * Math.max(0, 1 - Math.abs(lt - en) * 4), '255,246,210');
        const sl = fade(lt, si - 0.1, si + 0.9); ctx.save(); ctx.fillStyle = `rgba(4,6,14,${0.55 * sl})`; ctx.fillRect(0, 0, W, H); ctx.restore(); if (sl > 0) { ctx.save(); ctx.globalAlpha = sl; ctx.strokeStyle = 'rgba(200,230,240,0.5)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(740, 1230, 60 + i * 60 + ((t * 40) % 60), 14 + i * 8, 0, 0, TAU); ctx.stroke(); } ctx.restore(); }
        testBar(3, 1); K.leaves(t, { n: 4, seed: 11 }); } });
    cue(st + hu, 'whoosh', { gain: 0.8 }); cue(st + sk, 'whoosh', { gain: 0.6 }); cue(st + en, 'thud', { gain: 1.0 }); cue(st + si, 'tock', { gain: 0.4 }); }

  // 12 · three tests, three answers; at morning he sees Lanka
  { const st = cut(11), tw = Wd('Three', 11) - st, th = Wd('thanks', 11) - st, cl = Wd('cleverness', 11) - st, co = Wd('courage', 11) - st, mo = Wd('morning', 11) - st, la = Wd('Lanka', 11) - st;
    add({ id: 'T12', at: st, cam: [540, 960], zoom: 0.1, note: 'sunrise over a calm sea; Hanuman flies golden toward the far dark towers of Lanka; the three-test bar fully lit; words THANKS, CLEVERNESS, COURAGE appear one under the other as spoken',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: false, mountain: false }); const ri = fade(lt, mo - 0.3, mo + 1.0); sunDisc(540, lerp(1150, 760, ri), 150, t, 0.4 + 0.5 * ri); K.rays(540, 760, t, 0.14 * ri, 9, 1700, 1.2); ocean(t, 1060); lanka(820, 1060, lerp(0.3, 0.7, fade(lt, la - 0.4, la + 0.8)), fade(lt, la - 0.4, la + 0.6));
        fly(lerp(260, 520, eo(seg(lt, 0, d))), 880 + Math.sin(t * 1.5) * 12, 1.1, t); testBar(3, fade(lt, tw - 0.2, tw + 0.4));
        [['THANKS', 500, th], ['CLEVERNESS', 590, cl], ['COURAGE', 680, co]].forEach(([w, y, tt]) => bigText(w, 540, y, 64, fade(lt, tt - 0.1, tt + 0.4), '#F6D78A')); K.leaves(t, { n: 14, seed: 12 }); } });
    cue(st + tw, 'tock', { gain: 0.6 }); cue(st + th, 'pop', { gain: 0.4 }); cue(st + cl, 'pop', { gain: 0.4 }); cue(st + co, 'thud', { gain: 0.6 }); cue(st + la, 'sparkle', { dur: 1.6, gain: 0.7 }); }

  return { shots: S, cues: CUES };
}
