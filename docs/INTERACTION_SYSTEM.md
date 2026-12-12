# Meadowloom — Capability & Interaction System

## 1. Reusable Interaction Vocabulary

Objects never hardcode one-off interaction scripts. Instead, each `ObjectDef` declares a list of reusable `CapabilityId`s (`src/domain/definitions.ts`), and `INTERACTION_DEFS` defines how every capability executes:

- **Posture & Rest**: `sit`, `stand`, `sleep`, `rest`
- **Household & Appliances**: `toggle_light`, `open_close`, `open_curtain`, `open_wardrobe`, `surface_place`
- **Cozy Activities & Consumables**: `read`, `make_tea`, `take_snack`, `drink`, `water_plant`, `admire`
- **Props & Social**: `pick_up`, `put_down`, `wave_chat`

## 2. Dynamic Capability Discovery

When a player clicks any object in Play mode, `discoverObjectActions(obj, character)` (`src/domain/validation.ts`) inspects:
1. All capabilities declared on the object's `ObjectDef`.
2. Dynamic context labels (e.g., `"Turn Lamp Off"` vs `"Turn Lamp On"`, `"Open Door"` vs `"Close Door"`).
3. Preconditions such as `requiresUnoccupied` and `maxOccupants` (e.g., a 2-seat sofa allows two characters to share a seat; a 1-seat wingback armchair reports `"Already occupied"` when taken).

## 3. Execution & State Mutations (`src/domain/simulation.ts`)

1. `commandCharacterInteract()` releases any prior seat occupancy, computes the object's live interaction anchor (`interactionOffsetX/Y`, honoring `flipped` and Workbench `anchorOverrides`), and walks the character there.
2. On arrival, `executeArrivedInteraction()` re-checks occupancy, applies `targetPose` / `targetExpression`, updates object runtime state (`isLit`, `isOpen`, `isWatered`, `curtainOpen`, `occupantIds`), emits pooled particles, and spawns an expressive thought bubble.
3. Special capability `open_wardrobe` opens the Maple Wardrobe doors and launches the **Character Studio → Wardrobe** tab directly!

## 4. Graceful Fallback Guarantees

- If a target object is deleted or moved while a character is walking toward it, the character recovers cleanly to `idle` with a playful `"Hmm, it moved!"` note instead of freezing.
- Autonomous routines (`resolveRoutineStep()`) try: preferred tag match → any room object with the capability → fallback cozy capability (`admire`/`sit`) → peaceful `idle`.
