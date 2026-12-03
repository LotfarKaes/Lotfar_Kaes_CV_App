# Build your CV site in **7 steps** (beginner HTML + CSS)

## Folder map

| Step | Folder | What you add |
|------|--------|----------------|
| 1 | `steps/01-foundation/` | Basic page + CSS variables |
| 2 | `steps/02-navigation/` | Fixed header + nav links |
| 3 | `steps/03-hero-profile/` | Grid hero + `assets/profile.jpg` |
| 4 | `steps/04-about-skills/` | About, facts card, chips, skill bars |
| 5 | `steps/05-experience/` | Jobs timeline (`<ol>`) |
| 6 | `steps/06-projects-education/` | Projects grid, education, contact + PDF |
| 7 | `steps/07-complete/` | Full site: icons, EN/SV, dark mode, JS (`i18n.js`) |

`assets/` stays in the project the whole time.

**Finished repo (this version):** root contains `index.html`, `style.css`, `i18n.js`, and `app.js`. See **README.md**.

**Old folders:** `04-sections` and `05-complete` are outdated — use **04-about-skills** and **07-complete** instead.

---

## Rules

1. **One step = one commit** (optional push after step 7).
2. Copy files into the **project root** (`index.html`, `style.css`), then open in browser.
3. Do **not** use `git add .` until you mean to add everything for step 7.

---

## Step 1 — Foundation

```powershell
cd "C:\Users\Ägaren\Desktop\my vision\FrontendLaxicon\cv-website\ Modern_CV"
Copy-Item steps\01-foundation\index.html, steps\01-foundation\style.css . -Force
git add index.html style.css steps/01-foundation BUILD-GUIDE.md
git commit -m "feat: add HTML foundation and CSS design tokens (step 1/7)"
```

---

## Step 2 — Navigation

```powershell
Copy-Item steps\02-navigation\index.html, steps\02-navigation\style.css . -Force
git add index.html style.css steps/02-navigation
git commit -m "feat(nav): add fixed header and in-page anchor links (step 2/7)"
```

---

## Step 3 — Hero + profile photo

```powershell
Copy-Item steps\03-hero-profile\index.html, steps\03-hero-profile\style.css . -Force
git add index.html style.css steps/03-hero-profile assets
git commit -m "feat(hero): add two-column hero and profile card with photo (step 3/7)"
```

---

## Step 4 — About + skills (smaller than old step 4)

**Learn:** `.card`, `.chip`, skill bars with `--value`.

```powershell
Copy-Item steps\04-about-skills\index.html, steps\04-about-skills\style.css . -Force
git add index.html style.css steps/04-about-skills
git commit -m "feat(sections): add about block, chips, and skill progress bars (step 4/7)"
```

---

## Step 5 — Experience timeline only

**Learn:** `<ol class="timeline">`, `::before` line and dots.

```powershell
Copy-Item steps\05-experience\index.html, steps\05-experience\style.css . -Force
git add index.html style.css steps/05-experience
git commit -m "feat(experience): add work history timeline section (step 5/7)"
```

---

## Step 6 — Projects, education, contact

**Learn:** `auto-fit` grid for project cards, contact + PDF link (still no JavaScript).

```powershell
Copy-Item steps\06-projects-education\index.html, steps\06-projects-education\style.css . -Force
git add index.html style.css steps/06-projects-education
git commit -m "feat(content): add projects, education, and contact sections (step 6/7)"
```

---

## Step 7 — Full polished CV

**Learn:** SVG sprite, marquee, `i18n.js`, theme toggle, mobile menu, scroll animations.

```powershell
Copy-Item steps\07-complete\index.html, steps\07-complete\style.css, steps\07-complete\i18n.js . -Force
git add index.html style.css i18n.js assets steps/07-complete
git commit -m "feat: complete CV with i18n, dark mode, and interactive polish (step 7/7)"
git push origin main
```

Test: EN/SV, dark mode, burger menu on narrow screen, PDF download.

---

## Learning path (summary)

```
1  one section + tokens
2  + nav
3  + grid + photo
4  + about & skills
5  + experience timeline
6  + projects / education / contact
7  + full design + JS + languages
```

Say **"Step 3 help"** (or any number) in chat when you want a walkthrough.