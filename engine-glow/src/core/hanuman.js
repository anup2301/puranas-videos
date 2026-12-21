// Paper puppet, origin at the feet. The head, limbs, cloth and tail have separate pivots.
import { ctx, circle, ell, poly, line, clamp, rgrad, TAU } from './lib.js';

const ink = '#673025', fur = '#DC7131', light = '#FFAC48', skin = '#FFD29A';
const red = '#CB362B', gold = '#FFCC48', ivory = '#FFF1BB';
const sides = [-1, 1];

function stroke(color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function face({ eyes, look, lift, expression, t, mark, adult }) {
  const sleepy = eyes === 'closed';
  const surprised = expression === 'wonder';
  const scared = expression === 'worried';
  const blink = Math.max(0, 1 - Math.abs((t + 0.72) % 3.64 - 2.86) / 0.094);
  const open = sleepy ? 0 : 1 - blink;
  for (const side of sides) {
    const x = 48 * side;
    circle(x, 1, 16, ink);
    circle(x, 1, 13.8, light);
    circle(x, 1, 9, '#C55736');
    circle(x, 14, 5.5, gold);
    circle(x - 1, 13, 2.3, ivory);
  }
  ell(0, 0, 51, 49, ink);
  ell(0, 0, 48.7, 46.7, fur);
  ell(0, -6, 46.7, 40, light);
  for (const side of sides) ell(17 * side, 0, 22.5, 27, skin);
  ell(0, 17, 35, 25, skin);
  // Eyebrows follow the expression even during a blink.
  for (const side of sides) {
    const x = side * 18;
    ctx.save();
    ctx.translate(x, -1);
    if (open > 0.17) {
      ctx.scale(1, open * (surprised ? 1.14 : 1));
      ell(0, 0, 11.5, 12.6, '#FFF9E2');
      const px = clamp(look, -1, 1) * 3.5, py = -clamp(lift, -1, 1) * 3.4;
      circle(px, py, 8.6, '#843A21');
      circle(px, py - 1, 6.8, '#301528');
      circle(px - 2.7, py - 4.3, 2.85, '#FFFFFF');
      circle(px + 3.6, py + 1.5, 1.3, '#FFDC81');
      ctx.beginPath(); ctx.moveTo(-11, -4); ctx.quadraticCurveTo(0, -20, 11, -4); stroke(ink, 2.2);
    } else {
      ctx.beginPath(); ctx.moveTo(-9, 0); ctx.quadraticCurveTo(0, 6, 9, 0); stroke(ink, 2.8);
    }
    ctx.restore();
    const by = surprised ? -20 : -17;
    ctx.beginPath(); ctx.moveTo(x-side*7, by-(scared ? 5 : 0));
    ctx.quadraticCurveTo(x, by-5, x+side*9, by+2); stroke(ink, 3);
    ell(side*28, 14, 7, 4.7, '#F99070');
  }
  ell(0, 11, 5.8, 3.3, '#8F4130');
  if (surprised) ell(0, 25, 5, 6.6, ink);
  else if (scared || sleepy) {
    ctx.beginPath(); ctx.moveTo(-7, 25); ctx.quadraticCurveTo(0, scared ? 18 : 27, 7, 25); stroke(ink, 2.4);
  } else {
    ctx.beginPath(); ctx.moveTo(-12, 20); ctx.quadraticCurveTo(0, 26, 12, 20);
    ctx.bezierCurveTo(10, 36, -9, 36, -12, 20); ctx.fillStyle = ink; ctx.fill();
    ell(0, 28.5, 6, 2.5, '#F67D71');
  }
  if (mark) line([[22, 22], [18, 27], [23, 26], [19, 32]], '#AB5937', 2.2);
  // Tilak and hair sit on the same moving head as the face.
  line([[-4, -31], [-3, -21], [0, -18], [3, -21], [4, -31]], ivory, 2.6);
  line([[0, -30], [0, -23]], red, 2.4);
  if (adult) {
    poly([[-38,-31],[-40,-59],[-20,-48],[0,-78],[20,-48],[40,-59],[38,-31]], gold);
    stroke(ink, 2);
    line([[-36,-35],[0,-41],[36,-35]], '#C48122', 7);
    circle(0,-49,9,ivory); circle(0,-49,6,'#088779');
  } else {
    circle(-4, -52, 15, ink);
    circle(-4, -54, 11.5, '#964424');
    ctx.beginPath(); ctx.arc(-5, -55, 7, 3.4, 5.1); stroke(light, 2);
    line([[-16,-44],[8,-46]], red, 7);
    circle(-3,-45,4,gold);
  }
}

export function drawHanuman(x, y, s, options, silhouette) {
  const { t = 0, dir = 1, pose = 'sit', adult = false, rot = 0, glow = 0,
    look = 0, lift = 0, tilt = 0, eyes = 'open', expression = 'smile', mark = false } = options;
  const jump = pose === 'jump', reach = pose === 'reach', still = eyes === 'closed';
  const beat = Math.sin(t * 4.8), breath = Math.sin(t * 2.7) * (still ? 0.5 : 2);
  const color = c => silhouette || c;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s*dir, s);
  ctx.translate(0, -90); ctx.rotate(rot); ctx.translate(0, 90);
  ctx.lineCap = ctx.lineJoin = 'round';
  if (glow && !silhouette) {
    ctx.save(); ctx.globalAlpha *= clamp(glow);
    circle(0, -108, 210, rgrad(0,-108,12,210,[[0,'#FFF3AB'],[1,'#FFC45800']]));
    ctx.restore();
  }
  const sway = (still ? 1 : 12) * Math.sin(3.3*t);
  // Tail curls back towards the body. Its base stays attached at the hip.
  ctx.beginPath(); ctx.moveTo(-26,-54);
  ctx.bezierCurveTo(-103,-30,-121,-127+sway,-86,-131+sway);
  ctx.bezierCurveTo(-55,-134+sway,-60,-103+sway,-79,-109+sway);
  stroke(color(ink), 14); stroke(color(light), 9);
  const flap = 12*Math.sin(t*4.1);
  ctx.beginPath(); ctx.moveTo(-25,-114);
  ctx.bezierCurveTo(-76,-103,-85,-68+flap,-133,-87+flap);
  ctx.quadraticCurveTo(-88,-40+flap,-27,-93);
  ctx.fillStyle=color(red); ctx.fill(); stroke(color(gold), 2);
  for (const side of sides) {
    const kick = jump ? 8*side*beat : 0;
    const foot = [side * (jump ? 21 : 35) + kick, (jump ? -10 : -9) - Math.max(0,kick)];
    const leg = [[side*14,-53], [side*(jump ? 20 : 39), -29-kick], foot];
    line(leg, color(ink), 21); line(leg, color(light), 17);
    line(leg.slice(0,2),color(red),21);
    ell(foot[0],foot[1],14,8.5,color(skin)); stroke(color(ink),1.8);
  }
  ctx.translate(0,breath);
  ell(0,-81,39,49,color(fur)); stroke(color(ink),2.6);
  ell(1,-81,27,34,color(skin));
  poly([[-37,-61],[0,-55],[37,-61],[30,-33],[0,-26],[-30,-33]],color(red));
  line([[-36,-58],[0,-51],[36,-58]],color(gold),6);
  circle(0,-51,7,color('#128682')); stroke(color(ivory),2);
  for (const side of sides) {
    const raised = (jump || (reach && side===1)) && !(adult && side===-1);
    const hand = raised ? [side*(reach ? 89 : 82), (reach ? -140 : -172)+beat*4] :
      [side*(adult && side===-1 ? 65 : 38),-65 + beat*1.8];
    const elbow = raised ? [side*67, -118+beat*4] : [side*52, -88];
    const arm = [[side*30,-105], elbow, hand];
    line(arm,color(ink),20); line(arm,color(light),15.5);
    if (adult && side===-1) {
      ctx.save(); ctx.translate(...hand); ctx.rotate(-0.26+0.04*beat);
      line([[0,25],[0,-122]],color(ink),10); line([[0,25],[0,-122]],color(gold),6);
      circle(0,-126,22,color('#CF7F23')); stroke(color(ink),2);
      ell(0,-126,12,22,color(gold)); line([[-21,-126],[21,-126]],color(ivory),4);
      ctx.restore();
    }
    line([[hand[0]*0.77 + elbow[0]*0.23, hand[1]*0.77 + elbow[1]*0.23],hand],color(gold),18);
    circle(...hand,11.5,color(skin)); stroke(color(ink),2);
    circle(hand[0]-side*8,hand[1]+1,5.5,color(skin));
  }
  for (let j=-4; j<=4; j++) circle(j*7, -86-j*j*1.35, 4.5, color(gold));
  circle(0,-82,8,color(ink)); circle(0,-82,6,color('#23C6AA'));
  ctx.translate(0,-163+breath);
  ctx.rotate(tilt + (still ? 0 : 0.038*Math.sin(2.5*t)));
  if (adult) ctx.scale(.91,.91);
  if (silhouette) {
    circle(0,0,50,silhouette);
    for (const side of sides) circle(side*48,0,16,silhouette);
    if (adult) poly([[-40,-30],[0,-78],[40,-30]],silhouette);
    else circle(-4,-52,15,silhouette);
  } else face({ eyes, look, lift, expression, t, mark, adult });
  ctx.restore();
}
