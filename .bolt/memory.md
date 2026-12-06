# Project memory

## Product intent & audience

- Static personal website (portfolio/profile style) with root `index.html` and assets under `assets/css`, `assets/js`, `assets/vendor`, `assets/fonts`, `assets/img`.
- Multilingual: now supports five interface languages — Kazakh (kk), Russian (ru), English (en), Spanish (es), Turkish (tr) — via `assets/js/translations.js` and a header language switcher with `data-lang` buttons; URL param `?lang=` also selects language.
- Owner wants the site viewable in Bolt's preview without any redesign or refactor.

## Brand personality & voice

- Site owner is female; Spanish translations use feminine forms ("Graduada", "ingeniera", "yo misma") — confirm this is correct.
- Proper names kept unchanged across translations: Jaitabar Aktumar, KBTU, GitHub, Almaty. Turkish spelling "Türkiye" required; book title is "Lo que el viento se llevó" (es) / "Rüzgâr Gibi Geçti" (tr).
- `facts.langV` in all five languages lists Kazakh, Russian, English, Spanish (A1), Turkish (learning).

## Visual design & UX direction

- Existing design, HTML/CSS/JS are considered correct and off-limits — treat visual/content files as immutable unless explicitly asked; translations must not be altered.
- Header language switcher: compact pill with small buttons (label-only, e.g. ES, TR); at 360 px width five buttons plus logo and burger fit (~310 px) using existing small-screen padding override — no CSS change was needed.

## Decisions, constraints & rationale

- Tooling for Bolt preview: minimal `package.json` (Vite devDependency; `dev: vite --host`, `build: vite build`, `preview: vite preview`), minimal plugin-free `vite.config.js`, `dist` appended to existing `.gitignore`.
- Constraint: plain `<script>` tags must not become modules; no frameworks; no rewriting HTML/CSS/JS. Preserve design, content, and existing kk/ru/en translations.
- Vite serves root `index.html` as-is; no bundling changes to existing assets required.
- Bolt starts dev server automatically; a test `vite build` verified setup.
- New es/tr translation blocks added after `en` with exactly 99 keys matching the English key set (verified programmatically), including meta, a11y labels, nav, sections, form labels/validation, privacy, footer.
- Language switcher: ES/TR buttons added with identical markup, `lang` attribute, and `aria-pressed` handling as existing ones.
- README updated to list kk, ru, en, es, tr including `?lang=es` / `?lang=tr` URL options.
- Fixed Spanish grammar during work: "de la drama" → "del drama" (masculine genre noun).

## Open questions & assumptions

- Assumption: asset references in `index.html` are relative and Vite-compatible; not yet verified in detail.
- Unknown: whether vendor scripts/fonts rely on paths Vite might handle differently (trailing-slash or case-sensitive paths).
- Not confirmed: user has seen a working preview after the setup.
- Unreviewed translation spots (flagged to user): es "práctica de conversación" phrasing; tr "2024 — halen" vs more natural "devam ediyor"; tr "Kazakistan-British" vs fully Turkish "Kazakistan-Britanya Teknik Üniversitesi"; feminine Spanish forms pending owner confirmation.
- Not yet verified: es/tr rendering in a live preview (button behavior, `?lang=es`/`?lang=tr`).