# Portfolio Clone

Clone of https://albinpraveen.com with UI tweaks, on `main` only.
Preview: https://albin-portfolio-clone.pages.dev (Cloudflare Pages, Git-connected to this repo, production branch `main`, build `bash build.sh`, output `site/`).

Changes vs original: hero photo merged into purple powder splash, desktop scroll + phone swipe-down hints, matching colour changer applied site-wide (purple default), first-page features (availability badge, typing roles, stats chips, Hire me/View projects, copy-email, resume preview), counters fixed (20 projects / 22 certifications / 5 live apps), typos fixed, new project cards (Listening Desk, Weather, ViewDesk, Malayalam Radio, Christ Radio), meta/OG/JSON-LD, lazy-loading, accessibility/mobile polish, security headers, CARFAX role text. Original black/light + purple design preserved. No CNAME — clone does not claim albinpraveen.com.

Note: binary assets (images/fonts/resume.pdf) are restored at build time by `build.sh` from the original public repo ALBINPRAVEEN/albinpraveen.github.io, and the new hero image is stored as base64 text in `assets/` and decoded by the build. This is because the push route used is text-only.
