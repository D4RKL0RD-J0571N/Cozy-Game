# Meadowloom — Asset Catalog & Inventory

This inventory mirrors `src/domain/assetRegistry.ts`. All Vertical Slice assets currently render via our high-craft procedural Storybook Gouache renderer (`procedural_ready`) and are wired by stable `assetId` so normalized Google Flow PNGs drop in seamlessly.

## Summary Counts (Current Build)

- **Character Body Bases (Batch 02)**: 3 (`body_standard`, `body_tall`, `body_cozy`) — `procedural_ready`
- **Hairstyles Front + Rear (Batch 04)**: 11 layer records (6 distinct hairstyles) — `procedural_ready`
- **Everyday Clothing & Accessories (Batches 05 & 07)**: 17 items (6 tops, 4 bottoms, 3 shoes, 4 accessories) — `procedural_ready`
- **Furniture & Interactive Props (Batches 09–12, 17–18)**: 15 objects with 2–4 material variants each — `procedural_ready`
- **Nine-Slice UI Families (Batch 21)**: 6 complete visual families — `procedural_ready`
- **Planned Expansion Entries (Batches 16 & 24)**: 2 explicit placeholder records (`asset_pet_cat_tabby`, `asset_fx_confetti_burst`) — `flow_planned` (audited as unused until Phase 4)

## Auditing References

Open **Developer Workbench → Assets & 9-Slice** or run `npx tsx --test src/domain/domain.test.ts` to execute `auditAssetRegistry()`, which automatically flags:
1. Any definition referencing a missing `assetId`.
2. Any registered asset currently unused by definitions.
