// Web footage for the Bali page (/journey/bali): the hero film (wide + tall)
// and the chapter clips, cut from bali/src (Pexels, see bali/src/CREDITS.txt).
//   node make-bali-web.js            (everything)
//   node make-bali-web.js clips      (clips and posters only)
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const FF = path.join(__dirname, 'cv/node_modules/ffmpeg-static/ffmpeg.exe');
const SRC = (id) => path.join(__dirname, 'bali/src', 'px-' + id + '.mp4');
const OUT = path.join(__dirname, 'public/videos/bali');
fs.mkdirSync(OUT, { recursive: true });
const only = process.argv[2];
const ff = (a) => execFileSync(FF, ['-y', '-v', 'error', ...a], { stdio: ['ignore', 'pipe', 'pipe'] });
const probe = (f) => { try { execFileSync(FF, ['-i', f], { stdio: 'pipe' }); } catch (e) { const m = String(e.stderr).match(/, (\d{3,5})x(\d{3,5})/); return [+m[1], +m[2]]; } };
const enc = (crf, w) => ['-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-movflags', '+faststart', '-an', '-maxrate', w > 1280 ? '5M' : '2.2M', '-bufsize', '8M'];
// one grade for the whole page: a touch warmer and richer, so clips from different cameras sit together
const GRADE = 'eq=saturation=1.08:contrast=1.04,colorbalance=rs=0.02:bs=-0.02';
const fit = (w, h) => `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},setsar=1,fps=30,${GRADE}`;

// ── the hero film: villa → coast → Nusa Penida → Holi → the boat → Gili → Ubud → the group at sunset ──
// [id, start, duration, tallId?] — tallId swaps in a native vertical clip for the 9:16 cut
const HERO = [
  [11635385, 2.0, 1.9], [36653747, 6.0, 1.6, 39909154], [33335639, 3.0, 1.9], [3126576, 8.0, 1.5],
  [36423214, 2.0, 1.6], [12715328, 2.0, 1.5], [33628541, 1.0, 1.8], [26838528, 0.5, 1.5],
  [11975336, 20.0, 1.6], [34085710, 4.0, 1.7, 29582795], [8960504, 2.0, 1.6], [5963833, 4.0, 1.4, 35685217],
  [7566589, 1.0, 1.6], [35595206, 8.0, 2.4],
];
const START = { 39909154: 6.0, 29582795: 1.0, 35685217: 0.5 };
if (!only) {
  for (const [name, W, H] of [['hero', 1920, 1080], ['hero-tall', 1080, 1920]]) {
    const args = [], parts = [];
    HERO.forEach(([id, s, d, tall], i) => {
      const use = name === 'hero-tall' && tall ? tall : id;
      const ss = use === id ? s : START[use];
      args.push('-ss', String(ss), '-t', String(d), '-i', SRC(use));
      parts.push(`[${i}:v]${fit(W, H)}[v${i}]`);
    });
    const fc = parts.join(';') + ';' + HERO.map((_, i) => `[v${i}]`).join('') + `concat=n=${HERO.length}:v=1:a=0[o]`;
    const out = path.join(OUT, name + '.mp4');
    ff([...args, '-filter_complex', fc, '-map', '[o]', ...enc(W > H ? 28 : 27, W), out]);
    // the poster is the first frame of the film: the villa pool at sunset
    ff(['-ss', '0.3', '-i', out, '-frames:v', '1', '-q:v', '3', path.join(OUT, name + '-poster.jpg')]);
    console.log(name, (fs.statSync(out).size / 1e6).toFixed(1) + ' MB');
  }
}

// ── chapter clips: [name, id, start, duration] ──
const CLIPS = [
  ['villa-pool', 11635385, 1.0, 8], ['canggu', 11915228, 1.0, 8], ['beachclub', 39909154, 4.0, 8], ['seminyak-beach', 36653747, 4.0, 8],
  ['villa-aerial', 8960469, 2.0, 7], ['sunset', 36456603, 3.0, 8], ['beach-crowd', 39592978, 2.0, 7],
  ['kelingking', 33335639, 2.0, 8], ['kelingking-sunset', 29652597, 1.0, 8], ['kelingking-stairs', 15537790, 2.0, 7],
  ['broken-beach', 3126576, 6.0, 8], ['billabong', 31549242, 2.0, 8],
  ['holi', 36423214, 1.0, 7], ['holi-hands', 37315230, 0.5, 7], ['holi-aerial', 31320449, 4.0, 7],
  ['fastboat', 12715328, 1.0, 8], ['gili-aerial', 33628541, 1.0, 8], ['gili-sunset', 33308117, 1.0, 8], ['gili-dock', 17487723, 3.0, 8],
  ['gili-coast', 16704821, 1.0, 8], ['gili-golden', 35595206, 6.0, 8], ['bike', 26838528, 0.0, 6], ['bike-boats', 35079253, 1.0, 7],
  ['swing', 11975336, 18.0, 8], ['gili-friends', 39416112, 2.0, 8], ['reef', 31141356, 4.0, 8], ['gili-boats', 33270380, 2.0, 8],
  ['jungle-villa', 36947691, 6.0, 8], ['river-villa', 39633118, 1.0, 7], ['terraces', 34085710, 6.0, 8], ['terraces-tall', 29582795, 1.0, 8],
  ['terraces-walk', 33972060, 2.0, 8], ['sekumpul', 8960504, 2.0, 8], ['tegenungan', 39633135, 0.5, 6], ['jungle-falls', 40120156, 2.0, 8],
  ['atv', 35685217, 0.0, 6], ['atv-group', 5963833, 3.0, 7], ['campuhan', 10907980, 2.0, 8],
  ['friends-beach', 7566759, 0.5, 6], ['friends-toast', 7566589, 0.5, 7], ['friends-sunset', 31384926, 0.5, 7],
  ['pool-jump', 7293846, 1.0, 7], ['club', 9003210, 2.0, 8], ['beach-night', 15833711, 1.0, 8], ['night-party', 39400995, 2.0, 8],
];
for (const [name, id, s, d] of CLIPS) {
  const [w, h] = probe(SRC(id));
  const [W, H] = w >= h ? [1280, 720] : [720, 1280];
  const out = path.join(OUT, name + '.mp4');
  ff(['-ss', String(s), '-t', String(d), '-i', SRC(id), '-vf', fit(W, H), ...enc(27, W), out]);
  // the poster doubles as the still wherever the page shows this frame without motion, so it comes
  // from the source at full-bleed size rather than from the 720p clip
  const [PW, PH] = w >= h ? [1920, 1080] : [1080, 1920];
  ff(['-ss', String(s + 1), '-i', SRC(id), '-frames:v', '1', '-vf', fit(PW, PH), '-q:v', '4', path.join(OUT, name + '-poster.jpg')]);
  console.log(name, W + 'x' + H, (fs.statSync(out).size / 1e6).toFixed(1) + ' MB');
}
