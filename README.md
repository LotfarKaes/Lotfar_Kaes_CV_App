# Lotfar Kaes — CV Website

Single-page portfolio / CV built for the **Frontend Laxicon** course.  
**HTML5** semantics, **CSS3** (Flexbox, Grid, custom properties), and **vanilla JavaScript** — no React, no bundler.

| Topic | Where to look |
|--------|----------------|
| Page structure | `index.html` (comment block at top) |
| Styles & responsive layout | `style.css` (numbered sections §1–§16) |
| EN / SV copy | `i18n.js` |
| Theme, menu, typing | `app.js` |
| Photo & PDF | `assets/` |
| Step-by-step build history | `BUILD-GUIDE.md` |

---

## Table of contents

1. [Features](#features)
2. [Project structure](#project-structure)
3. [Quick start](#quick-start)
4. [Code quality checklist](#code-quality-checklist)
5. [Accessibility](#accessibility)
6. [Learning notes](#learning-notes)
7. [License & author](#license--author)

---

## Features

- Responsive layout (desktop → tablet → mobile burger menu)
- Light / dark theme with `localStorage` persistence
- English & Swedish (`i18n.js` + `data-i18n` attributes)
- Scroll reveal, skill bars, hero typing animation
- Copy-to-clipboard for email (check icon on the button)
- Skip link, focus styles, `prefers-reduced-motion`, print stylesheet

---

## Project structure

```
Modern_CV/
├── index.html          # Markup + SVG icon sprite
├── style.css           # All presentation (tokens, layout, responsive)
├── i18n.js             # Translation dictionaries (en, sv)
├── app.js              # UI logic (separated from HTML for clarity)
├── assets/
│   ├── profile.jpg
│   └── Lotfar_Kaes_CV.pdf
├── BUILD-GUIDE.md      # Optional 7-step learning / git path
├── LICENSE
└── README.md           # You are here
```

---

## Quick start

1. Clone or download this repository.
2. Open **`index.html`** in your browser (double-click or drag into a window).

No Node.js or npm required.

---

## Code quality checklist

Use this when self-reviewing or before submission:

| Criterion | How this project meets it |
|-----------|---------------------------|
| **Code structure** | HTML / CSS / i18n / app split; CSS in numbered sections; JS modules by comment blocks in `app.js` |
| **Code quality** | Consistent BEM-like class names, semantic HTML, no inline script block |
| **Comments** | File headers in HTML, CSS, JS; JSDoc on key functions in `i18n.js` |
| **Variable clarity** | Descriptive names in `app.js` (e.g. `navigationToggleButton`, `currentLanguageCode`) |
| **README structure** | Table of contents, features, structure tree, setup |
| **Usability** | Skip link, mobile menu, theme/lang persistence, copy button feedback |
| **Readability** | Tokens in `:root`, one concern per file |
| **Error handling** | `try/catch` for `localStorage`; clipboard fallback; graceful copy failure notice |

---

## Accessibility

- Landmark regions: `header`, `nav`, `main`, `footer`
- `aria-label` / `aria-expanded` / `aria-pressed` where needed
- Visible `:focus-visible` outlines
- `prefers-reduced-motion` disables non-essential animation
---

## Learning notes

### Page map (single scroll)

```
HEADER (fixed) → HERO → marquee → About → Skills → Experience →
Projects → Education → Contact → FOOTER + back-to-top
```

### CSS breakpoints

| Max width | Change |
|-----------|--------|
| 960px | Major grids stack to one column |
| 860px | Desktop nav hidden; burger + mobile menu |
| 560px | Tighter typography and spacing |

### Add a translated string

1. Add the same key under `COPY.en` and `COPY.sv` in `i18n.js`.
2. Add `data-i18n="your.key"` on the HTML element.

### Study path

For a **7-step git build** (if your class uses incremental commits), see **`BUILD-GUIDE.md`**.

---

## License & author

- **License:** MIT — see [LICENSE](LICENSE)
- **Author:** Lotfar Kaes — [LinkedIn](https://www.linkedin.com/in/lotfar-kaes)

Built with HTML, CSS, and a little JavaScript.