# Canvas & Clothes — Wear Your Imagination.

Official website for **Canvas & Clothes**, a custom hand-painted denim & wearable-art studio in Lahore, Pakistan.

## Features
- **Painted Denim Lookbook**: Full uncropped studio photography (`Kurage Jellyfish Jacket`, `Anansi & Spidey Jeans`, `Golden Sunflower Flares`, `Celestial Orbit Flares`) with interactive category filtering.
- **Chronological Process Review**: Step-by-step stage viewer (`01` → `Final`) for every ready piece plus fullscreen zoom inspection and interactive Before/After comparison slider.
- **14+ Custom Painting Themes**: Interactive theme selector covering Abstract, Landscape, Pocket Paint, Motifs, Music Theme, Cybersigilism, Floral, Botanical, Cosmic/Celestial, Characters, Doodle, Pattern, Kanji & Calligraphy, and Gothic & Graphic.
- **Commission Builder**: Live specification brief generator with **JazzCash** and **EasyPaisa** payment options and direct handoff to WhatsApp (`0321-4149899`), Instagram (`@okamimeam`), and Email (`okamimeam@gmail.com`).
- **Theme preference**: Explicit desktop-header and mobile-menu selectors let visitors choose Use device setting, Light, or Dark. System is the default and follows device appearance; manual choices are remembered on that device.
- **Responsive actions**: Consistent button sizing, spacing, touch targets, and mobile-friendly layouts for primary actions, filters, payment choices, and product cards.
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

## Secure inquiry integration (feature branch)

The commission builder submits to `POST /api/inquiries`. The Vercel serverless endpoint validates requests, writes the inquiry to Supabase before attempting notifications, and records owner-Gmail, customer-Gmail, and studio-owner WhatsApp delivery outcomes in `public.notifications`. Failed notification delivery does not delete the inquiry.

### Required Vercel environment variables

Set these in **Vercel → Project → Settings → Environment Variables** for the Preview environment:

- `SUPABASE_URL` — Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase secret/service-role key. Server-side only; never use a `NEXT_PUBLIC_` prefix.
- `APP_ORIGIN` — exact Preview origin (for example, the deployed `https://...` Preview URL).
- `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN` — OAuth credentials for Gmail API send scope.
- `GMAIL_SENDER_EMAIL` — optional sender mailbox (defaults to the owner mailbox).
- `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_ACCESS_TOKEN` — Meta WhatsApp Cloud API credentials.
- `OWNER_WHATSAPP_NUMBER` — studio owner WhatsApp destination in international format (for example, `+923214149899`).
- `OWNER_WHATSAPP_TEMPLATE_NAME` — approved Meta template used for the studio-owner inquiry alert.
- `WHATSAPP_TEMPLATE_LANGUAGE` — approved template language code (default `en`).
- `META_GRAPH_API_VERSION` — optional Graph API version (default `v22.0`).

Never commit real values. Do not use the previously supplied customer phone number as the Meta Phone Number ID. Find the actual ID in Meta WhatsApp → API Setup.

### WhatsApp template contract

The approved owner-alert template configured in `OWNER_WHATSAPP_TEMPLATE_NAME` must have four body text parameters, in this order: customer name, inquiry number, garment, artwork theme. The alert is sent to `OWNER_WHATSAPP_NUMBER`; the customer continues to receive the existing email confirmation. The owner number must be opted in, and the template must be approved by Meta.

### Preview verification

1. Submit a real test inquiry using an email address and WhatsApp number you control.
2. Confirm the row exists in Supabase `public.inquiries`.
3. Check `public.notifications` for owner Gmail, customer Gmail, and owner WhatsApp statuses.
4. Confirm received messages and verify the order details.
5. Test duplicate submission, invalid fields, wrong HTTP method, wrong origin, and missing credentials.
6. Check browser source/network and GitHub for secrets.

### Current limitations

This repository is a static HTML/CSS/JavaScript site. The inquiry API is server-side, but the existing browser-side customer/admin login is not Clerk authentication and must not be used to protect customer or admin data. Clerk integration, authenticated customer order access, reference image upload/storage, robust retry worker, and Meta webhook signature verification remain separate work before production. The API stores reference image filenames only, not image bytes.
