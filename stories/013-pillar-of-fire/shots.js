// THE PILLAR OF FIRE (Shiva Purana). Purana Glow. One line = one shot. Cut = L(i) - 0.15.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const TAU = Math.PI * 2;

// the endless pillar of light, from above the frame to below it
function pillar(t, a = 1, xc = 540, w = 190) {
  ctx.save(); ctx.globalAlpha = a;
  const g = ctx.createLinearGradient(xc - w, 0, xc + w, 0);
  g.addColorStop(0, 'rgba(255,190,70,0)'); g.addColorStop(0.28, 'rgba(255,200,90,0.55)'); g.addColorStop(0.5, 'rgba(255,250,225,0.98)'); g.addColorStop(0.72, 'rgba(255,200,90,0.55)'); g.addColorStop(1, 'rgba(255,190,70,0)');
  ctx.fillStyle = g; ctx.fillRect(xc - w, -400, 2 * w, 2300);
  for (let i = 0; i < 9; i++) { const yy = ((i * 270 + t * 160) % 2300) - 400; const gg = ctx.createRadialGradient(xc, yy, 0, xc, yy, 200); gg.addColorStop(0, 'rgba(255,255,235,0.5)'); gg.addColorStop(1, 'rgba(255,255,235,0)'); ctx.fillStyle = gg; ctx.fillRect(xc - 220, yy - 220, 440, 440); }
  ctx.restore();
}
function boar(x, y, s = 1, dir = 1, t = 0, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(dir * s, s);
  const gg = ctx.createRadialGradient(0, -90, 0, 0, -90, 260); gg.addColorStop(0, 'rgba(120,170,255,0.5)'); gg.addColorStop(1, 'rgba(120,170,255,0)'); ctx.fillStyle = gg; ctx.fillRect(-280, -360, 560, 560);
  const fill = (path, col) => { ctx.fillStyle = col; path(); ctx.fill(); ctx.strokeStyle = 'rgba(255,236,180,0.75)'; ctx.lineWidth = 3; ctx.stroke(); };
  for (const lx of [-80, -30, 40, 90]) fill(() => { ctx.beginPath(); ctx.roundRect(lx - 12, -40, 24, 60 + Math.sin(t * 6 + lx) * 5, 8); }, '#4A3A30');
  fill(() => { ctx.beginPath(); ctx.ellipse(0, -100, 130, 74, 0, 0, TAU); }, '#6A5546');
  fill(() => { ctx.beginPath(); ctx.ellipse(138, -88, 62, 52, 0.1, 0, TAU); }, '#725C4C');
  fill(() => { ctx.beginPath(); ctx.ellipse(196, -72, 34, 24, 0.2, 0, TAU); }, '#7E6656');
  fill(() => { ctx.beginPath(); ctx.moveTo(150, -132); ctx.lineTo(176, -176); ctx.lineTo(196, -128); ctx.closePath(); }, '#5A463A');
  ctx.fillStyle = '#F2E6C4'; ctx.beginPath(); ctx.moveTo(186, -62); ctx.quadraticCurveTo(216, -70, 228, -112); ctx.quadraticCurveTo(200, -84, 178, -52); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1B1210'; ctx.beginPath(); ctx.arc(150, -98, 6, 0, TAU); ctx.fill(); ctx.restore();
}
function ketaki(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.rotate((i / 7) * TAU); ctx.fillStyle = i % 2 ? '#F4EAC8' : '#EAD9A4'; ctx.beginPath(); ctx.ellipse(0, -52, 22, 56, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(160,120,60,0.7)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = '#E2AA3C'; ctx.beginPath(); ctx.arc(0, 0, 16, 0, TAU); ctx.fill(); ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const fade = (lt, a, b) => eo(seg(lt, a, b));

  // 1 · HOOK: a blazing pillar in a night sky; Brahma's swan above, a boar's glow below
  { const st = cut(0), lie = Wd('lied', 0) - st;
    add({ id: 'P01', at: st, cam: [540, 760], zoom: 0.1, note: 'night; the endless pillar blazes; tiny swan and boar either side; tag SHIVA PURANA',
      draw(lt, d, t) { K.scene({ t, mood: 'night', lamps: false }); pillar(t, 1); K.rays(540, 600, t, 0.14, 7, 1700, 1.2); K.tag('SHIVA PURANA', 540, 190, fade(lt, 0.3, 1.0));
        K.hamsa({ x: 200, y: 420 - lt * 18, s: 0.3, t }); boar(880, 1180 + lt * 14, 0.5, -1, t); K.leaves(t, { n: 10, seed: 3 }); } });
    cue(st + 0.3, 'whoosh', { gain: 0.5 }); cue(st + lie, 'thud', { gain: 0.5 }); }

  // 2 · the argument: Brahma on his swan, Vishnu on Garuda, face to face
  { const st = cut(1), br = Wd('Brahma', 1) - st, vi = Wd('Vishnu', 1) - st;
    add({ id: 'P02', at: st, cam: [540, 800], zoom: 0.08, note: 'two gods hover in a gold sky, glaring at each other',
      draw(lt, d, t) { K.heaven({ t, mood: 'gold', y: 1300 }); const a = fade(lt, br - 0.2, br + 0.6), b = fade(lt, vi - 0.2, vi + 0.6);
        ctx.save(); ctx.globalAlpha = a; K.hamsa({ x: 250, y: 760, s: 0.55, t }); ctx.restore(); ctx.save(); ctx.globalAlpha = b; K.garuda({ x: 820, y: 700, s: 0.5, t, flap: 0.1, glow: 0.7 }); ctx.restore(); K.leaves(t, { seed: 2 }); } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + br, 'pop', { gain: 0.4 }); cue(st + vi, 'pop', { gain: 0.4 }); }

  // 3 · the pillar bursts up between them
  { const st = cut(2), pl = Wd('pillar', 2) - st;
    add({ id: 'P03', at: st, cam: [540, 800], zoom: 0.07, note: 'the pillar blasts up between the two gods; they recoil',
      draw(lt, d, t) { K.heaven({ t, mood: 'gold', y: 1300 }); const p = eo(seg(lt, pl - 0.3, pl + 0.8)); pillar(t, p, 540, 80 + 110 * p); K.rays(540, 700, t, 0.1 * p, 7, 1700, 1.2);
        K.hamsa({ x: 150 - p * 40, y: 760, s: 0.5, t }); K.garuda({ x: 930 + p * 40, y: 700, s: 0.46, t, flap: 0.12, glow: 0.7 }); K.leaves(t, { seed: 4 }); } });
    cue(st + pl, 'thud', { gain: 0.8 }); cue(st + pl, 'whoosh', { gain: 0.6 }); }

  // 4 · the voice: whoever finds the end
  { const st = cut(3), en = Wd('end', 3) - st;
    add({ id: 'P04', at: st, cam: [540, 720], zoom: 0.08, note: 'close on the pillar; tag NO BEGINNING, NO END; the challenge is spoken',
      draw(lt, d, t) { K.heaven({ t, mood: 'gold', y: 1300 }); pillar(t, 1, 540, 190); K.halo(540, 640, 600, 0.5, t); K.tag('A VOICE FROM THE FIRE', 540, 200, fade(lt, 0.1, 0.8), 30); K.leaves(t, { seed: 6 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + en, 'sparkle', { dur: 1.0, gain: 0.5 }); }

  // 5 · Vishnu as a boar digs down
  { const st = cut(4), bo = Wd('boar', 4) - st;
    add({ id: 'P05', at: st, cam: [540, 1000], zoom: 0.1, note: 'ground cut-away: the boar tunnels down beside the glowing pillar base',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', lamps: false }); ctx.fillStyle = '#2B1D18'; ctx.fillRect(0, 1330, W, 700); pillar(t, 0.9, 540, 170); const dd = eio(seg(lt, bo, d)); boar(lerp(900, 640, dd), lerp(1250, 1700, dd), 0.7, -1, t, 0.55); K.tag('VISHNU DIGS DOWN', 540, 190, fade(lt, 0.1, 0.7), 30); K.leaves(t, { n: 10, seed: 8 }); } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + bo, 'slide', { dur: 1.2, gain: 0.5 }); }

  // 6 · Brahma as a swan flies up
  { const st = cut(5), sw = Wd('swan', 5) - st;
    add({ id: 'P06', at: st, cam: [540, 600], zoom: 0.1, note: 'the swan climbs past the clouds beside the pillar',
      draw(lt, d, t) { K.heaven({ t, mood: 'gold', y: 1300 }); pillar(t, 0.9, 540, 170); const u = eio(seg(lt, sw - 0.2, d)); K.hamsa({ x: lerp(250, 760, u), y: lerp(1300, 300, u), s: 0.5, t }); K.tag('BRAHMA FLIES UP', 540, 190, fade(lt, 0.1, 0.7), 30); K.leaves(t, { seed: 9 }); } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + sw, 'slide', { dur: 1.2, gain: 0.5 }); }

  // 7 · Vishnu returns and admits
  { const st = cut(6), ad = Wd('admitted', 6) - st;
    add({ id: 'P07', at: st, cam: [540, 860], zoom: 0.08, note: 'Vishnu back at the base of the pillar, head bowed; tag HE TOLD THE TRUTH',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', lamps: true }); pillar(t, 0.85, 540, 170); const dip = eo(seg(lt, ad - 0.3, ad + 0.7)) * 24; K.garuda({ x: 250, y: 1020 + dip, s: 0.56, t, flap: 0.05, glow: 0.9 }); K.tag('HE TOLD THE TRUTH', 540, 190, fade(lt, ad - 0.2, ad + 0.5), 30); K.leaves(t, { seed: 5 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ad, 'sparkle', { dur: 1.0, gain: 0.5 }); }

  // 8 · the ketaki flower and the lie
  { const st = cut(7), kt = Wd('ketaki', 7) - st, sw = Wd('swear', 7) - st;
    add({ id: 'P08', at: st, cam: [540, 640], zoom: 0.1, note: 'a white ketaki flower drifts down past the swan; Brahma leans to it; tag THE LIE',
      draw(lt, d, t) { K.heaven({ t, mood: 'dawn', y: 1300 }); pillar(t, 0.7, 540, 150); K.hamsa({ x: 300, y: 760, s: 0.6, t });
        const f = eo(seg(lt, kt - 0.4, kt + 1.2)); ketaki(lerp(920, 640, f), lerp(120, 760, f) + Math.sin(t * 2) * 10, 0.9, t * 0.8); K.tag('THE LIE', 540, 200, fade(lt, sw - 0.1, sw + 0.5), 36); K.leaves(t, { seed: 11 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + kt, 'pop', { gain: 0.4 }); cue(st + sw, 'tock', { gain: 0.6 }); }

  // 9 · Shiva appears, the lie is exposed
  { const st = cut(8), sh = Wd('Shiva', 8) - st;
    add({ id: 'P09', at: st, cam: [540, 800], zoom: 0.08, note: 'the pillar parts; Shiva steps out in a blaze of light, the swan recoils',
      draw(lt, d, t) { K.scene({ t, mood: 'night', lamps: false }); const p = eo(seg(lt, sh - 0.2, sh + 1.0)); pillar(t, 1 - 0.45 * p, 540, 190); K.rays(540, 640, t, 0.16 * p, 7, 1700, 1.2); K.halo(540, 700, 560, 0.7 * p, t);
        ctx.save(); ctx.globalAlpha = p; K.shiva({ x: 540, y: lerp(1420, 1340, p), s: 1, pose: K.POSE.bless, glow: 0.6, bob: Math.sin(t * 1.2) * 3 }); ctx.restore(); K.hamsa({ x: 880, y: 420 + (1 - p) * 40, s: 0.3, t }); K.leaves(t, { n: 14, seed: 7 }); } });
    cue(st + sh, 'sparkle', { dur: 1.4, gain: 0.7 }); cue(st + sh, 'thud', { gain: 0.6 }); }

  // 10 · Vishnu honored, Brahma rebuked
  { const st = cut(9), ho = Wd('honored', 9) - st, re = Wd('rebuked', 9) - st;
    add({ id: 'P10', at: st, cam: [540, 860], zoom: 0.07, note: 'Shiva between them: Vishnu glows, Brahma dims and bows',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: true }); K.shiva({ x: 540, y: 1330, s: 0.8, pose: K.POSE.bless, glow: 0.4, bob: Math.sin(t * 1.2) * 3 });
        const g = fade(lt, ho - 0.2, ho + 0.8); K.halo(250, 900, 260 * (0.5 + g), 0.6 * g, t); K.garuda({ x: 250, y: 900, s: 0.5, t, flap: 0.08, glow: 0.4 + 0.6 * g });
        const dm = fade(lt, re - 0.2, re + 0.8); ctx.save(); ctx.globalAlpha = 1 - 0.4 * dm; K.hamsa({ x: 840, y: 960 + dm * 70, s: 0.5, t }); ctx.restore(); K.leaves(t, { seed: 12 }); } });
    cue(st + ho, 'sparkle', { dur: 1.0, gain: 0.6 }); cue(st + re, 'thud', { gain: 0.4 }); }

  // 11 · FINALE: night Kailash, lamps, the lesson
  { const st = cut(10), tr = Wd('truth', 10) - st;
    add({ id: 'P11', at: st, cam: [540, 960], zoom: 0.1, note: 'night; Shiva in lamplight, the pillar glow behind; lamps rise',
      draw(lt, d, t) { K.scene({ t, mood: 'night', lamps: true }); pillar(t, 0.28, 540, 230); K.rays(540, 300, t, 0.16, 7, 1600, 1.1); K.shiva({ x: 540, y: 1330, s: 0.9, pose: K.POSE.hold, glow: 0.5, bob: Math.sin(t * 1.1) * 3 });
        const la = fade(lt, tr - 0.2, tr + 1.2); ctx.save(); ctx.globalAlpha = la; [[1376, 1.2, 16], [1436, 1.6, 12], [1510, 2.1, 9]].forEach(([yy, sc, n], r) => K.diyas(yy, t + r, { n, x0: -10 + r * 20, x1: 1090 - r * 20, s: sc })); ctx.restore(); K.leaves(t, { n: 36, seed: 8 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + tr, 'sparkle', { dur: 1.6, gain: 0.7 }); }

  return { shots: S, cues: CUES };
}
