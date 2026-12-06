/* ==========================================================================
   Personal Portfolio — script.js
   Plain vanilla JavaScript, no dependencies. Five independent features:
   1. Mobile navigation toggle (Esc to close, focus returns to the button)
   2. Header shadow on scroll + back-to-top button
   3. Scroll-spy: highlights the nav link for the section in view
   4. Scroll-reveal for elements marked [data-reveal]
   5. Contact form validation (client-side only — nothing is transmitted)
   ========================================================================== */

(function () {
  'use strict';

  /* Honour the user's motion preference in one place. */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------------------------------------------------------------------
     1. Mobile navigation
     ---------------------------------------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const header = document.getElementById('site-header');

  function isMenuOpen() {
    return navToggle.getAttribute('aria-expanded') === 'true';
  }

  function openMenu() {
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close navigation menu');
    primaryNav.classList.add('is-open');
  }

  function closeMenu(returnFocus) {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
    primaryNav.classList.remove('is-open');

    if (returnFocus) navToggle.focus();
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      if (isMenuOpen()) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    /* Clicking a link inside the mobile menu should close it. */
    primaryNav.addEventListener('click', function (event) {
      if (event.target.closest('a') && isMenuOpen()) closeMenu(false);
    });

    /* Escape closes the menu and returns focus to the toggle button. */
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isMenuOpen()) closeMenu(true);
    });

    /* Reset the menu when the viewport grows past the mobile breakpoint. */
    const desktopQuery = window.matchMedia('(min-width: 781px)');
    const handleBreakpointChange = function (event) {
      if (event.matches && isMenuOpen()) closeMenu(false);
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', handleBreakpointChange);
    } else {
      desktopQuery.addListener(handleBreakpointChange); // older Safari
    }
  }

  /* ----------------------------------------------------------------------
     2. Header shadow + back-to-top visibility
     ---------------------------------------------------------------------- */
  const toTopButton = document.getElementById('to-top');

  function onScroll() {
    const scrolled = window.scrollY > 8;

    if (header) header.classList.toggle('is-scrolled', scrolled);
    if (toTopButton) toTopButton.hidden = window.scrollY < 480;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // set the correct state on load (e.g. after a refresh mid-page)

  /* ----------------------------------------------------------------------
     3. Scroll-spy
     Uses one IntersectionObserver with a narrow band in the middle of the
     viewport. The section whose band is visible becomes the "current" link.
     ---------------------------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map(function (link) {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      const isCurrent = link.getAttribute('href') === '#' + id;
      if (isCurrent) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      // The band starts just under the sticky header and covers the top 45%.
      { rootMargin: '-25% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach(function (section) { spyObserver.observe(section); });
  }

  /* ----------------------------------------------------------------------
     4. Scroll-reveal
     Adds a class to <html> so the CSS only hides elements when JS is ready.
     ---------------------------------------------------------------------- */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));

  if (revealItems.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    document.documentElement.classList.add('js-reveal');

    /* Tracks whether the observer has reported anything at all. In a
       background tab it never fires, so this stays false. */
    let observerHasFired = false;

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        observerHasFired = true;
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // reveal once, then stop watching
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );

    revealItems.forEach(function (item) { revealObserver.observe(item); });

    /* Safety net: if the observer is completely inert (page loaded in a
       background tab, or a browser quirk), show everything rather than
       leaving the content permanently invisible. */
    const revealAllIfInert = function () {
      if (observerHasFired) return;
      revealItems.forEach(function (item) {
        item.classList.add('is-visible');
        revealObserver.unobserve(item);
      });
    };

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        window.setTimeout(revealAllIfInert, 1500);
      }
    });

    window.setTimeout(revealAllIfInert, 3000);
  }

  /* ----------------------------------------------------------------------
     5. Contact form validation
     Everything here runs in the browser only. No fetch/XHR call is made,
     because this project has no backend. On success we build a mailto: link
     so the visitor can send the message from their own email client.
     ---------------------------------------------------------------------- */
  const form = document.getElementById('contact-form');

  if (form) {
    const statusBox = document.getElementById('form-status');
    const mailtoLink = document.getElementById('mailto-link');
    const copyButton = document.getElementById('copy-message');
    const submitButton = form.querySelector('button[type="submit"]');

    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
    const OWNER_EMAIL = 'adityajoshi3369@gmail.com';

    /* One rule set per field keeps validation logic easy to explain. */
    const rules = {
      name: function (value) {
        if (!value) return 'Please enter your name.';
        if (value.length < 2) return 'Name must be at least 2 characters.';
        if (value.length > 80) return 'Name must be 80 characters or fewer.';
        return '';
      },
      email: function (value) {
        if (!value) return 'Please enter your email address.';
        if (!EMAIL_PATTERN.test(value)) return 'Enter a valid email, e.g. name@example.com.';
        return '';
      },
      subject: function (value) {
        if (value.length > 120) return 'Subject must be 120 characters or fewer.';
        return '';
      },
      message: function (value) {
        if (!value) return 'Please write a message.';
        if (value.length < 15) return 'Message should be at least 15 characters.';
        if (value.length > 1500) return 'Message must be 1500 characters or fewer.';
        return '';
      }
    };

    function showError(field, message) {
      const wrapper = field.closest('.field');
      const errorNode = document.getElementById(field.id + '-error');

      if (wrapper) wrapper.classList.toggle('is-invalid', Boolean(message));
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (errorNode) errorNode.textContent = message;
    }

    function validateField(field) {
      const rule = rules[field.name];
      if (!rule) return true;

      const message = rule(field.value.trim());
      showError(field, message);
      return !message;
    }

    /* Validate a field once it loses focus, then re-validate on every edit
       only if it is already marked invalid (avoids nagging while typing). */
    Object.keys(rules).forEach(function (name) {
      const field = form.elements[name];
      if (!field) return;

      field.addEventListener('blur', function () { validateField(field); });

      field.addEventListener('input', function () {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const fields = Object.keys(rules)
        .map(function (name) { return form.elements[name]; })
        .filter(Boolean);

      const invalidFields = fields.filter(function (field) {
        return !validateField(field);
      });

      if (invalidFields.length) {
        /* Move focus to the first problem so keyboard users aren't stranded. */
        invalidFields[0].focus();
        if (statusBox) statusBox.hidden = true;
        return;
      }

      /* Build a mailto: URL. encodeURIComponent escapes newlines and
         special characters so the link stays valid. */
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const subject = form.elements.subject.value.trim() || 'Portfolio contact form';
      const message = form.elements.message.value.trim();

      const body = [
        'Hi Aditya,',
        '',
        message,
        '',
        '—',
        'From: ' + name,
        'Email: ' + email
      ].join('\n');

      if (mailtoLink) {
        mailtoLink.href =
          'mailto:' + OWNER_EMAIL +
          '?subject=' + encodeURIComponent('[Portfolio] ' + subject) +
          '&body=' + encodeURIComponent(body);
      }

      if (statusBox) {
        statusBox.hidden = false;
        /* Scroll the confirmation into view without a jarring jump. */
        statusBox.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'nearest'
        });
        const title = statusBox.querySelector('.form-status__title');
        if (title) {
          title.setAttribute('tabindex', '-1');
          title.focus({ preventScroll: true });
        }
      }

      if (copyButton) {
        copyButton.dataset.payload = body;
        copyButton.textContent = 'Copy message instead';
      }

      if (submitButton) submitButton.textContent = 'Checked — nothing sent';
    });

    /* Copy-to-clipboard is optional; the button is hidden if the API is
       unavailable (e.g. an old browser or a non-HTTPS context). */
    if (copyButton) {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        copyButton.hidden = true;
      } else {
        copyButton.addEventListener('click', function () {
          const text = copyButton.dataset.payload || '';
          navigator.clipboard.writeText(text).then(
            function () {
              copyButton.textContent = 'Copied to clipboard';
              window.setTimeout(function () {
                copyButton.textContent = 'Copy message instead';
              }, 2500);
            },
            function () {
              copyButton.textContent = 'Copy failed — select the text manually';
            }
          );
        });
      }
    }
  }

  /* ----------------------------------------------------------------------
     Small extra: keep the footer year current without hard-coding it.
     ---------------------------------------------------------------------- */
  const yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());
})();
