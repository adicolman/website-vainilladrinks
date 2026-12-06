# Vainilla Drinks Full Experience Revision Implementation Plan

> **V1 archivada para comparación:** este plan registra la primera revisión visual y sus nueve frames completados, que no se reemplazan. Para implementar la nueva estructura en paralelo, seguir `docs/superpowers/plans/2026-11-22-catalogo-tragos-v2-nueva-estructura.md`.
> La implementación V2 agrega nueve frames nuevos desde cero; no modifica los frames listados en este plan.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Complete the Vainilla Drinks Pen mockup in the newly approved visual style while preserving its existing desktop home and catalog frames.

**Architecture:** Keep the current `Vainilla Drinks · Inicio y carta` and `Vainilla Drinks · Carta` frames unchanged. Add desktop detail, cart and empty-filter states plus mobile home, catalog, detail and cart frames as independent top-level nodes; update the older spec/plan with links to this superseding visual direction.

**Tech Stack:** pen.dev canvas, Pencil MCP tools, existing active Pen document and local assets.

**Spec:** `docs/superpowers/specs/2026-11-21-catalogo-tragos-estetica-vainilla-design.md`

## Global Constraints

- Preserve the two existing desktop frames and their content.
- Keep the cream background, navy type, Montserrat typography and pastel cards used by the current Vainilla frames.
- Reuse existing products, descriptions, categories and illustrative prices only.
- Treat all drink photography as temporary placeholders.
- Keep filters, search, quantity controls and pagination static.
- Do not add payments, personal-data fields, real WhatsApp numbers or new product details.
- Do not implement website code or backend behavior.

## Review Focus

- **Existing work:** the two current desktop frames remain present, unmoved and visually unchanged.
- **Frame inventory:** all seven planned states are added as independent top-level frames.
- **Style consistency:** new desktop/mobile screens use the current Vainilla palette, type, logo and control language.
- **Flow fidelity:** detail, cart, empty state and WhatsApp wording preserve the original requirements without checkout behavior.
- **Mobile usability:** content fits the phone frames; primary controls remain visible and comfortably sized.
- **Bounds and clipping:** all frames and nested content are visible in fresh Pen screenshots.

---

### Task 1: Record the superseding visual direction

**Files:**
- Modify: `docs/superpowers/specs/2026-11-21-catalogo-tragos-design.md`
- Modify: `docs/superpowers/plans/2026-11-21-tragos-pen-maquette.md`

**Interfaces:**
- Consumes: approved revised design spec.
- Produces: visible links from the original spec/plan to this revision, while preserving completed historical steps and original functional constraints.

- [x] **Step 1: Add a visual-revision note to the original spec**

  State that the cream/navy/pastel direction in the revised spec supersedes the old dark visual direction; retain the original flow, content and checkout/privacy constraints.

- [x] **Step 2: Add a revision note to the original implementation plan**

  Link this plan and the current active Pen document. Identify the existing home/catalog frames as preserved anchors and the seven new states as this revision's deliverable; do not reset or rewrite the old completed checklist.

### Task 2: Add desktop detail, cart and empty states

**Files:**
- Modify: active Pen document `file:///C:/Users/adaco/.pencil/documents/54b0d33b-083d-4214-bf17-a607e6fe1728/untitled.pen`

**Interfaces:**
- Consumes: current desktop catalog frame and approved visual system.
- Produces: three independent desktop frames sized 1440×1660.

- [x] **Step 1: Create the desktop detail state**

  Copy the existing catalog into a new top-level frame; add a centered detail dialog for `Vainilla Berry`, a scrim, static quantity control, close affordance and “Agregar al pedido” CTA.

- [x] **Step 2: Create the desktop cart state**

  Copy the catalog into a new top-level frame; add a right-side cart drawer with existing products, sample quantities, adjust/remove controls and a “Consultar por WhatsApp” CTA. Do not add checkout or personal-data fields.

- [x] **Step 3: Create the desktop empty-filter state**

  Add a catalog frame with a selected filter, clear empty-state message and “Limpiar filtros” action. Keep search/filter controls styled like the current catalog.

### Task 3: Add mobile home, catalog and order states

**Files:**
- Modify: active Pen document from Task 2.

**Interfaces:**
- Consumes: preserved desktop frames, revised visual system and existing content.
- Produces: four independent mobile frames at 390 px wide.

- [x] **Step 1: Create the mobile home and catalog**

  Reflow the home content into a 390×2300 frame. Create a separate 390×1400 catalog frame with compact header, search, wrapped filters, two-column product cards and pagination.

- [x] **Step 2: Create mobile detail and cart states**

  Create 390×844 detail and cart frames using bottom-sheet layouts. Keep product copy, quantity actions and the main CTA visible without overflow.

### Task 4: Review, update status and save

**Files:**
- Modify: active Pen document.
- Modify: `docs/superpowers/plans/2026-11-21-catalogo-tragos-estetica-vainilla.md` task checkboxes/progress notes.

**Interfaces:**
- Consumes: all nine desktop/mobile frames.
- Produces: saved Pen document and a recorded visual verification result.

- [x] **Step 1: Verify the frame inventory and existing pages**

  Capture the existing home/catalog and all seven new frames. Confirm the two existing frames remain at their original IDs, dimensions and positions.

- [x] **Step 2: Inspect content, usability and bounds**

  Compare new screens with the approved design spec; check copy, color contrast, control hierarchy, phone-frame fit and clipping. Fix issues directly in the existing nodes.

- [x] **Step 3: Save the Pen document**

  Remove placeholder flags from completed frames, save the active document and record screenshot/bounds verification in a progress ledger.
