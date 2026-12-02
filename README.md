# Project 025 — Kanban Project Board

**Moment** is a local React and strict TypeScript board for a fictional studio. Create, edit, delete, move and order cards across To Do, In Progress and Done. Pointer dragging and explicit keyboard/touch controls share the same immutable transitions.

![Actual running application](docs/screenshots/board-1440.png)

## Install and run

Use Node.js **24.22.3** (`.nvmrc`) and npm. No global installation is required.

```sh
npm ci
npm run dev
```

Production: `npm run build`, then `npm run preview`. Vite's base is `/025-kanban-project-board/`; deploy only to this GitHub Pages project path.

## Verify

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm audit
```

Vitest measures coverage. Playwright starts production preview on port 4225, uses Chromium, checks 375/768/1440px layouts, and captures screenshots. `PLAYWRIGHT_BASE_URL` can target an already deployed project URL. See [verification](docs/verification.md) for actual results.

## Behavior

- Stable UUIDs, editable titles/descriptions/priorities and confirmed deletion.
- Drag onto a card to insert before it; drop into a column to append. Explicit column selection and Up/Down controls provide keyboard and touch alternatives.
- Search and priority filters combine; headers show visible/full counts. **While filters are active, reordering and dragging are disabled.** Explicit movement still appends to the full destination column, preserving hidden-card order.
- Versioned localStorage with runtime validation, duplicate-ID detection, bounded card sizes and a 500-card ceiling.
- Invalid or unreadable storage is preserved and editing pauses. Failed writes keep in-memory changes visible with a Retry save action. Concurrent-tab snapshot changes are detected before writing.
- Synthetic starter cards only. No account, real team, remote collaboration, analytics or backend.

Storage key: `project100:025:board:v1`. Browser storage is unencrypted and can be cleared/evicted. Do not use sensitive project data. No cross-device synchronization or history/undo is provided. A stale-tab warning requires reloading after preserving any unsaved text; this educational app does not merge concurrent edits.

## Documentation

[Architecture](docs/architecture.md) · [Learning](docs/learning-guide.md) · [Verification](docs/verification.md) · [Demo](docs/demo.md) · [Project report](docs/project-report.md)

Reserved independent challenge, **not implemented**: configurable work-in-progress limits with blocked moves, accessible announcements and tests. Personal learning remains pending.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](docs/release.md). Application status is **Implemented**; personal learning remains pending.
