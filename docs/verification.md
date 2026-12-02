# Verification

Date: **2026-12-02** (America/New_York). Local QA passed using Node.js **24.22.3**, npm **10.9.2**, Playwright **1.65.1** and Chromium revision **1255**.

| Required command | Actual result |
| --- | --- |
| `npm ci` | Passed; 206 packages installed, 207 audited |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm test` | **29 passed** in 2 files |
| `npm run build` | Passed; 17 transformed modules |
| `npm run test:e2e` | **9 passed**, production preview |
| `npm audit` | **0 known vulnerabilities** |

## Measured coverage

V8 unit/component coverage: statements **83.79% (150/179)**; branches **82.35% (126/153)**; functions **84.05% (58/69)**; lines **93.61% (88/94)**. Covers App and board modules; excludes entrypoint, test/setup and declarations. Pointer event handlers receive additional real-browser verification, which is not folded into this unit-coverage figure. Coverage does not establish visual quality or complete accessibility.

## Meaningful checks

Unit/component tests verify immutable adds/edits/deletes, stable UUIDs, duplicate prevention, 500-card bound, before-target/cross-column movement, edge reordering, deterministic combined filters, malformed schemas, preservation of unreadable data, write failures, stale snapshots, namespace isolation, title validation, deletion confirmation, filtering policy and save retry.

Nine production-browser tests verify CRUD with stable IDs and reload persistence; cancelled/confirmed deletion; keyboard order/movement; pointer drag across columns and before a card; combined filters/visible-full counts/empty reset; malformed storage locks; failed writes retaining in-memory state; and responsive/keyboard/accessibility behavior at **375, 768, 1440px**.

All three widths had **zero axe violations** for WCAG 2 A/AA and 2.1 A/AA tags, no horizontal document overflow and no unexpected console/page/request errors. This is not a full WCAG compliance claim. A browser test initially exposed an ambiguous implicit select label; the movement select now has an explicit card-specific accessible name, and the final full suite passed.

Actual `docs/screenshots/board-{375,768,1440}.png` files were captured from production preview and visually inspected. The screenshot capture scrolls back to top after testing the skip link. Only synthetic cards are shown.

## Actual output

Vite reported HTML **0.58 kB** / gzip **0.38 kB**; CSS **13.37 kB** / gzip **3.67 kB**; JavaScript **233.67 kB** / gzip **72.91 kB**. These are build sizes, not benchmark claims.

## Release checks

Remote publication, matching Actions, live HTTPS behavior, portfolio integration and master-index synchronization are pending the release owner's separate verification. Personal learning gates remain pending. No remote collaboration, full browser matrix or full assistive-technology audit is claimed.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](release.md). Application status is **Implemented**; personal learning remains pending.
