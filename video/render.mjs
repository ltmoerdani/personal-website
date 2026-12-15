// Renders every exhibit (or --only <id>) to ../public/exhibits/<id>.{mp4,jpg}.
// MP4 (H.264) only: at these settings VP9 WebM came out 30-60% larger. JPG poster = a representative frame.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const out = '../public/exhibits';
fs.mkdirSync(out, { recursive: true });
const argIdx = process.argv.indexOf('--only');
const base = ['pro-archery', 'pro-archery-shop', 'myarchery', 'campaignforge', 'opencode', 'blazz'];
// Each exhibit has a landscape cut (<id>) and a portrait phone cut (<id>-m, 1080x1350).
const ids = argIdx > -1 ? [process.argv[argIdx + 1]] : [...base, ...base.map((b) => `${b}-m`)];
const posterFrame = {
  'pro-archery-m': 150, 'pro-archery-shop-m': 150, 'pro-archery-shop': 150, 'myarchery-m': 200, 'campaignforge-m': 210, 'opencode-m': 100, 'blazz-m': 210, 'pro-archery': 150, myarchery: 200, campaignforge: 210, opencode: 150, blazz: 210 };
const run = (args) => execFileSync('npx', ['remotion', ...args], { stdio: 'inherit' });

for (const id of ids) {
  run(['render', 'src/index.ts', id, `${out}/${id}.mp4`, '--codec=h264', '--crf=24', `--scale=${id.endsWith('-m') ? 0.6 : 0.8}`, '--pixel-format=yuv420p']);
  run(['still', 'src/index.ts', id, `${out}/${id}.jpg`, `--frame=${posterFrame[id] ?? 60}`, '--image-format=jpeg', '--jpeg-quality=82', `--scale=${id.endsWith('-m') ? 0.6 : 0.8}`]);
}
