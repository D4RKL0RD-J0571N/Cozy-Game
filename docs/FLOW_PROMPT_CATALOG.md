# Meadowloom — Google Flow / Nano Banana 3 Prompt Catalog (Batches 00–26)

Every prompt below is ready to paste directly into **Google Flow (Nano Banana 3)**. Always attach the locked **Batch 01 Master Style References** when generating Batches 02–26 so Flow never drifts in line weight, palette, or perspective.

---

## Global Style Preamble (Referenced in All Batches 01–26)
> **Meadowloom House Style**: Original 2D hand-painted storybook gouache illustration with unified warm cocoa ink outlines (`#3B2B23`, consistent 2.5px exterior line, 1.5px interior detail), matte cotton-paper finish, soft top-left morning lighting (`-35°`), flat cutaway side-elevation perspective with zero vanishing-point distortion. Warm sunlit palette: parchment `#FAF6EE`, meadow sage `#6C8B67`, clay terracotta `#C86D51`, warm honey `#D99B43`, walnut `#6B4E3D`, cornflower `#557699`. Absolutely no pixel art, no 3D rendering, no glossy gradients, no photorealism, no text, no watermarks, no UI overlays.

---

## Batch 00 — Art Direction Exploration
- **Batch ID**: `BATCH_00_EXPLORATION` · **Priority**: P0 · **Outputs**: 8 standalone images per direction (test character, room, chair, plant, sweater, tea plate, UI panel, 4-icon strip).
- **Ready-to-Paste Prompt (Direction A — Sunlit Storybook Gouache)**:
```
Generate 8 distinct, separate standalone 2D game art exploration images (1 subject per image, never merged into a collage, up to 2K resolution) in an original Sunlit Storybook Gouache & Warm Cocoa Ink style: hand-painted matte gouache fills, consistent warm cocoa brown ink outlines (#3B2B23), soft top-left daylight, flat cutaway side-view perspective, no 3D, no pixel art, no text, no labels.
1. Cozy storybook young adult character standing front-facing in neutral pose, 1:3.5 head-to-body ratio, knit terracotta cardigan, solid pure white background.
2. Cutaway cozy sunlit living room interior shell (wainscoted parchment wall, warm oak floor, arched garden window, empty of furniture) flat side elevation.
3. Plush sage linen two-seater cottage sofa with two quilted pillows, front side-elevation, isolated on solid pure white background, no cast background shadow.
4. Potted monstera plant in terracotta clay pot, front view, isolated on solid pure white background.
5. Folded/standalone sage botanist apron top garment aligned to front-facing torso silhouette, isolated on solid pure white background.
6. Ceramic teapot and plate of warm scones, front elevation, isolated on solid pure white background.
7. Blank nine-slice storybook parchment UI dialog frame with walnut border and small terracotta corner dots, empty flat cream center, isolated on solid pure white background.
8. Minimal warm wooden button frame with rounded corners, completely blank center with no text or symbols, isolated on solid pure white background.
```
- **Quality Checklist**: Cohesive cocoa ink weight across all 8 items · No text or captions · Flat cutaway perspective · Clean white matte background for alpha keying.

---

