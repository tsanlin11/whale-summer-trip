# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single static HTML page (`index.html`) — an event flyer/registration page in Traditional Chinese for a volunteer day trip ("鯨夏藝起看海去・新興志工墾丁行") organized by 高雄市政府警察局新興分局. There is no build step, no framework, and no backend: all markup, CSS (in a `<style>` block), and content live in the one file. Content is data-like (itinerary times, prices, sponsor names) as much as it is markup, so most edits are direct text/number changes inside `index.html`.

## Commands

```bash
npm ci                        # install dependencies

npm test                      # run full Playwright suite (smoke + a11y + visual) across desktop/mobile/tablet projects
npm run test:smoke            # tests/smoke.spec.js — content/structure assertions
npm run test:a11y             # tests/a11y.spec.js — axe-core WCAG 2.1 A/AA checks
npm run test:visual           # tests/visual.spec.js — screenshot regression
npm run test:update-snapshots # regenerate visual baselines after an intentional design change

npm run validate:html         # html-validate against index.html
```

Playwright serves the site itself (`npx serve . --listen 3000`, configured in `playwright.config.js`) — no separate dev server needs to be started first. To run a single test, use Playwright's `-g` filter, e.g.:

```bash
npx playwright test -g "shows base trip cost"
npx playwright test tests/smoke.spec.js -g "timeline"
```

No `npm run lint` — `validate:html` is the only static check. No visible snapshot baselines are committed (`tests/**/*.png` is empty), so a fresh `test:visual` run will fail with "no baseline" until `test:update-snapshots` is run once locally and the resulting PNGs are committed.

## CI (`.github/workflows/ci.yml`)

Triggered on push to `main`/`claude/**` and on PRs into `main`. Three parallel jobs: `validate-html`, `smoke`, `a11y`. **Visual regression is not run in CI** (no baselines to compare against) — treat `test:visual` as a local/manual tool only, not a merge gate.

## Architecture / conventions inside `index.html`

- **CSS custom properties** in `:root` define the whole palette (`--ocean-*` blues, `--gold*`, `--sand*`, `--foam`, `--accent-coral`). Reuse these variables for any new color rather than hardcoding hex values.
- **BEM-ish, section-prefixed class names**: `hero-*`, `tl-*` (timeline item/dot/card/time/name/tag/desc), `info-card-*`, `subsidy-*` / `sb-*` (breakdown rows), `sponsor-item .sp-*`, `tip-chip`. Keep new components consistent with this prefix-per-section pattern.
- **Section structure**: `<header class="hero">` → `<main class="container">` with five sections in order (行程總覽 timeline, 相關資訊 info cards, tips row, 特別感謝 sponsors, 費用補助說明 subsidy blocks, 線上報名 registration) → `<footer>`. Each section is introduced by a `.section-title > h2` (the smoke test asserts there are exactly 5 of these).
- **Accessibility conventions the tests enforce**: `<html lang="zh-TW">`; exactly one `<h1>`; decorative elements (`.bubble`, `.hero-wave`) carry `aria-hidden="true"`; external links (the Google Form) use `target="_blank" rel="noopener noreferrer"` and have visible text (never icon-only).
- **Timeline** (`.timeline > .tl-item`) has exactly 8 entries, first/last styled with `.tl-dot.start` / `.tl-dot.end`; `tl-tag` variants (`secret`, `food`, `temple`) map to color-coded chips. Tests pin the exact count (8) and the first/last item's time and name — if you add/remove/reorder timeline stops, update `tests/smoke.spec.js` and `tests/a11y.spec.js` alongside `index.html`.
- **Pricing/subsidy numbers are cross-checked by tests**: base price $950, volunteer price $500 (after -$100 and -$350 deductions), family/dependent price $950 full. These figures appear in both the `.info-card` and the `.subsidy-block` breakdown — if the price changes, update it everywhere it's echoed and update the corresponding assertions in `tests/smoke.spec.js`.
- **Registration link** is a single hardcoded Google Forms URL (`https://forms.gle/g8cx5pfafoPRcaA89`), asserted verbatim in `tests/smoke.spec.js`.
- Fonts are loaded from Google Fonts (`Noto Serif TC` for headings, `Noto Sans TC` for body) via a `<link>` in `<head>`; `.html-validate.json` explicitly disables `no-inline-style` and `require-sri` since the page relies on inline `style=""` attributes and an unhashed CDN font link.

## When editing content

Because tests assert exact counts and exact strings (timeline item count, sponsor count = 4, tip chip count = 5, section heading count = 5, specific prices/times/names), any content change that affects those numbers or strings must be paired with the matching update in `tests/smoke.spec.js` / `tests/a11y.spec.js`, or the test suite will fail.
