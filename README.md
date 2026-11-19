# Lotfar Kaes — CV Website (Learn HTML & CSS)

> **Start here:** open **`BUILD-GUIDE.md`** — **7 steps** from zero to the full CV (steps 4–6 are split so each commit is smaller).  
> **`assets/`** is always kept. The finished site is in **`steps/07-complete/`** (same as `_reference/full/`).

Single-page CV built with **HTML5**, **CSS3**, and a little **vanilla JavaScript** (step 5 only).  
No React, no build step — open `index.html` in a browser.

---

## Project layout (learning version)

```
Modern_CV/
├── index.html, style.css   # ← step you are building (currently step 1)
├── assets/                 # profile.jpg + PDF (always here)
├── BUILD-GUIDE.md          # copy files + git commit each step
├── steps/
│   ├── 01-foundation/ … 03-hero-profile/
│   ├── 04-about-skills/    # about + skills only
│   ├── 05-experience/      # + timeline
│   ├── 06-projects-education/
│   └── 07-complete/        # full CV + i18n.js
├── _reference/full/        # backup of finished site
└── README.md               # cheat sheets below (use after step 5)
```

---

## Step-by-step study checklist

### Step 1 — Big picture

- [ ] Read this README through once.
- [ ] Open `index.html` in Chrome/Edge → F12 → **Elements** tab.
- [ ] Scroll the page and notice: fixed nav → hero → marquee → 6 sections → footer.
- [ ] Open `assets/profile.jpg` and `Lotfar_Kaes_CV.pdf` — see how paths work (`assets/...`).

**Goal:** You can explain what each file does without opening the code.

---

### Step 2 — CSS foundation (`style.css` §1–§3)

- [ ] Find `:root` — every `--bg`, `--primary`, `--font-display` variable.
- [ ] Toggle dark mode on the site; watch `[data-theme="dark"]` override the same variables.
- [ ] Trace `.container` → `width: min(1100px, 92%)` (centered content).
- [ ] Trace `.btn--primary` vs `.btn--ghost`, `.card`, `.chip`.
- [ ] In DevTools, change `--primary` in `:root` and see the whole theme shift.

**Goal:** You know how **one token change** restyles the site.

**CSS sections to read:** lines marked `1. Design tokens`, `2. Reset & base`, `3. Reusable pieces`.

---

### Step 3 — HTML skeleton (`index.html`)

- [ ] Read the big comment block at the top of `index.html`.
- [ ] Map **landmarks**: `header` → `main` → `footer`; each `<section id="…">`.
- [ ] **Hero**: `.hero__grid` (two columns) — find matching CSS in `style.css` §5.
- [ ] **SVG sprite**: one hidden `<svg>`, icons via `<use href="#icon-mail">`.
- [ ] **Profile card**: real `<img src="assets/profile.jpg">` inside `.profile-card__avatar`.
- [ ] **Skills**: `.bar__fill` with inline `style="--value:90%"` — CSS reads `var(--value)`.
- [ ] **Experience**: semantic `<ol class="timeline">` (ordered list = timeline).
- [ ] **Projects**: `<article class="project">` × 3.

**Goal:** For any class name on the home page, you can find it in HTML *and* in CSS.

---

### Step 4 — i18n

- [ ] Click **EN** / **SV** on the nav; watch text change without reload.
- [ ] In HTML, find `data-i18n="hero.badge"`.
- [ ] In `i18n.js`, find `COPY.en.hero.badge` and `COPY.sv.hero.badge`.
- [ ] Read `CVI18n.applyLang()` — how it walks `[data-i18n]` nodes.

**Goal:** You can add a new translated string (one key in `i18n.js` + one `data-i18n` in HTML).

---

### Step 5 — Responsive, motion, JavaScript

- [ ] Resize browser: **860px** — hamburger menu; **960px** — hero becomes one column.
- [ ] Read `@media` blocks at bottom of `style.css` (§15).
- [ ] Read `prefers-reduced-motion` — animations turned off for accessibility.
- [ ] Skim bottom of `index.html` script: theme `localStorage`, mobile menu, scroll reveal, typing effect.
- [ ] Print preview (Ctrl+P) — print CSS hides nav, blobs, buttons.

**Goal:** You could clone this layout for another one-page portfolio with your own text and colors.

---

## Home page map (all on one scroll)

```
┌──────────────────────────────────────────────────────────────┐
│ HEADER (.site-header) — position: fixed                      │
│   .brand | .nav__links (#about … #contact, EN/SV) | actions  │
├──────────────────────────────────────────────────────────────┤
│ #home .hero — min-height 100vh, CSS Grid 1.15fr + 0.85fr     │
│   .hero__content (badge, h1, typing, summary, CTAs)          │
│   .hero__visual → .profile-card + .float-chip                 │
│   .blob--a / .blob--b (blurred circles, keyframes)           │
├──────────────────────────────────────────────────────────────┤
│ .marquee — infinite scroll of tech keywords                   │
├──────────────────────────────────────────────────────────────┤
│ #about     — Grid: .about__text + .card.facts + .chips       │
│ #skills    — Grid: .skill-bars + .skills__side              │
│ #experience— .timeline (<ol>)                                 │
│ #projects  — .projects__grid (auto-fit minmax cards)         │
│ #education — .edu__grid                                       │
│ #contact   — Grid: .contact__list + .contact__card           │
├──────────────────────────────────────────────────────────────┤
│ FOOTER + #toTop button (fixed, appears after scroll)         │
└──────────────────────────────────────────────────────────────┘
```

Section numbers `data-num="01"` … `"06"` are only for the faint big numbers in the corner (CSS `content: attr(data-num)`).

---

## HTML cheat sheet (patterns used here)