## Batch 01 — Master Style References
- **Batch ID**: `BATCH_01_MASTER_REFS` · **Priority**: P0 · **Dependencies**: Batch 00 approval · **Outputs**: 12 standalone master reference sheets/images.
- **Ready-to-Paste Prompt**:
```
Generate 12 distinct, separate standalone 2K master reference images establishing the permanent visual bible for the 2D cozy life sandbox "Meadowloom". Follow the exact Sunlit Storybook Gouache style: matte hand-painted gouache, uniform warm cocoa ink outlines (#3B2B23), soft top-left morning light, flat cutaway side-elevation perspective, zero 3D, zero glossy gradients, zero text or labels. Each image must contain only its single subject on a clean uniform pure white background (except Image 7 room interior).
1. master_char_front_01: Neutral cozy character front view, arms slightly away from sides for modular clothing alignment.
2. master_char_side_01: Same character side profile view, matching exact height and cocoa ink weight.
3. master_char_back_01: Same character back view, matching exact proportions.
4. master_char_expressions_01: Same character head in happy smiling expression.
5. master_char_expressions_02: Same character head in calm sleepy expression.
6. master_char_expressions_03: Same character head in excited joyful expression.
7. master_room_cutaway_01: Sunlit cutaway living room shell (16:9), cream wainscoting, warm oak plank floor, soft morning window light, no furniture.
8. master_furniture_sofa_01: Sage linen 2-seat cottage sofa, front cutaway view.
9. master_prop_tea_01: Hand-thrown terracotta ceramic teacup on cream saucer.
10. master_clothing_sweater_01: Terracotta knit cardigan garment shaped exactly for master_char_front_01.
11. master_ui_panel_01: Blank warm illustrated parchment nine-slice panel with walnut ink border.
12. master_ui_button_01: Blank handcrafted warm clay wooden button with clean stretchable center.
```

---

## Batch 02 — Character Body Bases
- **Batch ID**: `BATCH_02_BODIES` · **Priority**: P1 · **Dependencies**: Batch 01 · **Outputs**: 9 images (3 silhouettes × front/side/back).
- **Manifest**: `body_standard_front_01.png`, `body_tall_front_01.png`, `body_cozy_front_01.png` (+ side/back variants), `512×768`, transparent PNG post-keying.
- **Ready-to-Paste Prompt**:
```
Using the attached Batch 01 master_char references for exact Meadowloom Sunlit Storybook Gouache style, warm cocoa ink (#3B2B23), and flat front/side elevation, generate 9 distinct standalone images (1 body base per image, solid pure white background, no hair, no clothing beyond simple neutral cream under-tunic, no text, 1024x1536 portrait):
1-3. Classic Storybook body silhouette (1:3.5 head-to-body ratio): front neutral pose, side view, back view.
4-6. Tall Willow body silhouette (1.12x height, slender shoulders): front neutral pose, side view, back view.
7-9. Compact Sprout body silhouette (0.86x height, rounded cozy cheeks): front neutral pose, side view, back view.
Keep feet centered horizontally on a shared invisible ground line with generous margins so modular clothing layers align identically.
```

---

## Batch 03 — Faces and Expressions
- **Batch ID**: `BATCH_03_FACES` · **Priority**: P1 · **Dependencies**: Batch 02 · **Outputs**: 16 standalone facial feature layers (`512×512`, white matte).
- **Ready-to-Paste Prompt**:
```
Matching the attached Batch 01 Meadowloom Storybook Gouache style and master head proportions, generate 16 distinct standalone isolated facial feature assets on solid pure white backgrounds (no head outline, no skin circle, no text, centered to head anchor):
1-5. Eye pairs: round glossy cocoa eyes with tiny cream catchlight, gentle almond eyes, joyful curved happy arcs, calm half-lidded sleepy eyes, wide curious bright eyes.
6-9. Eyebrow pairs in warm neutral ink: soft rounded, gently arched, thick expressive, calm straight.
10-14. Mouth shapes: warm gentle smile, cheerful open grin, playful cat-like smile, serene calm line, surprised joyful 'o'.
15-16. Cheek blush overlays: soft rosy oval blush pair, subtle freckled warm blush pair.
```

---

