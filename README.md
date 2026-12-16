# Canvas & Clothes — Wear Your Imagination.

Official website for **Canvas & Clothes**, a custom hand-painted denim & wearable-art studio in Lahore, Pakistan.

## Features
- **Painted Denim Lookbook**: Full uncropped studio photography (`Kurage Jellyfish Jacket`, `Anansi & Spidey Jeans`, `Golden Sunflower Flares`, `Celestial Orbit Flares`) with interactive category filtering.
- **Chronological Process Review**: Step-by-step stage viewer (`01` → `Final`) for every ready piece plus fullscreen zoom inspection and interactive Before/After comparison slider.
- **14+ Custom Painting Themes**: Interactive theme selector covering Abstract, Landscape, Pocket Paint, Motifs, Music Theme, Cybersigilism, Floral, Botanical, Cosmic/Celestial, Characters, Doodle, Pattern, Kanji & Calligraphy, and Gothic & Graphic.
- **Commission Builder**: Live specification brief generator with **JazzCash** and **EasyPaisa** payment options and direct handoff to WhatsApp (`0321-4149899`), Instagram (`@okamimeam`), and Email (`okamimeam@gmail.com`).
- **Security**: Strict Content Security Policy (`vercel.json` + HTML meta), `Referrer-Policy`, `X-Content-Type-Options`, zero inline handlers, and client-side input sanitization.

## Structure
- `index.html` — Semantic page markup and modal/lightbox views
- `styles.css` — Dark indigo denim & raw black design system, twill textures, and scroll/spring animations
- `app.js` — Chronological artwork stages, theme builder, motion interactions, and sanitized commission brief logic
- `assets/images/` — Studio-refined garment photography, chronological WIP stages, and official brand emblem
- `vercel.json` — Production HTTP security & caching headers

## Wardrobe rack
- `src/wardrobe.js` builds the interactive hanging rack from the live catalog (GSAP, ScrollTrigger, Lenis). It is bundled to `wardrobe.bundle.js` so the strict CSP (`script-src 'self'`) stays intact.
- After editing `src/wardrobe.js`, run `npm install` once, then `npm run bundle`, and commit the updated `wardrobe.bundle.js`.
- Controls: drag/swipe, wheel, `←` `→`, `Home`/`End`, `Enter` for details, `Esc` to close. Touch: first tap previews, second tap opens.
