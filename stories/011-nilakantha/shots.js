// THE NIGHT SHIVA DRANK THE POISON (Purana Glow). One line = one shot. Cut = L(i) - 0.15.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const TAU = Math.PI * 2;

// the poison: a slow swirl of green and violet smoke
function poisonCloud(t, cx, cy, s = 1, a = 1) {
  for (let i = 0; i < 16; i++) {
    const ang = i * 2.4 + t * 0.4, r = (120 + (i % 4) * 44) * s, x = cx + Math.cos(ang) * (70 + i * 14) * s, y = cy - i * 26 * s + Math.sin(ang * 1.3 + t) * 30 * s;
    const col = i % 2 ? '70,36,104' : '44,100,60', g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${col},${0.88 * a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
}
function orb(x, y, r, t, a = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 1.8); g.addColorStop(0, `rgba(120,255,140,${0.5 * a})`); g.addColorStop(1, 'rgba(120,255,140,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 2, y - r * 2, r * 4, r * 4);
  ctx.fillStyle = `rgba(36,24,56,${a})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.strokeStyle = `rgba(150,255,170,${0.8 * a})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  for (let i = 0; i < 5; i++) { const an = t * 1.6 + i * 1.25; ctx.fillStyle = `rgba(110,200,130,${0.5 * a})`; ctx.beginPath(); ctx.arc(x + Math.cos(an) * r * 0.5, y + Math.sin(an) * r * 0.5, r * 0.22, 0, TAU); ctx.fill(); }
}
// the blue mark on Shiva's throat (his neck is at y - 684 s)
function throat(x, y, s, a, t) {
  const cx = x, cy = y - 677 * s, g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 62 * s);
  g.addColorStop(0, `rgba(70,100,240,${0.9 * a})`); g.addColorStop(0.55, `rgba(40,70,190,${0.45 * a})`); g.addColorStop(1, 'rgba(40,70,190,0)');
  ctx.fillStyle = g; ctx.fillRect(cx - 80 * s, cy - 80 * s, 160 * s, 160 * s);
  ctx.fillStyle = `rgba(26,46,170,${0.95 * a})`; ctx.beginPath(); ctx.ellipse(cx, cy, 19 * s, 21 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = `rgba(190,215,255,${(0.5 + 0.3 * Math.sin(t * 3)) * a})`; ctx.lineWidth = 2.4 * s; ctx.beginPath(); ctx.ellipse(cx, cy, 19 * s, 21 * s, 0, 0, TAU); ctx.stroke();
}
// dark silhouette of Mount Mandara with the serpent rope, rising from the churned ocean
function mandara(t, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#241A16';
  ctx.beginPath(); ctx.moveTo(300, 1330); ctx.lineTo(470, 700); ctx.lineTo(610, 700); ctx.lineTo(780, 1330); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2E221C'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  for (let k = 0; k < 4; k++) { ctx.beginPath(); for (let u = 0; u <= 1; u += 0.05) { const px = lerp(330 + k * 6, 750 - k * 6, u) + Math.sin(u * 6 + t) * 0, py = 1260 - k * 120 + Math.sin(u * Math.PI) * 26 + Math.sin(t * 1.5 + u * 5) * 5; u === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); } ctx.stroke(); }
  ctx.fillStyle = '#18110E'; ctx.beginPath(); ctx.moveTo(-100, 1300); for (let x = -100; x <= 1180; x += 40) ctx.lineTo(x, 1300 + Math.sin(x * 0.02 + t * 1.4) * 14); ctx.lineTo(1180, 1500); ctx.lineTo(-100, 1500); ctx.closePath(); ctx.fill(); ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const fade = (lt, a, b) => eo(seg(lt, a, b));

  // 1 · HOOK: storm sky over the churned ocean, the poison rises
  { const st = cut(0), w = Wd('nectar', 0) - st;
    add({ id: 'N01', at: st, cam: [540, 800], zoom: 0.1, note: 'storm sky, dark water, poison smoke rises; chapter tag',
      draw(lt, d, t) { K.heaven({ t, mood: 'storm', y: 1300 }); mandara(t, 0.9); const r = eo(seg(lt, 0.2, d)); poisonCloud(t, 540, 1250 - r * 120, 1.5, 0.35 + 0.6 * fade(lt, w - 0.3, w + 0.8)); K.tag('BHAGAVATA PURANA', 540, 190, fade(lt, 0.4, 1.1)); K.leaves(t, { n: 10, seed: 3 }); } });
    cue(st + 0.4, 'pop', { gain: 0.4 }); cue(st + w, 'thud', { gain: 0.5 }); }

  // 2 · HALAHALA: the cloud fills the sky
  { const st = cut(1), h = Wd('Halahala', 1) - st;
    add({ id: 'N02', at: st, cam: [540, 760], zoom: 0.09, note: 'the poison cloud swallows the sky; tag HALAHALA',
      draw(lt, d, t) { K.heaven({ t, mood: 'storm', y: 1300 }); mandara(t, 0.6); poisonCloud(t, 540, 1180, 1.7, 0.85); K.tag('HALAHALA', 540, 330, fade(lt, h - 0.1, h + 0.5)); K.leaves(t, { n: 8, seed: 5 }); } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + h, 'thud', { gain: 0.6 }); }

  // 3 · everyone flees
  { const st = cut(2), ra = Wd('ran', 2) - st;
    add({ id: 'N03', at: st, cam: [540, 1000], zoom: 0.08, note: 'asuras run left, Indra on Airavata flees; smoke behind',
      draw(lt, d, t) { K.scene({ t, mood: 'storm', lamps: false }); poisonCloud(t, 900, 1100, 1.5, 0.7);
        K.elephant({ x: lerp(1000, 360, eio(seg(lt, 0, d))), y: 1180, s: 0.62, dir: -1, walk: t * 4 });
        [['brown', 0], ['rust', 1], ['grey', 2]].forEach(([k, i]) => K.asura({ x: lerp(1160 + i * 130, 140 + i * 150, eio(seg(lt, 0.1, d))), y: 1330 + (i % 2) * 18, s: 1.2, kind: k, dance: t * 2, phase: i, sad: true }));
        K.leaves(t, { n: 14, seed: 9 }); } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + ra, 'slide', { dur: 1.0, gain: 0.4 }); }

  // 4 · they go to Kailash
  { const st = cut(3), ka = Wd('Kailash', 3) - st, sv = Wd('Shiva', 3) - st;
    add({ id: 'N04', at: st, cam: [540, 760], zoom: 0.07, note: 'Kailash glows; the gods arrive from the left; tag KAILASH',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: true }); K.rays(540, 330, t, 0.08 + 0.12 * fade(lt, sv - 0.2, sv + 0.8)); K.tag('KAILASH', 540, 190, fade(lt, ka - 0.1, ka + 0.5));
        K.garuda({ x: lerp(-120, 250, eo(seg(lt, 0, 2.4))), y: 700 + Math.sin(t) * 12, s: 0.34, t, flap: 0.1, glow: 0.8 });
        K.elephant({ x: lerp(-480, 360, eo(seg(lt, 0.2, 2.8))), y: 1230, s: 0.45, walk: t * 3 });
        K.hamsa({ x: lerp(-300, 760, eo(seg(lt, 0.4, 3.0))), y: 900 + Math.sin(t * 1.2) * 10, s: 0.3, t }); K.leaves(t, { seed: 2 }); } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + sv, 'sparkle', { dur: 1.0, gain: 0.5 }); }

  // 5 · Shiva, calm, compassion
  { const st = cut(4), cp = Wd('compassion', 4) - st;
    add({ id: 'N05', at: st, cam: [540, 800], zoom: 0.07, note: 'Shiva in a warm glow; the halo blooms on \"compassion\"',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk' }); K.halo(540, 700, 520, 0.35 + 0.45 * fade(lt, cp - 0.3, cp + 0.7), t); const a = fade(lt, 0.1, 0.8);
        ctx.save(); ctx.globalAlpha = a; K.shiva({ x: 540, y: lerp(1370, 1330, a), s: 1, pose: K.POSE.bless, glow: 0.4 * fade(lt, cp - 0.3, cp + 0.7), bob: Math.sin(t * 1.2) * 3 }); ctx.restore(); K.leaves(t); } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + cp, 'sparkle', { dur: 1.2, gain: 0.6 }); }

  // 6 · Parvati beside him; the poison gathers in his hand
  { const st = cut(5), pv = Wd('Parvati', 5) - st, cu = Wd('cupped', 5) - st;
    add({ id: 'N06', at: st, cam: [540, 820], zoom: 0.08, note: 'Shiva and Parvati; a glowing dark orb of poison gathers above his open hand',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', peak: [540, 300], width: 900 });
        const b = fade(lt, pv - 0.2, pv + 0.7); ctx.save(); ctx.globalAlpha = b; K.bride({ x: 800, y: 1340, s: 0.84, sway: Math.sin(t) * 0.5, glow: 0.4 }); ctx.restore();
        K.shiva({ x: 330, y: 1330, s: 0.84, pose: K.POSE.open, staff: true, bob: Math.sin(t * 1.2) * 3 });
        const o = eo(seg(lt, cu - 0.2, cu + 1.0)); orb(lerp(150, 330, o), lerp(1180, 880, o), 18 + 60 * o, t, o); K.leaves(t); } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + pv, 'pop', { gain: 0.4 }); cue(st + cu, 'sparkle', { dur: 1.0, gain: 0.5 }); }

  // 7 · he drinks it: close-up, the orb travels into his face
  { const st = cut(6), dr = Wd('drank', 6) - st;
    add({ id: 'N07', at: st, cam: [540, 640], zoom: 0.14, note: 'close-up: eyes closed, the poison orb rises to his lips and is gone',
      draw(lt, d, t) { K.scene({ t, mood: 'night', lamps: false }); K.halo(540, 560, 480, 0.5, t);
        K.shiva({ x: 540, y: 1560, s: 1.3, pose: K.POSE.hold, staff: false, eyes: 'closed', bob: Math.sin(t * 1.0) * 2 });
        const m = eio(seg(lt, dr - 0.1, dr + 1.0)); orb(lerp(760, 548, m), lerp(1020, 640, m), lerp(64, 8, m), t, 1 - 0.9 * m); K.leaves(t, { n: 10, seed: 6 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + dr, 'slide', { dur: 1.0, gain: 0.5 }); cue(st + dr + 1.0, 'tock', { gain: 0.5 }); }

  // 8 · the blue mark glows on his throat
  { const st = cut(7), bl = Wd('blue', 7) - st;
    add({ id: 'N08', at: st, cam: [540, 740], zoom: 0.12, note: 'close-up: a deep blue glow blooms on his throat on \"blue mark\"',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', lamps: false }); const g = fade(lt, bl - 0.2, bl + 1.0); K.halo(540, 640, 460, 0.55, t);
        K.shiva({ x: 540, y: 1700, s: 1.5, pose: K.POSE.hold, staff: false, eyes: 'open', bob: 0 }); throat(540, 1700, 1.5, g, t); K.leaves(t, { n: 12, seed: 4 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + bl, 'sparkle', { dur: 1.4, gain: 0.7 }); cue(st + bl, 'thud', { gain: 0.3 }); }

  // 9 · NILAKANTHA, full figure, name tag
  { const st = cut(8), nk = Wd('Nilakantha', 8) - st;
    add({ id: 'N09', at: st, cam: [540, 800], zoom: 0.08, note: 'full figure, throat glowing, rays; tag NILAKANTHA on his name',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk' }); K.rays(540, 480, t, 0.1 + 0.12 * fade(lt, nk - 0.2, nk + 0.8), 7, 1500, 1.0); K.halo(540, 700, 520, 0.4 + 0.4 * fade(lt, nk - 0.2, nk + 0.8), t);
        K.shiva({ x: 540, y: 1330, s: 1, pose: K.POSE.bless, bob: Math.sin(t * 1.2) * 3 }); throat(540, 1330, 1, 1, t); K.tag('NILAKANTHA', 540, 190, fade(lt, nk - 0.1, nk + 0.5), 40); K.leaves(t); } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + nk, 'sparkle', { dur: 1.4, gain: 0.6 }); cue(st + nk, 'pop', { gain: 0.4 }); }

  // 10 · the gods bow
  { const st = cut(9), bw = Wd('bowed', 9) - st;
    add({ id: 'N10', at: st, cam: [540, 900], zoom: 0.08, note: 'gods bow before Shiva; the churning continues on the horizon',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: true }); const dip = eo(seg(lt, bw - 0.2, bw + 0.8)) * 26;
        K.shiva({ x: 540, y: 1330, s: 0.78, pose: K.POSE.bless, bob: Math.sin(t * 1.2) * 3 }); throat(540, 1330, 0.78, 1, t);
        K.garuda({ x: 190, y: 640 + dip, s: 0.36, t, flap: 0.1, glow: 0.8 }); K.elephant({ x: 170, y: 1240 + dip * 0.6, s: 0.42, walk: 0 }); K.hamsa({ x: 880, y: 760 + dip, s: 0.32, t });
        [['brown', 0], ['grey', 1]].forEach(([k, i]) => K.asura({ x: 860 + i * 130, y: 1340 + dip * 0.5, s: 1.0, kind: k, dance: 0, phase: i })); K.leaves(t, { seed: 7 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + bw, 'sparkle', { dur: 0.9, gain: 0.4 }); }

  // 11 · FINALE: night, lamps, Shiva and Parvati glowing
  { const st = cut(10), po = Wd('poison', 10) - st;
    add({ id: 'N11', at: st, cam: [540, 960], zoom: 0.1, note: 'night Kailash, Shiva and Parvati, rows of lamps light up; closing line',
      draw(lt, d, t) { K.scene({ t, mood: 'night', lamps: true }); K.rays(540, 300, t, 0.16, 7, 1600, 1.1);
        K.shiva({ x: 330, y: 1330, s: 0.82, pose: K.POSE.hold, glow: 0.5 }); throat(330, 1330, 0.82, 1, t); K.bride({ x: 760, y: 1330, s: 0.82, glow: 0.5 });
        const la = fade(lt, po - 0.3, po + 1.2); ctx.save(); ctx.globalAlpha = la;
        [[1376, 1.2, 16], [1436, 1.6, 12], [1510, 2.1, 9]].forEach(([yy, sc, n], r) => K.diyas(yy, t + r, { n, x0: -10 + r * 20, x1: 1090 - r * 20, s: sc })); ctx.restore(); K.leaves(t, { n: 36, seed: 8 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + po, 'sparkle', { dur: 1.6, gain: 0.7 }); }

  return { shots: S, cues: CUES };
}