## Batch 04 — Hairstyles (Front & Rear Layers)
- **Batch ID**: `BATCH_04_HAIR` · **Priority**: P1 · **Dependencies**: Batch 02 · **Outputs**: 12 standalone images (6 styles split into front bangs/crown + rear volume layers).
- **Manifest**: `hair_bob_soft_front_01.png`, `hair_bob_soft_rear_01.png`, `hair_long_wavy_front_01.png`, `hair_long_wavy_rear_01.png`, `hair_curly_puff_front_01.png`, `hair_curly_puff_rear_01.png`, `hair_short_crop_front_01.png`, `hair_twin_buns_front_01.png`, `hair_twin_buns_rear_01.png`, `hair_braid_side_front_01.png`, `hair_braid_side_rear_01.png`, `hair_ponytail_rear_01.png`.
- **Ready-to-Paste Prompt**:
```
Matching the attached Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23, matte gouache, neutral mid-tone chestnut base for clean runtime tinting), generate 12 distinct standalone hair layer assets aligned to the master head oval, isolated on pure white background with NO face, NO head, and NO text:
1-2. Warm Bob: front swept bangs layer; rear chin-length bob volume layer.
3-4. Meadow Waves: front parted bangs layer; rear shoulder-length wavy hair layer.
5-6. Cloud Curls: front curly fringe puffs; rear fluffy curly halo layer.
7. Tousled Short Crop: front textured short hair cap.
8-9. Acorn Twin Buns: front bangs layer; rear twin top buns layer.
10-11. Side Braid: front gentle bangs; rear woven side braid resting over shoulder.
12. High Meadow Ponytail: rear flowing ponytail layer.
```

---

## Batch 05 — Clothing: Everyday Wardrobe
- **Batch ID**: `BATCH_05_CLOTHING_EVERYDAY` · **Priority**: P1 · **Dependencies**: Batch 02 · **Outputs**: 16 standalone front-facing garments fitted strictly to `body_standard_front_01.png` (`512×512`).
- **Ready-to-Paste Prompt**:
```
Using the attached Batch 01 style reference and Batch 02 body_standard_front_01 silhouette for exact shoulder/waist alignment, generate 16 distinct standalone clothing item images on solid pure white backgrounds (NO character body, NO mannequin, NO hanger, NO text, warm cocoa ink #3B2B23, matte storybook gouache):
1. Terracotta knit button cardigan. 2. Cream linen peasant tunic. 3. Meadow sage studio apron top. 4. Cornflower & cream Breton striped tee. 5. Warm honey cottage hoodie. 6. Pine teal botanist vest over cream shirt. 7. Walnut corduroy wide-leg trousers. 8. Mulberry pleated midi skirt. 9. Rolled-cuff dark denim jeans. 10. Honey linen summer shorts. 11. Warm oak knee-high knit socks pair. 12. Chestnut leather Mary Jane flats pair. 13. Cream canvas sneakers pair. 14. Terracotta felt house slippers pair. 15. Cozy oatmeal cardigan shawl. 16. Soft sage bib overalls.
```

---

## Batch 06 — Clothing: Specialized & Seasonal Collections
- **Batch ID**: `BATCH_06_CLOTHING_SPECIAL` · **Priority**: P2 · **Outputs**: 12 standalone garments fitted to `body_standard_front_01.png`.
- **Ready-to-Paste Prompt**:
```
Using the attached Batch 01 Meadowloom Storybook Gouache style and Batch 02 body_standard silhouette, generate 12 distinct standalone specialized outfits on solid pure white backgrounds (no body, no text):
1. Yellow rain slicker coat. 2. Plaid wool winter duffle coat. 3. Starry cream cotton pajama top. 4. Striped pajama pants. 5. Baker's flour-dusted linen apron & kerchief. 6. Cozy knit athletic track jacket. 7. Formal forest-green velvet blazer. 8. Storybook party tulle dress in rose clay. 9. Quilted garden vest with seed pockets. 10. Sunlit summer straw sundress. 11. Playful woodland cape with leaf clasp. 12. Cozy knitted winter boots pair.
```

---

