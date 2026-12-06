# Vainilla Drinks Carta Mockup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a standalone editable Pen frame for the Vainilla Drinks menu, inspired by `imagen.jpeg` and styled consistently with the existing home mockup.

**Architecture:** Keep the existing home frame unchanged and add one top-level desktop frame in the same Pen document. Use a three-column, photo-led grid, the existing cream/navy/pastel visual system, six of the existing eight products on page one, and static category/search/pagination controls.

**Tech Stack:** pen.dev canvas, Pencil MCP tools, existing Pen design and local JPG references.

**Spec:** `docs/superpowers/specs/2026-11-21-vainilla-drinks-carta-design.md`

## Global Constraints

- Add a frame named `Vainilla Drinks · Carta` in the active Pen document.
- Do not modify the existing home frame.
- Use three columns and the current Vainilla color palette and card language.
- Reuse the existing eight products; show six cards on the first page, with two pages total.
- Keep filters, search, and pagination static; images are temporary.
- Do not add mobile layouts or new product content.

## Review Focus

- **Canvas integrity:** existing home frame remains unchanged, and only one new top-level frame is added.
- **Visual consistency:** cream background, navy type, pastel cards and rounded controls match the home frame.
- **Reference likeness:** three-column photo-led grid echoes `imagen.jpeg` without copying its dark theme.
- **Pagination coherence:** six cards appear on page one and page two is represented for the remaining two products.
- **Layout quality:** filters, cards and pagination stay aligned and inside the new frame.

---

### Task 1: Create and verify the dedicated menu frame

**Files:**
- Modify: active Pen document `file:///C:/Users/adaco/.pencil/documents/54b0d33b-083d-4214-bf17-a607e6fe1728/untitled.pen`
- Reference: `inspiracion-diseño/imagen.jpeg`
- Style/content reference: existing `Vainilla Drinks · Inicio y carta` frame

**Interfaces:**
- Consumes: approved carta design spec and current home mockup.
- Produces: one standalone, editable `Vainilla Drinks · Carta` frame.

- [x] **Step 1: Recheck the source and active canvas**

  Confirm the current document and locate the existing home frame. Leave its tree unchanged. Use the reference image to guide the catalog density and the existing home frame to guide colors, type, controls, and product content.

- [x] **Step 2: Add the new page frame and header**

  Use `FindEmptySpace` to place a new 1440×1660 top-level frame beside the home frame. Set `clip: true`, `layout: "none"`, and `placeholder: true`. Copy the existing `Header` frame into it at (0, 0) so logo, navigation, and CTA remain consistent.

- [x] **Step 3: Build the menu heading, search, and filters**

  Add the carta title and short intro, a search field, and the existing category filters (`Todos`, `De autor`, `Clásicos`, `Frozen`, `Sin alcohol`). Match the spacing and styles of the home mockup.

- [x] **Step 4: Build the first-page three-column grid**

  Reuse the first six existing product names, categories, descriptions and prices. Create two complete rows of three photo-led pastel cards with editable text and temporary image crops.

- [x] **Step 5: Add pagination, inspect and save**

  Add a static two-page control with page 1 selected and a next action. Capture the new frame, inspect bounds/clipping and visual hierarchy, correct any issues, remove the placeholder flag, and save the Pen document.
