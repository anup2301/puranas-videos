// HANUMAN AND SURASA (Valmiki Ramayana, Sundara Kanda 1). One line = one shot.
import { ctx, lerp, seg, eo, circle, ell, poly } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
const { hanuman, ocean } = K;
const show = (a, draw) => { ctx.save(); ctx.globalAlpha *= a; draw(); ctx.restore(); };
function say(txt, y, size, a) { show(a, () => { ctx.font = `700 ${size}px Cinzel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 20; ctx.fillStyle = '#FFD772'; ctx.fillText(txt, 540, y); }); }
const tag = (txt, a = 1) => K.tag(txt, 540, 180, a, 52);
const sea = (t, mood, y = 1150) => { K.scene({ t, mood, lamps: false, mountain: false }); ocean(t, y); };
const fly = (x, y, s, t) => hanuman(x, y, s, { pose: 'jump', adult: true, rot: 0.5, t, glow: 0.8 });
// Surasa: a serpent head on a long neck with a wide open mouth
function surasa(x, y, r, t) {
  for (let i = 1; i < 10; i++) circle(x + Math.sin(i * 0.7 + t) * 50, y + r * 0.6 + i * 80, Math.max(40, r * 0.42 - i * 5), '#241236');
  ell(x, y, r, r * 1.05, '#2E1745'); ell(x, y + r * 0.18, r * 0.72, r * 0.68, '#8E1F2C'); ell(x, y + r * 0.28, r * 0.4, r * 0.36, '#2A0710');
  for (let i = -2; i <= 2; i++) { const fx = x + i * r * 0.24; poly([[fx - r * 0.08, y - r * 0.44], [fx + r * 0.08, y - r * 0.44], [fx, y - r * 0.18]], '#FFF3DC'); poly([[fx - r * 0.07, y + r * 0.8], [fx + r * 0.07, y + r * 0.8], [fx, y + r * 0.58]], '#FFF3DC'); }
  [-1, 1].forEach((d) => { circle(x + d * r * 0.42, y - r * 0.74, r * 0.14, '#FFB030'); circle(x + d * r * 0.42, y - r * 0.74, r * 0.06, '#1A0508'); });
}

export function buildShots() {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const at = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const w = (word, i) => Wd(word, i) - at(i);
  const f = (lt, a, len = 0.6) => eo(seg(lt, a - 0.1, a + len));
  const shot = (i, note, draw) => S.push({ id: 'C0' + (i + 1), at: at(i), cam: [540, 980], zoom: 0.09, note, draw });

  shot(0, 'mouth bursts from the sea in the first second', (lt, d, t) => { sea(t, 'dusk');
    surasa(700, lerp(1900, 1100, f(lt, 0.15, 0.7)), 330, t); fly(lerp(120, 380, lt / d), lerp(480, 620, lt / d), 1.9, t);
    tag('BEECH SAMUNDAR MEIN'); });
  cue(0.15, 'thud', { gain: 1.0 }); cue(w('flying', 0), 'whoosh', { gain: 0.8 });

  shot(1, 'Surasa rises tall, sent by the gods', (lt, d, t) => { sea(t, 'dusk');
    K.halo(540, 760, 560, 0.5 * f(lt, w('gods', 1)), t); surasa(540, 920, 290, t);
    say('SURASA', 420, 130, f(lt, w('Surasa', 1))); tag('DEVTAON KI PARIKSHA', f(lt, w('gods', 1))); });
  cue(at(1) + w('Surasa', 1), 'thud', { gain: 0.6 }); cue(at(1) + w('gods', 1), 'sparkle', { dur: 1.0, gain: 0.5 });

  shot(2, 'face to face: food, and Ram comes first', (lt, d, t) => { sea(t, 'dusk');
    surasa(790, 1050, 250, t); fly(260, 760 + Math.sin(t * 2) * 12, 1.8, t);
    const b = f(lt, w('First', 2), 0.3);
    say('"TUM MERA BHOJAN HO"', 1500, 58, 1 - b); say('"PEHLE RAM KA KAAM"', 1500, 62, b); tag('HANUMAN vs SURASA'); });
  cue(at(2) + w('food', 2), 'thud', { gain: 0.6 }); cue(at(2) + w('Ram', 2), 'sparkle', { dur: 0.8, gain: 0.5 });

  shot(3, 'both keep growing', (lt, d, t) => { sea(t, 'dusk', 1300);
    const g = f(lt, w('grew', 3), d * 0.7);
    fly(lerp(250, 290, g), lerp(1000, 920, g), lerp(1.4, 2.7, g), t); surasa(lerp(830, 760, g), 1100, lerp(190, 420, g), t);
    say('AUR BADA!', 1540, 110, f(lt, w('even', 3))); tag('MUKABLA'); });
  cue(at(3) + w('grew', 3), 'slide', { gain: 0.6, dur: 1.4 }); cue(at(3) + w('even', 3), 'thud', { gain: 0.8 });

  shot(4, 'hundred yojana mouth, Hanuman turns tiny', (lt, d, t) => { sea(t, 'dusk', 1400);
    surasa(640, 1020, 520, t); const s = f(lt, w('small', 4), 0.35);
    fly(230, lerp(760, 850, s), lerp(2.7, 0.55, s), t); K.halo(230, 800, 220, s, t);
    say('100 YOJAN!', 1560, 120, f(lt, w('hundred', 4)) * (1 - s)); say('ANGOOTHE JITNE!', 1560, 80, s); tag('CHATURAI'); });
  cue(at(4) + w('hundred', 4), 'thud', { gain: 0.9 }); cue(at(4) + w('small', 4), 'whoosh', { gain: 1.0 });

  shot(5, 'in and out, then the blessing', (lt, d, t) => { sea(t, 'dawn');
    surasa(640, 1080, 360, t); const out = f(lt, w('came', 5), 1.0), inn = f(lt, w('flew', 5), 0.8);
    fly(lerp(lerp(150, 640, inn), 300, out), lerp(lerp(700, 1150, inn), 560, out), lerp(0.55, 1.9, out), t);
    say('AASHIRVAD', 1540, 110, f(lt, w('blessed', 5))); tag('BAHAR AA GAYE!', f(lt, w('came', 5))); });
  cue(at(5) + w('flew', 5), 'whoosh', { gain: 0.8 }); cue(at(5) + w('blessed', 5), 'sparkle', { dur: 1.4, gain: 0.8 });

  shot(6, 'a hand in the water grabs his shadow', (lt, d, t) => { sea(t, 'dusk', 1000);
    const c = f(lt, w('caught', 6), 0.8), x = 480;
    fly(x, lerp(520, 640, c) + Math.sin(t * 18) * 10 * c, 1.9, t);
    show(0.6, () => ell(x, 1330, 220, 60, '#06040A'));
    for (let i = -2; i <= 2; i++) { const bx = x + i * 110, top = lerp(2000, 1340 + Math.abs(i) * 30, c); poly([[bx - 45, 1920], [bx + 45, 1920], [bx + 10 - i * 14, top]], '#140A1C'); }
    say('KAUN?', 1100, 130, f(lt, w('Who', 6))); tag('PARCHAAI PAKAD LI', f(lt, w('shadow', 6))); });
  cue(at(6) + w('caught', 6), 'thud', { gain: 0.9 }); cue(at(6) + w('Follow', 6), 'sparkle', { dur: 1.2, gain: 0.6 });

  return { shots: S, cues: CUES };
}
