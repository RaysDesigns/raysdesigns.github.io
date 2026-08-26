# Raymond Kenny — Portfolio (v2)

A premium, cinematic, editorial portfolio for Raymond Kenny. Built in **pure HTML, CSS, and JavaScript** — no build step, no framework, no Node required. Open `index.html` in a browser and you're running.

---

## Quick start

```bash
# 1. Just open the file
open index.html

# 2. (Optional) Run a tiny local server for nicer dev experience
python3 -m http.server 5173
# then visit http://localhost:5173
```

That's it.

---

## File map

```
New portfolio/
├── index.html               ← Home (hero, featured, disciplines, about teaser)
├── work.html                ← Work index (Featured · Graphic · Marketing · Motion · Digital)
├── about.html               ← About page
├── resume.html              ← Resume / CV
├── contact.html             ← Contact form (Formspree wired)
│
├── case-studies/
│   ├── fox-hills.html              ← Fox Hills Golf & Banquet
│   ├── coffee-bean.html            ← Coffee Bean & Coaster
│   ├── hamaton.html                ← Hamaton scalable packaging
│   ├── spice-merchants.html        ← Spice Merchants campaign (+174%)
│   ├── motion-reel.html            ← 2025 Motion reel
│   └── digital-experience.html     ← This portfolio as a case study
│
├── assets/
│   ├── css/main.css         ← Entire design system (tokens, layout, components)
│   └── js/main.js           ← Cursor, smooth scroll, reveals, magnetic, tabs
│
└── README.md
```

---

## What's inside (interactions)

- **Custom mix-blend cursor** with a "view" state over project cards
- **Lenis** smooth scroll (loaded from CDN, falls back gracefully)
- **GSAP + ScrollTrigger** loaded for advanced motion (used by Lenis sync)
- **Scroll-triggered reveals** via `IntersectionObserver` (`.reveal` and `.split-line` classes)
- **Magnetic buttons** via `data-magnetic="0.3"`
- **3D tilt cards** via `data-tilt` on featured cards
- **Animated loader**, **marquee strip**, **glassmorphic nav**, and a **sticky work-tabs bar**

All libraries load from CDN — no install required.

---

## How to edit (the HTML-first guide)

### Change a project image
Find the `<img src="https://i.postimg.cc/..." />` in the relevant page and replace the URL. All project visuals live as plain `<img>` tags so swaps are one-line edits.

### Add a new featured card on the home page
Open `index.html`, find the `<!-- ============ FEATURED PROJECTS ============ -->` block, and copy any existing `<a class="project-card ...">` block. Update:
- `href` to your new case study page
- `<img src>` to your image
- `<span class="project-card__tag">` for the tag chip
- `<h3 class="title">` and `<div class="meta">` for the text

### Add a new case study
1. Duplicate any file in `case-studies/` (e.g. `fox-hills.html`).
2. Rename it (e.g. `case-studies/my-project.html`).
3. Update the hero, overview, deliverables, and related-projects blocks.
4. Add a card linking to it on `work.html` and (optionally) `index.html`.

### Change brand colors / type
Open `assets/css/main.css` and edit the `:root` block at the top:

```css
:root {
  --bg: #0a0a0c;          /* page background */
  --text: #f3f3f5;        /* primary text */
  --accent: #d4b683;      /* warm champagne */
  --accent-2: #ff5a3c;    /* vermillion pop */
  --accent-3: #6b86ff;    /* electric blue */
  --font-display: "Fraunces", serif;
  --font-sans: "Inter", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
```

Every color and typeface flows from those variables.

### Change the contact form destination
`contact.html` currently posts to `https://formspree.io/f/mayrpnzg`. Swap that URL with your own Formspree (or other form-handler) endpoint.

### Disable the custom cursor
In `assets/js/main.js`, comment out `initCursor();` inside the `DOMContentLoaded` block. The site automatically falls back to a normal cursor on touch devices.

### Use a placeholder when you don't have artwork
Drop in this block anywhere — it auto-styles into a tasteful "coming soon" card:

```html
<div class="placeholder-card">
  <div>
    <div class="ph-label">Process · Sketches</div>
    <div class="ph-title">Process Documentation Coming Soon</div>
  </div>
</div>
```

---

## Component cheat sheet

| Class                       | What it gives you                                 |
|-----------------------------|---------------------------------------------------|
| `.display`                  | Editorial serif headline (Fraunces)               |
| `.eyebrow`                  | Mono caps label with a leading rule               |
| `.btn`, `.btn--ghost`       | Primary and ghost CTA buttons (filled / outline)  |
| `.project-card`             | Featured project card with hover scale + tag      |
| `.featured-grid`            | 12-column responsive grid for cards               |
| `.editorial` / `--reverse`  | Two-column text-and-visual editorial block        |
| `.mosaic` + `.span-2..6`    | Magazine-style image mosaic                       |
| `.system-shelf`             | Packaging "shelf" of 4 product mockups            |
| `.phone-rail` / `.phone`    | Row of phone mockups for social previews          |
| `.motion-grid` / `.motion-tile` | Square grid for motion / logo loops           |
| `.booth`                    | Centered trade-show booth panel layout            |
| `.placeholder-card`         | Elegant fallback for missing visuals              |
| `data-magnetic="0.3"`       | Add to any button for magnetic pointer effect     |
| `data-tilt`                 | Add to a card for subtle 3D tilt on hover         |
| `.reveal`                   | Element fades + slides up on scroll               |
| `.split-line > span`        | Wrap inner text in `<span>` for an upward reveal  |

---

## Browser support

- Modern Chrome, Edge, Safari, Firefox (last 2 versions)
- Touch devices automatically get a normal cursor + no parallax
- Reduced-motion users automatically get a calm version (handled in CSS)

---

## Credits

- **Type:** Fraunces (Google Fonts) · Inter (Google Fonts) · JetBrains Mono
- **Motion libs:** GSAP, ScrollTrigger, Lenis (all via CDN)
- **Imagery:** Sourced from the live archive at `raysdesigns.github.io`
- **Design + build:** Raymond Kenny (with AI-assisted scaffolding)

---

© 2025 Raymond Kenny — Detroit, MI
