// JAMBAVAN REMINDS HANUMAN, THE LEAP (Valmiki Ramayana, Kishkindha Kanda 65-67). One line = one shot.
import { ctx, C, W, H, lerp, seg, eo, circle, ell, poly, rgrad, fillRim, rim } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
const { hanuman, sunDisc, ocean } = K;
const glow = (x, y, r, a) => { ctx.save(); ctx.fillStyle = rgrad(x, y, 0, r, [[0, `rgba(255,220,150,${a})`], [1, 'rgba(255,220,150,0)']]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); };
const show = (a, draw) => { ctx.save(); ctx.globalAlpha *= a; draw(); ctx.restore(); };
function say(txt, y, size, a) { show(a, () => { ctx.font = `700 ${size}px Cinzel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 18; ctx.fillStyle = '#F6CF6B'; ctx.fillText(txt, 540, y); }); }
function jambavan(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  [-1, 1].forEach((d) => { ctx.beginPath(); ctx.ellipse(d * 26, -36, 20, 38, 0, 0, 7); fillRim('#4E3524', 0.35, 2.5); });
  ctx.beginPath(); ctx.ellipse(0, -130, 66, 92, 0, 0, 7); fillRim('#6B4A32', 0.5, 3);
  ell(0, -262, 50, 46, '#6B4A32'); rim(0.4, 2.5); [-1, 1].forEach((d) => circle(d * 40, -296, 16, '#6B4A32'));
  ell(0, -246, 28, 22, '#8A6446'); poly([[-34, -232], [34, -232], [0, -182]], '#E8E2D0');
  [-1, 1].forEach((d) => { circle(d * 18, -272, 6, '#FFF6E0'); circle(d * 18, -272, 3, '#1A0F08'); }); circle(0, -250, 7, '#1A0F08');
  ctx.restore();
}
function lanka(x, y) { poly([[x - 180, y], [x - 130, y - 70], [x - 80, y - 40], [x - 30, y - 140], [x, y - 60], [x + 50, y - 170], [x + 90, y - 70], [x + 180, y]], '#1A1218'); [-30, 50].forEach((d) => circle(x + d, y - 60, 6, '#FFC060')); }
const army = (t, a) => show(a, () => { for (let i = 0; i < 6; i++) K.silhouette('#140E10', () => hanuman(70 + i * 120, 1420 + (i % 2) * 20, 0.9, { pose: 'sit', t: t + i })); });
const sea = (t, mood, y = 1000) => { K.scene({ t, mood, lamps: false, mountain: false }); ocean(t, y); };

export function buildShots() {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const at = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const w = (word, i) => Wd(word, i) - at(i);
  const f = (lt, a, len = 0.6) => eo(seg(lt, a - 0.1, a + len));
  const shot = (i, note, draw) => S.push({ id: 'C0' + (i + 1), at: at(i), cam: [540, 980], zoom: 0.09, note, draw });

  shot(0, 'shore; army gives up; Hanuman sits alone', (lt, d, t) => { sea(t, 'dusk', 900); lanka(820, 900); army(t, 0.9);
    hanuman(540, 1260, 2.3, { pose: 'sit', adult: true, expression: 'worried', t, glow: 0.6 * f(lt, w('cross', 0)) });
    say('100 YOJAN', 440, 130, f(lt, w('hundred', 0), 0.3)); K.tag('SAB HAAR CHUKE THE', 540, 180, 1, 52); });
  cue(w('hundred', 0), 'thud', { gain: 0.7 });

  shot(1, 'Lanka far across; leaps of ten, twenty, hundred', (lt, d, t) => { sea(t, 'dusk', 1000); lanka(800, 1000); army(t, 1);
    say('10 YOJAN', 420, 70, f(lt, w('ten', 1))); say('20 YOJAN', 540, 90, f(lt, w('twenty', 1))); say('100 KAUN?', 700, 130, f(lt, w('hundred', 1)));
    K.tag('SITA MATA LANKA MEIN THIN', 540, 180, 1, 52); });
  cue(at(1) + w('ten', 1), 'tock', { gain: 0.6 }); cue(at(1) + w('twenty', 1), 'tock', { gain: 0.6 }); cue(at(1) + w('hundred', 1), 'thud', { gain: 0.6 });

  shot(2, 'Hanuman head down under a dark mist of the curse', (lt, d, t) => { K.scene({ t, mood: 'dusk', lamps: false });
    hanuman(540, 1345, 2.4, { pose: 'sit', adult: true, eyes: 'closed', t });
    const m = f(lt, w('curse', 2), 1); for (let i = 0; i < 14; i++) show(0.4 * m, () => circle(230 + i * 48, 780 + Math.sin(t * 2 + i) * 60, 40 + (i % 3) * 18, '#8A78A0'));
    say('YAAD NAHI', 470, 110, f(lt, w('remember', 2))); K.tag('SHAAP KA ASAR', 540, 180, 1, 52); });
  cue(at(2) + w('curse', 2), 'slide', { gain: 0.5, dur: 1.2 });

  shot(3, 'Jambavan walks to Hanuman', (lt, d, t) => { sea(t, 'dusk');
    jambavan(lerp(-80, 290, f(lt, 0.3, 1.4)), 1380, 1.7);
    hanuman(770, 1370, 1.8, { pose: 'sit', adult: true, dir: -1, t, expression: 'worried' });
    say('PAVAN PUTRA', 520, 110, f(lt, w('son', 3))); K.tag('JAMBAVAN', 540, 180, f(lt, w('Jambavan', 3)), 52); });
  cue(at(3) + w('son', 3), 'sparkle', { dur: 1.0, gain: 0.5 });

  shot(4, 'memory: child Hanuman leaps at the sun; thunderbolt', (lt, d, t) => { K.heaven({ t, mood: 'gold', y: 1400 });
    sunDisc(760, 520, 130, t); const u = f(lt, w('leapt', 4), 2);
    hanuman(lerp(300, 620, u), lerp(1300, 760, u), 1.6, { pose: 'jump', t, mark: true });
    const b = f(lt, w('thunderbolt', 4), 0.3) * (1 - f(lt, w('destroy', 4), 0.5)); show(b, () => poly([[220, 250], [480, 620], [390, 620], [640, 920], [420, 700], [510, 700]], '#FFF2A8'));
    K.tag('YAAD KARO!', 540, 180, 1, 52); });
  cue(at(4) + w('leapt', 4), 'whoosh', { gain: 0.6 }); cue(at(4) + w('thunderbolt', 4), 'thud', { gain: 0.8 });

  shot(5, 'strength returns, Hanuman grows huge', (lt, d, t) => { sea(t, 'dawn', 1150);
    const r = f(lt, w('strength', 5)), g = f(lt, w('grew', 5), 1.8);
    K.halo(540, 900, 750 * r, 0.9 * r, t); K.rays(540, 800, t, 0.25 * r, 10, 1900, 2.2);
    jambavan(150, 1420, 0.9);
    hanuman(560, 1400, lerp(1.8, 3.8, g), { pose: 'stand', adult: true, t, glow: 0.4 + r });
    K.tag('SHAKTI LAUT AAYI', 540, 180, r, 52); });
  cue(at(5) + w('strength', 5), 'sparkle', { dur: 1.4, gain: 0.8 }); cue(at(5) + w('grew', 5), 'thud', { gain: 0.8 });

  shot(6, 'on Mount Mahendra: roar, shake, leap', (lt, d, t) => { sea(t, 'dawn', 1200); lanka(900, 1200);
    const sh = f(lt, w('shook', 6), 0.3) * (1 - f(lt, w('leap', 6), 0.3)), u = f(lt, w('leap', 6), 1.2), j = Math.sin(t * 45) * 14 * sh;
    poly([[-60, 1700], [120 + j, 1150], [300 + j, 900], [480 + j, 1150], [700, 1700]], '#3A2A30');
    hanuman(lerp(300 + j, 900, u), lerp(900, 480, u), 2.2, { pose: u > 0.02 ? 'jump' : 'stand', adult: true, rot: -0.6 * u, t, glow: 0.9 });
    say('JAI SHRI RAM!', 420, 90, f(lt, w('roared', 6)) * (1 - u)); K.tag('MAHENDRA PARVAT', 540, 180, f(lt, w('Mahendra', 6)), 52); K.leaves(t, { n: 14, seed: 12 }); });
  cue(at(6) + w('roared', 6), 'thud', { gain: 0.8 }); cue(at(6) + w('leap', 6), 'whoosh', { gain: 1.0 });

  shot(7, 'flying over ocean; a huge shape rises; teaser', (lt, d, t) => { sea(t, 'dusk', 1100);
    hanuman(360, 760 + Math.sin(t * 1.4) * 14, 2.2, { pose: 'jump', adult: true, rot: -0.55, t, glow: 0.8 });
    const r = f(lt, w('someone', 7), 1.5), y = lerp(2300, 1180, r);
    for (let i = 0; i < 11; i++) circle(800 + Math.sin(i * 0.8 + t) * 70, y + 80 + i * 75, 95 - i * 3, '#160C1E');
    ell(800 + Math.sin(t) * 70, y, 170, 120, '#160C1E'); [-60, 60].forEach((d) => { glow(800 + Math.sin(t) * 70 + d, y - 30, 60, 0.8); circle(800 + Math.sin(t) * 70 + d, y - 30, 20, '#FF5030'); });
    say('KAUN THA WOH?', 440, 90, f(lt, w('Who', 7))); K.tag('AGLI KAHANI MEIN', 540, 180, f(lt, w('Follow', 7)), 52); });
  cue(at(7) + w('someone', 7), 'thud', { gain: 0.7 }); cue(at(7) + w('Follow', 7), 'sparkle', { dur: 1.4, gain: 0.6 });

  return { shots: S, cues: CUES };
}
