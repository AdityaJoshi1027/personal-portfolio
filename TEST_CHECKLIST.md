# Test Checklist — Week 1 Personal Portfolio

**Project:** `personal-portfolio`
**Tested on:** 6 December 2026
**Environment:** Windows 11, Node v26.8.1, Python 3.11.7, served at `http://127.0.0.1:8123/`
**Browser:** ZCode in-app browser (Chromium-based), viewports 1440×900 and 390×844

Legend: **PASS** = executed and observed · **NOT TESTED** = could not be verified in this environment.

---

## 1. Desktop layout — 1440 × 900

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 1.1 | Page loads without errors | **PASS** | HTTP 200 for `index.html`, `style.css`, `script.js` and all 4 SVGs |
| 1.2 | All six sections present in order | **PASS** | DOM order: `home, about, education, skills, projects, contact` |
| 1.3 | Sticky header stays visible while scrolling | **PASS** | Header renders fixed at top across all sections |
| 1.4 | Hero renders two-column layout | **PASS** | `screenshots/desktop-home.png` |
| 1.5 | No horizontal overflow | **PASS** | `scrollWidth 1265 = clientWidth 1265` |
| 1.6 | Project cards align in a 3-column grid | **PASS** | `screenshots/desktop-projects.png` |
| 1.7 | Education timeline line and markers align | **PASS** | `screenshots/desktop-education.png` |
| 1.8 | Footer shows current year | **PASS** | Rendered `© 2026` from `new Date().getFullYear()` |

## 2. Mobile layout — 390 × 844

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 2.1 | Hamburger button visible, desktop nav hidden | **PASS** | `nav-toggle` display `block`, `primary-nav` display `none` |
| 2.2 | No horizontal overflow | **PASS** | `scrollWidth 375 = clientWidth 375` |
| 2.3 | Hero stacks to one column | **PASS** | `screenshots/mobile-home.png` |
| 2.4 | Buttons become full width | **PASS** | `screenshots/mobile-home.png` |
| 2.5 | Contact section stacks vertically | **PASS** | `screenshots/mobile-contact.png` |
| 2.6 | Form fields remain usable and readable | **PASS** | `screenshots/mobile-form-validation.png` |
| 2.7 | Breakpoint at 520px hides the brand tagline | **PASS** | Header shows only "Aditya Joshi" |

## 3. Navigation

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 3.1 | All 6 nav links exist | **PASS** | `navLinks = 6` |
| 3.2 | Menu opens on button click | **PASS** | `aria-expanded` `false` → `true`, panel `display: block` |
| 3.3 | Menu button label updates | **PASS** | `Open navigation menu` → `Close navigation menu` |
| 3.4 | Clicking a menu link closes the menu | **PASS** | After click: `aria-expanded=false`, panel `display:none` |
| 3.5 | Anchor scrolling lands below the sticky header | **PASS** | Clicking "Projects" scrolled 0 → 5164px; section top = 80px (header 65px) |
| 3.6 | Smooth scrolling animates | **PASS** | Sampled 0 → 1684 → 4384 → 4992 → 5162 → 5164 px |
| 3.7 | `Esc` closes the menu | **PASS** | `aria-expanded=false` after Escape |
| 3.8 | Scroll-spy highlights the section in view | **PASS** | All six: `#home → #about → #education → #skills → #projects → #contact` |
| 3.9 | Scroll-spy uses `aria-current` | **PASS** | Exactly one `.nav-link[aria-current="true"]` at a time |
| 3.10 | Back-to-top button appears after scrolling | **PASS** | `hidden` removed past 480px; returns when near top |
| 3.11 | Header gains a border/shadow on scroll | **PASS** | `.is-scrolled` toggled |
| 3.12 | Menu resets when the viewport widens | **NOT TESTED** | Requires live viewport resize while open; code path present but not exercised |

## 4. Contact form validation

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 4.1 | Empty submit blocks and shows errors | **PASS** | 3 inline errors; `form-status` stays hidden |
| 4.2 | Focus moves to the first invalid field | **PASS** | `document.activeElement.id === "name"` |
| 4.3 | `aria-invalid` set on invalid fields | **PASS** | `aria-invalid="true"` on name/email/message |
| 4.4 | Error text is exposed to screen readers | **PASS** | Each error `<p>` has `aria-live="polite"`, linked by `aria-describedby` |
| 4.5 | Subject is optional | **PASS** | Empty subject produces no error |
| 4.6 | Invalid email is rejected | **PASS** | Regex `/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i` |
| 4.7 | Valid input clears errors | **PASS** | All three error strings empty after valid submit |
| 4.8 | No network request is made on submit | **PASS** | `preventDefault()` + no `fetch`/`XHR` anywhere in `script.js` |
| 4.9 | Success panel says nothing was sent | **PASS** | "Your input looks good — but nothing was sent." |
| 4.10 | `mailto:` link is built correctly | **PASS** | `mailto:adityajoshi3369@gmail.com?subject=%5BPortfolio%5D…&body=…` (URL-encoded) |
| 4.11 | Submit button label reflects the state | **PASS** | "Validate & prepare message" → "Checked — nothing sent" |
| 4.12 | Copy-to-clipboard works | **NOT TESTED** | Clipboard API needs a real user gesture; button is present and hidden if unsupported |
| 4.13 | Blur validation | **PASS** | `blur` handler present; re-validates on input only when already invalid |

