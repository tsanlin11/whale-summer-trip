# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this project is

A static single-page HTML event flyer for a volunteer summer trip to Kenting (墾丁), organized by the Xinxing Police Precinct (新興分局) in Kaohsiung. The page is written in Traditional Chinese (zh-TW). There is no build step — `index.html` is the entire application.

## Commands

```bash
npm run validate:html       # HTML validation (runs in CI)
npm run test:smoke          # Functional/content tests (runs in CI)
npm run test:a11y           # Accessibility tests with axe-core (runs in CI)
npm run test                # All tests including visual regression
npm run test:visual         # Visual regression tests only (NOT run in CI)
npm run test:update-snapshots  # Regenerate visual baseline screenshots
```

Playwright starts a local server automatically (`npx serve . --listen 3000`) before running tests. On a developer machine it reuses an already-running server; in CI it always starts fresh.

To run a single test file:
```bash
npx playwright test tests/smoke.spec.js
```

To run a single test by name:
```bash
npx playwright test -g "has correct page title"
```

## Architecture

Everything lives in one file: `index.html`. CSS is inlined in a `<style>` block in `<head>`; there is no external stylesheet, no JavaScript, and no framework. The page layout flows top-to-bottom: hero → timeline → info cards + tips → sponsors → subsidy breakdown → registration → footer.

**CSS design tokens** are defined as custom properties on `:root` (e.g. `--ocean-deep`, `--gold`, `--foam`). Use these variables rather than hard-coded colors for any additions.

**Sections** are separated visually by `.section-title` wrappers containing an `<h2>`. The section heading is centred between two decorative lines via CSS `::before`/`::after` pseudo-elements.

**Timeline** (`.timeline` / `.tl-item`): each item has a `.tl-dot`, a `.tl-card`, and optional modifier classes (`highlight`, `special`) on the card, plus colored `.tl-tag` chips (`secret`, `food`, `temple`, or unstyled).

**Subsidy blocks** (`.subsidy-block`): two variants — `.volunteer-block` (blue top border, blue price tag) and `.family-block` (gold top border, gold price tag). The `.subsidy-breakdown` inside uses `.sb-row` rows with `.deduct` or `.total` modifiers.

## Key constraints enforced by tests

- `<html lang="zh-TW">` is required.
- Exactly one `<h1>` on the page (`.hero-title`).
- Exactly 5 `.bubble` elements and 1 `.hero-wave` must carry `aria-hidden="true"`.
- The timeline must have exactly 8 `.tl-item` elements; first starts at 08:30, last at 15:30.
- Info cards: `.info-card.gold-top` shows `$950`; `.info-card:nth(1)` shows 身分證 and 健保卡.
- Exactly 4 `.sponsor-item` elements and 5 `.tip-chip` elements.
- The registration `<a>` must point to `https://forms.gle/g8cx5pfafoPRcaA89` with `target="_blank" rel="noopener noreferrer"`.
- HTML must pass `html-validate:recommended` (exceptions: `no-inline-style` and `require-sri` are disabled in `.html-validate.json`).

## Visual regression

Snapshot baselines are stored alongside the test files. Always run `npm run test:update-snapshots` after intentional visual changes, then commit the updated `.png` files. Tests run across three Playwright projects: desktop (1280×800), mobile (375×812), and tablet (768×1024). The allowed pixel-diff tolerance is 2%.

## CI

`.github/workflows/ci.yml` triggers on pushes to `main` and any `claude/**` branch. It runs three jobs in parallel: HTML validation, smoke tests, and a11y tests. Visual regression is intentionally excluded from CI.
