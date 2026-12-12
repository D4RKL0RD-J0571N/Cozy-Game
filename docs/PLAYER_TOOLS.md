# Meadowloom — Player-Facing Creation Tools

All player tools are built with React 19 + Nine-Slice UI framing (`src/components/NineSlicePanel.tsx`) and operate strictly on domain state without exposing technical editor jargon.

## 1. Character Studio & Wardrobe (`src/components/CharacterStudioModal.tsx`)
- **Roster Management**: Create new characters, duplicate existing residents, switch active resident, or delete (always keeping at least 1 resident).
- **Identity & Body**: Name, personality story note, expression mood, 3 body silhouettes, 8 skin tones.
- **Face & Hair**: 3 head shapes, 4 eye shapes, 6 eye colors, 5 mouth styles, 6 hairstyles (front/rear layered), 9 hair colors.
- **Wardrobe & Outfits**: Browse Tops, Bottoms, Shoes, and Accessories; recolor any slot with 10 Meadowloom fabric swatches; apply 4 curated outfit presets or save custom looks per character. Also opens directly when a character interacts with the Maple Wardrobe in-world.

## 2. Room Editor / Decorate Mode (`src/components/DecoratePanel.tsx`)
- **Direct Manipulation**: Click and drag any unlocked object smoothly across its valid floor or wall plane.
- **Selected Object Bar**: Material/color variant swatches, Horizontal Flip, Duplicate, Lock/Unlock, Depth Nudge, and Delete.
- **Catalogue & Surfaces**: Searchable furniture/prop catalog filtered by 9 categories, plus Wall Finishes (5) and Floor Materials (4).
- **Undo / Redo**: Full room object snapshot stack (`Ctrl/Cmd+Z` / toolbar buttons).

## 3. Stories Studio (`src/components/StoryStudioModal.tsx`)
- **Relationships**: Create/remove editable bidirectional links (`Roommates`, `Best Friends`, `Family`, `Partners`, `Colleagues`, `Neighbors`, or custom labels) with optional story notes—no gamified affection bars. Linked idle characters wave and greet each other spontaneously when standing near each other.
- **Daily Routines**: Toggle autonomous behavior per character, add/remove time-block schedule steps, and view live routine fallback status.

## 4. Worlds & Save Slots (`src/components/WorldsModal.tsx`)
- Create multiple independent worlds, switch active world, duplicate, reset to Willow Cottage defaults, delete, and export/import validated JSON backups.
