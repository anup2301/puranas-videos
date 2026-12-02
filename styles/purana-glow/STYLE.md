# Purana Glow: Indian mythology in a glowing sepia storybook world, 9:16

Reverent, epic, quiet. Every scene is lit from Mount Kailash: a cream peak in layered clouds, dark foothills, a misty ridge,
a dark earth horizon lined with temple lamps (diyas), floating leaves and dust. Sacred figures are flat shapes with a thin
cream rim light (blue Shiva, golden Garuda carrying Vishnu, the white bull Nandi, Airavata, Hamsa, the red-veiled bride, horned
celebrants). Slow dissolves, a camera that only drifts, gold serif small-caps captions.
Example to study and copy: `example/` = **THE NIGHT SHIVA GOT MARRIED** (45 s, 10 shots). Style sheet: `style-sheet.png`.
Built from the Inside Out engine (same `capture.mjs`, `mix.py`, timing and caption pipeline); the look, kit, captions and cuts differ.

## 1. The look (rules from the sheet: do not break them)
- **Warm sepia world.** Browns, amber and cream everywhere. Jewel colours (Shiva blue, bride red, Garuda gold, marigold) live
  only on sacred figures and festival details, so the eye goes to them.
- **Flat figures, soft world.** Figures and props are flat fills with one darker shade and a thin cream rim (`fillRim`, `rim`).
  Clouds, glow and rays are soft gradients. No hard black outlines anywhere.
- **Light is the story.** A bloom behind the peak, `K.rays`, `K.halo` behind a god on his name, diyas flickering. A silhouette
  (`K.silhouette('#2A201C', fn)`) is a mystery or a reveal: draw it first, then dissolve the coloured figure over it.
- **Respect.** Gods and goddesses are drawn calm, dignified and front-facing; no jokes at their expense, no violence shown
  (tell it with light, objects, aftermath). Stories follow the texts; say in the narration when versions differ.
- **Camera:** never punches or shakes. Each shot pushes in 5-10 % over its length; cuts are 0.4 s dissolves (`main.js`).
- A soft vignette and a dark shade under the caption zone are added to every frame automatically.

## 2. Palette (`lib.js` `C`)
sepia sky `#C79D66` · cream peak `#F5E5BC` · dark hills `#4B3B35` · earth `#2B1E18` · lamp glow `#FFB347` · leaf `#E0912F` ·
gold `#E2AA3C` · Shiva blue `#5F8EBC` · skin `#A8693F` · bride red `#B8432A` · veil `#7A1F1A` · Nandi white `#EAE6DC` ·
Garuda gold `#D8A942` · asuras brown / rust / grey-blue · marigold `#F08A24`.
Sky moods: `dusk` (default) · `dawn` · `gold` (heaven) · `night` · `storm`.

## 3. Format
- **1080x1920, 30 fps, 35-50 s.** Lead 0.5 s, outro 1.2 s (in `script.json`).
- **Story shape:** a quiet hook (the place, a chapter tag) → who arrives / what happens, one picture per beat → the hero shot of
  the main god (halo on his name) → a twist or reveal (silhouette → colour) → the emotional close with a glow of lamps.
- **One line = one shot.** A sentence usually spans 2-3 lines; shots are 3-6 s (slower than the other styles: the mood is calm).
- **Narration:** warm, unhurried, like telling a story at night. Kokoro `am_michael` at speed 0.95 (or `bm_george` for a deeper
  storyteller). Check the voice says Sanskrit names well; if not, respell in `text` and keep the proper spelling in `caps`.
- Story details checked against the texts (Purana, epic, or a reliable translation) and listed in `script.json` "sources".

## 4. Captions
`script.json` line: `{ "text": "He rode his Nandi, the sacred white bull.", "caps": "He rode his *Nandi, | the sacred *white bull." }`
- `|` splits the line into chunks; `*` marks the ONE bright word of a chunk. 2-4 words per chunk (5 shrinks the type).
- Cinzel Bold, small-caps look (big first letter, smaller capitals), cream gold `#E8D5A6`, the bright word `#F6CF6B` with a
  soft glow. Centred at y 1500, no outline: a soft shadow and the dark shade under the zone keep it readable.
- A chunk fades in and rises 14 px when its first word is spoken (matched by spelling, else by word count). The first chunk of a
  line must start with the line's first spoken word.

