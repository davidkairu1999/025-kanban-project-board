# Synthetic demonstration

1. Install, build and preview. The initial Studio playground contains six synthetic cards.
2. Add a title, description and priority. Edit it, move it with the labelled column select, then use Up/Down without dragging.
3. With a desktop pointer, drag a card onto another card to place it before that card. Drop into column whitespace to place it last.
4. Search for `keyboard`, then choose High priority. Observe three empty column states and visible/full counts. Reset filters.
5. Filter again and observe disabled drag/order controls. Explicitly move the visible card; reset and confirm it is last in its destination.
6. Reload and inspect persisted IDs/order/content. Cancel a delete, then accept deletion of a synthetic test card.
7. Test keyboard skip link, New card, inline validation, cancel focus and movement controls.

## Actual application screenshots

- [Mobile 375px](screenshots/board-375.png)
- [Tablet 768px](screenshots/board-768.png)
- [Desktop 1440px](screenshots/board-1440.png)

Screenshots are captured by production-browser tests using fictional starter content. This app has no internet collaboration; separate browser devices do not share boards.

Deployment ownership, exact SHA, Actions and live URL are recorded by the release owner after publication. No guessed demonstration URL is a verification claim.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](release.md). Application status is **Implemented**; personal learning remains pending.
