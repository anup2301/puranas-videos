// HANUMAN AND SIMHIKA (Valmiki Ramayana, Sundara Kanda 1). One line = one shot.
import { ctx, lerp, seg, eo, circle, ell, poly } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
const { hanuman, ocean } = K;
const show = (a, draw) => { ctx.save(); ctx.globalAlpha *= a; draw(); ctx.restore(); };
function say(txt, y, size, a) { show(a, () => { ctx.font = `700 ${size}px Cinzel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 20; ctx.fillStyle = '#FFD772'; ctx.fillText(txt, 540, y); }); }
const tag = (txt, a = 1) => K.tag(txt, 540, 180, a, 52);
const sea = (t, mood, y = 1150) => { K.scene({ t, mood, lamps: false, mountain: false }); ocean(t, y); };
const fly = (x, y, s, t) => hanuman(x, y, s, { pose: 'jump', adult: true, rot: 0.5, t, glow: 0.8 });
function pull(x, y, a, t) { show(a, () => { ell(x, 1400, 230, 60, '#06040A'); for (let i = -2; i <= 2; i++) poly([[x + i * 50 - 22, 1400], [x + i * 50 + 22, 1400], [x + i * 18 + Math.sin(t * 6 + i) * 14, y]], 'rgba(20,8,32,0.75)'); }); }
function simhika(x, y, r, t) {
  for (let i = -3; i <= 3; i++) for (let j = 0; j < 6; j++) circle(x + i * r * 0.34 + Math.sin(t * 2 + i + j) * 24, y - r * 0.5 + Math.abs(i) * 30 - j * 38, 34 - j * 4, '#10201C');
  ell(x, y, r, r, '#1E3A34'); ell(x, y + r * 0.25, r * 0.7, r * 0.6, '#8E1F2C'); ell(x, y + r * 0.35, r * 0.38, r * 0.32, '#22060C');
  for (let i = -2; i <= 2; i++) { const fx = x + i * r * 0.22; poly([[fx - r * 0.08, y - r * 0.3], [fx + r * 0.08, y - r * 0.3], [fx, y - r * 0.04]], '#F4EBD0'); }
  [-1, 1].forEach((d) => { circle(x + d * r * 0.4, y - r * 0.55, r * 0.15, '#FF5030'); circle(x + d * r * 0.4, y - r * 0.55, r * 0.06, '#140406'); });
}

export function buildShots() {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const at = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const w = (word, i) => Wd(word, i) - at(i);
  const f = (lt, a, len = 0.6) => eo(seg(lt, a - 0.1, a + len));
  const shot = (i, note, draw) => S.push({ id: 'C0' + (i + 1), at: at(i), cam: [540, 980], zoom: 0.09, note, draw });

  shot(0, 'shadow tendrils grab Hanuman in the first second', (lt, d, t) => { sea(t, 'dusk');
    const g = f(lt, 0.2, 1.2), sh = Math.sin(t * 30) * 14 * g, y = lerp(820, 980, f(lt, w('pulling', 0), 1.2));
    pull(540, lerp(1400, y + 40, g), 1, t); fly(540 + sh, y, 2.2, t);
    say('KHEENCH KAUN RAHA HAI?', 1560, 60, f(lt, w('pulling', 0))); tag('ACHANAK RUK GAYE!'); });
  cue(0.2, 'thud', { gain: 1.0 }); cue(w('pulling', 0), 'slide', { gain: 0.8, dur: 1.2 });

  shot(1, 'Simhika rises in the water', (lt, d, t) => { sea(t, 'dusk', 900);
    simhika(540, lerp(1900, 1180, f(lt, w('sea', 1), 1.0)), 330, t); fly(300, 760, 1.3, t);
    say('SIMHIKA', 1580, 130, f(lt, w('Simhika', 1))); tag('NEECHE DEKHA'); });
  cue(at(1) + w('Simhika', 1), 'thud', { gain: 0.9 });

  shot(2, 'memory of the warning', (lt, d, t) => { K.heaven({ t, mood: 'gold', y: 1400 });
    fly(540, 900, 2.6, t); K.halo(540, 800, 500, 0.6, t);
    say('SAAVDHAN REHNA!', 1540, 80, f(lt, w('warned', 2))); tag('SUGRIV KI CHETAAVNI'); });
  cue(at(2) + w('warned', 2), 'sparkle', { dur: 0.9, gain: 0.6 });

  shot(3, 'Hanuman grows, the mouth opens wider', (lt, d, t) => { sea(t, 'dusk', 1000);
    const g = f(lt, w('grow', 3), 1.2), o = f(lt, w('wide', 3), 0.8);
    simhika(680, 1300, lerp(240, 430, o), t); fly(300, lerp(850, 900, g), lerp(1.5, 2.8, g), t); tag('TAKKAR'); });
  cue(at(3) + w('grow', 3), 'slide', { gain: 0.6, dur: 1.2 }); cue(at(3) + w('wide', 3), 'thud', { gain: 0.8 });

  shot(4, 'tiny Hanuman dives in, flash from inside', (lt, d, t) => { sea(t, 'dusk', 900);
    const s = f(lt, w('small', 4), 0.35), dive = f(lt, w('dove', 4), 0.6), hit = f(lt, w('defeated', 4), 0.3);
    simhika(560 + Math.sin(t * 40) * 24 * hit, 1150, 430, t);
    if (dive < 0.98) fly(lerp(220, 560, dive), lerp(520, 1280, dive), lerp(2.4, 0.6, s), t);
    K.halo(560, 1270, 650 * hit, hit, t); say('ANDAR SE VAAR!', 400, 100, hit); tag('CHATURAI'); });
  cue(at(4) + w('dove', 4), 'whoosh', { gain: 0.9 }); cue(at(4) + w('defeated', 4), 'thud', { gain: 1.0 });

  shot(5, 'Simhika sinks, Hanuman rises', (lt, d, t) => { K.scene({ t, mood: 'dawn', lamps: false, mountain: false });
    simhika(560, lerp(1200, 2300, f(lt, w('sank', 5), 1.6)), 300, t); ocean(t, 1200);
    fly(540, lerp(1150, 880, f(lt, w('rose', 5), 1.4)), 2.2, t); tag('JEET!', f(lt, w('sank', 5))); });
  cue(at(5) + w('rose', 5), 'whoosh', { gain: 0.8 });

  shot(6, 'golden Lanka, a figure at the gate', (lt, d, t) => { sea(t, 'dawn', 1350);
    poly([[380, 1400], [380, 1060], [450, 960], [520, 1060], [560, 1060], [640, 860], [720, 1060], [760, 1060], [830, 940], [900, 1060], [900, 1400]], '#C8901E');
    ell(640, 1400, 80, 190, '#2A1206');
    const g = f(lt, w('stood', 6), 0.6); show(g, () => { ell(640, 1310, 40, 80, '#0C0508'); circle(640, 1205, 34, '#0C0508'); [-14, 14].forEach((d2) => circle(640 + d2, 1200, 7, '#FF5030')); });
    fly(220, 820 + Math.sin(t * 1.5) * 14, 1.7, t); say('KAUN KHADA THA?', 1580, 80, g); tag('SONE KI LANKA'); });
  cue(at(6) + w('Lanka', 6), 'sparkle', { dur: 1.2, gain: 0.7 }); cue(at(6) + w('stood', 6), 'thud', { gain: 0.8 });

  return { shots: S, cues: CUES };
}
