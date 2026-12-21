# Purana Glow for young viewers

![Four frames drawn by the current engine](style-sheet.png)

Tell the story through a character's eyes. In the [sun episode](../../stories/017-hanuman-sun/shots.js), young Hanuman opens his eyes, spots a rising sun, imagines a piece of fruit and springs into the air. The viewer gets to see his idea before the leap. In the [ocean episode](../../stories/019-hanuman-three-tests/shots.js), his smile fades as the waves rise.

## 1. Direct the action

- **Opening.** Put a face, a moving object or a striking event on frame zero. The camera settles over 0.62 seconds. Leave greetings and long title cards out. A short label can follow once the action is clear.
- **Acting.** Give the character a reason to move. Let eyes lead the turn of the head. A blink, a pause or a glance toward an object can set up a discovery. Let the body gather before a leap, then let the cloth and tail follow it.
- **Composition.** Layer paper clouds, hanging ornaments, the subject and an occasional foreground leaf. Keep the strongest contrast at the face or clue. Make the subject big enough to read on a phone. Check the whole arc of a movement, especially at the frame edges.
- **Pacing.** Within a long narration line, change what the viewer notices every few seconds. A useful sequence is a wide view, a reaction, a detail, then the result. Use one small glint or a sound on a key word. Keep important emotional moments still enough to understand.
- **Camera.** Each shot has its own gentle push. The default crossfade is 0.20 seconds. Set `dissolve: 0.12` for a leap, `0` for a direct cut, or `0.4` for a quiet change of scene. An optional `focus` pushes closer to a detail and eases back. Its `at` is seconds from the shot start.
- **Respect.** Draw deities with their traditional identifiers. Keep scenes of danger symbolic and brief. Show a change of light, a reaction and recovery. Avoid gore, camera shake and repeated flashes.

## 2. Palette

Amber paper, cream highlights and deep plum shadows frame the characters. Use saffron, red and small turquoise details to guide the eye. Dawn runs from rose to apricot. Storm moves through violet and blue. The ocean combines five layers of teal water. Use `dusk`, `dawn`, `gold`, `night` or `storm` in the kit.

## 3. Format

- Render at **1080 × 1920, 30 fps**. Use **Hindi narration with English captions**. Write natural Hindi in `say` and its English translation in `text` for each cut. Gemini reads `say` in one continuous performance using the Charon voice. The renderer keeps the lead, outro, sound cues and selected music setting. Default to no background music.
- Keep narration conversational and source-grounded. Identify the source, book and chapter in the script. Acknowledge variants when relevant. Treat scriptural figures with care.
- The engine lives in [engine-glow](../../engine-glow). The daily build copies that directory, then installs the story's `script.en.json` and `shots.js`. Set `"style": "purana-glow"` in `story.json`. Only future renders pick up these changes.

## 4. Captions

Write the caption words in English translation order, for example `"caps": "He *thought | it was a *fruit."`. Use two to four words per phrase with one `*` on the key word. Keep names together. Read the chunks aloud to catch awkward breaks. The renderer splits longer phrases and supplies missing emphasis.

Cinzel Bold starts at 81 px and fits each line to 846 px. The caption is centred at (512, 1488) with a right-side allowance for player buttons. Ivory letters have a plum outline. The mint word lifts once near its estimated start. The project estimates shot boundaries from Hindi pauses and caption word times from line duration. Always listen to check the action against the voice.

## 5. Engine map
| file | gives you |
|---|---|
| `script.json` | title, lead, outro, music (`bed`·`none`·`audio/x.mp3`), sources, lines `{say, text, caps}` |
| `src/shots.js` | **the per-video file**: the shot list + sound cues |
| `src/core/kit.js` | scenery + figures + graphics (below) |
| `src/core/lib.js` | `W H FPS`, palette `C`, `clamp lerp seg eo eio eob rnd`, `circle ell line poly vgrad rgrad rim fillRim` |
| `src/core/timing.js` | `L(i)` line start, `Le(i)` line end, `Wd(word, line)` word start (throws if missing) |
| `src/core/captions.js` | caption chunking + `drawCapLine` (also used by the style sheet) |
| `src/main.js` | boot, opening settle, focus, adjustable dissolves, vignette + caption shade, `window.OP` for capture |
| `sheet.html` + `src/sheet.js` | the style sheet, drawn with the kit (from `engine-glow` run `node tools/capture.mjs stylesheet ../styles/purana-glow/style-sheet.png`) |
| `tools/capture.mjs`, `tools/mix.py` | `check · cues · sheet · frames · video · preview` and the sound mix |