## Batch 07 — Accessories
- **Batch ID**: `BATCH_07_ACCESSORIES` · **Priority**: P1 · **Outputs**: 12 standalone wearable accessories (`512×512`, white matte).
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23, matte finish), generate 12 distinct standalone character accessories centered for attachment on solid pure white backgrounds (no character, no text):
1. Round antique brass spectacles. 2. Mulberry wool artist beret. 3. Warm honey knitted neck scarf. 4. Rose clay linen hair bow. 5. Woven straw sun hat with sage ribbon. 6. Canvas crossbody messenger satchel. 7. Cozy mustard knit beanie. 8. Wooden bead headphones. 9. Leather garden backpack. 10. Tiny pressed-flower hair clips pair. 11. Vintage wristwatch. 12. Soft checkered silk bandana.
```

---

## Batch 08 — Character Animations (Key Pose Frames)
- **Batch ID**: `BATCH_08_ANIMATIONS` · **Priority**: P2 · **Dependencies**: Batch 02 · **Outputs**: 12 standalone full-body reference pose frames for hybrid skeletal/frame animation verification.
- **Ready-to-Paste Prompt**:
```
Using Batch 01 master_char_front_01 in exact Meadowloom Storybook Gouache style, generate 12 distinct standalone full-body key pose images (1 pose per image, consistent character height and ground baseline, pure white background, no text):
1. Walk stride left foot forward. 2. Walk passing pose. 3. Walk stride right foot forward. 4. Cozy seated pose (legs bent gently forward). 5. Peaceful sleeping reclined pose. 6. Holding an open book while reading. 7. Sipping from a ceramic mug. 8. Friendly raised-hand wave. 9. Laughing with clasped hands. 10. Surprised joyful reaction. 11. Leaning forward watering a plant. 12. Carrying a small tray with both hands.
```

---

## Batch 09 — Character Held Objects
- **Batch ID**: `BATCH_09_HELD_PROPS` · **Priority**: P1 · **Outputs**: 12 standalone hand-sized props (`256×256`, white matte).
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23), generate 12 distinct standalone small handheld objects on pure white backgrounds (1 item per image, crisp silhouette readable at 40px scale, no hands, no text):
1. Terracotta chamomile teacup on saucer. 2. Clothbound bluebell storybook (closed). 3. Open illustrated picture book. 4. Warm chocolate-chip biscuit. 5. Sage enameled watering can. 6. Wooden paintbrush & palette. 7. Paper bakery bag with baguette. 8. Woven picnic basket. 9. Vintage brass hand bell. 10. Cozy knit plush bunny toy. 11. Retro pastel flip phone. 12. Ceramic jam jar with gingham lid.
```

---

## Batch 10 — Furniture: Living Spaces
- **Batch ID**: `BATCH_10_FURN_LIVING` · **Priority**: P1 · **Outputs**: 14 standalone cutaway side-elevation furniture items (`512–1024px`, pure white matte, zero background shadow).
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23, matte gouache, flat cutaway side-elevation, soft top-left daylight), generate 14 distinct standalone living room furniture pieces on pure white backgrounds (1 item per image, no room background, no cast background shadow, no text):
1. Plump meadow-sage linen 2-seat cottage sofa with quilted pillows. 2. Mustard honey wingback reading armchair with knitted throw. 3. Round honey-oak coffee table with woven runner. 4. Tall walnut storybook bookshelf filled with clothbound books & pottery. 5. Brass-stem pleated parchment floor lamp (off state). 6. Same pleated floor lamp (lit warm glow state). 7. Hand-loomed harvest braided oval floor rug (cutaway flat floor perspective). 8. Low wooden record player credenza. 9. Cozy ceramic fireplace stove. 10. Footstool pouf in dusty plum. 11. Side end-table with brass drawer pull. 12. Wooden rocking chair. 13. Hanging macrame wall shelf. 14. Woven wicker basket filled with rolled blankets.
```

---

## Batch 11 — Furniture: Bedrooms
- **Batch ID**: `BATCH_11_FURN_BEDROOM` · **Priority**: P1 · **Outputs**: 10 standalone bedroom furniture items (flat cutaway side-elevation, pure white matte).
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23, flat cutaway side-elevation), generate 10 distinct standalone bedroom furniture assets on pure white backgrounds (1 item per image, no text):
1. Quilted patchwork window daybed with plump cream pillow. 2. Wooden double cottage bed with sage linen duvet. 3. Cozy wooden bunk bed with ladder. 4. Warm maple double-door wardrobe (closed). 5. Same maple wardrobe (doors open showing hanging coats). 6. Oak nightstand with brass handle. 7. Writing desk with stationery cubbies. 8. Carved oval standing dressing mirror. 9. Small ceramic mushroom bedside lamp. 10. Painted cream chest of drawers.
```

