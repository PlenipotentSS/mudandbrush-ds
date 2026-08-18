# design-sync notes

Repo-specific gotchas for future syncs. Project:
<https://claude.ai/design/p/1a5acba1-7548-4e61-a4d3-a59e9118c5d6>

## Shape and setup

- **`shape: package`.** No Storybook and no story files, so there is no reference
  render — previews are authored in `.design-sync/previews/` and graded on the
  absolute rubric.
- **`cfg.provider` is required, not optional.** Every token lives on
  `ThemeProvider`'s root element (`.mb-root` + `data-mb-theme`), so without the
  provider previews render with browser defaults. Pinned to
  `defaultPreference: "light"` because the brand specifies a white web ground.
- **`cssEntry: dist/index.css`** is the compiled stylesheet (tokens + base +
  every component rule + the three `@font-face` sets). `src/styles/all.css` is
  the source-order entry; don't point `cssEntry` at it.
- Build is `npm run build` (tsup + `scripts/copy-assets.mjs`). The copy step is
  what puts `dist/assets/` in place; a bare `tsup` run is not enough.

## Authoring previews here

- Previews compile with `jsx: 'automatic'` and both React and the DS
  externalised to window globals — so `import { Button } from
  '@mudandbrush/design-system'` is correct and no React import is needed.
- **Use `defaultChecked` / `defaultValue`, never `checked` / `value`.** A
  controlled input without `onChange` makes React warn and freezes the control.
- **`demo/main.tsx` is the composition source.** It exercises every component
  with real brand copy from the guide; port from there before inventing.
- **Check the `.d.ts` before porting a demo snippet.** The V2 rebase removed
  props that older code still used — e.g. `Heading` no longer takes `font`.
- **`package-build.mjs` wipes `ds-bundle/`, including `_screenshots/review/`.**
  After a full rebuild, a scoped `package-capture.mjs --components X` only
  regenerates X's sheet; the others are gone until a full capture. Grade from a
  full capture, or re-capture what you intend to read.

## Logo previews inline the artwork

`Logo` takes a `src` — the guide forbids typesetting the wordmark, and the upload
format has no slot for arbitrary brand assets (`tokens/`, `fonts/` and
`guidelines/` are the only asset dirs). So `.design-sync/previews/Logo.tsx`
embeds five lockups as base64 data URIs (~163 KB), generated from `assets/*.svg`.

An app built with this DS passes its own URL; the inlining is a preview-only
measure. This is the single most fragile thing in the sync — see Re-sync risks.

## Found and fixed during this sync

- **`:indeterminate` was unscoped in `choice.css`.** A radio in a group with
  nothing selected matches `:indeterminate` per spec, so every such radio
  rendered with the clay fill and the mixed-state dash. Fixed by scoping both
  rules to `[type='checkbox']`, and `npm run verify` now fails if the scope is
  removed. This was a real library bug the preview pass surfaced.
- `Badge` previews originally swept 7 tones in `soft` but only 6 in
  `solid`/`outline`; now all three sweep the same set.

## Known render warns

None. The render check is 24/24 clean with no `[RENDER_*]`, `[GRID_OVERFLOW]`,
`[FONT_MISSING]` or `[TOKENS_MISSING]` lines. **A warn on a future run is new** —
look at it rather than assuming it was always there.

`[DOCS_UNMAPPED]` fires for all 24 and is expected: there is no per-component
docs tree, so every `.prompt.md` is synthesized from the `.d.ts` props plus the
source JSDoc. The JSDoc in `src/` is thorough, which is why that output is good
— keep writing it.

## Re-sync risks

- **Stale logo data URIs.** `scripts/normalize-logo-svgs.py` re-crops the
  lockups from `logo-source/`. If the artwork is reissued, the base64 in
  `previews/Logo.tsx` still holds the OLD art and nothing will flag it — the
  preview renders happily. Regenerate that file whenever `assets/*.svg` changes.
- **`brand/` is gitignored** (the guide PDFs are marked FOR REVIEW and this repo
  is public). `npm run assets:png` needs `brand/Mud&Brush_LOGO.pdf` and will
  fail on a fresh clone. `npm run assets` (the SVG path) works from
  `logo-source/`, which IS tracked.
- **The conventions header names tokens, props and components** and is validated
  against the built artifacts. If the DS renames anything, re-run that
  validation — a header naming something that no longer exists makes the design
  agent write vocabulary that silently doesn't resolve.
- **playwright/chromium live in the gitignored `.ds-sync/`.** A fresh clone needs
  `npm i playwright && npx playwright install chromium` there again (~95 MB).
  Cached build at the time of writing: `chromium_headless_shell-1234`.
- **The dark theme and `--mb-danger` are extensions**, not guide values — see
  `BRAND-STATUS.md`. If the guide gains an official error colour or a dark spec,
  the tokens change and every preview needs a re-look.
- Only partially verified: interaction states (hover, focus-visible, the password
  reveal in its shown state, `Card interactive` hover) — they cannot render
  statically, so the cards show resting states only.
