# Meadowloom — Game Design Document

## 1. Core Creative Loop

**Create characters → design & decorate rooms → interact with objects → weave relationships → direct routines & stories → modify everything → repeat.**

Meadowloom is an open-ended, zero-punishment 2D cozy life sandbox. There are no win/loss conditions, survival timers, or mandatory progression gates.

## 2. Experience Pillars

1. **Tactile Dollhouse Play**: Cutaway side-view rooms where every object is an independent entity that responds meaningfully to characters.
2. **Expressive Modular Characters**: Layered silhouettes, natural blinking, expressive mouths, held props, and spontaneous greetings between linked characters.
3. **Cozy Direct Control + Optional Autonomy**: Players can walk characters anywhere and trigger interactions directly, or turn on daily routines so residents live out their day while recovering gracefully if furniture is moved or deleted.
4. **Everything Important Is Editable**: Wallpapers, floors, furniture variants, character outfits, relationships, and schedules can be changed at any moment without restarting.

## 3. Current Implementation Status vs. Planned Expansion

| Feature | Status | Notes |
| --- | --- | --- |
| Cutaway rooms & room switching | Implemented | 2 rooms in Willow Cottage (`Sunlit Living Studio`, `Bramble Kitchenette`) |
| 12-layer character creator & wardrobe | Implemented | 3 bodies, 6 hairstyles, 17 wearables, 4 presets + custom saved looks |
| Capability-driven object interactions | Implemented | 15 objects, 18 capability verbs |
| Drag-and-drop room editor + Undo/Redo | Implemented | Floor/wall clamping, variants, flip, lock, depth nudge |
| Relationships & autonomous routines | Implemented | Bidirectional links + time-of-day scheduler with fallback rules |
| Multi-world IndexedDB persistence | Implemented | Create, duplicate, switch, reset, JSON import/export |
| Multi-location world map & businesses | Planned (Phase 5) | Cafes, bakeries, bookshops, parks |
| Pets & animated companions | Planned (Phase 4–5) | Cats, dogs, rabbits with dedicated interactions |
| Scene presets & story snapshots | Planned (Phase 3) | Save/restore character staging setups |
