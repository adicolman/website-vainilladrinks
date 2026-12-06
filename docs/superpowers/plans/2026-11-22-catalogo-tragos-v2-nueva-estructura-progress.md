# SDD ledger — plan: docs/superpowers/plans/2026-11-22-catalogo-tragos-v2-nueva-estructura.md

## Setup

- Approved V2 design spec and implementation plan read.
- Workspace is not a Git repository; this is a Pen-only design edit, so no worktree, commit range or automated code-test suite is available.
- Active Pen document: `file:///C:/Users/adaco/.pencil/documents/54b0d33b-083d-4214-bf17-a607e6fe1728/untitled.pen`.
- V1 baseline rechecked: nine top-level frames, IDs `MtgAv`, `CZsut`, `BslYx`, `SzYS0`, `tho20`, `qh0Of`, `wcnEO`, `SkV3f`, `QsOfj`. Positions and dimensions are recorded in the approved V2 spec.
- Ruling: static Pen screens have no executable behavior to test; use fresh screenshots, raw bounds and frame-tree checks as verification — cost if wrong: visual checks cannot validate eventual runtime behavior.
- Pre-flight: Task 1 updates revision pointers; Task 2 creates five new desktop frames; Task 3 creates four new mobile frames; Task 4 verifies all 18 frames. Tasks 2 and 3 share only the approved palette/content and create independent top-level frames, so there is no ordering conflict.

## Tasks

- [x] Task 1: Mark V2 as the newest design direction
- [ ] Task 2: Build the five V2 desktop frames from scratch
- [ ] Task 3: Build the four V2 mobile frames from scratch
- [ ] Task 4: Review, record and save

- Task 1: complete — added V2 pointers to the original functional design, marked the prior visual spec as V1, and linked the V2 implementation plan from the previous plan without altering its completed checklist.
- Previous snapshot record (2026-11-22): Task 2 was reported complete with five V2 desktop frames.
- Previous snapshot record (2026-11-22): Task 3 was reported complete with four V2 mobile frames.
- Previous snapshot record (2026-11-22): Task 4 was reported complete with 18 top-level frames and a saved Pen document.
- Ruling: `Get` visitor bounds report clipping for some nested V2 nodes because they add a consistent 50 px to descendant y bounds; raw node-local positions and screenshots show those elements within their parents — cost if wrong: a subtle overflow not apparent in the captures could be missed.
- Final review of previous snapshot (2026-11-22): independent reviewer `opencode-go/qwen4-max#high` approved the then-reported 18-frame set; that review does not verify the current 11-frame file.
- Final: Ruling: runtime interactions and WhatsApp sending were not tested — the approved deliverable is a static Pen mockup; cost if wrong: visual states do not prove future site behavior.
- Final: Ruling: pixel-level historical comparison of V1 was not possible — no Git repository or baseline export exists; preservation was checked by IDs, geometry, tree names, copy and screenshots; cost if wrong: a subtle in-place visual change could be missed.
- Final: Ruling: no real-photo provenance or image replacement was attempted — the spec explicitly defers photos to a later asset pass; cost if wrong: temporary screenshot crops are not suitable for publication.
- Final: minor (deferred): raise V2 mobile card/category/disclaimer microcopy from 8 px and desktop category labels from 9 px for easier reading.
- Final: minor (deferred): align the empty-state filter rail's active treatment and sort control with the V2 catalog rail.
- Final: minor (deferred): tighten the unused whitespace in desktop order/empty states and mobile order.
- Final: minor (deferred): add a dedicated V2 page-two view for Cookies & Cream and Limonada rosa; not in the approved nine-frame inventory.
- Final: minor (deferred): restore the V1 copyright line in the V2 mobile-home footer.
- Final: minor (deferred): replace temporary screenshot-cropped drink photos in a later image pass.

## Current audit — 2026-12-05

- The active Pen tree currently contains 14 top-level frames: all nine V1 frames plus five V2 frames.
- Two V2 frames are fully assembled: `V2 · Pedido · Escritorio` (`n3wpI7`, 12 direct children and 23 text nodes) and `V2 · Sin resultados · Escritorio` (`T2pln`, 19 direct children and 17 text nodes).
- Three V2 desktop frames exist as blank shells: `V2 · Inicio · Escritorio` (`NzdrA`), `V2 · Carta · Escritorio` (`lMmZq`), and `V2 · Detalle · Escritorio` (`G0MjP`); each has zero direct children and zero text nodes.
- Four V2 mobile frames are absent: `V2 · Inicio · Móvil`, `V2 · Carta · Móvil`, `V2 · Detalle · Móvil`, and `V2 · Pedido · Móvil`.
- Earlier V2 completion/review records refer to a previous snapshot; the active document is the current source of truth.
- Ruling: preserve the 14 frames present; fill the three blank V2 desktop shells and add the four absent V2 mobile frames — no Git history or second open Pen document is available to recover the prior 18-frame snapshot safely; cost if wrong: a prior V2 draft that is not in the active file may remain unrecovered.
