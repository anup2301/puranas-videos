// The four studies use the same assets and art direction as the production shots.
import { ctx, circle, line, vgrad } from './core/lib.js';
import { frame, startBoard } from './core/board.js';
import { drawCapLine } from './core/captions.js';
import * as K from './core/kit.js';

const canvas = document.getElementById('cv');
const OP = window.OP = { ready: false, duration: () => 0 };
const cream = '#FFF5D3', mint = '#78F2DE', gold = '#FFCA68';

function label(text, x, y, size, color, tracking = 1, align = 'left') {
  ctx.save();
  ctx.font = `700 ${size}px Cinzel`;
  ctx.textAlign = align;
  ctx.fillStyle = color; ctx.letterSpacing = tracking + 'px';
  ctx.fillText(text,x,y);
  ctx.restore();
}

function sample(i, scene, phrase, cue) {
  const x = 56 + 455 * i;
  frame(x, 153, 436, () => {
    scene();
    ctx.fillStyle = vgrad(1270,1920,[[0,'#1C102000'],[1,'#16091CF0']]);
    ctx.fillRect(0,1270,1080,650);
    const words = phrase.split(' ').map(w => ({txt:w.replace('*',''),hi:w.startsWith('*')}));
    drawCapLine(words,525,1488);
  });
  label('0'+(i+1),x,992,24,mint);
  label(cue,x+55,992,24,cream,0);
}

try {
  await document.fonts.load('700 70px Cinzel');
  startBoard(canvas,{title:'',author:'',bg:'#241520',line:'#886347'});
  label('Purana Glow',56,96,76,cream,2);
  label('ILLUSTRATED STORYBOOK',1860,63,24,gold,3,'right');
  label('9 × 16   /   30 FPS',1860,102,22,cream,2,'right');
  line([[56,127],[1857,127]],'#784735',2);
  [gold,'#EF7746','#CF3532','#6C517E',mint].forEach((color,i) => circle(832+i*64,78,18,color));
  sample(0, () => {
    K.scene({t:2,mood:'storm',lamps:false,mountain:false});
    K.rays(540,610,1.4,0.17,11,1300,2.55);
    K.hanuman(540,1200,3.42,{pose:'jump',t:1.4,lift:0.45,glow:0.5});
    K.leaves(2,{n:9});
  },'The name *Hanuman','Open on a face');
  sample(1, () => {
    K.scene({t:2,mood:'dawn',peak:[210,548],lamps:false});
    K.sunDisc(756,617,176,3);
    K.hanuman(391,1345,2.6,{t:3,look:1,lift:1,expression:'wonder',tilt:-0.12});
    K.glints(756,617,197,0.49);
  },'The *red sun rising','Follow his gaze');
  sample(2, () => {
    K.scene({t:1,mood:'dusk',lamps:false,mountain:false});
    K.ocean(1,1060);
    K.hanuman(501,949,2.58,{t:1,pose:'jump',adult:true,rot:0.22,look:1,glow:0.7});
    K.leaves(2,{n:8});
  },'Across the *ocean','Layer the motion');
  sample(3, () => {
    K.scene({t:1,mood:'night'});
    K.halo(540,619,556,0.73,1);
    K.shiva({t:1,x:540,y:1330,pose:K.POSE.hold});
    K.glints(540,610,268,0.45);
    K.leaves(3,{n:14});
  },'The lord of *all','Light the reveal');
  line([[56,1030],[1857,1030]],'#784735',2);
  OP.ready = true;
} catch (e) { OP.bootError = String(e.stack || e); }