---

## Batch 12 — Furniture: Kitchens
- **Batch ID**: `BATCH_12_FURN_KITCHEN` · **Priority**: P1 · **Outputs**: 12 standalone kitchen furniture & appliance items.
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23, flat cutaway side-elevation), generate 12 distinct standalone kitchen assets on pure white backgrounds (1 item per image, no text):
1. Rounded vintage buttercream refrigerator (closed). 2. Same buttercream refrigerator (door open showing fruit, jam jars, milk). 3. Rolling oak kettle & tea trolley with enameled pot & scones. 4. Farmhouse apron-front ceramic kitchen sink cabinet. 5. Mint enamel cottage stove & oven. 6. Butcher-block counter island. 7. Round wooden dining table. 8. Spindle-back wooden kitchen chair. 9. Wall-mounted spice & dish rack. 10. Retro cream breadbox & toaster set. 11. Copper hanging pot rail. 12. Cozy breakfast banquette bench.
```

---

## Batch 13 — Furniture: Bathrooms
- **Batch ID**: `BATCH_13_FURN_BATHROOM` · **Priority**: P2 · **Outputs**: 10 standalone bathroom fixtures.
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23, flat cutaway side-elevation), generate 10 distinct standalone cozy bathroom pieces on pure white backgrounds (1 item per image, no text):
1. Cream clawfoot bathtub with brass faucet. 2. Walk-in tiled shower with sage linen curtain. 3. Pedestal porcelain washbasin sink. 4. Compact vintage porcelain toilet. 5. Brass-framed rounded vanity mirror. 6. Painted sage bathroom apothecary cabinet. 7. Wooden ladder towel rack with folded cream towels. 8. Woven seagrass laundry hamper. 9. Wooden bath caddy with soap & rubber duck. 10. Braided cotton oval bath mat.
```

---

## Batch 14 — Establishments and Businesses
- **Batch ID**: `BATCH_14_ESTABLISHMENTS` · **Priority**: P2 · **Outputs**: 12 distinct shop & community focal counters/props (1 per establishment archetype).
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23, flat cutaway side-elevation), generate 12 distinct standalone business centerpiece fixtures on pure white backgrounds (1 per image, no text or readable signage):
1. Cafe brass espresso bar counter. 2. Bakery glass pastry display case with croissants & tarts. 3. Grocery wooden produce stand with crates of apples & carrots. 4. Clothing boutique rolling wooden garment rack. 5. Hair salon vintage styling chair & mirror station. 6. Creative art studio wooden easel & paint trolley. 7. Community bookshop wooden checkout desk. 8. Flower shop tiered botanical bucket stand. 9. Pet shop cozy grooming & treats counter. 10. Schoolroom wooden chalkboard & chalk tray. 11. Cozy clinic wooden checkup desk & plant. 12. Post office wooden mail sorting cubbies.
```

---

## Batch 15 — Food and Consumables
- **Batch ID**: `BATCH_15_FOOD` · **Priority**: P2 · **Outputs**: 16 standalone manipulable food & drink sprites (`256×256`).
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23), generate 16 distinct standalone cozy food & drink items on pure white backgrounds (1 item per image, no text):
1. Plate of golden scones with jam. 2. Slice of strawberry shortcake. 3. Crusty sourdough loaf. 4. Bowl of red apples & pears. 5. Ceramic soup bowl with steam. 6. Plate of warm pancakes with butter. 7. Tall glass of iced berry lemonade. 8. Frosted chamomile teapot. 9. Basket of fresh croissants. 10. Cheese & cracker wooden board. 11. Honeycomb glass jar. 12. Bowl of fresh leafy salad. 13. Cinnamon roll on linen napkin. 14. Mug of hot cocoa with marshmallows. 15. Berry jam tart. 16. Picnic sandwich stack.
```

