# Exhibit brief (shared rules for every exhibit file)

The homepage reads like a product spec being edited with a blue editor's pencil ("Redline").
Exhibits are short looping Remotion clips that rebuild a REAL product screen from its source
code, then let the pencil annotate it. They are evidence, not decoration.

## Hard rules
1. Canvas 1600x1000, 30 fps. Length = `SECONDS` exported from your file (8 to 12 s).
2. Seamless loop: frame 0 and the last frame must look the same. End with `loopOut()` from
   `../lib/motion` as the opacity of a full-frame overlay in your base colour, and start from
   that same base state (or make the last ~12 frames return the UI to its frame-0 state).
3. Rebuild the product UI faithfully from its source (layout, colours, labels, fonts) using
   plain React + inline styles. No screenshots, no <Img> of UI captures. Product photos and
   logos only if they exist as files you copy into `video/public/` (use `staticFile`).
4. DATA IS FICTIONAL. Never show real customer, athlete or user names, phone numbers or
   emails. Use plausible invented Indonesian names (e.g. "Raka Pratama", "Dinda Ayu") and
   invented product/club names unless they are the product's own catalogue items.
5. Motion: use only helpers from `../lib/motion` (`t`, `pop`, `s`, `countUp`, `rp`, `path`,
   `loopOut`) and `useCurrentFrame`. No CSS transitions/animations (they don't render).
   Calm and purposeful: things arrive (8 to 14 frames), hold, change state. No bouncing,
   no spinning, no glow, no gradients, no emoji.
6. Redline layer (`../lib/redline`): exactly 1 to 2 pencil marks + 1 short margin `Note`
   (<= 6 words, English, lower-case-ish editorial voice, e.g. "phase one had to hold first").
   Use `PENCIL` on light UIs, `PENCIL_ON_DARK` on dark UIs. Marks appear in the second half,
   after the UI has made its point, and are gone by the loop fade.
7. Cursor (`../lib/Cursor`) only if a click is part of the story.
8. Fonts come from `../lib/fonts` (import the constants: INTER, MONO, DM_SANS, SITE_DISPLAY,
   SITE_TEXT). Body UI text >= 18px at this canvas size so it survives downscaling to ~700px.
9. Export: `export const SECONDS = <n>;` and `export default <Component>`. Touch NO other file
   except your own exhibit file and (optionally) new assets under `video/public/<exhibit-id>/`.

## Verify before you report (mandatory)
From /Users/ltmoerdani/Startup/ltmoerdani/video:
- `npx tsc --noEmit` must pass.
- Render 4 stills spread across the timeline and LOOK at each with the Read tool:
  `npx remotion still src/index.ts <id> /private/tmp/claude-501/s/736512697541/scratchpad/ex/<id>-<frame>.jpg --frame=<frame> --scale=0.5`
  Include frame 0 and the last frame (check the loop matches).
- Fix overlaps, clipped text, empty areas, unreadable sizes. Iterate until it looks like a
  real product screenshot that is quietly coming to life.
Report: what the clip shows second by second, the frames you checked, anything unresolved.
