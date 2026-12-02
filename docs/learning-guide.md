# Learning guide — pending personal work

Read `board.ts` contracts/validator, reducer and persistence adapter first; then trace an App event from a control to immutable state and save status. Read CSS breakpoints, unit tests, production E2E tests and the Pages workflow last.

## Predict before trying

- Move a filtered visible card into Done. Where does it sit relative to hidden cards?
- Drag onto a card versus the surrounding column. Which position is selected?
- Move the first card up. Does the state reference change?
- Corrupt the stored version. Does mounting overwrite the original JSON?
- Cause a quota error. Which board is visible, and which version survives a reload?
- Change the stored snapshot in another tab. Why does Retry save keep refusing it?

## Debugging exercises

On a disposable branch with synthetic data, remove duplicate-ID detection and observe the failing test. Then deliberately change the insertion index and find which ordering test catches it. Disable storage in browser settings and explain the difference between a failed read and a failed write. Inspect the accessibility tree for card-specific move controls.

## Interview questions

- Why use stable IDs instead of array indexes as React keys?
- How does a pure reducer make drag and keyboard behavior equivalent?
- Why define filtered reordering before implementing drag-and-drop?
- Why does TypeScript not validate localStorage JSON?
- What can a snapshot comparison guarantee, and where is the race?
- Why are explicit movement controls necessary even with pointer dragging?
- What limitations follow from localStorage and a single editing tab?

## Reserved independent challenge — not implemented

Add configurable work-in-progress limits with blocked moves, accessible announcements and focused tests. Define how existing over-limit columns behave, whether edits count as moves, how invalid limits are handled and how pointer/keyboard operations share enforcement. Do not mark this done until personally implemented and reviewed.

Documentation review, personal walkthrough and independent change remain pending. Implementation evidence is distinct from learning completion.
