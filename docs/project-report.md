# Project 025 — Kanban Project Board

**PASS — Implemented. Personal learning remains pending; this is not Completed.**

Verification date: 2026-12-02.

## Published application evidence

- Public repository: [025-kanban-project-board](https://github.com/davidkairu1999/025-kanban-project-board).
- Verified application commit: [`b3bf6889223d6e7f0640cd2b7350544cbe4f33a1`](https://github.com/davidkairu1999/025-kanban-project-board/commit/b3bf6889223d6e7f0640cd2b7350544cbe4f33a1).
- Matching successful validation/deployment: [GitHub Actions run 46923387478](https://github.com/davidkairu1999/025-kanban-project-board/actions/runs/46923387478).
- Verified live HTTPS demonstration: [Kanban Project Board](https://davidkairu1999.github.io/025-kanban-project-board/).
- The full 9-test browser suite passed against this live site on 2026-12-02, including project-specific functionality and responsive accessibility.

The application commit above identifies the tested implementation. Later documentation-only checkpoints do not change that implementation. The consolidated batch release ledger records each final published HEAD and its matching workflow, plus the separate portfolio and master-index release SHAs.

## Implemented scope

A local three-column Kanban board with stable-ID cards, pointer dragging, explicit keyboard movement, priorities, filtering, and validated persistent state. Personal learning remains pending.

Technologies: React 19, Strict TypeScript, Vite, CSS, Vitest, React Testing Library, Playwright, axe-core, ESLint, GitHub Actions, HTML Drag and Drop, localStorage.

## Architecture

A pure typed reducer unifies CRUD, cross-column movement, and ordering through immutable arrays. React supplies pointer and explicit movement controls; versioned storage validation and snapshot checks expose corruption, write failures, and stale-tab edits.

## Engineering challenges

- Making pointer and keyboard movement share the same stable-ID ordering rules.
- Defining predictable reordering when filters hide cards and exposing visible/full column counts.
- Preserving malformed data and detecting stale stored snapshots without claiming transactional collaboration.

## Technical decisions

- Use native pointer drag-and-drop plus explicit movement and ordering controls for keyboard/touch users.
- Pause reordering while filters hide cards to avoid ambiguous placement.
- Use namespaced versioned localStorage with a single-editing-tab limitation; reserve configurable WIP limits.

## Verification evidence

- 29 unit/component tests and 9 production-browser tests passed, including real pointer dragging and keyboard movement.
- V8 coverage: 83.79% statements, 82.35% branches, 84.05% functions, and 93.61% lines.
- Zero axe violations and no document overflow or unexpected browser errors at 375/768/1440px.
- Clean install, lint, strict typecheck, build, and audit passed with zero reported dependency vulnerabilities.

All required local commands ran: `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:e2e`, `npm audit`. Coverage is measured unit/component coverage within each documented source scope; browser-only behavior is additional evidence. Automated accessibility checks do not establish full WCAG compliance.

Actual functioning-application screenshots: [375px](screenshots/board-375.png) · [768px](screenshots/board-768.png) · [1440px](screenshots/board-1440.png).

## Documentation

[Setup](../README.md), [architecture](architecture.md), [verification and production asset sizes](verification.md), [demo](demo.md), [learning guide](learning-guide.md), [release checkpoint](release.md).

## Limitations

Native pointer drag has explicit keyboard/touch alternatives. Reordering pauses while filters hide cards. Snapshot checks reduce stale-tab overwrites but localStorage is not a transactional collaboration service.

## Reserved independent challenge

Add configurable work-in-progress limits with blocked moves, accessible announcements, and tests. **Unimplemented and reserved for the learner.**

- Pending personal review: immutable board transitions, stable ordering, and pointer/keyboard parity.
- Pending personal walkthrough: filtered-ordering policy, persistence validation, and stale-snapshot limits.
- Pending independent practice: configurable WIP limits with blocked moves, accessible announcements, and tests.

Documentation review: **pending**. Personal code walkthrough: **pending**. Independently implemented change: **pending**. No personal mastery or real commercial impact is claimed.

## Evidence-based draft résumé bullet

Built kanban project board using React and strict TypeScript; a pure typed reducer unifies CRUD, cross-column movement, and ordering through immutable arrays. React supplies pointer and explicit movement controls; versioned storage validation and snapshot checks expose corruption, write failures, and stale-tab edits. Verified with 29 unit/component tests, 9 production-browser tests, responsive accessibility scans and a successful GitHub Pages deployment. This draft describes engineering evidence, not completed personal study.
