// Captions: soft gold serif small-caps (Cinzel) in the lower third, ONE brighter word per chunk, 2-5 words, no outline.
// Each script line has "caps": "Radiance *everywhere. | Of all three *worlds"  ("|" = next caption, "*" = the bright word).
// Without "caps", the line is chunked automatically (up to 4 words, the longest word is bright).
// A chunk fades in (rising 14 px) 0.05 s before its first word and stays until the next chunk (or shortly after the line ends).
import { ctx, C, clamp, lerp, seg, eo } from './lib.js';
import { T, lineWords } from './timing.js';

export const CAP = { y: 1500, size: 64, maxW: 900 };
let caps = [];

function autoChunks(text) {
  const ws = text.split(/\s+/).filter(Boolean), out = [];
  for (let i = 0; i < ws.length;) { const n = ws.length - i === 5 ? 3 : Math.min(4, ws.length - i); out.push(ws.slice(i, i + n)); i += n; }
  return out.map((c) => { const k = c.reduce((b, w, j) => (w.replace(/[^A-Za-z]/g, '').length > c[b].replace(/[^A-Za-z]/g, '').length ? j : b), 0); return c.map((w, j) => (j === k ? '*' + w : w)).join(' '); });
}

export function buildCaptions(script) {
  caps = [];
  script.lines.forEach((ln, i) => {
    const chunks = (ln.caps ? ln.caps.split('|') : autoChunks(ln.text)).map((s) => s.trim()).filter(Boolean);
    const ws = lineWords(i); if (!ws.length) return;
    const counts = chunks.map((c) => c.split(/\s+/).length), N = counts.reduce((a, b) => a + b, 0);
    const nm = (w) => String(w).toLowerCase().replace(/[^a-z0-9']+/g, '');
    let acc = 0, from = 0;
    chunks.forEach((c, j) => {
      const first = nm(c.split(/\s+/)[0].replace('*', ''));
      let idx = j === 0 ? 0 : ws.findIndex((w, k) => k > from && first && (nm(w.w) === first || (first.length > 2 && nm(w.w).startsWith(first))));
      if (idx < 0) idx = Math.max(from + (j ? 1 : 0), Math.min(ws.length - 1, Math.round(acc * ws.length / N)));
      acc += counts[j]; from = idx;
      caps.push({ line: i, s: ws[idx].s - 0.05, words: c.split(/\s+/).map((w) => ({ txt: w.replace('*', ''), hi: w.startsWith('*') })) });
    });
  });
  caps.forEach((c, k) => {
    const next = caps[k + 1], lineEnd = T.lines[c.line].end;
    c.e = next ? (next.s - lineEnd > 0.7 && next.line !== c.line ? lineEnd + 0.35 : next.s) : T.dur;
  });
  return caps;
}
export const captionList = () => caps;

/** draw one word in "small caps": big first letter, the rest smaller capitals; returns its width */
function smallCaps(txt, x, y, size, fill, measureOnly) {
  const big = `700 ${size}px Cinzel`, small = `700 ${size * 0.78}px Cinzel`;
  let cx = x;
  [...txt].forEach((ch, k) => {
    const isBig = k === 0 || !/[a-z]/.test(ch) && /[A-Z]/.test(ch);
    ctx.font = isBig ? big : small;
    const g = ch.toUpperCase();
    if (!measureOnly) ctx.fillText(g, cx, y);
    cx += ctx.measureText(g).width;
  });
  return cx - x;
}

/** draw a caption line centred at (x, y); words = [{ txt, hi }] */
export function drawCapLine(words, x, y, size = CAP.size, alpha = 1, maxW = CAP.maxW) {
  ctx.save(); ctx.letterSpacing = `${size * 0.05}px`; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  const sp = size * 0.42;
  const wd = words.map((w) => smallCaps(w.txt, 0, 0, size, '#000', true));
  const total = wd.reduce((a, b) => a + b, 0) + sp * (words.length - 1), fit = Math.min(1, maxW / total);
  ctx.translate(x, y); ctx.scale(fit, fit);
  let cx = -total / 2;
  words.forEach((w, k) => {
    ctx.shadowColor = 'rgba(20,10,5,0.65)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 3;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = w.hi ? '#F6CF6B' : '#E8D5A6';
    if (w.hi) { ctx.save(); ctx.shadowColor = 'rgba(255,190,80,0.55)'; ctx.shadowBlur = 26; smallCaps(w.txt, cx, 0, size, ctx.fillStyle); ctx.restore(); }
    smallCaps(w.txt, cx, 0, size, ctx.fillStyle);
    cx += wd[k] + sp;
  });
  ctx.restore();
}

export function drawCaption(t) {
  const c = caps.find((c) => t >= c.s && t < c.e); if (!c) return;
  const lt = t - c.s, a = eo(seg(lt, 0, 0.28));
  drawCapLine(c.words, 540, CAP.y + (1 - a) * 14, CAP.size, a);
}
