# Portfolio Clone

Exact copy of the original website repo `ALBINPRAVEEN/albinpraveen.github.io`
(main), reverted 2026-12-31. No tweaks, no colour changer, no extra buttons.

Only change: Albin's photo in the existing hero `main-image` slot, after the
untouched purple powder `background-shape` (`images/icons/shape.png`).

Notes:
- `site/` holds the original text files; binary assets are restored at
  Cloudflare build time by `build.sh` from the original public repo (the
  GitHub connector snapshot push is text-only). The hero photo is stored as
  base64 text in `assets/` and decoded by the build.
- `CNAME` is omitted so the clone does not claim albinpraveen.com.
- Preview: https://albin-portfolio-clone.pages.dev (Cloudflare Pages,
  auto-deploy from `main`, build `bash build.sh`, output `site/`).
