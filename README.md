# Narrative Labs

Website for **Narrative Labs**, a literary storytelling and personal branding studio founded by Ritwika, author of *Hymn of Heart* and *Albatross*.

Built as a single-page editorial experience inspired by a literary magazine rather than a SaaS landing page.

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **GSAP** + **ScrollTrigger**
- **Google Fonts**: Playfair Display (`500`), Caveat (`600`), Montserrat (`300`), DM Sans (`400`)

## Sections

1. **Hero** — Burst-from-centre photo entrance settling into 1 large photo, 2 smaller photos, and 1 manuscript detail.
2. **Stories worth keeping** — CSS 3D linen-bound hardback book breaking out of its pastel square and turning on scroll.
3. **More of You** — `MORE`, `OF`, `You.` land one at a time over blush, pale aqua, and peach washes; hand-drawn pencil line strikes out `NOT MORE CONTENT.`
4. **Find Your Voice** — Scroll-driven rotating drum of manuscript pages (5-face cylinder on desktop, simpler 3-face roll on mobile).
5. **The Idea** (`#the-idea`) — Asymmetric editorial spread.
6. **Who It's For** — Four-row typographic directory (`Founders`, `Filmmakers`, `Studio owners`, `Professionals`).
7. **How It Works** (`#process`) — Three-step proof-sheet strip (`1. Listen`, `2. Discover`, `3. Write`).
8. **Before and After** — Shows the original line (`Illustrative example`) with an interactive **Rewrite it** / **Show original** toggle.
9. **What We Do** (`#what-we-do`) — Split folio listing the studio's three services.
10. **The Studio** (`#studio`) — Compact spread with portrait placeholder and a single-row *Albatross* → *Hymn of Heart* → Narrative Labs timeline where the fountain pen draws the ink line once on scroll.
11. **Closing Letter** (`#contact`) — Signed letter sheet with the **Start a conversation** link.

## Palette & Motion

- **Cream (main):** `#F6F3EC`
- **Paper:** `#FEFDF9`
- **Blush:** `#DDB4CE`
- **Pale Aqua:** `#CBE3E2`
- **Peach:** `#EDD3B8`
- **Ink:** `#1E1B1A`
- **Taupe hairlines:** `#B9AA98`

All animations use `gsap.matchMedia()` and respect `prefers-reduced-motion: reduce`, rendering sections directly in their final state when reduced motion is enabled.

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (by default `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

Output is written to `dist/` with relative asset paths (`base: './'`).

## Customising Before Sharing

1. **Contact link ("Start a conversation")**  
   Set the `VITE_CONTACT_URL` environment variable in your host (e.g. `mailto:hello@example.com`, a Calendly URL, or a LinkedIn profile), or edit `CONTACT_LINK_PLACEHOLDER` in `src/components/ClosingLetter.jsx`.

2. **Founder portrait**  
   Replace the portrait placeholder box in `src/components/Studio.jsx` with Ritwika's photo.

3. **Images**  
   All editorial images live in `assets/` and are imported directly in their section components so Vite bundles and hashes them on build:
   - `library-arches.jpg`, `writing-desk.jpg`, `writer-window.jpg`, `manuscript-detail.jpg` (Hero & sections)
   - `reading-room.jpg`, `hardback-book.jpg` (Stories worth keeping)
   - `fountain-pen-editorial.jpg` (More of You)
   - `typewriter-page.jpg` (Find Your Voice)
   - `pressed-botanical.jpg` (What We Do)
   - `fountain-pen.png` (The Studio timeline animation)

## Deploying

### Vercel (recommended)
A `vercel.json` config is included (`buildCommand: npm run build`, `outputDirectory: dist`, immutable caching for `/assets/*`, and security headers).

- Import the repo on [vercel.com](https://vercel.com), optionally set `VITE_CONTACT_URL`, and deploy.
- Or deploy from the terminal:
  ```bash
  npx vercel --prod
  ```

### Netlify Drop
Build locally (`npm run build`), then drag and drop the `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

### Any Static Host
Upload the contents of `dist/` to your host (Cloudflare Pages, GitHub Pages, S3, etc.).