---

## Batch 16 — Pets and Animals
- **Batch ID**: `BATCH_16_PETS` · **Priority**: P2 · **Outputs**: 12 standalone pets & pet furniture items.
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23, charming storybook proportions matching characters), generate 12 distinct standalone pet assets on pure white backgrounds (1 per image, no text):
1. Ginger tabby cat sitting calmly. 2. Same ginger cat curled asleep. 3. Fluffy cream sheepdog puppy sitting. 4. Same puppy wagging playfully. 5. Lop-eared caramel bunny. 6. Plump bluebird perched. 7. Round glass bowl with little orange goldfish. 8. Quilted woven pet cushion bed. 9. Ceramic twin pet food & water bowls. 10. Wooden sisal cat scratching post. 11. Knitted yarn ball toy. 12. Cozy wicker pet carrier basket.
```

---

## Batch 17 — Plants and Decorations
- **Batch ID**: `BATCH_17_PLANTS_DECOR` · **Priority**: P1 · **Outputs**: 12 standalone indoor plants & wall/shelf decor items.
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23, flat cutaway elevation), generate 12 distinct standalone plants and decorative items on pure white backgrounds (1 per image, no text):
1. Lush monstera in terracotta clay pot. 2. Trailing pothos in hanging ceramic planter. 3. Tall fiddle-leaf fig in woven basket. 4. Ceramic pitcher filled with yellow wildflowers. 5. Carved walnut botanical gallery print frame. 6. Sunlit hills gouache framed painting. 7. Vintage wooden pendulum wall clock. 8. String of warm glowing paper fairy lights. 9. Stack of vintage clothbound books. 10. Hand-thrown ceramic speckled vase. 11. Brass candleholder with beeswax taper. 12. Framed pressed-fern herbarium specimen.
```

---

## Batch 18 — Room Construction and Architecture
- **Batch ID**: `BATCH_18_ARCHITECTURE` · **Priority**: P1 · **Outputs**: 12 standalone modular architectural elements (tileable walls, floors, windows, doors).
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23), generate 12 distinct standalone modular interior architecture assets (no furniture, no text):
1. Seamless tileable cream wood wainscoting wall swatch. 2. Seamless sage vertical cottage stripe wallpaper swatch. 3. Seamless pressed botanical cream wallpaper swatch. 4. Seamless cottage cream subway kitchen tile swatch. 5. Seamless warm honey-oak wood plank floor swatch. 6. Seamless cream & oat checkerboard floor swatch. 7. Seamless warm terracotta tile floor swatch. 8. Arched garden window with open honey curtains (pure white background). 9. Same arched window with closed curtains (pure white background). 10. Warm paneled wooden interior cottage door (pure white background). 11. Modular wooden cutaway staircase flight (pure white background). 12. Carved oak room divider archway (pure white background).
```

---

## Batch 19 — Locations and Environment Elements
- **Batch ID**: `BATCH_19_ENVIRONMENTS` · **Priority**: P3 · **Outputs**: 10 standalone outdoor/neighborhood elements for the future world map.
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23), generate 10 distinct standalone cozy village exterior assets on pure white backgrounds (1 per image, no text):
1. Willow Cottage stone & timber exterior facade. 2. Bramble Bakery striped-awning shopfront. 3. Cobblestone garden pathway segment. 4. Flowering apple tree. 5. Wooden park bench. 6. Wrought-iron vintage street lantern. 7. Stone garden birdbath. 8. Wooden picket garden fence segment. 9. Rustic wooden mailbox with wildflowers. 10. Cozy village market awning stall.
```

