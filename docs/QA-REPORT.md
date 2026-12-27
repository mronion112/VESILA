# VESILA — Quality Pass Report

_Last run: 2026-12-27 · branch `main` · build `vite build` green_

## How the work was run

The multi-agent `subagent` tool refused every call in this environment
("Subagents run on the free Particle model, or with credits"). Per the brief's own
rule — _do not pretend a swarm ran if the tool cannot_ — the specialist roles
(architect / UI-UX / frontend / backend / QA / security / reviewer) were executed
**sequentially by a single agent**, and every claim below is backed by a real check.

## Automated verification (evidence)

| Harness | Command | Result |
| --- | --- | --- |
| Layout + console audit | `npm run qa:browser` (25 routes × 1440/768/390) | **75/75 pass** |
| Interaction flows | `npm run qa:flows` | **9/9 pass** |
| Production build | `npx vite build` | **green** |
| Contrast probe | CDP computed-style audit | fixed below |

`scripts/qa-browser.mjs` was hardened this pass: per-CDP-command timeout
(25 s), auto-accept of blocking JS dialogs, per-route `try/catch`, blank-root
detection and error-page detection (a failed navigation no longer counts as PASS).

## Defects found and fixed

| ID | Severity | Defect | Root cause | Fix |
| --- | --- | --- | --- | --- |
| D1 | **P1** | Users could not type into the AI Mentor chat box | `<textarea value={input}>` had no `onChange`; React rendered it read-only and logged two console errors on every visit | Added `onChange` in `StudentPages.jsx` |
| D2 | **P1** | "VESILA" wordmark invisible on the light sidebar | `.sidebar` is white (`--vesila-surface`) but `.sidebar .brand-wordmark` was hard-coded `#f4f7ff` | Token-based light-mode override in `polish.css` (`var(--vesila-ink)`), dark mode untouched |
| D3 | **P1** | Landing header overflowed horizontally at 768 px and 390 px | Nav links + auth actions could not fit one row | `polish.css`: nav links wrap to a centred row ≤1000 px, compact brand ≤700 px |
| D4 | **P2** | `/app/assistant` overflowed at 390 px | `.assistant-context-controls select` had `min-width:auto` in a flex row | `flex-wrap` + `min-width:0` ≤560 px |
| D5 | **P2** | 5 unlabeled icon buttons on `/app/mentor` | `button.icon-button` with only an icon | Added `aria-label` + `title` per intern row; same for the org banner shortcut |
| D6 | **P2** | Mentor "Create task" modal had a dead "Student" select and fixed `dueDays: 5` | Select was uncontrolled and ignored by `addTask` | Form now binds assignee, priority and due-days; values persist on the task |
| D7 | **P2** | Hard-coded dashboard numbers (`24`, `5`, `+12`, `+2`, badge `3`) | Magic offsets hid real state | Replaced with `state.users.length`, real pending counts, `averageScore()` helper |
| D8 | **P2** | File upload zone only worked with a mouse | `<div onClick>` wrapper | Converted to `<label htmlFor>` (keyboard + screen-reader reachable) |
| D9 | **P2** | `submitTask` accepted whitespace-only submissions and kept stale mentor feedback | No content guard | Guarded in `AppContext.jsx`; feedback cleared on resubmit |
| D10 | **P2** | Small muted text below WCAG AA (4.0:1) | `--vesila-muted: #71809c` | Light-mode muted deepened to `#5f6e88` (~4.9:1); status/priority badges, eyebrow, task-id also corrected |
| D11 | **P3** | Empty-state NaN risk in averages | `reduce(...) / users.length` | `averageScore()` returns 0 for empty lists |
| D12 | **P3** | Duplicated due-date logic in 3 places | Copy-paste | One `src/utils/format.js` (`formatDue`, `isTaskOverdue`, `displayTaskStatus`) |

## Code quality / architecture

- **New `src/utils/format.js`** — single source of truth for due-date text, overdue
  rules, displayed status and safe averages (removed 2 duplicate implementations).
- **`AppContext`** — `t` and `hasPremiumAccess` are now stable `useCallback` values,
  and the rank tables moved to module scope (no re-created functions per render).
- **`components/ui.jsx`** — `TaskRow` now uses the shared formatter instead of its own
  inline Vietnamese title map and date math.
- Duplicate `formatDue` removed from `StudentPages.jsx`.

