// HANUMAN DESTROYS THE ASHOKA GROVE (Valmiki Ramayana, Sundara Kanda 41-43). One line = one shot.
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
// a bare ground with fallen trunks (the ruined grove)
function ruins(t, mood = 'dusk') {
  K.scene({ t, mood, lamps: false, mountain: false });
  [[120, 1380, -0.5], [420, 1400, 0.4], [760, 1390, -0.3], [930, 1410, 0.6]].forEach(([x, y, r]) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); poly([[-20, 0], [-14, -260], [14, -260], [20, 0]], '#4A2C1A'); circle(0, -270, 60, '#1F4A2C'); ctx.restore(); });
  for (let i = 0; i < 10; i++) circle(60 + i * 105 + Math.sin(t * 2 + i) * 8, 1370 - ((t * 40 + i * 37) % 160), 10, 'rgba(190,170,140,0.5)');
}
function sita(x, y, s, t, tears = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-120, 0], [-50, -170], [50, -170], [120, 0]], '#C8641E');
  circle(0, -235, 74, '#1A0C08'); ell(0, -220, 48, 56, '#E8B48A');
  poly([[-78, -240], [0, -325], [78, -240], [66, -110], [46, -225], [0, -270], [-46, -225], [-66, -110]], '#D8481E');
  circle(0, -252, 7, '#C01818'); [-1, 1].forEach((d) => { ell(d * 18, -228, 11, 4, '#2A120A'); if (tears) show(tears, () => ell(d * 20, -205 + ((t * 50) % 26), 5, 9, '#9AD8FF')); });
  ell(0, -194, 13, 4, '#8A3028'); ctx.restore();
}
function tower(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-130, 0], [-100, -480], [100, -480], [130, 0]], '#A8781F'); poly([[-120, -480], [0, -640], [120, -480]], '#7A4E12'); circle(0, -650, 20, '#FFE08A');
  ctx.restore();
}
function soldier(x, y, s, a = 1) {
  show(a, () => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-60, 0], [-40, -200], [40, -200], [60, 0]], '#3A0E3E'); circle(0, -240, 44, '#7A3A2A'); poly([[-44, -260], [0, -330], [44, -260]], '#E0A824'); ctx.restore(); });
}

export function buildShots() {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const at = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const w = (word, i) => Wd(word, i) - at(i);
  const f = (lt, a, len = 0.6) => eo(seg(lt, a - 0.1, a + len));
  const shot = (i, note, draw) => S.push({ id: 'C0' + (i + 1), at: at(i), cam: [540, 980], zoom: 0.09, note, draw });

  shot(0, 'Hanuman decides and strikes', (lt, d, t) => { grove(t); hanuman(560, 1380, 1.8, { pose: 'stand', t, glow: 0.8 });
    K.halo(560, 1000, 260 * f(lt, w('tore', 0), 0.5), 0.8, t);
    say('ASHOK VATIKA UJAD GAYI', 1580, 58, f(lt, 0.15, 0.2)); tag('HANUMAN KA IRADA'); });
  cue(at(0) + w('tore', 0), 'thud', { gain: 1.0 });

  shot(1, 'trees uprooted, dust', (lt, d, t) => { ruins(t); hanuman(lerp(200, 800, lt / d), 1400, 1.5, { pose: 'stand', t });
    say('CHAARON TARAF DHOOL', 1580, 72, f(lt, w('dust', 1))); tag('SAB TOOT GAYA'); });
  cue(at(1) + w('trees', 1), 'thud', { gain: 0.9 }); cue(at(1) + w('dust', 1), 'slide', { gain: 0.5, dur: 1.0 });

  shot(2, 'one tree spared, Sita beneath', (lt, d, t) => { ruins(t, 'gold'); poly([[560, 1400], [590, 700], [650, 700], [680, 1400]], '#4A2C1A');
    [[620, 640, 230], [480, 760, 150], [770, 750, 160]].forEach(([x, y, r]) => circle(x + Math.sin(t + x) * 4, y, r, '#1F4A2C'));
    sita(620, 1400, 1.5, t); hanuman(220, 1380, 1.4, { pose: 'stand', t });
    const g = f(lt, w('touch', 2), 0.5); K.halo(620, 1000, 320 * g, 0.8 * g, t);
    say('EK PED BACH GAYA', 1580, 84, g); tag('SITA MATA KA PED'); });
  cue(at(2) + w('touch', 2), 'sparkle', { dur: 1.4, gain: 0.8 });

  shot(3, 'noise wakes the guards, word to Ravana', (lt, d, t) => { ruins(t, 'dusk');
    soldier(220, 1400, 1.2); soldier(420, 1400, 1.2); soldier(lerp(1300, 760, f(lt, w('word', 3), 0.7)), 1400, 1.3);
    say('RAVAN KO KHABAR', 1580, 84, f(lt, w('word', 3))); tag('SHOR SUNKAR'); });
  cue(at(3) + w('noise', 3), 'thud', { gain: 0.7 });

  shot(4, 'Hanuman with a pillar defeats soldiers', (lt, d, t) => { ruins(t, 'dusk'); const m = f(lt, w('pillar', 4), 0.6);
    soldier(780, 1400, 1.3, 1 - m * 0.8); soldier(940, 1400, 1.2, 1 - m * 0.8);
    hanuman(lerp(260, 560, m), 1380, 1.7, { pose: 'stand', t, glow: 0.8 }); poly([[480, 1050], [520, 560], [570, 560], [590, 1050]], '#E0C080');
    say('EK KHAMBHE SE SAB HAARE', 1580, 62, f(lt, w('defeated', 4))); tag('RAVAN KE SAINIK'); });
  cue(at(4) + w('pillar', 4), 'thud', { gain: 1.0 }); cue(at(4) + w('defeated', 4), 'thud', { gain: 0.8 });

  shot(5, 'Hanuman roars from the tower', (lt, d, t) => { K.scene({ t, mood: 'gold', lamps: false, mountain: false }); tower(540, 1500, 1.5);
    hanuman(540, 800, 1.2, { pose: 'stand', t, glow: 1.0 }); const g = f(lt, w('roared', 5), 0.5); K.halo(540, 560, 300 * g, g, t);
    say('SHRI RAM KI JAI!', 1580, 100, g); tag('POORI LANKA NE SUNA'); });
  cue(at(5) + w('roared', 5), 'sparkle', { dur: 1.8, gain: 1.0 });

  shot(6, 'Ravana sends his bravest', (lt, d, t) => { ruins(t, 'dusk'); hanuman(300, 1380, 1.7, { pose: 'stand', t, glow: 0.7 });
    [0, 1, 2].forEach((i) => soldier(lerp(1400, 640 + i * 170, f(lt, w('bravest', 6) + i * 0.12, 0.6)), 1400, 1.4));
    say('AAGE KYA HUA?', 1580, 100, f(lt, w('What', 6))); tag('AGLI KAHANI MEIN', f(lt, w('Follow', 6))); });
  cue(at(6) + w('bravest', 6), 'thud', { gain: 0.8 });

  return { shots: S, cues: CUES };
}
