# Precision brief (round 3): from "looks like the product" to "is the product"

Round 2 took colours from the source but invented the rest: layout, app shell, icons and
copy. The result read as a mock-up. Round 3 follows the Zertifico method to the letter:
every value on screen comes from the product's source, and every exhibit is checked
side by side against a screenshot of the real running app.

These rules add to `EXHIBIT-BRIEF.md` (loop, motion helpers, Redline layer, fictional data)
and `PORTRAIT-BRIEF.md` (phone camera). Where they conflict, this file wins.

## 1. Lay out in the product's own pixels
Wrap the screen in `AppFrame` (`src/lib/AppFrame.tsx`). It lays the UI out at a real
viewport (default 1280x800) and scales it to the 1600x1000 canvas, so the px values from
the source (Tailwind classes resolved through the project's config, CSS variables) are used
as they are: `p-4` is 16, `text-sm` is 14/20, `rounded-lg` is the project's `--radius`.
Do not enlarge fonts or spacing to "help readability": the scale does that evenly.
Redline marks, Cursor and the portrait Camera stay in canvas px: `toCanvas(appPx)`.

## 2. Nothing invented
- **Shell:** the real sidebar, header and logo, with every nav item in order, its exact label
  and its icon. The real logo file goes in `video/public/<id>/` and is loaded with `staticFile`.
- **Icons:** the library's own SVG, copied from the product's `node_modules`, rendered with
  `Icon` (`src/lib/Icon.tsx`). No dots, boxes or look-alike glyphs in place of icons.
- **Copy:** labels, placeholders, column headers, badges and buttons as in the code or i18n file,
  in the language the product shows by default.
- **Components:** if the real app does not have a panel, it is not in the exhibit. If it has one,
  it is there.
- **Product images:** a catalogue product's own photo may be used if it is a file in the repo.
- **Data stays fictional** (names, phones, prices of a customer). Structure and catalogue are real.

## 3. Verify against the real thing
Reference screenshots of the real app: `$S/refs/<id>/`; specs: `$S/specs/<id>.md`
(`S=/private/tmp/claude-501/s/323625306593/scratchpad`).
`$S/tools/compare.sh <id> <frame> <ref.png> [label]` renders a still and stacks it above the
reference (both 1440x900) into `$S/cmp/`. Look at it with Read. Iterate until, frame by frame,
the shell, spacing, type, icons and colours cannot be told apart from the reference; the only
differences allowed are the fictional data, the animation state and the Redline marks.

## 4. Keep the story and the phone cut
The story beat of each exhibit (table in `docs/design/landing-redesign.md`) stays. If element
positions move, update the camera keys in `src/portrait/<id>.ts` so each beat is still framed,
and check 3 portrait stills too.
