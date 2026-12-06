# SDD ledger — plan: docs/superpowers/plans/2026-11-21-vainilla-drinks-carta.md

## Setup

- Approved design spec and plan read.
- Workspace is not a Git repository; this is a Pen-only canvas edit, so no worktree, commit range, or automated test suite is available.
- Active Pen document: `file:///C:/Users/adaco/.pencil/documents/54b0d33b-083d-4214-bf17-a607e6fe1728/untitled.pen`.
- Pre-flight: one task only; no shared interfaces.
- Verification ruling: use fresh Pen screenshots and bounds/tree checks instead of TDD; this approved deliverable is a static visual mockup with no executable behavior.

## Tasks

- [x] Task 1: Create and verify the dedicated menu frame
- Task 1: complete — added the `Vainilla Drinks · Carta` frame at x=1520 beside the existing home frame; copied its header; added search, five static filter chips, sort/count labels, six first-page cards in a three-column grid, and two-page pagination; saved the Pen document.
- Verification: fresh screenshots captured for both frames; original home frame remains `MtgAv` at 1440×2987; menu frame is `CZsut` at 1440×1660; six cards are within bounds at x=72/512/952 and y=405/949; no out-of-card children were found; menu frame contains 50 text nodes.
- Ruling: treat nested `Get` clipping flags on some card panel/text children as a bounds-inspector discrepancy — raw child x/y/width/height values fit inside their card frames and individual card screenshots show all content visible; cost if wrong: a subtle overflow not visible in the rendered screenshots could be missed.
- Final review: independent reviewer found no Critical or Important issues; confirmed the two page frames, six-card three-column grid, styling, static filters/pagination, and no clipping/overflow.
- Final: minor (deferred): replace screenshot-cropped drink photos with original image assets in the later image pass, per the user's direction.
- Final verification: fresh screenshots captured for both pages; confirmed exactly the home frame and new menu frame, six cards at planned bounds, and 50 editable text nodes in the menu frame.
