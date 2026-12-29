// HANUMAN FINDS SITA (Valmiki Ramayana, Sundara Kanda 15-36). One line = one shot.
import { ctx, lerp, seg, eo, circle, ell, poly } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
const { hanuman } = K;
const show = (a, draw) => { ctx.save(); ctx.globalAlpha *= a; draw(); ctx.restore(); };
function say(txt, y, size, a) { show(a, () => { ctx.font = `700 ${size}px Cinzel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 20; ctx.fillStyle = '#FFD772'; ctx.fillText(txt, 540, y); }); }
const tag = (txt, a = 1) => K.tag(txt, 540, 180, a, 52);
function grove(t, mood = 'dusk') {
  K.scene({ t, mood, lamps: false, mountain: false });
  poly([[250, 1400], [290, 700], [350, 700], [390, 1400]], '#4A2C1A');
  [[320, 620, 230], [150, 740, 160], [500, 730, 170], [240, 520, 150], [430, 530, 140]].forEach(([x, y, r]) => circle(x + Math.sin(t + x) * 4, y, r, '#1F4A2C'));
  for (let i = 0; i < 16; i++) circle(130 + (i * 97) % 420, 480 + (i * 61) % 320, 12, '#E0455A');
}
// Sita: seated figure in a saffron sari; tears 0..1
function sita(x, y, s, t, tears = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-120, 0], [-50, -170], [50, -170], [120, 0]], '#C8641E');
  circle(0, -235, 74, '#1A0C08'); ell(0, -220, 48, 56, '#E8B48A');
  poly([[-78, -240], [0, -325], [78, -240], [66, -110], [46, -225], [0, -270], [-46, -225], [-66, -110]], '#D8481E');
  circle(0, -252, 7, '#C01818'); [-1, 1].forEach((d) => { ell(d * 18, -228, 11, 4, '#2A120A'); if (tears) show(tears, () => ell(d * 20, -205 + ((t * 50) % 26), 5, 9, '#9AD8FF')); });
  ell(0, -194, 13, 4, '#8A3028'); ctx.restore();
}
function ravana(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-120, 0], [-80, -270], [80, -270], [120, 0]], '#3A0E3E'); poly([[-80, -270], [80, -270], [0, -150]], '#C8901E');
  [-4, -3, -2, -1, 1, 2, 3, 4, 0].forEach((i) => { const hx = i * 46, hy = -330 + Math.abs(i) * 12, r = i ? 30 : 52; circle(hx, hy, r, '#7A3A2A'); poly([[hx - r, hy - r * 0.6], [hx, hy - r * 1.8], [hx + r, hy - r * 0.6]], '#E0A824'); [-1, 1].forEach((d) => circle(hx + d * r * 0.35, hy - 2, r * 0.14, '#FFE070')); });
  ctx.restore();
}
const tiny = (x, y, s, t, o = {}) => hanuman(x, y, s, { pose: 'sit', t, ...o });

export function buildShots() {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const at = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const w = (word, i) => Wd(word, i) - at(i);
  const f = (lt, a, len = 0.6) => eo(seg(lt, a - 0.1, a + len));
  const shot = (i, note, draw) => S.push({ id: 'C0' + (i + 1), at: at(i), cam: [540, 980], zoom: 0.09, note, draw });

  shot(0, 'hidden in the tree, Sita weeping below', (lt, d, t) => { grove(t); sita(700, 1400, 1.7, t, 1); tiny(320, 820, 0.9, t, { glow: 0.7, expression: 'worried' });
    K.halo(320, 720, 200, 0.7 * (1 - f(lt, 1.6, 0.6)), t); say('KAUN CHHUPA HAI?', 1580, 80, f(lt, 0.15, 0.2)); tag('ASHOK VATIKA'); });
  cue(0.2, 'sparkle', { dur: 1.0, gain: 0.8 }); cue(w('tears', 0), 'slide', { gain: 0.5, dur: 1.0 });

  shot(1, 'search of the golden city', (lt, d, t) => { K.scene({ t, mood: 'dusk', lamps: false, mountain: false });
    for (let i = 0; i < 6; i++) { const x = 40 + i * 180, h = 300 + (i % 3) * 130; poly([[x, 1400], [x, 1400 - h], [x + 70, 1310 - h], [x + 140, 1400 - h], [x + 140, 1400]], '#A8781F'); circle(x + 70, 1430 - h, 16, '#FFE08A'); }
    hanuman(lerp(120, 940, lt / d), 1420, 0.9, { pose: 'stand', t }); say('HAR MAHAL, HAR GALI', 1580, 68, f(lt, w('Palaces', 1))); tag('SITA KI TALAASH'); });
  cue(at(1) + w('found', 1), 'sparkle', { dur: 0.9, gain: 0.6 });

  shot(2, 'Ravana arrives with a threat', (lt, d, t) => { grove(t); sita(300, 1400, 1.3, t, 1); ravana(lerp(1400, 760, f(lt, 0.1, 0.7)), 1400, 1.7);
    say('DO MAHINE!', 1580, 130, f(lt, w('two', 2), 0.25)); tag('RAVAN KI DHAMKI'); });
  cue(0.3 + at(2), 'thud', { gain: 1.0 }); cue(at(2) + w('two', 2), 'thud', { gain: 0.8 });

  shot(3, 'the blade of grass', (lt, d, t) => { grove(t); sita(280, 1400, 1.6, t); ravana(830, 1400, 1.35);
    const g = f(lt, w('grass', 3), 0.4); K.halo(540, 1340, 200 * g, g, t); show(g, () => { poly([[535, 1400], [528, 1230], [552, 1400]], '#8FE070'); poly([[545, 1400], [580, 1260], [562, 1400]], '#6CC050'); });
    say('BAS EK TINKA', 1580, 100, g); tag('SITA KA JAWAB'); });
  cue(at(3) + w('grass', 3), 'sparkle', { dur: 1.2, gain: 0.7 });

  shot(4, 'Hanuman tells the story of Ram', (lt, d, t) => { grove(t, 'gold'); sita(720, 1400, 1.6, t); tiny(400, 860, 1.5, t, { glow: 0.9 });
    for (let i = 0; i < 6; i++) { const u = (lt * 0.5 + i / 6) % 1; circle(430 + u * 260, 760 + u * 280 + Math.sin(u * 9) * 30, 12 * (1 - u) + 4, '#FFE08A'); }
    say('RAM KATHA', 1580, 120, f(lt, w('story', 4))); tag('DHEEMI AAWAAZ'); });
  cue(at(4) + w('story', 4), 'sparkle', { dur: 1.6, gain: 0.7 });

  shot(5, 'Sita looks up, doubtful', (lt, d, t) => { grove(t); sita(720, 1400, 1.8, t); tiny(360, 860, 1.6, t, { expression: 'worried' });
    say('RAVAN KI CHAAL?', 1580, 80, f(lt, w('trick', 5))); tag('SITA CHAUNK GAYIN'); });
  cue(at(5) + w('startled', 5), 'thud', { gain: 0.6 });

  shot(6, 'something glows in his hand', (lt, d, t) => { grove(t, 'dawn'); sita(760, 1400, 1.6, t, f(lt, w('wept', 6)));
    hanuman(330, 1380, 1.6, { pose: 'stand', t, glow: 0.6 });
    const g = f(lt, w('something', 6)); K.halo(520, 1180, 280 * g, g, t); show(g, () => circle(520, 1180, 34 + Math.sin(t * 6) * 4, '#FFF2B0'));
    say('KYA THA WOH?', 1580, 100, f(lt, w('What', 6))); tag('AGLI KAHANI MEIN', f(lt, w('Follow', 6))); });
  cue(at(6) + w('something', 6), 'sparkle', { dur: 1.6, gain: 0.9 });

  return { shots: S, cues: CUES };
}
