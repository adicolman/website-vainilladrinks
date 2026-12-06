# Vainilla Drinks Pen Recreation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recreate the supplied Vainilla Drinks home-and-menu reference as one editable Pen mockup.

**Architecture:** Build a single top-level frame in the active Pen document at the reference image's 1440×2987 dimensions and section order. Use editable text and interface layers; use image crops from the supplied reference for photographic areas where needed. Compare the rendered frame to the reference and save the Pen document.

**Tech Stack:** pen.dev canvas, Pencil MCP tools, local JPG reference.

**Spec:** `docs/superpowers/specs/2026-11-21-vainilla-drinks-recreation-design.md`

## Global Constraints

- The supplied JPG is the source of truth; do not change or invent content.
- Recreate one long desktop frame only; do not add mobile layouts or extra screens.
- Do not use the full screenshot as the only mockup content.
- Do not modify or remove other Pen documents.
- Treat drink imagery as temporary mockup material; image replacement/cleanup is deferred.

## Review Focus

- **Section order and overall proportion:** compare the frame against the source screenshot.
- **Text fidelity:** verify labels, headings, product names, and prices against the screenshot.
- **Photo crops and color blocks:** make sure crop boundaries and backgrounds preserve the source composition.
- **Clipping and alignment:** inspect a full-frame screenshot for overflow, overlaps, and spacing drift.
- **Editability:** confirm text and structural UI are separate editable Pen nodes rather than a flattened screenshot.

---

### Task 1: Recreate and verify the reference frame

**Files:**
- Modify: active Pen document `file:///C:/Users/adaco/.pencil/documents/54b0d33b-083d-4214-bf17-a607e6fe1728/untitled.pen`
- Reference: `inspiracion-diseño/Vainilla Drinks · Inicio y carta.jpg`

**Interfaces:**
- Consumes: approved design spec and supplied JPG.
- Produces: one complete, editable top-level frame in the active Pen document.

- [x] **Step 1: Recheck the active Pen document and source dimensions**

  Confirm the document is still the intended canvas and inspect its current nodes before editing. Use the image dimensions/aspect ratio as the frame reference; preserve any user changes if the canvas is no longer empty.

- [x] **Step 2: Create the top-level frame and header/hero**

  Create a placeholder root frame with the source aspect ratio. Recreate the header, brand area, hero copy, CTA, drink photo, and floating badge. Verify the section against the reference before moving on; keep the placeholder flag until the entire frame is complete.

- [x] **Step 3: Add the ticker and eight-card menu**

  Recreate the blue ticker, menu heading and intro, category controls, search/order row, eight product cards, and pagination. Preserve the exact visible copy, card order, colors, and spacing. Verify the full menu section against the source.

- [x] **Step 4: Add the promotional block and footer**

  Recreate the dark-blue promotional section, drink photo, footer branding, links, and legal line. Verify section boundaries and overall page proportions.

- [x] **Step 5: Inspect, correct, and save**

  Capture the complete frame, compare it with the JPG, and fix visible differences in alignment, clipping, text, or crops in place. Confirm structural and text layers are editable, remove the placeholder flag, then save the active Pen document.
