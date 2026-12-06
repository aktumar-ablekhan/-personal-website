# Jaitabar Aktumar — personal website

Five-language (Kazakh, Russian, English, Spanish, Turkish) personal website for Software Engineering TSIS #01.
Black and red editorial design, smooth scrolling and purposeful animation. Pure static HTML, CSS and JavaScript, so it runs on free InfinityFree hosting with no build step.

## Structure

```
index.html              single page: hero, about, education, subjects, projects, life, plans, contact
assets/css/style.css    all styles (mobile-first breakpoints at 960px and 640px)
assets/css/fonts.css    self-hosted @font-face rules
assets/js/config.js     GitHub URL, email, repository names (the only file to edit for links)
assets/js/translations.js   ALL visible text in kk / ru / en / es / tr (content is separate from markup)
assets/js/main.js       language switching, scroll animation, navigation, form validation
assets/js/particles.js  hero canvas background
assets/vendor/          GSAP, ScrollTrigger, Lenis (local copies)
assets/fonts/           Inter and Oswald (woff2, Latin + Cyrillic + Cyrillic Extended for Kazakh letters)
assets/img/             favicon.svg and aktumar.jpg (portrait, see below)
docs/                   diagrams and evidence for the report
```

## Run locally

```
python3 -m http.server 8000
# open http://localhost:8000
```

Add `?lang=kk`, `?lang=ru`, `?lang=en`, `?lang=es` or `?lang=tr` to force a language.

## Before publishing

1. Open `assets/js/config.js` and set `github` and `email`.
2. Put the portrait at `assets/img/aktumar.jpg` (portrait orientation 4:5, at least 800x1000 px, under 400 KB). Without it a monogram is shown.
3. Re-read all five languages in `assets/js/translations.js` and make sure every statement is true.

## Deploy (InfinityFree)

1. Create an InfinityFree account and a free subdomain.
2. In the File Manager open `htdocs` and upload everything from this folder (so that `index.html` is directly inside `htdocs`).
3. Open the HTTPS version of the subdomain and test every language on desktop and mobile.

## How language switching works

Each translatable element has a `data-i18n="key"` attribute. `main.js` replaces its text from `translations.js`, sets `<html lang>`, the page title and the meta description, and stores the choice in `localStorage`. The default is the browser language (kk, ru, en, es or tr), otherwise English.

## Privacy and security notes

- No cookies, analytics, trackers or third-party requests. Fonts and libraries are self-hosted.
- The contact form never sends data to a server: it validates input and opens the visitor's own mail program (`mailto:`).
- No private identifiers, phone, address, grades or documents are published.
- No login is implemented, so there is no authentication threat model to maintain.

## Third-party components

See [THIRD_PARTY.md](THIRD_PARTY.md).
