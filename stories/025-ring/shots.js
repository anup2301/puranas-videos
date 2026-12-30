// THE RING (Valmiki Ramayana, Sundara Kanda 35-38). One line = one shot.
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
function sita(x, y, s, t, tears = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-120, 0], [-50, -170], [50, -170], [120, 0]], '#C8641E');
  circle(0, -235, 74, '#1A0C08'); ell(0, -220, 48, 56, '#E8B48A');
  poly([[-78, -240], [0, -325], [78, -240], [66, -110], [46, -225], [0, -270], [-46, -225], [-66, -110]], '#D8481E');
  circle(0, -252, 7, '#C01818'); [-1, 1].forEach((d) => { ell(d * 18, -228, 11, 4, '#2A120A'); if (tears) show(tears, () => ell(d * 20, -205 + ((t * 50) % 26), 5, 9, '#9AD8FF')); });
  ell(0, -194, 13, 4, '#8A3028'); ctx.restore();
}
// a gold ring: outline circle with a small glow
function ring(x, y, r, a = 1) {
  show(a, () => { ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = '#FFD772'; ctx.shadowColor = '#FFE9A0'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); });
}
// a jewel: small diamond
function jewel(x, y, s, a = 1) {
  show(a, () => { poly([[x - 40 * s, y], [x, y - 55 * s], [x + 40 * s, y], [x, y + 55 * s]], '#FF5A7A'); poly([[x - 20 * s, y], [x, y - 28 * s], [x + 20 * s, y]], '#FFD0DA'); });
}
const tiny = (x, y, s, t, o = {}) => hanuman(x, y, s, { pose: 'sit', t, ...o });

export function buildShots() {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const at = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const w = (word, i) => Wd(word, i) - at(i);
  const f = (lt, a, len = 0.6) => eo(seg(lt, a - 0.1, a + len));
  const shot = (i, note, draw) => S.push({ id: 'C0' + (i + 1), at: at(i), cam: [540, 980], zoom: 0.09, note, draw });

  shot(0, 'a tiny ring glows over Sita', (lt, d, t) => { grove(t); sita(720, 1400, 1.7, t); tiny(320, 840, 0.9, t, { glow: 0.7 });
    const g = f(lt, w('ring', 0), 0.5); K.halo(520, 1000, 240 * g, g, t); ring(520, 1000, 48, g);
    say('EK CHHOTI ANGOOTHI', 1580, 72, f(lt, 0.15, 0.2)); tag('ASHOK VATIKA'); });
  cue(at(0) + w('ring', 0), 'sparkle', { dur: 1.2, gain: 0.8 });

  shot(1, 'Sita doubtful', (lt, d, t) => { grove(t); sita(720, 1400, 1.8, t); tiny(360, 860, 1.5, t, { expression: 'worried' });
    say('KAHIN YE CHAAL TO NAHI?', 1580, 60, f(lt, w('trick', 1))); tag('SITA KA DAR'); });
  cue(at(1) + w('trick', 1), 'thud', { gain: 0.6 });

  shot(2, 'Hanuman shows Ram ring', (lt, d, t) => { grove(t, 'gold'); sita(760, 1400, 1.5, t); hanuman(320, 1380, 1.6, { pose: 'stand', t, glow: 0.6 });
    const g = f(lt, w('ring', 2), 0.5); K.halo(520, 1180, 280 * g, g, t); ring(520, 1180, 40 + 10 * g, g);
    say('RAM NAAM ANKIT', 1580, 90, f(lt, w('carved', 2))); tag('SHRI RAM KI NISHANI'); });
  cue(at(2) + w('ring', 2), 'sparkle', { dur: 1.4, gain: 0.9 });

  shot(3, 'Sita holds the ring, face lit', (lt, d, t) => { grove(t, 'dawn'); sita(540, 1400, 1.9, t);
    const g = f(lt, w('lit', 3), 0.6); K.halo(540, 1130, 320 * g, g, t); ring(480, 1130, 36);
    say('JAISE RAM MIL GAYE', 1580, 72, g); tag('SITA KI KHUSHI'); });
  cue(at(3) + w('lit', 3), 'sparkle', { dur: 1.6, gain: 0.8 });

  shot(4, 'Hanuman speaks softly', (lt, d, t) => { grove(t, 'gold'); sita(720, 1400, 1.6, t); tiny(400, 860, 1.5, t, { glow: 0.9 });
    for (let i = 0; i < 6; i++) { const u = (lt * 0.5 + i / 6) % 1; circle(430 + u * 260, 760 + u * 280 + Math.sin(u * 9) * 30, 12 * (1 - u) + 4, '#FFE08A'); }
    say('RAM BHI DUKHI HAIN', 1580, 80, f(lt, w('heartbroken', 4))); tag('RAM KA SANDESH'); });
  cue(at(4) + w('softly', 4), 'slide', { gain: 0.5, dur: 1.0 });

  shot(5, 'Sita gives her jewel', (lt, d, t) => { grove(t, 'dawn'); sita(760, 1400, 1.6, t); hanuman(300, 1380, 1.6, { pose: 'stand', t, glow: 0.5 });
    const m = f(lt, w('jewel', 5), 0.9); const jx = lerp(700, 360, m), jy = lerp(1120, 1180, m); K.halo(jx, jy, 200, 0.8, t); jewel(jx, jy, 1.2);
    say('CHOODAMANI', 1580, 110, f(lt, w('jewel', 5))); tag('SITA KI NISHANI'); });
  cue(at(5) + w('jewel', 5), 'sparkle', { dur: 1.4, gain: 0.8 });

  shot(6, 'Hanuman leaves with the jewel', (lt, d, t) => { grove(t, 'dawn'); sita(760, 1400, 1.5, t); hanuman(330, 1380, 1.6, { pose: 'stand', t, glow: 0.7 });
    K.halo(420, 1180, 200, 0.8, t); jewel(420, 1180, 1.0);
    say('AAGE KYA HUA?', 1580, 100, f(lt, w('What', 6))); tag('AGLI KAHANI MEIN', f(lt, w('Follow', 6))); });
  cue(at(6) + w('sign', 6), 'sparkle', { dur: 1.6, gain: 0.9 });

  return { shots: S, cues: CUES };
}
