# AGENTS.md — instructions for AI coding assistants

## Scope
Personal website of Jaitabar Aktumar (KBTU, Information Systems). Static site, no backend, no build step. Hosted on InfinityFree (static files only).

## Hard rules
- Keep it static: plain HTML, CSS and vanilla JavaScript. Do not add a bundler, framework or server code.
- Do not add third-party network requests (CDNs, analytics, fonts). Libraries are vendored in `assets/vendor/`.
- Never invent facts about the owner. Only use information in `assets/js/translations.js` or provided by the owner.
- Never publish phone numbers, home address, grades, documents or private identifiers.
- No secrets, tokens or passwords in the repository.

## Conventions
- All visible text lives in `assets/js/translations.js` under the keys `kk`, `ru`, `en`. A new key must exist in all three languages.
- Markup uses `data-i18n="key"` (text) and `data-i18n-attr="attr:key"` (attributes).
- Semantic HTML, one `h1`, sections labelled with `aria-labelledby`, visible focus states, alt text for images.
- Design tokens (colours, fonts) are CSS variables in `:root` of `style.css`. Palette: black `#090909`, red `#ff1f2d`, off-white `#f1efec`.
- Animation must respect `prefers-reduced-motion` and the site must stay readable if JavaScript animation fails.

## Commands
```
python3 -m http.server 8000     # run locally at http://localhost:8000
```

## Acceptance criteria
1. Kazakh, Russian and English content is complete, with no raw keys or empty text; language can be switched from the header on every screen.
2. No horizontal scroll at 360 px width; menu works on mobile.
3. No console errors; no missing assets.
4. Contact form shows localized validation messages and only opens the mail client.
5. Page title, `lang` attribute and meta description change with the language.
6. Lighthouse accessibility score of 90 or higher.
