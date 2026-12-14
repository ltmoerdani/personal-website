# Verify redline marks fit the frame

The pencil marks are positioned in canvas px (1600x1000) and cannot be measured from
inside Remotion without a browser. So fit them the way they will be seen: render the
exact frame at the size the site shows (the exhibit is rendered at 0.75 of canvas and
then displayed at roughly 700px wide), and look at the four edges of the frame.

Run this after any change to a `Circle` / `Note` / underline in an exhibit:

1. Find the frame where the note is fully typed and the ring is complete (`grep` the
   `NOTE_IN` / `Circle start` constants, then add ~40 frames).
2. Render it at 0.6 scale into the scratchpad:
   `npx remotion still src/index.ts <id> $S/cmp/fit-<id>.png --frame=<N> --scale=0.6`
3. Make a 2x zoom of each edge strip (bottom is the risky one; notes are often placed
   under content):
   `magick $S/cmp/fit-<id>.png -gravity south -crop 100%x12%+0+0 +repage -resize 200% $S/cmp/fit-<id>-bottom.png`
   and the same with `-gravity east` (width 25%) for right-edge note overflow.
4. LOOK at both crops with Read. Pass conditions:
   - the full note text is visible, not clipped mid-word, at least 6px inside the frame;
   - the ring/underline does not cross the glyphs it marks, or the canvas edge;
   - the note does not sit on top of product UI text.
5. Also render the last frame and the first frame and confirm they are identical
   (`magick compare -metric AE a.png b.png null:` -> 0; a <= 2 from antialiasing is fine).
6. Repeat for the portrait cut (`<id>-m`) at the same frame numbers, because the camera
   framing differs: the note must be inside the 1080x1350 viewport, not just the scene.
