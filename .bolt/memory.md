# Project memory

## Product intent & audience

- Static personal website (portfolio/profile style) with root `index.html` and assets under `assets/css`, `assets/js`, `assets/vendor`, `assets/fonts`, `assets/img`.
- Multilingual: five interface languages — Kazakh (kk, **default**), Russian (ru), English (en), Spanish (es), Turkish (tr) — via `assets/js/translations.js` and a header language switcher with `data-lang` buttons; `?lang=` URL param also selects language.
- Owner wants the site viewable in Bolt's preview without any redesign or refactor.

## Brand personality & voice

- Site owner is female; Spanish translations use feminine forms ("Graduada", "ingeniera", "yo misma") — pending owner confirmation.
- Proper names kept unchanged across translations: Jaitabar Aktumar, KBTU, GitHub, Almaty. Turkish "Türkiye" required; book title is "Lo que el viento se llevó" (es) / "Rüzgâr Gibi Geçti" (tr).
- `facts.langV` in all five languages lists Kazakh, Russian, English, Spanish (A1), Turkish (learning).

## Visual design & UX direction

- Existing design, HTML/CSS/JS are off-limits unless explicitly asked; translations must not be altered.
- Header language switcher: compact pill, label-only buttons ("KZ", ES, TR…); `data-lang="kk"`/`lang="kk"` unchanged (keys use codes). Fits at 360 px, no CSS change needed.
- Design system: near-black `#090909` bg, red `--red #c4121f` accent, `--red-soft #e5484d` for large text; GSAP/ScrollTrigger/Lenis self-hosted; `prefers-reduced-motion` respected globally; global red `:focus-visible` ring.

## Decisions, constraints & rationale

- Tooling: minimal `package.json` (Vite; `dev: vite --host`, `build`, `preview`), plugin-free `vite.config.js`, `dist` gitignored. Plain `<script>` tags must stay non-modules; no frameworks; no rewriting HTML/CSS/JS.
- Language detection order: `?lang=` param → valid localStorage choice → fallback "kk". `navigator.language` browser detection removed; first-time visitors see Kazakh.
- es/tr blocks added after `en` with exactly 99 keys matching English (verified programmatically); README documents all five languages incl. `?lang=`.
- Fixed Spanish grammar: "de la drama" → "del drama".
- Full code review (report-only) findings — remaining unfixed: og:image/twitter:image point to `https://bolt.new/static/og_default.png` (third-party placeholder); form success message shown unconditionally before mailto navigation and `form.fail` is dead translated key; no `maxlength` on contact inputs; static HTML `lang="kk"` but pre-JS content is English; input focus reduced to 1px underline (style.css:226); `.card:hover .card__n` contrast ~3.2:1 (should use `--red-soft`); first Plans line missing `data-reveal`; lenis.min.js references missing sourcemap; personal email in plain HTML (accepted trade-off).
- Review finding "burger menu doesn't manage focus/trap" — **partially resolved**: `openMenu()` now focuses first nav link via `setTimeout(..., 60)` because the nav's `visibility .35s` transition hides links at transition-start (immediate `.focus()` fails); `closeMenu()` still returns focus to burger. Full focus trap still not implemented.
- Logo link a11y fixed: `aria-label="AJ. Aktumar Jaitabar"` (starts with visible text "AJ.") per WCAG 2.5.3 Label in Name.
- Verified clean in review: no XSS vectors (no innerHTML/eval; textContent/setAttribute only), no third-party requests, no secrets, all assets relative (HTTPS-ready), semantic landmarks, single h1, skip link, alt text, `role="alert"` form errors, `rel="noopener noreferrer"`, body/muted text contrast passes AA, localStorage holds only language choice, no phone/address/grades published.

## Open questions & assumptions

- Assumption: asset references in `index.html` are fully Vite-compatible (vendor paths, case sensitivity) — not verified in detail.
- Not user-confirmed: private-window preview shows Kazakh default; es/tr rendering live (`?lang=es`/`?lang=tr`).
- Unreviewed translation spots: es "práctica de conversación"; tr "2024 — halen" vs "devam ediyor"; tr "Kazakistan-British" spelling; feminine Spanish forms.
- Whether to act on remaining review findings (og:image placeholder, form success/fail handling, input maxlength, pre-JS `lang`, focus underline contrast, card hover contrast, Plans `data-reveal`, lenis sourcemap) awaits user decision.