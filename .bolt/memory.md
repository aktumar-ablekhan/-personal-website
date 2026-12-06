# Project memory

## Product intent & audience

- Static personal website (portfolio/profile style) with root `index.html` and assets organized under `assets/css`, `assets/js`, `assets/vendor`, `assets/fonts`, `assets/img`.
- Multilingual: site includes translations that must not be altered.
- Owner wants the site viewable in Bolt's preview without any redesign or refactor.

## Brand personality & voice

- Not yet inferred; no content or tone signals captured.

## Visual design & UX direction

- No explicit design direction given; existing design, HTML/CSS/JS are considered correct and off-limits — treat all visual/content files as immutable unless explicitly asked.

## Decisions, constraints & rationale

- Tooling added to enable Bolt preview: minimal `package.json` (Vite as devDependency; scripts `dev: vite --host`, `build: vite build`, `preview: vite preview`), minimal plugin-free `vite.config.js`, and `dist` appended to an existing `.gitignore`.
- Constraint: plain `<script>` tags must not be converted to modules; no frameworks; no rewriting HTML/CSS/JS. Preserve design, content, and translations.
- Vite serves the root `index.html` as-is; no bundling changes to existing assets required for it to work.
- Bolt starts the dev server automatically; a test `vite build` was used to verify setup instead of manually running dev.
- The `.gitignore` already existed in the repo.

## Open questions & assumptions

- Assumption: asset references in `index.html` are relative and Vite-compatible; not yet verified in detail.
- Unknown: whether the site's vendor scripts/fonts rely on paths Vite might handle differently (e.g., trailing-slash or case-sensitive paths).
- Not confirmed: user has seen a working preview after the setup.