# CJerryR personal site

Static public site for Chen Jiarui. No build step, no package manager.

## Structure

```text
docs/
  index.html              homepage: epee trace, signature, showcase
  on-track.html           ARENA: fencing, ICPC, selected work
  off-track.html          LIFE: personal fragments outside the screen
  calendar.html           ARCHIVE: public resume surface and build log
  huashu-design/          v0.2.0 design experiment kept in the same version flow
  assets/
    css/main.css          shared visual system
    js/main.js            menu, reveal, terminal, collapsible archive
    img/cjerryr-signature.png
```

## Preview

Run from the repo root:

```powershell
cd docs
python -m http.server 8000
```

Open `http://127.0.0.1:8000/`.

## Public / Private Rule

Files under `docs/` are intended for GitHub Pages.

Do not publish raw personal material, ID documents, phone numbers, private email, source scans, or unreviewed files from `materials/`. Keep source inputs in `materials/` and only copy deliberate public assets into `docs/assets/`.

## Content Map

| Need | File |
|---|---|
| Homepage name, hero, signature | `index.html` |
| Epee / ICPC / build sections | `on-track.html` |
| Life fragments | `off-track.html` |
| Resume/archive log | `calendar.html` |
| Terminal text | `assets/js/main.js` |
| Visual system | `assets/css/main.css` |
| v0.2.0 experiment | `huashu-design/` |

## Validation

After HTML/CSS/JS edits:

1. Start the local HTTP server.
2. Check `/`, `/on-track.html`, `/off-track.html`, `/calendar.html`, and `/huashu-design/`.
3. Check desktop and mobile widths.
4. Confirm the full-screen menu, archive accordion, and terminal still work.

## Deployment

GitHub Pages can serve this folder directly if the repository is configured to publish from `docs/`.

No `git push` should be run unless explicitly requested.