| Pattern | Example in this project | Why |
|--------|-------------------------|-----|
| Semantic layout | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` | Screen readers & SEO understand structure |
| Skip link | `<a class="skip-link" href="#main">` | Keyboard users skip repeated nav |
| Anchor nav | `<a href="#about">` + `<section id="about">` | Same-page jump; `scroll-padding-top` clears fixed header |
| BEM-like names | `hero__name`, `profile-card__avatar` | Block = component, `__` = part of that block |
| Modifier | `section--alt`, `btn--primary`, `chip--soft` | `--` = visual variant |
| Accessible icons | `aria-hidden="true"` on decorative SVG; `aria-label` on icon-only links | Meaning not lost for assistive tech |
| Live region hints | `aria-pressed` on lang buttons, `aria-expanded` on burger | State announced correctly |
| i18n hooks | `data-i18n="nav.about"` | JS swaps text; HTML stays one file |
| Custom data for CSS | `data-reveal` (scroll animation), `data-num` (ghost number) | HTML carries hooks; CSS/JS read attributes |
| Ordered timeline | `<ol class="timeline">` | List semantics = sequence of jobs |

### Minimal section template (copy for a new page)

```html
<section class="section" id="my-section" data-num="07">
  <div class="container">
    <header class="section__head" data-reveal>
      <p class="eyebrow">( 07 ) — Label</p>
      <h2 class="section__title">Title with <em>accent</em></h2>
    </header>
  </div>
</section>
```

Add matching rules in `style.css` only if you need layout beyond `.section` + `.container`.

---

## CSS cheat sheet (patterns used here)

### Custom properties (design tokens)

```css
:root {
  --primary: #3E6B4F;
  --font-display: "Fraunces", Georgia, serif;
}
.btn--primary {
  background: var(--primary);
}
```

Dark mode: `html` gets `data-theme="dark"` → `[data-theme="dark"] { --bg: #101613; … }`.

### Layout: Flexbox vs Grid (when this project uses which)

| Use case | CSS | File section |
|----------|-----|----------------|
| Nav bar row | `.nav { display: flex; justify-content: space-between; }` | §4 |
| Button row, chips | `.chips { display: flex; flex-wrap: wrap; gap: … }` | §3 |
| Hero two columns | `.hero__grid { display: grid; grid-template-columns: 1.15fr 0.85fr; }` | §5 |
| About / skills / contact | `grid-template-columns: 1.4fr 1fr` (stacks at 960px) | §7–§12 |
| Project cards | `repeat(auto-fit, minmax(280px, 1fr))` | §10 |

### Fluid spacing & type

```css
padding-block: clamp(4.5rem, 9vw, 7.5rem);   /* section vertical padding */
font-size: clamp(2.7rem, 6.5vw, 4.4rem);     /* hero title */
width: min(1100px, 92%);                      /* .container */
```

### Pseudo-elements (decoration without extra HTML)

| Selector | Effect |
|----------|--------|
| `.section::before` | Ghost section number from `data-num` |
| `.nav__link::after` | Underline grow on hover |
| `.timeline::before` | Vertical gradient line |
| `body::after` | Subtle noise texture |

### Animation hooks

| Class / attr | Behavior |
|--------------|----------|
| `[data-reveal]` | Starts faded/translated; `.in-view` added by JS |
| `.in-view .bar__fill` | Width animates to `--value` |
| `.marquee__track` | `@keyframes marquee` infinite translateX |
| `@media (prefers-reduced-motion: reduce)` | Kill motion for accessibility |

### Responsive breakpoints (memorize these)

| Max width | What changes |
|-----------|----------------|
| **960px** | Hero, about, skills, contact → single column |
| **860px** | Desktop nav links hidden; burger + mobile menu; mobile EN/SV |
| **560px** | Tighter hero type; smaller cards; footer stacks |

### Profile photo (your change from placeholder initials)

```css
.profile-card__avatar img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;       /* crop nicely inside circle */
  object-position: center 15%;
}
```

---

## JavaScript (optional layer — not a framework)

| Feature | Where | Idea |
|---------|-------|------|
| Dark/light theme | bottom of `index.html` | `document.documentElement.dataset.theme` + `localStorage` |
| EN / SV | `i18n.js` + `setLanguage()` | Swap text from `COPY` object |
| Mobile menu | `menu-open` class on `.site-header` | CSS shows `.mobile-menu` |
| Scroll reveal | `IntersectionObserver` on `[data-reveal]` | Adds `.in-view` |
| Skill bars | Same observer | Fills bars when visible |
| Typing hero line | `setTimeout` loop | Phrases from current language |
| Copy email | `navigator.clipboard` | Fallback `textarea` trick |

The page is **fully readable with JS disabled** — only extras disappear.

---

## Run locally

Or double-click `index.html` (some browsers restrict `file://` for fetch — a local server is better).

---

## Build something similar (recipe)

1. Copy `style.css` §1 (`:root` tokens) — pick **your** colors/fonts.
2. Copy `index.html` outline: header with `.container`, one hero, 3–6 `.section` blocks, footer.
3. Reuse `.btn`, `.card`, `.chip` — don’t reinvent button styles.
4. One breakpoint near **860px** for mobile nav if you use many links.
5. Add content first in HTML; only add CSS for **new** layout needs.

---

## Assignments checklist (Frontend Laxicon–style)

- [x] Planned sections and visual hierarchy
- [x] Semantic HTML5
- [x] External, commented CSS with tokens
- [x] Flexbox + Grid
- [x] Responsive (desktop + mobile)
- [x] Accessible (skip link, focus, ARIA, reduced motion)
- [x] Real CV content (Lotfar Kaes) + photo + PDF
- [x] EN / SV language toggle
- [x] README with learning path and cheat sheets

---
