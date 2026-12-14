# Portrait (phone) cut brief

Each exhibit also ships as a 1080x1350 portrait clip for phones (`<id>-m`). The scene is the
same 1600x1000 landscape exhibit; a virtual camera (`src/lib/Camera.tsx`) zooms in and pans
so the UI is readable on a ~360px-wide phone. You only write the camera path.

## Your file
`src/portrait/<id>.ts` exports:
- `background`: the scene's base colour (so edges never show black).
- `keys: CamKey[]` = `[frame, x, y, zoom]`. (x, y) is the scene point to centre, in the
  1600x1000 scene coordinates; zoom = scene px to portrait px.

## Rules
1. zoom between 1.6 and 2.2 (1.35 is the minimum the camera allows; below 1.6 text is too
   small on a phone). 1.8 is a good default. At zoom z the view shows 1080/z by 1350/z scene px.
2. Follow the story: frame where the action happens *before* it happens (lead by ~8 frames).
   Hold each framing >= 45 frames. Moves take 12 to 20 frames (the camera eases between keys;
   two keys with the same x/y/zoom = a hold).
3. The pencil mark and the margin Note must be fully inside the frame while they draw.
4. Seamless loop: the first key (frame 0) and the last key (frame = SECONDS*30) must be identical.
5. No constant drifting. Few moves, each with a reason.
6. Read the exhibit source `src/exhibits/<Name>.tsx` to get exact element positions and frame
   timings (the start frames of taps, rows, Circle/Note props, etc.).

## Verify (mandatory)
From /Users/ltmoerdani/Startup/ltmoerdani/video:
- `npx tsc --noEmit`
- Render stills at each hold and at the redline moment, and LOOK at them with Read:
  `npx remotion still src/index.ts <id>-m /private/tmp/claude-501/s/736512697541/scratchpad/pm/<id>-<frame>.jpg --frame=<frame> --scale=0.4`
  (at scale 0.4 the image is ~ the size a phone shows: if you can't read the key text, zoom in.)
- Check: key UI readable, Note + mark fully visible, nothing important cut at the edge,
  frame 0 == last frame.
Touch no file other than your `src/portrait/<id>.ts`. No git. No browser MCP tools.
Report the keys, what each framing shows, and the frames you checked.
