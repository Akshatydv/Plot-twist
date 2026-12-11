// Web footage for the Songkran page (/journey/thailand): the hero montage (wide + tall)
// and the chapter clips, cut from songkran/src (Pexels + Mixkit, see songkran/src/CREDITS.txt).
//   node make-songkran-web.js
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const FF = path.join(__dirname, 'cv/node_modules/ffmpeg-static/ffmpeg.exe');
const SRC = (id) => path.join(__dirname, 'songkran/src', id + '.mp4');
const OUT = path.join(__dirname, 'public/videos/thailand/songkran');
fs.mkdirSync(OUT, { recursive: true });
const ff = (a) => execFileSync(FF, ['-y', '-v', 'error', ...a], { stdio: ['ignore', 'pipe', 'pipe'] });
const probe = (f) => { try { execFileSync(FF, ['-i', f], { stdio: 'pipe' }); } catch (e) { const m = String(e.stderr).match(/, (\d{3,5})x(\d{3,5})/); return [+m[1], +m[2]]; } };
const enc = (crf, w) => ['-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-movflags', '+faststart', '-an', '-maxrate', w > 1280 ? '5M' : '2.5M', '-bufsize', '8M'];
const fit = (w, h) => `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},setsar=1,fps=30,eq=saturation=1.1:contrast=1.04`;

// ── hero: day (water fights + islands) into night ──
const HERO = [
  ['mx-52508', 15.0, 1.6], ['px-13220694', 1.2, 1.2], ['px-15981094', 4.0, 2.0], ['px-35682779', 2.5, 1.7],
  ['px-34365161', 8.0, 1.7], ['px-35175371', 4.0, 1.9], ['px-7293682', 3.0, 1.6], ['px-34641682', 17.0, 1.8],
  ['px-10996037', 2.0, 1.5], ['mx-52497', 5.5, 1.8], ['px-34636825', 2.0, 1.8],
];
for (const [name, W, H] of [['hero', 1920, 1080], ['hero-tall', 1080, 1920]]) {
  const args = [], parts = [];
  HERO.forEach(([id, s, d], i) => { args.push('-ss', String(s), '-t', String(d), '-i', SRC(id)); parts.push(`[${i}:v]${fit(W, H)}[v${i}]`); });
  const fc = parts.join(';') + ';' + HERO.map((_, i) => `[v${i}]`).join('') + `concat=n=${HERO.length}:v=1:a=0[o]`;
  const out = path.join(OUT, name + '.mp4');
  ff([...args, '-filter_complex', fc, '-map', '[o]', ...enc(W > 1280 && H < W ? 29 : 26, W), out]);
  ff(['-ss', '0.4', '-i', out, '-frames:v', '1', '-q:v', '4', path.join(OUT, name + '-poster.jpg')]);
  console.log(name, (fs.statSync(out).size / 1e6).toFixed(1) + ' MB');
}

// ── chapter clips ──
const CLIPS = [
  ['samui', 'px-35175371', 2.0, 8], ['samui-beach', 'px-35175381', 1.0, 7], ['phiphi', 'px-34365161', 6.0, 8],
  ['fight', 'px-34641682', 12.0, 8], ['street', 'px-34641681', 1.5, 7], ['splash', 'mx-52497', 3.0, 8],
  ['pickup', 'px-10996037', 1.0, 6], ['party', 'px-34636825', 1.0, 6], ['pool', 'mx-52508', 9.0, 7],
  ['poolparty', 'px-7293682', 1.0, 7], ['boat', 'px-28826769', 1.0, 7], ['jetski', 'px-32349464', 2.0, 7],
];
for (const [name, id, s, d] of CLIPS) {
  const [w, h] = probe(SRC(id));
  const [W, H] = w >= h ? [1280, 720] : [720, 1280];
  const out = path.join(OUT, name + '.mp4');
  ff(['-ss', String(s), '-t', String(d), '-i', SRC(id), '-vf', fit(W, H), ...enc(27, W), out]);
  ff(['-ss', '1', '-i', out, '-frames:v', '1', '-q:v', '4', path.join(OUT, name + '-poster.jpg')]);
  console.log(name, W + 'x' + H, (fs.statSync(out).size / 1e6).toFixed(1) + ' MB');
}
