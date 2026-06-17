# eAi.OS

Marketing & framework site for **eAi.OS — The Operating System for Enterprise AI**.

Static HTML/CSS/JS. No build step required.

## Pages
| File | Purpose |
|------|---------|
| `index.html` | Home |
| `framework.html` | The five-layer framework + Control Plane |
| `assess.html` | Interactive maturity assessment (React via CDN) |
| `industries.html` | Industry playbooks |
| `roadmap.html` | 90-day implementation roadmap |
| `resources.html` | Resource library |
| `about.html` | About the author + book / contact |

Shared assets live in `assets/` (`eaios.css`, `assess.css`, `quiz-data.js`, `assess-app.jsx`). Social preview image is `og-image.png`.

## Deploy to Cloudflare Pages
1. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
2. Select this repository.
3. Build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
4. Deploy. Cloudflare serves the repo root directly.

## Notes
- The maturity assessment and the layer visuals load React/Babel from a CDN at runtime — no bundling needed, but they require a network connection on first paint.
- The contact form on `about.html` opens a pre-filled email (`mailto:hello@eai-os.com`); there is no server-side handler.
- Several resource download CTAs are intentionally shown as "· soon" until the assets are published.
