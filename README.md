# Personal Portfolio

A responsive single-page portfolio website built with plain HTML5, CSS3 and vanilla
JavaScript. No frameworks, no build step, no backend, and no external dependencies.

**Live:** https://adityajoshi1027.github.io/personal-portfolio/

---

## Overview

A personal portfolio presenting a B.Tech Computer Science student's background,
education, technical skills, projects and contact details across six sections:
Home, About, Education, Skills, Projects and Contact.

The build prioritises semantic markup, keyboard accessibility and honest content over
visual effects. Every interaction — navigation, scroll tracking, form validation — is
implemented from scratch in a single dependency-free JavaScript file.

---

## Features

| Area | Implementation |
| --- | --- |
| **Navigation** | Sticky header with smooth anchor scrolling and scroll-spy highlighting the section in view |
| **Mobile menu** | Accessible toggle using `aria-expanded` / `aria-controls`; closes on link click, `Esc`, and viewport resize |
| **Scroll reveal** | `IntersectionObserver`-based fade-in that degrades gracefully and has a failsafe for background tabs |
| **Contact form** | Per-field client-side validation with inline errors, `aria-live` announcements and focus management |
| **Accessibility** | Skip link, visible focus rings, semantic landmarks, `aria-current`, `prefers-reduced-motion` support |
| **Responsive layout** | CSS Grid and Flexbox with breakpoints at 960px, 780px and 520px |
| **Zero dependencies** | No fonts, icon packs, analytics or CDNs loaded |

### Contact form behaviour

The form validates entirely in the browser. Because the site is static with no backend,
submitting does **not** transmit data. On a valid submission the form builds a pre-filled
`mailto:` link so the visitor can send the message from their own email client, and states
this clearly in the interface.

---

## Tech stack

- **HTML5** — semantic landmarks, accessible form markup
- **CSS3** — custom properties, Grid, Flexbox, `clamp()`, media queries
- **JavaScript (ES2015, single IIFE)** — DOM APIs, `IntersectionObserver`, no libraries
- **GitHub Pages** — static hosting from the `main` branch

---

## File structure

```
personal-portfolio/
├── index.html                    # Page content and structure
├── style.css                     # Design tokens, layout, components, breakpoints
├── script.js                     # Navigation, scroll-spy, reveal, form validation
├── .gitignore
├── assets/
│   ├── favicon.svg
│   ├── avatar.svg                # Monogram avatar
│   ├── project-ecommerce.svg
│   ├── project-chatbot.svg
│   └── project-portfolio.svg
└── screenshots/
    ├── desktop-home.png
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

## Running locally

No installation required.

**Option A — open directly**

Open `index.html` in a browser. All features work except the clipboard button, which
requires a secure context and is hidden automatically when unavailable.

**Option B — local server**

```bash
python -m http.server 8000
# then open http://localhost:8000
```

Or with Node.js:

```bash
npx serve .
```

---

## How it works

### Design tokens

All colours, radii, shadows and font stacks are CSS custom properties declared under
`:root` in `style.css`. Changing `--blue-600` and `--teal-600` re-themes the entire site.

### Scroll-spy

A single `IntersectionObserver` watches all six sections using
`rootMargin: '-25% 0px -50% 0px'`, which defines a horizontal band in the upper-middle
of the viewport. Whichever section intersects that band receives `aria-current="true"`
on its nav link.

### Scroll reveal

Elements marked `data-reveal` are visible by default. The script adds a `js-reveal`
class to `<html>` only after confirming `IntersectionObserver` support and that the user
has not requested reduced motion, so the initial `opacity: 0` state can never persist
when JavaScript is unavailable. A failsafe reveals all elements after 3 seconds if the
observer never reports (as happens in background tabs).

### Form validation

A `rules` object maps each field name to a validation function. Fields validate on
`blur`, and re-validate on `input` only once already marked invalid. Invalid fields
receive a red border, an inline message, `aria-invalid="true"`, and focus moves to the
first error on submit.

---

## Deployment

Hosted on GitHub Pages from the `main` branch, root folder. Every push to `main`
redeploys automatically.

To deploy a copy:

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Under *Build and deployment*, select **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`, then save.

All paths are relative, so the site works from a repository subpath without changes.

---

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. Uses CSS custom properties,
Grid, `aspect-ratio` and `clamp()` — all supported since 2021. The script includes a
fallback for the legacy `MediaQueryList.addListener` API and hides the clipboard
control when the Clipboard API is unavailable.

---

## License

Personal project. Content and code © Aditya Joshi.