## 5. Accessibility

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 5.1 | Skip link is the first focusable element | **PASS** | First `Tab` from the document reaches `.skip-link` |
| 5.2 | Skip link becomes visible on focus | **PASS** | Slides into view at `top: 0`, dark background |
| 5.3 | Skip link stays on one line | **PASS (after fix)** | Was 2 lines / 77px tall; now 50px. Fixed with `width: max-content` |
| 5.4 | Focus ring is visible | **PASS** | 3px solid `#2f4bd6` via `:focus-visible` |
| 5.5 | Semantic landmarks present | **PASS** | `banner`, `navigation` ×2, `main`, `contentinfo` |
| 5.6 | Headings form a logical outline | **PASS** | One `h1`, section `h2`s, card `h3`s |
| 5.7 | Images have meaningful `alt` text | **PASS** | Avatar and both project illustrations described |
| 5.8 | Decorative icons hidden from AT | **PASS** | `aria-hidden="true"` on all inline SVGs |
| 5.9 | External links are safe | **PASS** | GitHub/LinkedIn use `rel="noopener noreferrer"` |
| 5.10 | `lang` attribute set | **PASS** | `<html lang="en">` |
| 5.11 | Reduced-motion media query present | **PASS** | 5 rules inside `@media (prefers-reduced-motion: reduce)` |
| 5.12 | Reduced motion actually disables animation | **NOT TESTED** | Requires OS-level setting; CSS verified present, behaviour not observed |
| 5.13 | Colour contrast of body text | **NOT TESTED** | Not measured with a contrast tool |
| 5.14 | Full keyboard traversal of the page | **PARTIAL** | Skip link verified; the automation harness would not deliver repeated `Tab` presses reliably |

## 6. Console and code health

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 6.1 | No JavaScript console errors | **PASS** | Empty error array after a full scroll through all sections |
| 6.2 | No unhandled promise rejections | **PASS** | `unhandledrejection` listener recorded nothing |
| 6.3 | No 404s | **PASS** | All 7 requests returned 200 |
| 6.4 | JavaScript parses cleanly | **PASS** | `node --check script.js` → no output |
| 6.5 | HTML tags balance | **PASS** | Parser found no stray or unclosed tags |
| 6.6 | CSS braces balance | **PASS** | 219 opening / 219 closing |
| 6.7 | Content visible without JavaScript | **PASS** | Reveal styles only apply once `js-reveal` is added by the script |
| 6.8 | Reveal failsafe | **PASS (after fix)** | If the observer never fires, all 21 elements reveal after 3s instead of staying invisible |

---

## Bugs found and fixed during testing

1. **Skip link wrapped onto two lines on narrow screens.**
   `position:absolute; left:50%` shrank the box to the remaining width. Fixed by adding
   `width: max-content; max-width: calc(100vw - 2rem); text-align: center`.
   Verified: height went from 77px (2 lines) to 50px (1 line).

2. **Scroll-reveal could leave content permanently invisible.**
   `IntersectionObserver` never fires in a background/hidden tab, so the `opacity: 0`
   start state could persist. Added a failsafe that reveals everything after 3 seconds
   if the observer has reported nothing. Verified: 21/21 elements visible in a hidden tab.

---

## How to repeat these tests yourself

```bash
cd personal-portfolio
python -m http.server 8000
```

Then open <http://localhost:8000> and check:

1. **Console:** DevTools → Console → reload → no red errors.
2. **Desktop:** resize above 780px — hamburger hidden, horizontal nav visible.
3. **Mobile:** DevTools device toolbar at 390px — hamburger appears, no sideways scroll.
4. **Menu:** open it, click a link, confirm it closes and scrolls.
5. **Keyboard:** press `Tab` once from a fresh load — the "Skip to main content" bar appears.
6. **Form:** submit empty → errors appear and focus lands on Name. Fill it correctly →
   the panel appears saying nothing was sent.
7. **Reduced motion:** enable your OS "reduce motion" setting and reload — content should
   appear without sliding, and anchors should jump instantly.