## 5. Engine map (`example/`)
| file | gives you |
|---|---|
| `script.json` | title, voice, speed, lead, outro, gap, music (`bed`·`none`·`audio/x.mp3`), sources, lines `{text, caps, gap}` |
| `src/shots.js` | **the per-video file**: the shot list + sound cues |
| `src/core/kit.js` | scenery + figures + graphics (below) |
| `src/core/lib.js` | `W H FPS`, palette `C`, `clamp lerp seg eo eio eob rnd`, `circle ell line poly vgrad rgrad rim fillRim` |
| `src/core/timing.js` | `L(i)` line start, `Le(i)` line end, `Wd(word, line)` word start (throws if missing) |
| `src/core/captions.js` | caption chunking + `drawCapLine` (also used by the style sheet) |
| `src/main.js` | boot, slow camera, 0.4 s dissolves, vignette + caption shade, `window.OP` for capture |
| `sheet.html` + `src/sheet.js` | the style sheet, drawn with the kit (open `sheet.html` through `capture.mjs preview`, screenshot at 1920x1080) |
| `tools/capture.mjs`, `tools/mix.py` | `check · cues · sheet · frames · video · preview` and the sound mix |

## 6. The kit (`kit.js`, `import * as K`)
**Scenery** `K.scene({ t, mood, mountain, lamps, flags, peak: [x, y], width, groundY })` = sky + clouds + Kailash + dark hills +
cloud bank + misty ridge + ground + lamps (+ bunting with `flags: true`; move the mountain with `peak`/`width` to make room for a
figure) · `K.heaven({ t, mood: 'gold'|'dawn'|'storm', y })` = a golden sky with cloud layers, for gods in the air or close-ups ·
parts: `sky cloudBand bloom rays kailash ridge ground diya diyas bunting leaves`. `K.leaves(t, { n, seed })` goes in front of
everything (last).

**Sacred figures** (all take `x, y` = feet or seat, `s` scale, side views take `dir` to mirror)
- `K.shiva({ pose, staff, eyes: 'open'|'closed', look, glow, bob })` ~880 px tall at s=1. Poses: `K.POSE.stand | hip | hold | bless |
  open | namaste`, blend with `K.poseMix(a, b, t)`. `staff: true` plants the trident in his hand and on the ground.
- `K.bride({ sway, garland, glow })` front view, long veil, marigold garland. ~880 px at s=1.
- `K.garuda({ t, flap, rider, glow })` wings spread, flying toward us (x, y = body centre, ~960 px span); `K.vishnu({ glow })` seated,
  four arms, ~330 px.
- `K.nandi({ walk, blanket })` side view, ~560 px long, facing right · `K.elephant({ walk, rider })` Airavata with Indra ·
  `K.hamsa({ t, rider })` swan with Brahma · `K.asura({ kind: 'brown'|'rust'|'grey', dance, phase, sad })` ~200 px chibi
  celebrant, `dance` = film time so they all bounce.
- Props: `K.trident(x, y, s, h)` · `K.garland(x1, y1, x2, y2, sag)` · `K.diya(x, y, s, t)`.
- `K.silhouette(colour, () => figure(...))` flat dark version of any figure.

**Graphics** `K.tag('SHIVA PURANA', x, y, alpha)` chapter tag between two rules · `K.halo(x, y, r, alpha, t)` glow behind a god.

New figures (a chariot, Hanuman, Krishna, Devi on her lion) go in `kit.js` in the same language: flat fills, one darker shade,
`fillRim` for the cream edge, `F(colour)` around fills so `silhouette()` works, origin at the feet.

## 7. A shot
```js
const st = cut(3), sh = Wd('shiva', 3) - st;                       // dissolve in just before line 3; the halo blooms on "Shiva"
add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.07, note: 'Shiva stands in the glow',
  draw(lt, d, t) {                                                 // pure function of time: no state between frames
    K.scene({ t, mood: 'dusk' });
    K.halo(540, 700, 520, eo(seg(lt, sh - 0.2, sh + 0.7)) * 0.7, t);
    K.shiva({ x: 540, y: 1330, s: 1, pose: K.POSE.hold, bob: Math.sin(t * 1.2) * 3 });
    K.leaves(t);
  } });
cue(st, 'whoosh', { gain: 0.5 }); cue(st + sh, 'sparkle', { dur: 1.2, gain: 0.6 });
```
`cam` = the point the camera pushes toward; `zoom` = how much it pushes over the shot (0.05-0.1 here). Keep key figures between
y 250 and 1400 so the caption (y 1450-1550) never covers a face. Sounds: `whoosh` (soft, every cut) · `sparkle` (a god appears) ·
`thud` (arrival) · `slide` (something travels) · `pop` (a tag) · `tock` (a beat of silence). All are soft and rounded by design.

## 8. QA pitfalls we've hit (check these first)
- Gold caption on a bright picture (golden sky, red skirt): keep the figure above y 1400 or use a darker mood; the built-in shade helps but is not magic.
- Too many small figures (asuras) overlapping: 6 at s 1.45 reads better than 8 at s 1.1; keep gaps between them.
- A figure cut off by the camera push: the camera zooms around `cam`, so keep side figures 100 px inside the frame edge.
- A silhouette dissolve showing the old shot's hero through it: that is the dissolve; keep the next shot's first 0.4 s simple.
- Two bright words in one caption chunk: exactly one `*` per chunk.