## 6. The kit (`kit.js`, `import * as K`)
**Storybook motion** from `src/core/hanuman.js` and `src/core/storybook.js` is available through the kit.

| Call | Direction |
|---|---|
| `K.hanuman(x, y, s, { t, pose, expression, look, lift, tilt })` | Anchor at the feet. Use `sit`, `jump` or `reach`. Choose `smile`, `wonder` or `worried`. Gaze runs from −1 to 1, with positive lift looking up. Tilt uses radians. Allow about 230 px of height at scale 1. |
| `K.hanuman(x, y, s, { t, adult: true })` | Adds a crown and a mace held at the hand. Allow 250 px of height at scale 1. Use `eyes: 'closed'` or `mark: true` only where the action calls for it. |
| `K.sunDisc(x, y, r, t, alpha)` | Rotating paper sun. Allow 1.32 times the radius for its rays. |
| `K.ocean(t, horizonY)` | Layered waves and moving reflections. Draw behind the characters. |
| `K.updraft(x, y, t, strength)` | Wind curls around the subject. Use a strength from zero to one. |
| `K.glints(x, y, radius, lt - reveal)` | A single 0.94-second ring of stars anchored to a local event time. |
| `K.elephant({ x, y, t, walk })` and `K.shiva({ x, y, t })` | Pass film time for ear and trunk movement and blinking. |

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

New figures (a chariot, Krishna, Devi on her lion) go in `kit.js` in the same language: flat fills, one darker shade,
`fillRim` for the cream edge, `F(colour)` around fills so `silhouette()` works, origin at the feet.

## 7. A shot
```js
const st = cut(3), sh = Wd('shiva', 3) - st;                       // dissolve in just before line 3; the halo blooms on "Shiva"
add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.07,
  focus: { at: sh, x: 540, y: 700, zoom: 0.06 }, note: 'Shiva stands in the glow',
  draw(lt, d, t) {                                                 // pure function of time: no state between frames
    K.scene({ t, mood: 'dusk' });
    K.halo(540, 700, 520, eo(seg(lt, sh - 0.2, sh + 0.7)) * 0.7, t);
    K.shiva({ t, x: 540, y: 1330, s: 1, pose: K.POSE.hold, bob: Math.sin(t * 1.2) * 3 });
    K.glints(540, 640, 320, lt - sh);
    K.leaves(t);
  } });
cue(st, 'whoosh', { gain: 0.5 }); cue(st + sh, 'sparkle', { dur: 1.2, gain: 0.6 });
```
`cam` = the point the camera pushes toward; `zoom` = how much it pushes over the shot (0.05-0.1 here). Keep key figures between
y 250 and 1400 so the caption (y 1450-1550) never covers a face. Sounds: `whoosh` (soft movement) · `sparkle` (a god appears) ·
`thud` (arrival) · `slide` (something travels) · `pop` (a tag) · `tock` (a beat of silence). All are soft and rounded by design.

## 8. QA pitfalls we've hit (check these first)
- Caption on a bright picture (golden sky, red skirt): keep the figure above y 1400 or use a darker mood; the built-in shade helps but is not magic.
- Too many small figures (asuras) overlapping: 6 at s 1.45 reads better than 8 at s 1.1; keep gaps between them.
- A figure cut off by the camera push: the camera zooms around `cam`, so keep side figures 100 px inside the frame edge.
- If a dissolve leaves two faces on screen, shorten the transition or use a direct cut.
- Two bright words in one caption chunk: exactly one `*` per chunk.
