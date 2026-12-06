# Personal Portfolio — Aditya Joshi

A single-page personal portfolio built for **Week 1** of a one-month Full-Stack Web
Development internship (Codomax Digital Solutions, 4 Dec 2026 – 1 Jan 2027).

Plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no backend,
no external fonts or CDNs — the whole site is three files plus a small `assets/` folder.

**Live site:** <https://adityajoshi1027.github.io/personal-portfolio/>
**Source:** <https://github.com/AdityaJoshi1027/personal-portfolio>

---

## Overview

The site introduces a B.Tech Computer Science student: who I am, where I study, what I
can actually do today, the projects I've built, and how to reach me. Everything shown is
taken from my current resume and internship offer letter. Nothing is invented, and
anything not yet true is marked as a placeholder or "in progress".

**Design goals**

- Polished but believable for a second-year student — not a fake senior portfolio.
- Readable on a phone, a laptop and everything in between.
- Keyboard-accessible and respectful of `prefers-reduced-motion`.
- Simple enough to explain line-by-line in a college viva.

---

## Features

| Area | What it does |
| --- | --- |
| **Sections** | Home, About Me, Education, Technical Skills, Projects, Contact |
| **Navigation** | Sticky header, smooth anchor scrolling, scroll-spy that highlights the section in view |
| **Mobile menu** | Hamburger button, `aria-expanded` state, closes on link click, on `Esc`, and when the viewport widens |
| **Accessibility** | Skip link, visible focus rings, semantic landmarks, `aria-current`, `aria-live` form errors, keyboard-only navigation |
| **Reduced motion** | All transitions, reveal animations and smooth scrolling are disabled when the OS asks for it |
| **Scroll reveal** | Sections fade/slide in once, via `IntersectionObserver` (progressive enhancement — content stays visible without JS) |
| **Contact form** | Client-side validation for name, email, subject and message, with inline errors and focus management |
| **Contact honesty** | The form does **not** send anything. On success it builds a `mailto:` link and a "copy message" button, and the UI says so plainly |
| **Back to top** | Floating button that appears after scrolling, hidden from screen readers while off-screen |
| **Footer** | Auto-updating copyright year, quick links to GitHub and LinkedIn |

### What the site deliberately does *not* do

- It does not submit the contact form to a server, and it never claims a message was sent.
- It does not show fake testimonials, fake statistics or unearned "years of experience".
- It does not load Google Fonts, icon packs or analytics.

---

## File structure

```
personal-portfolio/
├── index.html                      # All page content and structure
├── style.css                       # Design tokens, layout, components, breakpoints
├── script.js                       # Nav, scroll-spy, reveal, form validation
├── README.md                       # This file
├── TEST_CHECKLIST.md               # Manual tests + what passed and what wasn't tested
├── VIVA_NOTES.md                   # Talking points for the college viva
├── LINKEDIN_POST.md                # Draft post describing the completed work
├── .gitignore                      # Files Git should ignore
├── assets/
│   ├── favicon.svg                 # "AJ" monogram used as the browser tab icon
│   ├── avatar.svg                  # Initials avatar (placeholder for a real photo)
│   ├── project-ecommerce.svg       # Project card illustration
│   └── project-chatbot.svg         # Project card illustration
└── screenshots/
    ├── desktop-home.png            # Captured from the running site
    ├── desktop-about.png
    ├── desktop-education.png
    ├── desktop-skills.png
    ├── desktop-projects.png
    ├── desktop-contact.png
    ├── desktop-form-success.png
    ├── mobile-home.png
    ├── mobile-menu.png
    ├── mobile-contact.png
    └── mobile-form-validation.png
```

---

## Run it locally

No installation is required.

**Option A — open the file directly**

Double-click `index.html`. Everything works except the clipboard button, because
`navigator.clipboard` is blocked on `file://` URLs. The script detects this and hides
the button.

**Option B — use a local server (recommended)**

From inside the `personal-portfolio` folder:

```bash
# Python 3 (already installed on most systems)
python -m http.server 8000

# or Node.js
npx serve .
```

Then open <http://localhost:8000>.

A server gives you the full experience, including clipboard support, and avoids
`file://` quirks in some browsers.

---

## Customization guide

Everything you're likely to change lives in one of three places.

### 1. Personal details — `index.html`

Search for these and replace the values:

| What | Where |
| --- | --- |
| Name, tagline | `<header>` → `.brand` |
| Page title & meta description | `<head>` → `<title>`, `<meta name="description">` |
| Hero heading and intro paragraph | `#home` → `.hero__copy` |
| About paragraphs and quick-profile facts | `#about` |
| Education entries | `#education` → `.timeline__item` |
| Certificates / achievements | `#education` → `.education-extra` |
| Skills chips | `#skills` → `.chip-list` |
| Projects | `#projects` → `.project-card` |
| Email, GitHub, LinkedIn, location | `#contact` → `.contact-list` |
| Footer links | `<footer>` |

> The email address also appears in `script.js` as `OWNER_EMAIL`. If you change it in the
> HTML, change it there too — that constant is what the `mailto:` link uses.

### 2. Photo

Replace `assets/avatar.svg` with your own square image (e.g. `assets/avatar.jpg`) and
update the `<img src>` in the hero. Keep the `alt` text accurate, and remove the
"Placeholder avatar" badge once a real photo is in place.

### 3. Colours and type — `style.css`

All colours are CSS custom properties at the top of the file, under `:root`:

```css
--blue-600: #2f4bd6;   /* primary brand colour  */
--teal-600: #0f9d8a;   /* accent / "learning"   */
--navy-800: #1b2340;   /* headings, dark UI     */
--text-muted: #5b6478; /* body copy             */
```

Change those four and the whole palette follows. Typography is set by `--font-sans`
(currently the system UI font stack) and the `h1`–`h3` `clamp()` sizes.

### 4. Adding a project card

Copy an existing `<article class="project-card">` block and edit:

- `.project-card__media img` → your screenshot or illustration
- `.project-card__top h3` → project name
- `.status` → `status--done` or `status--wip`
- `.project-card__meta` → tech stack and dates
- `.project-card__points li` → what you actually built
- `.project-card__foot` → a real repo link once it exists

Only add a repository link when the repo is actually public. Until then, keep
"Source not published yet."

---

## Contact form behaviour (important)

This is a **static site**, so there is no server to receive form data.

1. The form validates on blur and on submit.
2. Invalid fields get a red border, an inline message, `aria-invalid="true"`, and focus
   jumps to the first invalid field.
3. When everything is valid, **no network request is made**. The page reveals a status
   panel that says plainly that nothing was sent, then offers:
   - **Open in my email app** — a `mailto:` link pre-filled with the subject and message.
   - **Copy message instead** — copies the same text to the clipboard.

To make the form actually send mail, you'd need a service or backend (Formspree, a
serverless function, Node/Express, etc.). That is out of scope for Week 1 and is
intentionally not faked.

---

## Testing

A manual checklist and the results of the checks I actually ran are in
[`TEST_CHECKLIST.md`](TEST_CHECKLIST.md).

Quick smoke test:

```bash
python -m http.server 8000
# open http://localhost:8000 and check the browser console — it should be empty
```

---

## Deployment (GitHub Pages) — done

This project is already deployed. Live at:
<https://adityajoshi1027.github.io/personal-portfolio/>

Configuration in use: repository **Settings → Pages → Deploy from a branch**,
branch `main`, folder `/ (root)`. Every push to `main` redeploys automatically,
usually within a minute.

All paths are relative (`style.css`, `assets/…`), so the site works from the
`/personal-portfolio/` subpath without changes. To deploy your own copy, follow the
same three steps on your own repository.

---

## Git: how this was pushed

The commands actually used for this repository:

```bash
git init -b main
git add -A
git commit -m "Week 1: personal portfolio in HTML, CSS and vanilla JavaScript"
git remote add origin https://github.com/AdityaJoshi1027/personal-portfolio.git
git push -u origin main
```

For a repository of your own, swap the URL:

```bash
git init
git add .
git commit -m "Week 1: personal portfolio in HTML, CSS and vanilla JS"

# Create an empty repo on github.com first, then:
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Check what will be committed before you push:

```bash
git status
git diff --cached --stat
```

---

## Browser support

Tested in current Chromium-based Edge/Chrome. Uses `IntersectionObserver`,
CSS custom properties, `aspect-ratio`, `clamp()` and CSS Grid — all supported in every
browser released since 2021. The script includes a fallback for the older
`MediaQueryList.addListener` API, and hides the clipboard button when the Clipboard API
is unavailable.

---

## Credits

- Content, code and SVG illustrations: written for this project.
- No third-party libraries, fonts or icon sets are used.
