# Meadowloom — Phased Implementation Roadmap

## Phase 0 — Product Definition & Architecture (**Complete**)
- Deliverable: Product vision, market positioning, ethical monetization model, domain separation (Definitions / Configurations / Runtime Instances).
- Docs: `GAME_DESIGN.md`, `PRODUCT_STRATEGY.md`, `ARCHITECTURE.md`.

## Phase 1 — Art Direction & Technical Validation (**Complete**)
- Deliverable: 5 art direction proposals + finalized *Sunlit Storybook Gouache* spec, 10-criteria Phaser 3 vs Custom Canvas 2D comparison (`TECHNICAL_DECISIONS.md`), 6-family Nine-Slice UI specification (`ASSET_PRODUCTION_GUIDE.md`), and Batches 00–26 Google Flow Prompt Catalog (`FLOW_PROMPT_CATALOG.md`).

## Phase 2 — Core Playable Vertical Slice (**Complete**)
- Deliverable: Playable Willow Cottage with 2 cutaway rooms, 3 layered characters, 15 interactive furniture/props, 18 capability verbs, drag-and-drop Room Editor with Undo/Redo, Character Studio & Wardrobe, Relationships & Autonomous Routines with fallbacks, Multi-World IndexedDB persistence, Developer Content Workbench, and `node:test` domain suite.
- Acceptance Criteria: All unit tests pass, TypeScript & Vite build clean, zero console errors, all player & developer journeys verified in headless Chromium.

## Phase 3 — Deepen Player Creation & Staging Tools (**Next**)
- Deliverable: Scene Presets (save/recall character poses & room staging), multi-room location builder (add/rename/delete custom rooms inside a location), object grouping, and PNG photo postcard capture.
- Dependencies: Phase 2 stable persistence schema (bump to `schemaVersion: 2` with lossless v1→v2 migration).

## Phase 4 — Google Flow Art Production & PNG Asset Integration
- Deliverable: Generate & inspect Batch 01 Master References in Google Flow, run normalization script, integrate Batches 02–05 & 10–12 + Batch 21 Nine-Slice PNGs into `/public/assets/`, add async `ImageBitmap` asset loader over procedural fallbacks.
- Risks: Visual drift across batches — mitigated via Master References + Workbench visual audit.

## Phase 5 — World Expansion (Neighborhoods, Shops & Pets)
- Deliverable: Village location selector (Cafe, Bakery, Bookshop, Park), Batch 14–16 content (establishments, consumables, interactive pets with pet-care capabilities), and Seasonal Pack 1.

## Phase 6 — Distribution & Creator Packages
- Deliverable: Desktop packaging (Electron/Tauri evaluation), responsive touch polish for tablets, local `.meadowpack` ZIP content package importer, and safety/privacy audit prior to any optional community sharing.