## UI/UX polish (`src/theme/polish.css`, loaded last)

- Unified 14 px card radius, 9 px control radius, pill badges, layered elevation
  tokens for light and dark, softer primary-button gradient with a scoped glow.
- Hover lift on interactive cards only (task, review, feature, program, plan, …).
- Sticky translucent topbar with backdrop blur; refined sidebar nav pills and
  section labels; modal radius/shadow, blurred backdrop, toast entrance.
- Landing: gradient headline accent, card hover elevation, tablet-safe header.
- `prefers-reduced-motion` now also cancels the new hover lifts and toast animation.
- All new colours come from `--vesila-*` tokens so dark mode stays consistent.

## Feature & usability improvements

- Mentor task creation now actually sets assignee, priority and deadline, and the
  detail view shows the real assignee instead of a hard-coded name.
- AI Mentor input works with mouse, keyboard and Enter/Shift+Enter.
- Premium page shows the live program duration instead of a fixed "4 weeks".
- File attachment is reachable from the keyboard.

## Known issues / remaining risks

- The AI Mentor live reply could not be end-to-end tested: `GEMINI_API_KEYS` is
  not configured in this local environment, so only the request/validation path and
  the UI states were exercised.
- Some demonstration copy remains intentionally illustrative (XP/streak widgets,
  job-posting metadata) and is labelled as simulation in the UI.
- `dist/` still contains the previous build output until the next deploy build.
- Browser verification ran in headless Chromium only (no Firefox/Safari pass).

## Recommended next steps

1. Re-run `npm run qa:browser` and `npm run qa:flows` in CI on every PR.
2. Add a Playwright/Vitest unit test for `src/utils/format.js` and `AppContext`.
3. Set a real `GEMINI_API_KEYS` in a preview environment and test one live reply.
4. Consider splitting `AppContext` into read/action contexts if the tree grows.

---

# Visual refinement pass (v4–v5)

## Objective audits run this pass

| Audit | Method | Finding |
| --- | --- | --- |
| Dark-mode surface scan | CDP: flag any visible block with background luminance > 0.62 while dark theme is on, across 11 routes | 6 near-white surfaces remained (tabs, period selector, `cw-live`, icon chips) |
| Text clipping scan | CDP: flag leaf text nodes where `scrollWidth/Height > clientSize` with `overflow:hidden`, across 11 routes × 1440/390 | 1 real clip: the sidebar promo label was ellipsis-clipped by 2 px |
| Contrast re-check | CDP computed-style ratio | sidebar wordmark + muted small text fixed in previous pass |

## Fixes

- **Dark mode:** `filter-tabs / notification-tabs / mentor-tabs` selected pills, `.period-select`,
  `.cw-live`, `.assistant-mini`, `.onboard-step.active`, `.week-mini-dot.active`,
  `.team-role-choice.selected` and `.empty-icon` now use dark tokens instead of hard-coded
  light backgrounds. Landing proof strip / journey / feature / evaluation cards also flip to
  `--vesila-surface`.
- **Clipping:** `.student-sidebar-promo span` now wraps instead of truncating (verified: 0 clipped
  text nodes at 1440 and 390).

## Aesthetic upgrades

- **Landing hero:** layered depth (soft cyan orb + masked dot grid), pill-shaped eyebrow,
  gradient headline accent, animated nav underline, proof-strip hover, icon-chip micro-motion,
  arrow nudges, inner highlight on journey cards, patterned CTA band.
- **Global:** `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs,
  `font-variant-numeric: tabular-nums` on all metric/score numbers, branded `::selection`,
  smooth scrolling (disabled under reduced motion).
- **Consistency:** one card radius token (`14px`) applied across 27 card/panel classes;
  unified hover/focus language for links (`panel-bottom-link`, `plain-link`, `text-link`,
  `icon-link`); refined sidebar promo + divider; friendlier empty states.
- **Accessibility:** all new motion is cancelled under `prefers-reduced-motion`.

## Final regression (after every change above)

| Check | Result |
| --- | --- |
| `npx vite build` | green |
| `npm run qa:browser` (25 routes × 3 viewports) | **75/75** |
| `npm run qa:flows` | **9/9** |
| Dark-mode surface scan (11 routes) | only decorative illustration accents remain |
| Text clipping scan (11 routes × 2 viewports) | 0 accidental clips |
