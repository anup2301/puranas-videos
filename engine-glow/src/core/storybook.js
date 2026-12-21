// Moving paper scenery and effects. All motion is sampled at film time, including on seeks.
import { ctx, W, TAU, clamp, circle, ell, line, poly, vgrad, rgrad } from './lib.js';

function star(x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.beginPath();
  ctx.moveTo(0, -1);
  for (let i = 0; i < 4; i++) {
    ctx.quadraticCurveTo(0.12, -0.12, 0.76, 0);
    ctx.rotate(Math.PI / 2);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

// Short-lived accents around a reveal. Leave the centre clear for the face or prop.
export function glints(x, y, radius, elapsed) {
  if (elapsed < 0 || elapsed >= 0.94) return;
  for (let i = 0; i < 7; i++) {
    const p = clamp((elapsed - (i % 3) * 0.08) / 0.78);
    const theta = i * TAU / 7 + 0.3;
    const r = radius * (0.8 + 0.5 * (1 - (1 - p) ** 2));
    star(x + Math.cos(theta) * r, y + Math.sin(theta) * r,
      (i % 2 ? 16 : 26) * Math.sin(Math.PI * p), '#FFF4AF');
  }
}

function cloud(x, y, size, color, edge) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.beginPath();
  ctx.moveTo(-172, 32);
  ctx.bezierCurveTo(-205, -6, -156, -58, -107, -42);
  ctx.bezierCurveTo(-96, -114, -4, -104, 12, -60);
  ctx.bezierCurveTo(50, -86, 96, -65, 100, -26);
  ctx.bezierCurveTo(153, -54, 204, 6, 167, 35);
  ctx.quadraticCurveTo(132, 64, 90, 47);
  ctx.quadraticCurveTo(52, 74, 0, 51);
  ctx.quadraticCurveTo(-38, 82, -89, 48);
  ctx.quadraticCurveTo(-136, 62, -172, 32);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = edge;
  ctx.lineWidth = 4;
  ctx.stroke();
  for (let i = 0; i <= 23; i++) {
    const f = i / 23;
    circle(-150 + f * 300, 24 - 12 * Math.cos(6 * Math.PI * f), 2.8, edge);
  }
  ctx.restore();
}

// The corners frame the action without hiding titles in the middle.
export function paperSky(t, mood) {
  const dark = mood === 'storm' || mood === 'night';
  const edge = dark ? '#BE9B89' : '#FFE5AD';
  const near = dark ? '#55405D' : '#BE7251';
  const far = dark ? '#735777' : '#EBA96F';
  ctx.save();
  ctx.globalAlpha *= 0.68;
  for (const side of [-1, 1]) {
    const x = side < 0 ? 0 : W;
    const y = side < 0 ? 280 : 350;
    const phase = t * 0.63 + side;
    cloud(x - side * (119 + 38 * Math.sin(phase * 0.52)), y - 53, 0.86, far, edge);
    cloud(x + side * 22 + 39 * Math.sin(phase), y + 12 * Math.sin(phase), 1.19, near, edge);
    // Suspended cut-paper ornaments swing about their pins.
    ctx.save();
    ctx.translate(x - side * 92, y + 56);
    ctx.rotate(0.10 * Math.sin(t * 1.65 + side));
    line([[0, 0], [0, 135]], edge, 2.5);
    circle(0, 109, 6, edge);
    star(0, 146, 27, '#FFDF85');
    ctx.restore();
  }
  ctx.restore();
}

export function sunDisc(x, y, r, t, alpha = 1) {
  if (r <= 0 || alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= clamp(alpha);
  ctx.translate(x, y);
  const s = r * (1 + Math.sin(t * 2) * 0.012);
  ctx.scale(s, s);
  ctx.fillStyle = rgrad(0, 0, 0.84, 2.1, [[0, '#FFBC52B0'], [1, '#FFBC5200']]);
  ctx.fillRect(-2.1, -2.1, 4.2, 4.2);
  ctx.save();
  ctx.rotate(t * 0.095);
  for (let i = 0; i < 24; i++) {
    const tip = (i % 2 ? 1.15 : 1.27) + 0.037 * Math.sin(3*t + i);
    poly([[-0.106, -0.97], [0, -tip], [0.106, -0.97]], i % 2 ? '#EA7033' : '#FFAB2F');
    line([[0, -1], [0, -tip + 0.05]], '#FFDB67', 0.018);
    ctx.rotate(TAU / 24);
  }
  ctx.restore();
  circle(0, 0, 1, vgrad(-1, 1, [[0, '#FFCA42'], [0.6, '#FF722C'], [1, '#CE3530']]));
  ctx.lineWidth = 0.037;
  ctx.strokeStyle = '#FFE396';
  ctx.stroke();
  for (let i = 0; i < 36; i++) {
    const a = t * -0.13 + i * TAU / 36;
    circle(Math.cos(a)*0.89, Math.sin(a)*0.89, 0.021, '#FFEB9B');
  }
  ell(-0.32, -0.47, 0.19, 0.084, '#FFF0AD88');
  ctx.restore();
}

// Rising streamlines bend around the subject, keeping the centre free of lines.
export function updraft(x, y, t, strength) {
  if (strength <= 0) return;
  ctx.save();
  ctx.globalAlpha *= clamp(strength);
  for (let i = 0; i < 10; i++) {
    const p = (t * 0.76 + i * 0.37) % 1;
    const side = i % 2 ? 1 : -1;
    const px = x + side*(200 + i*20 + Math.sin(p*5 + i)*33);
    const py = y + 570 - 1060*p;
    ctx.save();
    ctx.globalAlpha *= Math.sin(Math.PI*p);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(px - side*66, py+94, px - side*24, py+224);
    ctx.strokeStyle = i % 3 ? '#FFF9CE' : '#9BF9F2';
    ctx.lineWidth = i % 3 ? 5 : 9;
    ctx.stroke();
    star(px, py - 23, 12, '#FFFFE6');
    ctx.restore();
  }
  ctx.restore();
}

// Long swells behind short, faster crests. The water continues under the caption shade.
export function ocean(t, y0 = 1010, alpha = 1) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  const colors = ['#50AFAA', '#3098A1', '#20768B', '#205775', '#1E4059'];
  for (let i = 0; i < colors.length; i++) {
    const y = y0 + i * 83, phase = t * (0.9+i*0.29) + i*2;
    const wave = x => y + (9+2*i)*Math.sin(0.014*x+phase) + 6*Math.sin(0.031*x-phase*0.7);
    ctx.beginPath(); ctx.moveTo(-24, wave(-24));
    for (let x = 0; x <= W+24; x += 12) ctx.lineTo(x,wave(x));
    ctx.lineTo(W+24, 2100); ctx.lineTo(-24,2100); ctx.closePath();
    ctx.fillStyle = vgrad(y-20,y+430,[[0,colors[i]],[1,'#102239']]);
    ctx.fill();
    ctx.strokeStyle = '#B4F5DF96'; ctx.lineWidth = 4; ctx.stroke();
    for (let k=0; k<7; k++) {
      const x = (k*183 + i*360 + t*(18+12*i)) % 1281 - 100;
      const length = 18 + 15*Math.sin(phase+3*k);
      ell(x, wave(x)+28+14*Math.sin(k), length, 2.4, '#FFE8B888');
    }
  }
  ctx.restore();
}
