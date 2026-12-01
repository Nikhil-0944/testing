# 🌸 Floral Engagement Invitation

A premium, responsive Indian engagement invitation: HTML5, CSS3 and vanilla JavaScript. No frameworks.

## Customise (only `config.js`)
Fill in names, date/day/time text, venue, Google Maps link and family details.
**Countdown:** set `countdownISO` with a timezone offset, e.g. `"2027-02-14T11:00:00+05:30"`.
If `googleMapsLink` is left as a placeholder, "View Location" searches Maps for the venue name + address.

## Assets
- `assets/images/floral-corner.svg`, `floral-wreath.svg` – included, replaceable with your own art (keep filenames, or edit paths).
- `memory-1.webp` … `memory-3.webp` – add 2–3 photos (about 800×1000 px, WebP). Missing photos show a soft placeholder.
- `assets/audio/background-music.mp3` – add original/licensed music. Missing file just disables the ♪ button. Music never autoplays.

## Run locally
Open the folder in VS Code → **Live Server**, or run `python3 -m http.server` and visit http://localhost:8000.

## Deploy to GitHub Pages
1. Create a repository and upload the folder contents (so `index.html` is at the repo root).
2. **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Choose branch `main`, folder `/ (root)`, then Save.
4. Visit `https://YOUR_USERNAME.github.io/REPOSITORY_NAME/` (allow ~1 minute). All paths are relative, so project sites work.

## Checklist
Replace placeholders · set `countdownISO` · add photos and music · check Maps link · test at 320 / 375 / 390 / 768 / 1024 / 1440 px · check console · test with "reduce motion" enabled.

## Notes
Uses CSS 3D transforms for the two-panel card opening; petals are 12 CSS-animated elements, paused when the tab is hidden; `prefers-reduced-motion` removes petals and replaces the 3D opening with a quick fade.
