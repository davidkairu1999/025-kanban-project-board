# Architecture and decisions

`board.ts` defines typed Card/Board/Action contracts, runtime validators, synthetic seed data, pure immutable transitions and localStorage boundaries. `App.tsx` owns the current board, filters, editor, save status and drag source. `styles.css` provides a sage/cream workspace identity, desktop columns and vertically stacked mobile columns. No framework beyond React/Vite or external drag library is needed for this bounded educational interface.

## Ordering model

One ordered card array is authoritative. Column views filter it without sorting. Add appends; move removes the stable ID and inserts before a valid destination card or appends to the array. Column rendering preserves destination order. Up/Down swaps the selected card with its adjacent same-column neighbor, leaving every other column intact. Edge operations are no-ops. Duplicate additions and invalid records are rejected.

Native HTML drag data uses `application/x-project100-025-card` and accepts only IDs already present on this board. Dropping external text does not create content or execute HTML. React renders titles/descriptions as text. Native HTML dragging is primarily a desktop pointer interaction; column selects and order buttons are the touch and keyboard path.

## Filtering policy

Case-insensitive trimmed text search (title/description) combines with a priority predicate. Counts expose visible/full column sizes. Dragging and Up/Down are disabled whenever a nonempty search or priority filter is active. This avoids ambiguous placement around hidden cards. Explicit column changes remain available and append to the entire destination column. Reset restores the full order unchanged.

## Persistence and failure model

`project100:025:board:v1` contains `{ version: 1, cards: [...] }`. Runtime validation requires UUIDv4 IDs, unique IDs, known columns/priorities, nonblank titles up to 100 characters, descriptions up to 600 and at most 500 cards. A missing key returns synthetic seed data without writing during mount. Invalid JSON, unsupported versions or inaccessible reads produce a visible error and disable mutation; existing data is not replaced.

Each successful save keeps its exact serialized snapshot. Before the next write, the adapter compares storage with that snapshot and refuses to overwrite a different tab's changed data. This is a best-effort stale-write guard, **not an atomic cross-tab transaction**; a simultaneous read/write race remains possible because localStorage has no compare-and-swap primitive. The app is documented for a single editing tab.

Writes happen in explicit event handlers. If saving fails, the current tab keeps the new board and displays unsaved status plus retry. A reload before recovery can lose those unsaved changes. The old persisted data is not deliberately removed. Other project keys are never enumerated or modified.

## Accessible interaction

Semantic column sections and card articles expose stable heading relationships. Every movement/edit/delete control has a card-specific accessible name. Native confirmation gates deletion. A live status announces edits/moves/order changes. Form validation focuses the title field, and closing the inline editor returns focus to New card. The editor is an inline region, not a dialog. A skip link reaches the board; focus outlines and reduced-motion rules remain visible. Color labels include text.

## Boundaries

No remote team, backend, account, drag-only requirement, WIP limits, undo, attachment system, timestamps, due dates or realtime collaboration. Fictional seed content is illustrative. No personal mastery is claimed. Automated axe and Chromium checks do not substitute for broad assistive-technology testing.