---

## Batch 20 — UI Visual Assets
- **Batch ID**: `BATCH_20_UI_VISUALS` · **Priority**: P1 · **Outputs**: 10 standalone handcrafted storybook UI decorative assets (no text, no baked-in labels).
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23, matte handcrafted timber & cotton paper, zero glossy mobile gradients, zero text or letters), generate 10 distinct standalone UI framing artwork pieces on pure white backgrounds:
1. Soft sunlit parchment menu vignette backdrop (16:9). 2. Handcrafted walnut ribbon banner frame (blank). 3. Stitched linen circular character portrait frame (blank). 4. Wooden divider rule with tiny leaf centerpiece. 5. Pressed-paper item showcase card backing (blank). 6. Cozy terracotta bookmark tab shape (blank). 7. Cream speech bubble frame (blank). 8. Warm brass magnifying lens icon art. 9. Sun & moon daylight dial medallion (no numbers). 10. Small stitched cloth notification toast backing (blank).
```

---

## Batch 21 — Nine-Slice UI Library (6 Visual Families)
- **Batch ID**: `BATCH_21_NINESLICE` · **Priority**: P0 · **Outputs**: 18 standalone nine-slice panel & button textures (6 families × normal/hover/pressed or panel variants), **strictly stretch-safe centers**.
- **Ready-to-Paste Prompt**:
```
Generate 18 distinct standalone nine-slice UI frame textures in Meadowloom Sunlit Storybook Gouache style (512x512 square, isolated on pure white background, ZERO text, ZERO icons, ZERO center ornamentation, perfectly uniform flat center region safe to stretch, symmetrical corners inside outer 18% margin, clean straight edges):
1-3. Warm Illustrated Parchment family (#FAF6EE fill, #5E4335 cocoa ink border, terracotta corner studs): main panel, button normal, button pressed.
4-6. Soft Rounded Linen family (#F7F1E6 fill, #6B4E3D border, clean rounded corners): HUD dock panel, popover box, tooltip frame.
7-9. Handcrafted Walnut Wood family (#6B4E3D wood grain frame, #3B2B23 border, warm brass corner pins): title plaque, primary button normal, primary button hover.
10-12. Pressed Cotton Paper family (#FFFBF3 fill, #9C836E warm border): inventory slot normal, inventory slot selected (#C86D51 border), card frame.
13-15. Studio Slate Utility family (#231D1A matte dark cocoa-slate, #4C3E36 crisp border): workbench panel, inspector field, active tab.
16-18. Storybook Decorative Modal family (#FAF5EB parchment, double-line frame #4E372A with gold corner pips): large dialog frame, secondary header bar, input field box.
```

---

## Batch 22 — UI Bars and Controls
- **Batch ID**: `BATCH_22_UI_CONTROLS` · **Priority**: P2 · **Outputs**: 10 standalone slider, toggle, checkbox, and progress bar textures (no text).
- **Ready-to-Paste Prompt**:
```
Matching Batch 21 Meadowloom Storybook UI families (warm cocoa ink #3B2B23, matte handcrafted look, zero text, pure white background), generate 10 distinct standalone UI control textures:
1. Horizontal wooden slider track (stretchable middle). 2. Round brass slider thumb knob. 3. Soft linen toggle track (off state). 4. Meadow sage toggle track (on state). 5. Cream toggle handle circle. 6. Hand-inked square checkbox unchecked. 7. Hand-inked square checkbox checked with sage checkmark. 8. Dropdown chevron arrow in cocoa ink. 9. Warm parchment progress bar casing. 10. Honey-gold horizontal progress fill bar.
```

---

## Batch 23 — UI Icons
- **Batch ID**: `BATCH_23_UI_ICONS` · **Priority**: P2 · **Note**: Simple navigation glyphs use crisp inline SVG (`lucide-react`) at runtime; generate bespoke illustrated category medallions for player drawers. **Outputs**: 12 standalone illustrated medallions (`256×256`).
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23, crisp readable silhouette at 32px, pure white background, no text), generate 12 distinct standalone cozy category icons:
1. Smiling character silhouette medallion. 2. Wooden coat hanger (Wardrobe). 3. Comb & curl (Hair). 4. Cozy armchair (Furniture). 5. Potted sprout (Plants). 6. Ceramic teacup (Kitchen/Food). 7. Two linked hearts (Relationships). 8. Sunlit clock face (Routines). 9. Cottage house (Rooms/Locations). 10. Leather storybook journal (Worlds/Saves). 11. Paintbrush & palette (Decorate). 12. Brass wrench & compass (Developer Workbench).
```

---

## Batch 24 — Special Effects and Feedback
- **Batch ID**: `BATCH_24_FX` · **Priority**: P2 · **Outputs**: 8 standalone particle/feedback sprites (`256×256`, white matte).
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (clean shapes, no harsh neon glow, pure white background, no text), generate 8 distinct standalone cozy interaction feedback sprites:
1. Four-point warm honey sparkle star. 2. Hand-painted clay heart. 3. Soft sky-blue water droplet trio. 4. Cozy curling teacup steam wisp. 5. Hand-lettered sleepy 'Z' icon in slate blue. 6. Soft cream puff dust cloud (furniture placement). 7. Festive paper confetti swirl in sage, terracotta, and honey. 8. Dotted warm gold floor selection ring.
```

---

## Batch 25 — Seasonal and Themed Content
- **Batch ID**: `BATCH_25_SEASONAL` · **Priority**: P3 · **Outputs**: 12 standalone seasonal decor props (3 per season).
- **Ready-to-Paste Prompt**:
```
Matching Batch 01 Meadowloom Storybook Gouache style (warm cocoa ink #3B2B23, cutaway elevation, pure white background, no text), generate 12 distinct standalone seasonal decoration items:
1-3 (Spring): Blossom branch vase, pastel bunting banner, painted watering pitcher.
4-6 (Summer): Woven picnic blanket, lemonade pitcher & glasses, sunflower pot.
7-9 (Autumn): Carved ceramic pumpkin trio, dried maple leaf wreath, plaid flannel throw.
10-12 (Winter): Evergreen pine garland with berries, knitted hearth stockings, warm star paper lantern.
```

---

## Batch 26 — Future Expansion Packs (Template)
- **Batch ID**: `BATCH_26_EXPANSION_TEMPLATE` · **Priority**: P4 · **Purpose**: Repeatable prompt template for adding new neighborhoods (Bakery, Greenhouse, Coastal Bookshop, Mountain Cabin) without changing core engine code.
- **Template**:
```
Using Batch 01 Meadowloom Master References (Sunlit Storybook Gouache, warm cocoa ink #3B2B23, flat cutaway side-elevation, soft top-left daylight, pure white background, zero text), generate [N <= 24] distinct standalone assets for the "[PACK_NAME]" Content Package:
- List every Asset ID and subject 1..N explicitly.
- Keep furniture footprint centered at bottom edge for Y-depth sorting.
- Export into /public/assets/packs/<pack_id>/ and register via a schemaVersion 1 ContentPackage JSON validated in Developer Workbench -> Packages.
```

---

## Integration Checklist for Every Completed Batch
1. Inspect every image at 100% and 25% scale against Batch 01 Master References.
2. Key out solid white matte background cleanly and add 16px transparent margin.
3. Place normalized PNGs into the exact paths declared in `src/domain/assetRegistry.ts`.
4. Update the asset's `status` from `'procedural_ready'` / `'flow_planned'` to integrated PNG backing and verify zero missing references in **Developer Workbench → Assets & 9-Slice**.
5. Tune hitboxes & interaction points visually in **Developer Workbench → Anchors**.
