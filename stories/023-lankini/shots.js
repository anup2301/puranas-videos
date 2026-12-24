// HANUMAN AND LANKINI (Valmiki Ramayana, Sundara Kanda 2-3). One line = one shot.
import { ctx, lerp, seg, eo, circle, ell, poly } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';
const { hanuman } = K;
const show = (a, draw) => { ctx.save(); ctx.globalAlpha *= a; draw(); ctx.restore(); };
function say(txt, y, size, a) { show(a, () => { ctx.font = `700 ${size}px Cinzel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 20; ctx.fillStyle = '#FFD772'; ctx.fillText(txt, 540, y); }); }
const tag = (txt, a = 1) => K.tag(txt, 540, 180, a, 52);
const box = (x, y, w, h, c) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c);
function city(t, open = 0) {
  K.scene({ t, mood: 'dusk', lamps: false, mountain: false }); box(-100, -100, 1280, 2100, 'rgba(12,8,40,0.5)'); circle(880, 420, 70, '#F4EBD0');
  box(-40, 820, 1160, 560, '#8A621C');
  for (let i = 0; i < 9; i++) { box(-40 + i * 135, 770, 80, 60, '#8A621C'); circle(30 + i * 128, 960 + (i % 2) * 90, 14, '#FFD27A'); }
  [120, 960].forEach((x) => { box(x - 90, 650, 180, 730, '#A8781F'); poly([[x - 120, 660], [x, 500], [x + 120, 660]], '#C8901E'); });
  ell(540, 1100, 170, 190, '#2A1206'); box(370, 1100, 340, 280, '#2A1206'); if (open) show(open, () => { ell(540, 1100, 140, 160, '#FFC45A'); box(400, 1100, 280, 280, '#FFC45A'); });
}
// Lankini: tall gate guardian; arm 0..1 swings her hand, fall 0..1 topples her
function lankini(x, y, s, t, arm = 0, fall = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(fall * 1.45); ctx.scale(s, s);
  poly([[-110, 0], [-55, -250], [55, -250], [110, 0]], '#5A1030');
  circle(0, -315, 92, '#160A1E'); circle(0, -305, 66, '#6E8A55');
  poly([[-60, -370], [0, -440], [60, -370]], '#E0A824');
  [-1, 1].forEach((d) => { circle(d * 25, -318, 14, '#FFE070'); circle(d * 25, -318, 6, '#300808'); });
  ell(0, -274, 28, 12, '#3A0A10');
  const hx = lerp(-150, -250, arm), hy = lerp(-120, -240, arm);
  poly([[-50, -230], [-35, -205], [hx + 10, hy + 20], [hx - 10, hy - 10]], '#6E8A55'); circle(hx, hy, 34, '#6E8A55');
  poly([[50, -230], [35, -205], [130, -110], [155, -130]], '#6E8A55');
  box(150, -470, 14, 470, '#4A3018'); poly([[130, -460], [157, -540], [184, -460]], '#C9CDD6');
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const at = (i) => (i === 0 ? 0 : L(i) - 0.15);
  const w = (word, i) => Wd(word, i) - at(i);
  const f = (lt, a, len = 0.6) => eo(seg(lt, a - 0.1, a + len));
  const shot = (i, note, draw) => S.push({ id: 'C0' + (i + 1), at: at(i), cam: [540, 980], zoom: 0.09, note, draw });

  shot(0, 'Lankini drops into the gateway in the first second', (lt, d, t) => { city(t);
    lankini(660, lerp(300, 1380, f(lt, 0.1, 0.35)), 1.5, t); hanuman(230, 1380, 1.2, { pose: 'stand', t, expression: 'worried' });
    say('RUKO!', 1580, 160, f(lt, w('stop', 0), 0.2)); tag('LANKA KA DARWAZA'); });
  cue(0.35, 'thud', { gain: 1.0 }); cue(w('stop', 0), 'thud', { gain: 0.8 });

  shot(1, 'the guardian in full', (lt, d, t) => { city(t); K.halo(540, 900, 520, 0.4, t); lankini(540, 1380, 2.1, t);
    say('LANKINI', 1580, 130, f(lt, w('Lankini', 1))); tag('LANKA KI PEHREDAAR', f(lt, w('guardian', 1))); });
  cue(at(1) + w('Lankini', 1), 'sparkle', { dur: 0.9, gain: 0.5 });

  shot(2, 'tiny Hanuman creeps at night and is spotted', (lt, d, t) => { city(t);
    lankini(820, 1380, 1.5, t); hanuman(lerp(80, 450, f(lt, w('night', 2), 1.8)), 1400, 0.65, { pose: 'stand', t });
    say('BILLI JITNE CHHOTE', 1580, 72, f(lt, w('cat', 2))); tag('RAAT KE ANDHERE MEIN'); say('PAKDE GAYE!', 420, 90, f(lt, w('caught', 2))); });
  cue(at(2) + w('caught', 2), 'thud', { gain: 0.7 });

  shot(3, 'she strikes him', (lt, d, t) => { city(t);
    const a = f(lt, w('struck', 3), 0.2), hit = f(lt, w('hard', 3), 0.25);
    lankini(720, 1380, 1.7, t, a); hanuman(lerp(330, 200, hit), 1380, 1.3, { pose: 'stand', t, expression: 'worried' });
    K.halo(310, 1100, 260 * hit, hit * (1 - f(lt, w('hand', 3), 0.6)), t); say('CHATAAK!', 1580, 140, hit); tag('LANKINI KA VAAR'); });
  cue(at(3) + w('struck', 3), 'whoosh', { gain: 0.7 }); cue(at(3) + w('hard', 3), 'thud', { gain: 1.0 });

  shot(4, 'one light punch, she falls', (lt, d, t) => { city(t);
    const p = f(lt, w('punch', 4), 0.25), fall = f(lt, w('fell', 4), 0.5);
    lankini(640, 1380, 1.6, t, 0, fall); hanuman(lerp(230, 430, p) - 150 * fall, 1380, 1.5, { pose: 'stand', adult: true, t, glow: p });
    K.halo(520, 1050, 340 * p, p * (1 - fall), t); say('EK HI MUKKA!', 1580, 100, p); tag('BAAYE HAATH SE'); });
  cue(at(4) + w('punch', 4), 'thud', { gain: 0.9 }); cue(at(4) + w('fell', 4), 'thud', { gain: 1.0 });

  shot(5, 'the prophecy of Brahma', (lt, d, t) => { K.heaven({ t, mood: 'gold', y: 1400 });
    K.halo(540, 760, 560, 0.7, t); lankini(540, 1400, 1.3, t);
    say('BRAHMA KI BHAVISHYAVANI', 420, 54, f(lt, w('Brahma', 5))); say('RAVAN KA ANT AA GAYA', 1580, 68, f(lt, w('end', 5))); tag('LANKINI BOLI'); });
  cue(at(5) + w('Brahma', 5), 'sparkle', { dur: 1.4, gain: 0.7 }); cue(at(5) + w('end', 5), 'thud', { gain: 0.9 });

  shot(6, 'gate opens, Hanuman enters, where is Sita', (lt, d, t) => { city(t, f(lt, 0.3, 1.0));
    hanuman(540, lerp(1500, 1340, f(lt, 0.4, 1.6)), 1.5, { pose: 'stand', adult: true, t, glow: 0.8 });
    say('SITA MATA KAHAN THIN?', 1580, 68, f(lt, w('Sita', 6))); tag('LANKA KE ANDAR'); });
  cue(at(6) + w('inside', 6), 'slide', { gain: 0.7, dur: 1.2 }); cue(at(6) + w('Sita', 6), 'sparkle', { dur: 1.2, gain: 0.6 });

  return { shots: S, cues: CUES };
}
