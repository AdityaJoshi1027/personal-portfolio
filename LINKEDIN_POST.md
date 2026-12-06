# LinkedIn Post Draft — Week 1

Post only what was actually completed. Adjust the tone to sound like you, and only publish
after you're comfortable with it.

---

## Version A — short (recommended)

> Week 1 of my Full-Stack Web Development internship is done ✅
>
> I built a personal portfolio website from scratch — plain HTML5, CSS3 and vanilla
> JavaScript. No React, no frameworks, no template.
>
> What's in it:
> • Six sections: Home, About, Education, Skills, Projects, Contact
> • Responsive layout with a working mobile menu
> • Scroll-spy that highlights the section you're reading
> • Accessible by design — skip link, visible focus states, reduced-motion support
> • A contact form that validates input on the client side (no backend yet, so it hands
>   you a pre-filled email instead of pretending to send)
>
> The hardest part wasn't the layout — it was catching the edge cases. A background tab
> stopped my scroll animations from ever firing, which would have left the page blank. One
> failsafe later, it's solid.
>
> Next up: React.
>
> #WebDevelopment #HTML #CSS #JavaScript #Internship #LearningInPublic

---

## Version B — with a bit more context

> I've just finished Week 1 of my one-month Full-Stack Web Development internship, and I
> built my first real portfolio site.
>
> The constraint for this week was deliberate: no React, no backend, no build tools. Just
> HTML, CSS and JavaScript, written by hand.
>
> A few things I'm genuinely proud of:
>
> → The mobile navigation uses proper ARIA state (`aria-expanded`, `aria-controls`) and
>   returns focus to the button when you press Escape — not just a CSS class toggle.
>
> → The scroll-spy uses `IntersectionObserver` instead of a scroll listener, so it doesn't
>   hammer the main thread.
>
> → The scroll-reveal animations degrade gracefully. With JavaScript off, everything is
>   visible. If the observer never fires, a failsafe reveals the content anyway.
>
> → The contact form is honest. It validates your input, then tells you plainly that
>   nothing was sent and offers a pre-filled email. No fake "Message sent!" toast.
>
> I also learned that testing matters more than building. Two real bugs only showed up when
> I actually ran the site at 390px and in a background tab — not when I was writing the code.
>
> Week 2 is React. Looking forward to it.
>
> #FullStack #WebDevelopment #JavaScript #CSS #Accessibility #Internship

---

## Version C — very short (mobile-friendly)

> Week 1 ✅ — built a personal portfolio in plain HTML, CSS and vanilla JS.
>
> Responsive, keyboard-accessible, with a mobile menu, scroll-spy and a contact form that
> validates input and is honest about having no backend.
>
> No frameworks on purpose. Week 2 is React.
>
> #WebDevelopment #JavaScript #Internship

---

## Before you post

- [ ] Add the live link **only if** you've actually deployed it (GitHub Pages steps are in
      `README.md`). Don't link a repo that isn't public yet.
- [ ] Attach 1–3 screenshots from the `screenshots/` folder. `desktop-home.png` and
      `mobile-menu.png` make a good pair.
- [ ] Tag the company only if their programme asks you to.
- [ ] Re-read it and change anything that doesn't sound like you. If you wouldn't say it out
      loud, rewrite it.
- [ ] Don't claim skills you haven't used — the post says "Week 2 is React", which is a plan,
      not a claim.
