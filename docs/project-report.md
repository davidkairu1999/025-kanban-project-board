# Project 025 — Kanban Project Board

2026-12-02. Status: LOCAL QA PASS; PUBLICATION PENDING. Personal learning pending.

## Implemented scope

Moment: a fictional local studio board with three columns, typed immutable CRUD/moves/reorders, stable UUIDs, priorities, combined search/filtering, visible/full counts, pointer drag-and-drop and explicit keyboard/touch controls. Filtered reordering is deliberately paused. Versioned validated localStorage preserves malformed data and reports read/write/stale-tab errors.

## Architecture and decisions

A pure reducer unifies interaction paths. Native pointer dragging avoids a dependency for this small scope; explicit movement remains essential. Ordered arrays and explicit filtered policies keep behavior deterministic. A snapshot check reduces accidental stale-tab replacement without claiming atomic transactions or remote collaboration.

## Verification and release evidence

All seven required local commands passed. Vitest: 29 tests; V8 statements83.79% (150/179), branches82.35% (126/153), functions84.05% (58/69), lines93.61% (88/94). Playwright: 9 production tests passed, including real pointer dragging and keyboard controls; zero axe findings and no overflow/browser errors at375/768/1440px. Audit: zero known vulnerabilities. Production JavaScript233.67kB/gzip72.91kB; CSS13.37kB/gzip3.67kB. Repository, final SHA, matching workflow, verified live URL, portfolio release and index synchronization: pending release owner verification. See verification.md for actual measured local results and docs/screenshots for captured views.

## Draft résumé evidence

“Implemented a typed React Kanban board with immutable card transitions, pointer and keyboard movement, runtime-validated persistent state and explicit filtered-ordering behavior; added failure-path and production-browser verification.”

This is implementation evidence, not a claim of personal mastery or real client/team adoption.

## Reserved challenge and limitations

Not implemented: configurable WIP limits with blocked moves, accessible announcements and tests. Personal documentation review, walkthrough and independent change remain pending. The app uses unencrypted browser storage, has no remote synchronization or undo, and supports one editing tab; concurrent read/write races remain possible despite snapshot checks. Touch users use explicit movement controls. Browser/automated accessibility coverage is bounded.
