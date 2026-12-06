# Project Explanation — Viva Prep (Week 1)

Short, spoken-answer style notes. Each question is one you're likely to be asked, with an
answer you can actually defend because it describes what the code does.

---

## 1. "What is this project?"

A single-page personal portfolio website built with plain HTML5, CSS3 and vanilla
JavaScript — no React, no backend, no build step. It has six sections: Home, About Me,
Education, Technical Skills, Projects and Contact. It was built as Week 1 of a four-week
full-stack internship, where each week adds one layer of complexity.

---

## 2. "Why no framework? Isn't React better?"

For Week 1 the goal was to prove I understand the fundamentals first. With plain HTML/CSS/JS
I have to handle layout, state and events myself, so I can explain exactly what each line
does. Week 2 of the same internship moves to React, and that will be easier to reason about
because I know what React is abstracting over.

---

## 3. "Walk me through the file structure."

```
index.html   → all content, semantic structure
style.css    → design tokens, layout, components, breakpoints
script.js    → 5 behaviours, wrapped in one IIFE
assets/      → 4 hand-written SVGs (favicon, avatar, 2 project images)
```

Three files, no dependencies. You can open `index.html` directly or serve the folder.

---

## 4. "How is the CSS organised?"

Top-to-bottom in the same order as the page, with numbered section comments:

1. **Design tokens** — every colour, radius, shadow and font is a CSS custom property under
   `:root`. Change `--blue-600` and the whole site's accent changes. That's why the palette
   stays consistent.
2. **Base/reset** — `box-sizing: border-box`, margin reset, `:focus-visible` ring.
3. **Layout helpers** — `.container`, `.section`, `.section-head`.
4. Then one block per component, then media queries, then reduced-motion and print.

**Layout technique:** CSS Grid for the page skeleton (`grid-template-columns`), Flexbox
for one-dimensional rows (nav links, chips, card internals). `clamp()` for fluid type and
spacing so there are fewer breakpoints.

---

## 5. "Explain the responsive behaviour."

Mobile-first-ish with three breakpoints:

- **≤ 960px** — hero, about and contact collapse from two columns to one; skills go 3 → 2.
- **≤ 780px** — the desktop nav is hidden and the hamburger appears. This is also where the
  menu panel becomes an absolutely-positioned dropdown under the header.
- **≤ 520px** — tagline hidden, hero buttons go full width, project card headers stack.

`scroll-padding-top` on `<html>` equals the header height so anchor jumps don't hide the
heading behind the sticky header.

---

## 6. "How does the mobile menu work?"

- The button has `aria-expanded="false"` and `aria-controls="primary-nav"`.
- Clicking toggles `aria-expanded` and adds/removes `.is-open` on the nav.
- CSS: `.primary-nav` is `display: none` on mobile; `.primary-nav.is-open` is `display: block`.
- The three bars are pseudo-elements; `aria-expanded="true"` rotates them into an X.
- It closes on: a link click, `Escape`, and when the viewport crosses back above 780px.
- On `Escape`, focus is returned to the toggle button so keyboard users aren't lost.

**Why `aria-expanded` instead of just a CSS class?** Because a screen reader announces
"collapsed/expanded" from the attribute. The class is only for styling.

---

## 7. "What is the scroll-spy and how does it work?"

It highlights the nav link for the section currently in view.

Implementation: one `IntersectionObserver` watching all six sections with
`rootMargin: '-25% 0px -50% 0px'`. That creates a horizontal band in the upper-middle of
the viewport. When a section enters the band, `setActiveLink(id)` runs and sets
`aria-current="true"` on the matching link (removing it from the others).

**Why not a scroll listener?** A scroll handler fires dozens of times per second and forces
layout reads. `IntersectionObserver` is asynchronous and handled off the main thread path,
so it's cheaper.

---

## 8. "How does the scroll-reveal animation avoid breaking the page?"

Progressive enhancement:

1. Elements have `data-reveal` in the HTML but are fully visible by default.
2. Only after the script confirms `IntersectionObserver` exists **and** the user hasn't asked
   for reduced motion does it add `js-reveal` to `<html>`.
3. The CSS rule `.js-reveal [data-reveal] { opacity: 0 }` can therefore only apply when the
   script is ready to reveal them.

So with JavaScript disabled, nothing is hidden. There's also a failsafe: if the observer
never reports anything (e.g. the page loaded in a background tab), everything is revealed
after 3 seconds.

---

## 9. "Explain the contact form validation."

Runs entirely in the browser — `preventDefault()` on submit, then a `rules` object with one
function per field:

```js
name:    required, 2–80 chars
email:   required, must match /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i
subject: optional, max 120 chars
message: required, 15–1500 chars
```

For each invalid field it:
- adds `.is-invalid` to the `.field` wrapper (red border + tinted background),
- sets `aria-invalid="true"`,
- writes the message into the sibling `<p>` that has `aria-live="polite"`.

Then it focuses the **first** invalid field.

Validation fires on `blur`, and re-fires on `input` only if the field is already invalid —
so the user isn't shouted at while typing.

**Crucially:** there is no `fetch` or `XMLHttpRequest` anywhere. On success the form builds
a `mailto:` URL with `encodeURIComponent` and reveals a panel that says plainly that nothing
was sent. The UI never claims a message was delivered.

---

## 10. "Why `encodeURIComponent` in the mailto link?"

A `mailto:` URL can't contain raw newlines or `&`, `?`, `#` inside the body — they'd break
the URL. `encodeURIComponent` percent-encodes them (`\n` → `%0A`, space → `%20`) so the
message arrives intact in the mail client.

---

## 11. "How did you handle accessibility?"

- **Skip link** — first focusable element, appears on focus, jumps to `#main`.
- **Focus visibility** — a global `:focus-visible` outline, never removed.
- **Semantics** — `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<article>`,
  `<ol>` for the timeline (it's ordered).
- **ARIA used sparingly** — `aria-expanded`/`aria-controls` on the menu button,
  `aria-current` on the active link, `aria-live` on form errors, `aria-hidden` on
  decorative SVG, `aria-describedby` linking inputs to their error text.
- **Reduced motion** — `@media (prefers-reduced-motion: reduce)` kills transitions and
  smooth scrolling.
- **Alt text** — every `<img>` describes what it shows, and the avatar says it's a placeholder.

---

## 12. "What was the hardest part / what did you get wrong?"

The honest answer is the scroll-reveal edge case. My first version added `js-reveal`
unconditionally, which meant that if `IntersectionObserver` never fired — which happens in a
background tab — the content would stay at `opacity: 0` forever. I caught it during testing
and added a failsafe that reveals everything if the observer hasn't reported after 3 seconds.

I also found that the skip link wrapped to two lines on a 390px screen because `left: 50%`
limited its shrink-to-fit width. Fixing it was one line: `width: max-content`.

---

## 13. "What would you improve next?"

- Make the contact form actually submit (Formspree or a small serverless function), with a
  proper success/error state and spam protection.
- Add a real screenshot of the site to the portfolio's own project card.
- Run an automated accessibility audit (axe or Lighthouse) and fix anything it flags.
- Add a light/dark theme toggle using the existing CSS custom properties — the token
  structure already makes this cheap.

---

## 14. Quick facts to have ready

| Question | Answer |
| --- | --- |
| Lines of code | ~550 HTML, ~1290 CSS, ~340 JS |
| Dependencies | None |
| Responsive breakpoints | 960px, 780px, 520px |
| Colour palette | Navy `#1b2340`, blue `#2f4bd6`, teal `#0f9d8a` |
| JavaScript features | 5 (menu, scroll state, scroll-spy, reveal, form) |
| How to run | `python -m http.server 8000` then open localhost:8000 |
