# Bali page footage (/journey/bali)

Cut by `make-bali-web.js` from Pexels clips in `bali/src` (Pexels License: free for commercial use, no attribution required; credited on the page in the FOOTAGE list, which reads `footage` in `src/content/bali.ts`).

- `hero.mp4` (1920×1080) and `hero-tall.mp4` (1080×1920): the opening film, ~23 s, plus `-poster.jpg` for each (the poster is the LCP and the fallback).
- Every other `<name>.mp4` is a 6–8 s silent loop at 1280×720 (or 720×1280), with a 1920-wide `<name>-poster.jpg` that doubles as the still.

To replace a clip, overwrite the file at the same path, or change the path in `src/content/bali.ts`.
