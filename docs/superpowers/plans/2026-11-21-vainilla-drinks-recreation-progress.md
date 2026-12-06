# SDD ledger — plan: docs/superpowers/plans/2026-11-21-vainilla-drinks-recreation.md

## Setup

- Approved design spec and implementation plan read.
- Workspace is not a Git repository; the deliverable is a Pen canvas edit, so no worktree or commit range is available.
- Active Pen document rechecked: `file:///C:/Users/adaco/.pencil/documents/54b0d33b-083d-4214-bf17-a607e6fe1728/untitled.pen`; it remains empty.
- Pre-flight: one task only; no shared interfaces.
- Ruling: source file measures 1440×2987 pixels, not the approximate 966×2048 size inferred from the in-chat preview; updated the plan to use the exact source dimensions — this keeps the mockup's proportions exact; cost if wrong: Pen objects may be larger than necessary, but can be uniformly scaled.
- Verification ruling: TDD has no executable behavior to test in this Pen-only visual artifact; use the approved plan's screenshots and source-image comparison as verification.

## Tasks

- [x] Task 1: Recreate and verify the reference frame
- Task 1: complete — created a single 1440×2987 Pen frame with 92 editable text nodes; reviewed header/hero, catalog, promo/footer, and full-page screenshots against the source; final `Get` reported no clipping or missing text fills; removed placeholder flag and saved after applying the reviewed hero-background treatment.
- Verification: fresh full-frame screenshot captured; document root contains only the six intended sections inside the page frame; page frame is 1440×2987, has no clipping warnings, and contains 92 text layers.
- Final review: external visual reviewer confirmed section order/editability. The hero now uses a warm gradient and soft-shadow transition behind the temporary right-side drink crop. Exact photo cleanup/replacement is deferred per the user's instruction that the generated images will be handled later.
- Ruling: retain the card photo/panel proportions rather than shrinking the image — the source card crop measures about 280 px of photo in a 438 px card (≈64%); the Pen photo is 282 px in a 438 px card, so the suggested “roughly half” split contradicts the source; cost if wrong: the reviewer may have perceived the panel balance differently at screenshot scale.
- Ruling: retain catalog/promo section boundaries — source pixel sampling places the promo start at y=2195 and footer at y=2690; the Pen frames use those exact boundaries, so the reported extra 44 px is not present; cost if wrong: the independent reviewer may have used a different scaling interpretation.
- Ruling: defer exact hero-photo cleanup/replacement — the JPG embeds text in the background, and a clean full-width photo requires image cleanup; the user said the generated imagery will be handled later, so the current gradient/shadow treatment and temporary right-side crop remain provisional; cost if wrong: a visible transition remains until the image pass.
- Ruling: keep navigation, filters, search, pagination, buttons, and mobile behavior static — this deliverable is the approved one-page desktop mockup, not a functional site; cost if wrong: no interaction or responsive behavior has been validated.
- Final: minor (deferred): logo and drink photography are raster fills; the existing brand asset and temporary generated images are raster, and the user plans a later image pass.
