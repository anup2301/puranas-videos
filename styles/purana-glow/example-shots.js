// THE NIGHT SHIVA GOT MARRIED: the shot list (the only file that changes per video, with script.json).
// A shot: { id, at, cam: [cx, cy], zoom, note, draw(lt, d, t) }  · lt = time in shot, d = shot length, t = film time.
// It runs until the next shot's `at`; the last one ends at T.dur. Cut = L(i) - 0.15 (the picture dissolves in just before its line).
// Sound: cue(t, type, { gain, dur }): whoosh · slide · pop · sparkle · thud · tock · zip (see tools/mix.py).
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const fade = (lt, a, b) => eo(seg(lt, a, b));

  // ── 1 · HOOK: Kailash glowing, lamps flickering, the chapter tag ────────────
  { const st = cut(0), w = Wd('wedding', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.1, note: 'Kailash at dusk, lamps, tag fades in, the wedding glow on "wedding"',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk' }); K.rays(540, 330, t, 0.1 + 0.1 * fade(lt, w - 0.2, w + 0.6)); K.tag('SHIVA PURANA', 540, 190, fade(lt, 0.4, 1.1)); K.leaves(t); } });
    cue(st + 0.4, 'pop', { gain: 0.4 }); cue(st + w, 'sparkle', { dur: 1.0, gain: 0.5 }); }

  // ── 2 · GARUDA + VISHNU fly in over a golden sky ───────────────────────────
  { const st = cut(1), g = Wd('garuda', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.08, note: 'golden sky, Garuda with Vishnu glides toward us',
      draw(lt, d, t) { K.heaven({ t, mood: 'gold' }); const p = eio(seg(lt, 0, d));
        K.garuda({ x: lerp(500, 540, p), y: lerp(380, 820, p), s: lerp(0.55, 1.0, p), t: lt * 1.4 + 1, flap: 0.14, glow: 1 }); K.leaves(t, { n: 12, seed: 4 }); } });
    cue(st, 'whoosh'); cue(st + g, 'sparkle', { dur: 0.8, gain: 0.4 }); }

  // ── 3 · INDRA'S ELEPHANT + BRAHMA'S SWAN arrive over Kailash ───────────────
  { const st = cut(2), sw = Wd('brahma', 2) - st, ind = Wd('indra', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.07, note: 'wide Kailash, Garuda far left, elephant floats in, swan arrives on "Brahma"',
      draw(lt, d, t) { K.scene({ t, mood: 'dawn', lamps: true });
        K.garuda({ x: 220 + Math.sin(t * 0.8) * 10, y: 560 + Math.sin(t * 1.1) * 12, s: 0.3, t, flap: 0.1, glow: 0.8 });
        const e = eo(seg(lt, ind - 0.1, ind + 1.0)); K.elephant({ x: lerp(-380, 520, e), y: 1110 + Math.sin(t * 1.4) * 10, s: 0.5, walk: t * 3 });
        const b = eo(seg(lt, sw - 0.1, sw + 1.0)); K.hamsa({ x: lerp(1500, 840, b), y: 640 + Math.sin(t * 1.3) * 10, s: 0.36, t }); K.leaves(t, { seed: 2 }); } });
    cue(st, 'whoosh'); cue(st + ind, 'slide', { dur: 0.9, gain: 0.4 }); cue(st + sw, 'slide', { dur: 0.9, gain: 0.4 }); }

  // ── 4 · SHIVA, hero shot ──────────────────────────────────────────────────
  { const st = cut(3), sh = Wd('shiva', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.07, focus: { at: sh, x: 540, y: 700, zoom: 0.06 }, note: 'Shiva stands in the glow; his halo blooms on "Shiva"',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk' }); K.halo(540, 700, 520, fade(lt, sh - 0.2, sh + 0.7) * 0.7, t);
        const a = fade(lt, 0.15, 0.9); ctx.save(); ctx.globalAlpha = a; K.shiva({ t, x: 540, y: lerp(1360, 1330, a), s: 1, pose: K.POSE.hold, bob: Math.sin(t * 1.2) * 3 }); ctx.restore(); K.glints(540, 640, 320, lt - sh); K.leaves(t); } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + sh, 'sparkle', { dur: 1.2, gain: 0.6 }); cue(st + sh, 'thud', { gain: 0.3 }); }

  // ── 5 · "no chariot": a dark silhouette of Nandi walks in the mist ──────────
  { const st = cut(4), ch = Wd('chariot', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.06, note: 'dark mystery: Nandi as a silhouette crossing the clouds',
      draw(lt, d, t) { K.heaven({ t, mood: 'storm', y: 1260 }); K.silhouette('#2A201C', () => K.nandi({ x: lerp(160, 700, eio(seg(lt, 0, d))), y: 1190, s: 0.95, walk: t * 5, blanket: false })); K.leaves(t, { n: 8, seed: 6 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ch, 'tock', { gain: 0.5 }); }

  // ── 6 · reveal: Nandi turns white, Shiva beside him ─────────────────────────
  { const st = cut(5), nd = Wd('nandi', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 900], zoom: 0.08, note: 'silhouette dissolves into colour on "Nandi": Shiva stands by his white bull',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk' }); const a = fade(lt, nd - 0.25, nd + 0.6);
        K.silhouette('#2A201C', () => K.nandi({ x: 690, y: 1330, s: 0.92, walk: 0, blanket: false })); ctx.save(); ctx.globalAlpha = a; K.nandi({ x: 690, y: 1330, s: 0.92, walk: 0 }); K.shiva({ t, x: 260, y: 1330, s: 0.76, pose: K.POSE.hip, staff: true }); ctx.restore(); K.leaves(t); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + nd, 'sparkle', { dur: 1.0, gain: 0.6 }); }

  // ── 7 · the celebration: asuras and ganas dance under festival flags ────────
  { const st = cut(6), as = Wd('asuras', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1100], zoom: 0.09, note: 'bunting, a row of dancing asuras and ganas',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', flags: true });
        const kinds = ['brown', 'grey', 'rust', 'grey', 'brown', 'rust'];
        kinds.forEach((k, i) => { const a = fade(lt, 0.1 + i * 0.09, 0.5 + i * 0.09); ctx.save(); ctx.globalAlpha = a; K.asura({ x: 130 + i * 164, y: 1340 + (i % 2) * 22, s: 1.45, kind: k, dance: t, phase: i * 0.9 }); ctx.restore(); }); K.leaves(t, { n: 32, seed: 3 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + as, 'pop', { gain: 0.4 }); }

  // ── 8 · the bride, about to set out ───────────────────────────────────────
  { const st = cut(7), br = Wd('bride', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 820], zoom: 0.08, note: 'the veiled bride under festival flags, garland in hand',
      draw(lt, d, t) { K.scene({ t, mood: 'dusk', flags: true, peak: [330, 330], width: 760 }); const a = fade(lt, 0.1, 0.8); ctx.save(); ctx.globalAlpha = a; K.bride({ x: 540, y: lerp(1360, 1330, a), s: 1, sway: Math.sin(t * 1.1) }); ctx.restore(); K.leaves(t, { seed: 5 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + br, 'pop', { gain: 0.4 }); }

  // ── 9 · Parvati close-up, golden glow ───────────────────────────────────────
  { const st = cut(8), pv = Wd('parvati', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.1, note: 'close-up of the bride in a golden glow on "Parvati"',
      draw(lt, d, t) { K.heaven({ t, mood: 'dawn', y: 1280 }); K.halo(540, 640, 560, 0.6 + 0.4 * fade(lt, pv - 0.2, pv + 0.6), t);
        K.bride({ x: 540, y: 1410, s: 1.22, sway: Math.sin(t) * 0.6, glow: 0.8 }); K.leaves(t, { n: 14, seed: 7 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + pv, 'sparkle', { dur: 1.0, gain: 0.5 }); }

  // ── 10 · FINALE: a million lamps, the pair, the whole mountain glowing ────────
  { const st = cut(9), lamps = Wd('lamps', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.1, note: 'night, Kailash glowing, Shiva and Parvati, rows of lamps light up on "lamps"',
      draw(lt, d, t) { K.scene({ t, mood: 'night', lamps: true }); K.rays(540, 300, t, 0.16, 7, 1600, 1.1);
        K.shiva({ t, x: 330, y: 1330, s: 0.82, pose: K.POSE.hold, glow: 0.5 }); K.bride({ x: 760, y: 1330, s: 0.82, glow: 0.5 });
        const la = fade(lt, lamps - 0.3, lamps + 1.2); ctx.save(); ctx.globalAlpha = la;
        [[1376, 1.2, 16], [1436, 1.6, 12], [1510, 2.1, 9]].forEach(([yy, sc, n], r) => K.diyas(yy, t + r, { n, x0: -10 + r * 20, x1: 1090 - r * 20, s: sc })); ctx.restore(); K.leaves(t, { n: 36, seed: 8 }); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + lamps, 'sparkle', { dur: 1.6, gain: 0.7 }); }

  return { shots: S, cues: CUES };
}
