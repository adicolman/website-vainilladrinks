# Vainilla Drinks V2 New-Structure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a completely new V2 set of nine Vainilla Drinks mockup screens while preserving all nine current frames unchanged.

**Architecture:** Add nine fresh top-level frames in a clearly separated V2 area of the active Pen document. Rebuild the screen layouts and layer trees from scratch; reuse only the approved Vainilla palette, logo, existing product content and temporary image fills. Keep the original user journey and WhatsApp-consultation constraints.

**Tech Stack:** pen.dev canvas, Pencil MCP tools, active `.pen` document and existing local assets.

**Spec:** `docs/superpowers/specs/2026-11-21-catalogo-tragos-v2-nueva-estructura-design.md`

## Global Constraints

- Preserve all nine current V1 frames in place and unchanged.
- Add exactly nine independent V2 frames; prefix every V2 frame name with `V2 ·`.
- Build V2 layer trees from scratch; do not copy or modify V1 frames.
- Keep the cream/navy/pastel Vainilla aesthetic and Montserrat type.
- Reuse existing product text/prices as illustrative content; do not add new products or claims.
- Treat product photography as temporary placeholders.
- Keep all controls static; do not implement site behavior or code.
- Do not add payment, checkout fields, personal data or a real WhatsApp number.

## Review Focus

- **Preservation:** all nine V1 frames retain their existing IDs, positions, sizes and contents.
- **V2 completeness:** exactly nine fresh V2 top-level frames are present, with clear names and no overlaps.
- **Structural difference:** V2 changes layout hierarchy, not just colors or spacing from V1.
- **Flow/content:** the same discovery → catalog → detail → order → WhatsApp journey and existing product data remain.
- **Visual system:** V2 keeps the recognizable Vainilla palette, typography, logo and photo treatment.
- **Usability/bounds:** mobile screens fit at 390 px width, main CTAs remain visible, and no new frame is clipped.

---

### Task 1: Mark V2 as the newest design direction

**Files:**
- Modify: `docs/superpowers/specs/2026-11-21-catalogo-tragos-design.md`
- Modify: `docs/superpowers/specs/2026-11-21-catalogo-tragos-estetica-vainilla-design.md`
- Modify: `docs/superpowers/plans/2026-11-21-catalogo-tragos-estetica-vainilla.md`

**Interfaces:**
- Consumes: approved V2 design spec.
- Produces: revision pointers to V2 while preserving V1 as a historical/compare set and retaining the original functional constraints.

- [x] **Step 1: Update the original functional design note**

  Add a short revision pointer to the V2 spec; leave its WhatsApp, privacy and content constraints intact.

- [x] **Step 2: Mark the previous visual revision as V1**

  Add a note that its nine frames are preserved for comparison and that the approved V2 spec creates a separate, fresh set.

- [x] **Step 3: Link the previous implementation plan to V2**

  Add a revision note without clearing or rewriting any completed V1 checklist items.

### Task 2: Build the five V2 desktop frames from scratch

**Files:**
- Modify: active Pen document `file:///C:/Users/adaco/.pencil/documents/54b0d33b-083d-4214-bf17-a607e6fe1728/untitled.pen`

**Interfaces:**
- Consumes: approved V2 design spec and existing visual tokens/content.
- Produces: five new, independent desktop frames; do not copy existing frame trees.

- [ ] **Step 1: Create `V2 · Inicio · Escritorio`**

  Use a new editorial structure: header, split hero, shortcuts for existing categories, existing V1 promotional copy, and footer. Do not add the V1 full product grid to the home layout.

- [ ] **Step 2: Create `V2 · Carta · Escritorio`**

  Use a new left filter rail, search/sort toolbar, three-column grid, six existing products on page one, count and two-page pagination.

- [ ] **Step 3: Create `V2 · Detalle · Escritorio`**

  Build a fresh catalog-backed detail state with a product-first image panel, existing product copy, static quantity control, close affordance and “Agregar al pedido” CTA.

- [x] **Step 4: Create `V2 · Pedido · Escritorio`**

  Build a dedicated two-column order-review layout with up to two existing products, static quantity/remove controls and “Consultar por WhatsApp”; do not add totals or checkout fields.

- [x] **Step 5: Create `V2 · Sin resultados · Escritorio`**

  Build the new catalog structure with its filter rail and a centered empty state plus “Limpiar filtros”.

### Task 3: Build the four V2 mobile frames from scratch

**Files:**
- Modify: active Pen document from Task 2.

**Interfaces:**
- Consumes: V2 desktop visual language, approved product content and existing temporary image fills.
- Produces: four new mobile frames, 390 px wide.

- [ ] **Step 1: Create `V2 · Inicio · Móvil`**

  Compose a new vertical home with compact header, hero, category shortcuts, V1 promotion and footer.

- [ ] **Step 2: Create `V2 · Carta · Móvil`**

  Create a separate 390 px catalog layout with search, reorganized filters, two-column product cards and pagination.

- [ ] **Step 3: Create `V2 · Detalle · Móvil`**

  Build a full-screen product-detail state with the image first, existing copy, quantity control and visible primary CTA.

- [ ] **Step 4: Create `V2 · Pedido · Móvil`**

  Build a full-screen order-review state with existing products, static quantity/remove controls and a bottom WhatsApp-consultation CTA.

### Task 4: Review, record and save

**Files:**
- Modify: active Pen document.
- Modify: this plan's task checkboxes/progress ledger.

**Interfaces:**
- Consumes: the nine V1 and nine V2 frames.
- Produces: a saved, visually verified 18-frame Pen document.

- [ ] **Step 1: Verify preservation and V2 inventory**

  Capture the canvas and confirm the nine V1 IDs, positions and sizes are unchanged; confirm exactly nine new V2 frames with no overlap.

- [ ] **Step 2: Review V2 structure, copy and bounds**

  Capture each V2 frame. Verify the new hierarchy is visibly distinct, the same journey/data are preserved, mobile content fits, and no frame clips its content.

- [ ] **Step 3: Save the document**

  Remove placeholder flags from completed frames, save the active Pen document and record visual verification in a progress ledger.
