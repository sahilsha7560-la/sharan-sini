# Sharan & Sini – Wedding Invitation

Static site (HTML/CSS/JS), no build step.

## Deploy
1. Push the contents of this folder to a new GitHub repository.
2. In Vercel: **Add New → Project**, import the repository, framework preset **Other**, leave the build command empty.

Preview locally with `python3 -m http.server` and open http://localhost:8000.

## After deploying
- If the address is not `https://sharan-sini.vercel.app/`, run `node tools/set-url.mjs https://your-address/`, then commit and push.
- Share the link in a WhatsApp chat with yourself to check the preview. WhatsApp caches previews, so settle the URL and `og.jpg` before sending it widely.

## Where to edit
| What | Where |
| --- | --- |
| Wording, dates, names, phone | `index.html` |
| Map links (4) | `index.html`, search for `MAP LINKS` and replace the `href` values with verified pin links |
| Countdown target | `script.js` → `2027-02-15T11:30:00+05:30` |
| Couple photo | `couple.jpg` (hero, and the gallery when shown) |
| More gallery photos | Gallery is commented out in `index.html`: uncomment it, then copy a `.gallery-item` block; remove the `gallery-grid--featured` class for the 3-column grid |
| Music | `song.mp3` |
| Link preview image | `og.jpg` (1200×630) |

Fonts (Google Fonts) and icons (Lucide, unpkg) load from the web.

To swap the photo, keep a 2:3 portrait with faces in the top third; the hero layout relies on that.
