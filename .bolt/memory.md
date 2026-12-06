# Project memory

## Product intent & audience

- Static personal website (portfolio/profile style) with root `index.html` and assets under `assets/css`, `assets/js`, `assets/vendor`, `assets/fonts`, `assets/img`.
- Multilingual: five interface languages — Kazakh (kk, **default**), Russian (ru), English (en), Spanish (es), Turkish (tr) — via `assets/js/translations.js` and a header language switcher with `data-lang` buttons; URL param `?lang=` also selects language.
- Owner wants the site viewable in Bolt's preview without any redesign or refactor.

## Brand personality & voice

- Site owner is female; Spanish translations use feminine forms ("Graduada", "ingeniera", "yo misma") — pending owner confirmation.
- Proper names kept unchanged across translations: Jaitabar Aktumar, KBTU, GitHub, Almaty. Turkish spelling "Türkiye" required; book title is "Lo que el viento se llevó" (es) / "Rüzgâr Gibi Geçti" (tr).
- `facts.langV` in all five languages lists Kazakh, Russian, English, Spanish (A1), Turkish (learning).

## Visual design & UX direction

- Existing design, HTML/CSS/JS are considered correct and off-limits — treat visual/content files as immutable unless explicitly asked; translations must not be altered.
- Header language switcher: compact pill with small label-only buttons (first button now labeled **"KZ"**, others ES/TR etc.); `data-lang="kk"` and `lang="kk"` kept unchanged since translations are keyed by code. Five buttons plus logo and burger fit at 360 px width — no CSS change needed.

## Decisions, constraints & rationale

- Tooling for Bolt preview: minimal `package.json` (Vite devDependency; `dev: vite --host`, `build: vite build`, `preview: vite preview`), minimal plugin-free `vite.config.js`, `dist` appended to existing `.gitignore`.
- Constraint: plain `<script>` tags must not become modules; no frameworks; no rewriting HTML/CSS/JS. Preserve design, content, and existing translations.
- Vite serves root `index.html` as-is; a test `vite build` verified the setup.
- **Language detection order (user-specified):** `?lang=` URL param if valid → saved localStorage choice if valid → fallback "kk". `navigator.language` browser detection removed from `detectLang()` in `assets/js/main.js`, so first-time visitors always see Kazakh.
- es/tr translation blocks added after `en` with exactly 99 keys matching the English key set (verified programmatically), including meta, a11y labels, nav, sections, form labels/validation, privacy, footer.
- README lists kk, ru, en, es, tr including `?lang=` URL options.
- Fixed Spanish grammar during work: "de la drama" → "del drama" (masculine genre noun).

## Open questions & assumptions

- Assumption: asset references in `index.html` are relative and Vite-compatible; not yet verified in detail (vendor scripts/fonts paths, trailing-slash/case sensitivity unknown).
- Not confirmed by user: fresh private-window preview showing Kazakh default regardless of browser language (assistant verified by code inspection + build only); also es/tr rendering live (button behavior, `?lang=es`/`?lang=tr`).
- Unreviewed translation spots (flagged to user): es "práctica de conversación" phrasing; tr "2024 — halen" vs "devam ediyor"; tr "Kazakistan-British" vs "Kazakistan-Britanya Teknik Üniversitesi"; feminine Spanish forms pending owner confirmation.