// Boot: fonts → script + timing → captions → shots. Then draw(t) renders film time t (pure function of t).
// window.OP is the API tools/capture.mjs drives: ready, bootError, duration(), draw(t), frame(t, q), cues(), shots().
import { W, H, setCtx, ctx, clamp, eo, eio } from './core/lib.js';
import { T, loadTiming } from './core/timing.js';
import { buildCaptions, drawCaption, captionList } from './core/captions.js';
import { buildShots } from './shots.js';

const cv = document.getElementById('cv');
setCtx(cv.getContext('2d'));
const OP = (window.OP = { ready: false });

function drawShot(sh, lt, d, t) {
  // One gentle move for the shot, plus a tighter look at an optional story detail.
  const enter = sh.at === 0 ? 0.05 * (1 - eo(clamp(lt / 0.62))) : 0;
  const drift = 1 + enter + (sh.zoom ?? 0.05) * eio(clamp(lt / d));
  const [cx, cy] = sh.cam || [540, 900];
  ctx.save(); ctx.translate(cx, cy); ctx.scale(drift, drift); ctx.translate(-cx, -cy);
  if (sh.focus) {
    const { at, x, y, zoom = 0.16, hold = 0.7 } = sh.focus;
    const f = eio(clamp((lt - at + 0.44) / 0.52)) * (1 - eio(clamp((lt - at - hold) / 0.62)));
    ctx.translate(x, y); ctx.scale(1 + zoom*f, 1 + zoom*f); ctx.translate(-x, -y);
  }
  sh.draw(lt, d, t);
  ctx.restore();
  ctx.globalAlpha = 1; ctx.letterSpacing = '0px'; ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
}
function vignette() {
  const g = ctx.createRadialGradient(540, 930, 520, 540, 960, 1250);
  g.addColorStop(0, 'rgba(20,10,5,0)'); g.addColorStop(1, 'rgba(20,10,5,0.55)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // a soft dark shade under the caption zone so the gold letters read on any picture
  const b = ctx.createLinearGradient(0, 1260, 0, 1640); b.addColorStop(0, 'rgba(24,13,8,0)'); b.addColorStop(1, 'rgba(24,13,8,0.66)');
  ctx.fillStyle = b; ctx.fillRect(0, 1260, W, H - 1260);
}
// Composite complete frames. Kit primitives sometimes set their own globalAlpha.
const outgoing = document.createElement('canvas');
outgoing.width = W; outgoing.height = H;
const previous = outgoing.getContext('2d');
function draw(t) {
  t = clamp(t, 0, T.dur - 1e-4);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const S = OP._shots; let i = S.length - 1; while (i > 0 && S[i].at > t) i--;
  const sh = S[i], end = i < S.length - 1 ? S[i + 1].at : T.dur, d = end - sh.at, lt = t - sh.at;
  const transition = Math.min(sh.dissolve ?? 0.20, d / 3);
  const blending = i > 0 && lt < transition;
  if (blending) {
    const pv = S[i - 1], span = sh.at - pv.at;
    drawShot(pv, span, span, sh.at);
    previous.drawImage(cv, 0, 0);
  }
  drawShot(sh, lt, d, t);
  if (blending) {
    ctx.globalAlpha = 1 - eio(lt / transition);
    ctx.drawImage(outgoing, 0, 0);
    ctx.globalAlpha = 1;
  }
  vignette();
  // The opening picture is visible even on frame zero.
  const fade = clamp((T.dur - t) / 0.4);
  if (fade < 1) { ctx.fillStyle = '#000'; ctx.globalAlpha = 1 - fade; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  drawCaption(t);
}

(async () => {
  try {
    await document.fonts.load('700 100px Cinzel');
    const script = await (await fetch('script.json', { cache: 'no-store' })).json();
    await loadTiming();
    buildCaptions(script);
    const { shots, cues } = buildShots();
    shots.sort((a, b) => a.at - b.at);
    OP._shots = shots; OP.script = script;
    OP.duration = () => T.dur;
    OP.draw = draw;
    OP.frame = (t, q = 0.92) => { draw(t); return cv.toDataURL('image/jpeg', q); };
    OP.shots = () => shots.map((s, i) => ({ id: s.id, at: +s.at.toFixed(3), end: +(i < shots.length - 1 ? shots[i + 1].at : T.dur).toFixed(3), note: s.note || '' }));
    OP.captions = () => captionList().map((c) => ({ s: +c.s.toFixed(3), e: +c.e.toFixed(3), text: c.words.map((w) => (w.hi ? '*' : '') + w.txt).join(' ') }));
    OP.cues = () => cues.slice().sort((a, b) => a.t - b.t);
    OP.ready = true;
    // preview mode (not capture): play in real time, ?t=12.3 to hold a frame
    const q = new URLSearchParams(location.search);
    if (!q.has('capture')) {
      if (q.has('t')) draw(+q.get('t'));
      else {
        const audio = new Audio('data/mix.wav'); let t0 = null;
        const btn = document.getElementById('play'); btn.hidden = false;
        btn.onclick = () => { btn.hidden = true; t0 = performance.now(); audio.currentTime = 0; audio.play().catch(() => {}); };
        const loop = (now) => { const t = t0 == null ? 0 : (now - t0) / 1000; draw(t0 == null ? 0 : t); if (t0 != null && t > T.dur) { t0 = null; btn.hidden = false; } requestAnimationFrame(loop); };
        requestAnimationFrame(loop);
      }
    }
  } catch (e) { OP.bootError = String(e && e.stack || e); console.error(e); }
})();
