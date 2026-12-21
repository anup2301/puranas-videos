// Chunks use the script's spelling. Times come from the existing narration clock.
import { ctx, clamp, eo } from './lib.js';
import { T, lineWords } from './timing.js';

export const CAP = { y: 1488, size: 81, maxW: 846 };
let caps = [];
const norm = w => w.toLowerCase().replace(/[^a-z0-9']+/g, '');

// Keep a final pair together. Split very long phrases without losing the authored emphasis.
const functionWords = new Set("a an the to by of as it in and was were is but or so for his he on she at that with from".split(" "));
function importance(word) {
  const key = norm(word);
  return functionWords.has(key) ? 0 : key.length;
}
function phrases(chunk) {
  const words = chunk.trim().split(/\s+/).filter(Boolean), parts = [];
  while (words.length) {
    let n = Math.min(4, words.length);
    if (words.length === 5) n = 3;
    while (n > 2 && words.slice(0,n).join(' ').length > 22) n--;
    const part = words.splice(0, n);
    let hi = part.findIndex(w => w.startsWith('*'));
    if (hi < 0) hi = part.reduce((a,w,k) => importance(w) > importance(part[a]) ? k : a, 0);
    parts.push(part.map((w,k) => ({ txt: w.replace(/^\*/, ''), hi: k === hi })));
  }
  return parts;
}

export function buildCaptions(script) {
  caps = [];
  script.lines.forEach((line, i) => {
    const spoken = lineWords(i);
    if (!spoken.length) return;
    const chunks = (line.caps || line.text).split('|').flatMap(phrases);
    let cursor = 0;
    for (const words of chunks) {
      const first = norm(words[0].txt);
      const match = spoken.findIndex((w,k) => k >= cursor && first && norm(w.w) === first);
      const idx = Math.min(spoken.length - 1, match >= cursor && match <= cursor+1 ? match : cursor);
      const hi = Math.min(spoken.length - 1, idx + words.findIndex(w => w.hi));
      caps.push({ line: i, words, s: Math.max(0,spoken[idx].s - 0.055), accent: spoken[hi].s });
      cursor = idx + words.length;
    }
  });
  caps.forEach((c,k) => {
    const next = caps[k+1], end = T.lines[c.line].end;
    c.e = next ? (next.s - end > 0.7 && next.line !== c.line ? end + 0.35 : next.s) : T.dur;
  });
  return caps;
}
export const captionList = () => caps;

export function drawCapLine(words, x, y, size = CAP.size, alpha = 1, maxW = CAP.maxW, pulse = 0) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.font = `700 ${size}px Cinzel`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  const space = 0.32 * size;
  const widths = words.map(w => ctx.measureText(w.txt).width);
  const total = widths.reduce((a,b) => a+b, 0) + space * (words.length-1);
  const fit = Math.min(1, maxW / total);
  ctx.translate(x,y); ctx.scale(fit,fit);
  let start = -total/2;
  words.forEach(({txt,hi}, k) => {
    ctx.save();
    ctx.translate(start + widths[k]/2, hi ? -pulse*7 : 0);
    // A vertical lift preserves spacing in four-word phrases.
    if (hi) ctx.scale(1, 1+0.07*pulse);
    ctx.shadowColor = 'rgba(21,8,13,0.82)';
    ctx.shadowBlur = 9; ctx.shadowOffsetY = 5;
    ctx.strokeStyle = '#311B25'; ctx.lineWidth = size*0.115;
    ctx.strokeText(txt,0,0);
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = hi ? '#78F2DE' : '#FFF5D3';
    ctx.fillText(txt,0,0);
    ctx.restore();
    start += widths[k] + space;
  });
  ctx.restore();
}

export function drawCaption(t) {
  const c = caps.find(row => t >= row.s && t < row.e);
  if (!c) return;
  const entry = eo(clamp((t-c.s)/0.14));
  const pulse = Math.sin(Math.PI * clamp((t-c.accent+0.045)/0.31));
  drawCapLine(c.words, 512, CAP.y + 18*(1-entry), CAP.size, 0.7+0.3*entry, CAP.maxW, pulse);
}
