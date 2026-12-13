# Meadowloom — Asset Catalog & Inventory

This inventory mirrors `src/domain/assetRegistry.ts` and `src/data/flowAssets.json`. Every uploaded Google Flow asset is organized into typed subdirectories under `/public/assets/` as a normalized PNG, while its untouched original `.jpg` is preserved in both `/public/assets/aistudio/` and `/public/assets/originals/<batch>/`.

## Original Preservation & Processing Pipeline

1. **Untouched Originals**:
   - Raw AI Studio upload folder: `/public/assets/aistudio/` (never overwritten or deleted).
   - Organized untouched archive: `/public/assets/originals/batch_01/` (15 files), `/public/assets/originals/batch_02/` (45 files), `/public/assets/originals/batch_03/` (60 files), `/public/assets/originals/batch_04/` (6 files), `/public/assets/originals/batch_05/` (30 files), `/public/assets/originals/batch_06/` (11 files), `/public/assets/originals/batch_07/` (24 files), `/public/assets/originals/batch_08/` (77 files), `/public/assets/originals/batch_09/` (19 files), `/public/assets/originals/batch_10/` (41 files) — exact byte-for-byte copies.
2. **Transparent Cutout Normalization**:
   - Isolated furniture, clothing, props, pets, characters, faces, facades, UI frames/controls/icons, and FX are processed via exterior-only corner floodfill (`-fuzz 8%` from all four corners so interior cream/white highlights and eyes stay intact), tight alpha trim (`-trim +repage`), and 16px safety padding (`-bordercolor none -border 16`).
   - Seamless surface tiles (`wall_cream_wainscot_01.png`, `wall_sage_stripe_01.png`, `wall_pressed_botanical_01.png`, `wall_cream_subway_tile_01.png`, `floor_honey_oak_plank_01.png`, `floor_cream_oat_checker_01.png`, `floor_terracotta_tile_01.png`, `ref_duplicate_rustic_wooden_mailbox_wildflowers.png`, `ref_generating_gouache_storybook_ill.png`, `ref_generating_gouache_storybook_ill_817ac6ad.png`, `ref_image_png.png`, `ref_master_char_back_01.png`, `ref_master_char_expressions_01.png`, `ref_master_char_expressions_02.png`, `ref_master_char_expressions_03.png`, `ref_master_char_front_01.png`, `ref_master_char_side_01.png`, `ref_master_clothing_sweater_01.png`, `ref_master_furniture_sofa_01.png`, `ref_master_prop_tea_01.png`, `ref_master_room_cutaway_01.png`, `ref_master_ui_button_01.png`, `ref_master_ui_panel_01.png`) are preserved as opaque `1024×1024` `PNG24` tiles without alpha knockout.

## Summary Counts (Current Build)

- **Imported & Organized Google Flow Assets**: 328 — `flow_imported` (10 batches)
- **Untouched Originals Archived**: 328 `.jpg` files across `/public/assets/originals/`

## Batch 01 — Imported & Organized Assets (15 Files)

| Asset ID | Category | Organized PNG Path | Dimensions | Mode | Preserved Original (`originals/batch_01/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_furn_sofa_linen` | `furniture` | `/assets/objects/seating/obj_sofa_linen_01.png` | `952×602` | Transparent | `01_Meadow_Sage_Linen_Sofa_714287ec_4e93548a.jpg` |
| `asset_furn_bed_daybed` | `furniture` | `/assets/objects/bedroom/obj_daybed_01.png` | `914×525` | Transparent | `01_Quilted_Patchwork_Window_Daybed_29264f2e_85ca91b4.jpg` |
| `asset_furn_plant_monstera` | `furniture` | `/assets/objects/plants/obj_monstera_01.png` | `831×945` | Transparent | `01_Lush_Monstera_Terracotta_Pot_0ac3eb48_26b2c769.jpg` |
| `asset_acc_glasses` | `clothing` | `/assets/characters/clothing/clothing_accessory_glasses_01.png` | `851×349` | Transparent | `01_Round_Antique_Brass_Spectacles_c05b9303_ef529ecb.jpg` |
| `asset_pet_cat_tabby` | `pet` | `/assets/pets/pet_cat_tabby_idle_01.png` | `666×879` | Transparent | `01_Ginger_Tabby_Cat_Sitting_7923ff84_2bbd7e00.jpg` |
| `asset_obj_brick_hearth_oven` | `furniture` | `/assets/objects/bakery/obj_brick_hearth_oven_01.png` | `894×987` | Transparent | `01_Brick_Hearth_Bread_Oven_0d91d741_78c06e18.jpg` |
| `asset_obj_cafe_espresso_bar` | `furniture` | `/assets/objects/cafe/obj_cafe_espresso_bar_01.png` | `974×704` | Transparent | `01_Cafe_Brass_Espresso_Bar_Counter_75457793_e3fef713.jpg` |
| `asset_char_ref_terracotta_cardigan` | `character_reference` | `/assets/characters/references/char_ref_terracotta_cardigan_01.png` | `784×1842` | Transparent | `01_Character_Terracotta_Cardigan_f5188ea9_2e1b87a8.jpg` |
| `asset_obj_clawfoot_bathtub` | `furniture` | `/assets/objects/bathroom/obj_clawfoot_bathtub_01.png` | `854×617` | Transparent | `01_Cream_Clawfoot_Bathtub_Brass_Faucet_7e83c697_6735ca9f.jpg` |
| `asset_face_eyes_round_cocoa` | `character_face` | `/assets/characters/faces/face_eyes_round_cocoa_01.png` | `1059×260` | Transparent | `01_Eyes_Round_Glossy_Cocoa_798f23ab_8ca764f3.jpg` |
| `asset_fx_sparkle_star_honey` | `fx` | `/assets/fx/fx_sparkle_star_honey_01.png` | `667×701` | Transparent | `01_Four_Point_Warm_Honey_Sparkle_Star_e5a32dfb_6a566c44.jpg` |
| `asset_ui_slider_wood_track` | `ui_control` | `/assets/ui/controls/ui_slider_wood_track_01.png` | `986×231` | Transparent | `01_Horizontal_Wooden_Slider_Track_eae7ddcf_67ba166c.jpg` |
| `asset_obj_plate_scones_jam` | `prop` | `/assets/objects/food/obj_plate_scones_jam_01.png` | `916×655` | Transparent | `01_Plate_Golden_Scones_With_Jam_5225148d_ef49ce28.jpg` |
| `asset_wall_cream_wainscot` | `room_surface` | `/assets/rooms/walls/wall_cream_wainscot_01.png` | `1024×1024` | Seamless Opaque | `01_Seamless_Cream_Wood_Wainscoting_Wall_27755cd4_2977cf55.jpg` |
| `asset_ui_icon_character_medallion` | `ui_icon` | `/assets/ui/icons/ui_icon_character_medallion_01.png` | `882×894` | Transparent | `01_Smiling_Character_Silhouette_Medallion_5d93c4a0_a4a063c9.jpg` |

## Batch 02 — Imported & Organized Assets (45 Files)

| Asset ID | Category | Organized PNG Path | Dimensions | Mode | Preserved Original (`originals/batch_02/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_cloth_top_sweater` | `clothing` | `/assets/characters/clothing/clothing_top_sweater_01.png` | `700×806` | Transparent | `01_Terracotta_Knit_Cardigan_fabf543f_f976de69.jpg` |
| `asset_cloth_top_tunic` | `clothing` | `/assets/characters/clothing/clothing_top_tunic_01.png` | `625×831` | Transparent | `02_Cream_Linen_Peasant_Tunic_8440725e_d6327060.jpg` |
| `asset_cloth_top_apron` | `clothing` | `/assets/characters/clothing/clothing_top_apron_01.png` | `565×880` | Transparent | `03_Meadow_Sage_Studio_Apron_Top_9419b5b0_91cb8ed5.jpg` |
| `asset_acc_beret` | `clothing` | `/assets/characters/clothing/clothing_accessory_beret_01.png` | `817×617` | Transparent | `02_Mulberry_Wool_Artist_Beret_d1574618_2d25e3cd.jpg` |
| `asset_furn_armchair_reading` | `furniture` | `/assets/objects/seating/obj_armchair_reading_01.png` | `825×878` | Transparent | `02_Mustard_Honey_Wingback_Armchair_1400624e_393c3806.jpg` |
| `asset_furn_fridge_cream` | `furniture` | `/assets/objects/kitchen/obj_fridge_cream_closed_01.png` | `648×934` | Transparent | `01_Vintage_Buttercream_Refrigerator_Closed_47879c31_505d2462.jpg` |
| `asset_furn_tea_cart` | `furniture` | `/assets/objects/kitchen/obj_tea_cart_01.png` | `791×886` | Transparent | `03_Rolling_Oak_Kettle_Tea_Trolley_155abb3c_db9d6757.jpg` |
| `asset_prop_teacup` | `prop` | `/assets/objects/handheld/prop_teacup_01.png` | `835×609` | Transparent | `01_Terracotta_Chamomile_Teacup_Saucer_fe45a42c_7d81dead.jpg` |
| `asset_prop_storybook` | `prop` | `/assets/objects/handheld/prop_storybook_closed_01.png` | `692×875` | Transparent | `02_Clothbound_Bluebell_Storybook_Closed_8d6ef53c_87d52402.jpg` |
| `asset_char_pose_walk_left` | `character_reference` | `/assets/characters/poses/char_pose_walk_left_01.png` | `1147×1860` | Transparent | `01_Walk_Stride_Left_Foot_Forward_941f703a_75b5aec7.jpg` |
| `asset_char_pose_walk_passing` | `character_reference` | `/assets/characters/poses/char_pose_walk_passing_01.png` | `455×941` | Transparent | `02_Walk_Passing_Pose_81e41852_f4f74ce2.jpg` |
| `asset_face_eyes_gentle_almond` | `character_face` | `/assets/characters/faces/face_eyes_gentle_almond_01.png` | `842×289` | Transparent | `02_Eyes_Gentle_Almond_66640ea7_2e34c4ac.jpg` |
| `asset_face_eyes_happy_arcs` | `character_face` | `/assets/characters/faces/face_eyes_happy_arcs_01.png` | `1054×347` | Transparent | `03_Eyes_Joyful_Happy_Arcs_13b70814_65b8a1c8.jpg` |
| `asset_cloth_coat_rain_yellow` | `clothing` | `/assets/characters/clothing/clothing_coat_rain_yellow_01.png` | `624×924` | Transparent | `01_Yellow_Rain_Slicker_Coat_1542ceab_ebc7de2c.jpg` |
| `asset_cloth_coat_winter_plaid` | `clothing` | `/assets/characters/clothing/clothing_coat_winter_plaid_01.png` | `888×904` | Transparent | `02_Plaid_Wool_Winter_Duffle_Coat_a6efdb07_ce3940b7.jpg` |
| `asset_obj_sofa_linen_front` | `furniture` | `/assets/objects/seating/obj_sofa_linen_front_01.png` | `1786×1012` | Transparent | `03_Chair_Sage_Linen_Sofa_6ab81e44_5e53997d.jpg` |
| `asset_obj_bed_double_cottage` | `furniture` | `/assets/objects/bedroom/obj_bed_double_cottage_01.png` | `945×829` | Transparent | `02_Wooden_Double_Cottage_Bed_960e725a_3423d351.jpg` |
| `asset_obj_bed_bunk_ladder` | `furniture` | `/assets/objects/bedroom/obj_bed_bunk_ladder_01.png` | `894×813` | Transparent | `03_Cozy_Wooden_Bunk_Bed_Ladder_3fcd96bd_08e9c7a8.jpg` |
| `asset_obj_fridge_cream_open` | `furniture` | `/assets/objects/kitchen/obj_fridge_cream_open_01.png` | `810×889` | Transparent | `02_Vintage_Buttercream_Refrigerator_Open_c8bf1bc5_a0aa7a6a.jpg` |
| `asset_obj_shower_tiled_sage` | `furniture` | `/assets/objects/bathroom/obj_shower_tiled_sage_01.png` | `841×932` | Transparent | `02_Walk_In_Tiled_Shower_Sage_Curtain_68703747_b747e49f.jpg` |
| `asset_obj_sink_pedestal` | `furniture` | `/assets/objects/bathroom/obj_sink_pedestal_01.png` | `598×868` | Transparent | `03_Pedestal_Porcelain_Washbasin_Sink_641d6b22_c85f0398.jpg` |
| `asset_obj_bakery_display_case` | `furniture` | `/assets/objects/bakery/obj_bakery_display_case_01.png` | `728×898` | Transparent | `02_Bakery_Glass_Pastry_Display_Case_293e22ec_7e0c146e.jpg` |
| `asset_obj_bakery_kneading_bench` | `furniture` | `/assets/objects/bakery/obj_bakery_kneading_bench_01.png` | `914×755` | Transparent | `02_Flour_Dusted_Kneading_Workbench_204f7e38_438bdb2d.jpg` |
| `asset_obj_grocery_produce_stand` | `furniture` | `/assets/objects/market/obj_grocery_produce_stand_01.png` | `859×975` | Transparent | `03_Grocery_Wooden_Produce_Stand_b5a3c6a1_e74636db.jpg` |
| `asset_obj_pothos_hanging` | `furniture` | `/assets/objects/plants/obj_pothos_hanging_01.png` | `756×996` | Transparent | `02_Trailing_Pothos_Hanging_Planter_6746ca23_3896af23.jpg` |
| `asset_obj_spring_blossom_vase` | `prop` | `/assets/objects/decor/obj_spring_blossom_vase_01.png` | `901×948` | Transparent | `01_Spring_Blossom_Branch_Vase_05a0bf18_af29f320.jpg` |
| `asset_obj_spring_bunting_banner` | `prop` | `/assets/objects/decor/obj_spring_bunting_banner_01.png` | `1000×403` | Transparent | `02_Spring_Pastel_Bunting_Banner_a458cc92_1f552bd2.jpg` |
| `asset_obj_slice_shortcake` | `prop` | `/assets/objects/food/obj_slice_shortcake_01.png` | `758×809` | Transparent | `02_Slice_Strawberry_Shortcake_383223fd_f5600415.jpg` |
| `asset_obj_sourdough_loaf` | `prop` | `/assets/objects/food/obj_sourdough_loaf_01.png` | `907×680` | Transparent | `03_Crusty_Sourdough_Loaf_6b0bde0d_58a8db7f.jpg` |
| `asset_prop_storybook_open` | `prop` | `/assets/objects/handheld/prop_storybook_open_01.png` | `971×596` | Transparent | `03_Open_Illustrated_Picture_Book_c9edf938_a155a506.jpg` |
| `asset_pet_cat_tabby_sleep` | `pet` | `/assets/pets/pet_cat_tabby_sleep_01.png` | `882×728` | Transparent | `02_Ginger_Tabby_Cat_Curled_Asleep_b395172f_0cc4f50c.jpg` |
| `asset_pet_dog_sheepdog_idle` | `pet` | `/assets/pets/pet_dog_sheepdog_idle_01.png` | `753×912` | Transparent | `03_Fluffy_Cream_Sheepdog_Puppy_Sitting_1ded70a9_06f17a0c.jpg` |
| `asset_room_shell_living` | `architecture` | `/assets/rooms/shells/room_shell_living_01.png` | `1993×2058` | Transparent | `02_Room_Living_Room_Shell_1d6a5dd3_e2b06992.jpg` |
| `asset_wall_sage_stripe` | `room_surface` | `/assets/rooms/walls/wall_sage_stripe_01.png` | `1024×1024` | Seamless Opaque | `02_Seamless_Sage_Vertical_Cottage_Stripe_05607cb6_e0bc86f7.jpg` |
| `asset_arch_facade_willow_cottage` | `architecture` | `/assets/world/facades/arch_facade_willow_cottage_01.png` | `904×986` | Transparent | `01_Willow_Cottage_Stone_Timber_Facade_7afc73d4_99282750.jpg` |
| `asset_arch_facade_bramble_bakery` | `architecture` | `/assets/world/facades/arch_facade_bramble_bakery_01.png` | `866×986` | Transparent | `02_Bramble_Bakery_Striped_Awning_Shopfront_278f0f38_65c0a3b0.jpg` |
| `asset_world_path_cobblestone` | `room_surface` | `/assets/world/paths/world_path_cobblestone_01.png` | `942×597` | Transparent | `03_Cobblestone_Garden_Pathway_Segment_1da0c0dd_6a600a40.jpg` |
| `asset_ui_menu_vignette` | `ui_nineslice` | `/assets/ui/frames/ui_menu_vignette_01.png` | `1208×707` | Transparent | `01_Sunlit_Parchment_Menu_Vignette_16x9_aa60183d_ebc9ba98.jpg` |
| `asset_ui_walnut_ribbon_banner` | `ui_nineslice` | `/assets/ui/frames/ui_walnut_ribbon_banner_01.png` | `910×773` | Transparent | `02_Handcrafted_Walnut_Ribbon_Banner_Frame_190d2d53_f592df86.jpg` |
| `asset_ui_parchment_btn_normal` | `ui_control` | `/assets/ui/controls/ui_parchment_btn_normal_01.png` | `949×949` | Transparent | `02_Parchment_Button_Normal_2565a8e7_87c60c16.jpg` |
| `asset_ui_parchment_btn_pressed` | `ui_control` | `/assets/ui/controls/ui_parchment_btn_pressed_01.png` | `913×915` | Transparent | `03_Parchment_Button_Pressed_659fddab_156c515f.jpg` |
| `asset_ui_slider_brass_knob` | `ui_control` | `/assets/ui/controls/ui_slider_brass_knob_01.png` | `568×628` | Transparent | `02_Round_Brass_Slider_Thumb_Knob_8baa5885_98a6ac44.jpg` |
| `asset_ui_icon_wardrobe_hanger` | `ui_icon` | `/assets/ui/icons/ui_icon_wardrobe_hanger_01.png` | `766×825` | Transparent | `02_Wooden_Coat_Hanger_Wardrobe_e87255db_5878bd13.jpg` |
| `asset_ui_icon_hair_comb` | `ui_icon` | `/assets/ui/icons/ui_icon_hair_comb_01.png` | `882×882` | Transparent | `03_Comb_And_Curl_Hair_e1a799bc_cf5e7bc4.jpg` |
| `asset_fx_clay_heart` | `fx` | `/assets/fx/fx_clay_heart_01.png` | `771×729` | Transparent | `02_Hand_Painted_Clay_Heart_4f8983ed_903b51b4.jpg` |

## Batch 03 — Imported & Organized Assets (60 Files)

| Asset ID | Category | Organized PNG Path | Dimensions | Mode | Preserved Original (`originals/batch_03/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_cloth_top_striped` | `clothing` | `/assets/characters/clothing/clothing_top_striped_01.png` | `890×863` | Transparent | `04_Cornflower_Breton_Striped_Tee_14d4d831_28cab92e.jpg` |
| `asset_cloth_top_hoodie` | `clothing` | `/assets/characters/clothing/clothing_top_hoodie_01.png` | `704×897` | Transparent | `05_Warm_Honey_Cottage_Hoodie_06aaf7ab_0fc56e9f.jpg` |
| `asset_acc_scarf` | `clothing` | `/assets/characters/clothing/clothing_accessory_scarf_01.png` | `598×884` | Transparent | `03_Warm_Honey_Knitted_Neck_Scarf_d41130c3_adec5cf6.jpg` |
| `asset_acc_bow` | `clothing` | `/assets/characters/clothing/clothing_accessory_bow_01.png` | `653×523` | Transparent | `04_Rose_Clay_Linen_Hair_Bow_3059e0a5_6f4bbb59.jpg` |
| `asset_furn_table_oak` | `furniture` | `/assets/objects/tables/obj_table_oak_01.png` | `762×581` | Transparent | `03_Round_Honey_Oak_Coffee_Table_3a43d14c_df875b7d.jpg` |
| `asset_furn_bookshelf_tall` | `furniture` | `/assets/objects/storage/obj_bookshelf_tall_01.png` | `680×956` | Transparent | `04_Tall_Walnut_Storybook_Bookshelf_c5e77eab_88fb4db1.jpg` |
| `asset_furn_wardrobe_maple` | `furniture` | `/assets/objects/storage/obj_wardrobe_maple_closed_01.png` | `752×939` | Transparent | `04_Warm_Maple_Wardrobe_Closed_47e8dd5c_9beaf749.jpg` |
| `asset_furn_lamp_floor` | `furniture` | `/assets/objects/lighting/obj_lamp_floor_off_01.png` | `334×964` | Transparent | `05_Brass_Pleated_Floor_Lamp_Off_9ae9ba47_19e5285e.jpg` |
| `asset_furn_art_frame` | `furniture` | `/assets/objects/decor/obj_art_frame_botanical_01.png` | `840×952` | Transparent | `05_Carved_Walnut_Botanical_Frame_7264f414_6340d4af.jpg` |
| `asset_wall_pressed_botanical` | `room_surface` | `/assets/rooms/walls/wall_pressed_botanical_01.png` | `1024×1024` | Seamless Opaque | `03_Seamless_Pressed_Botanical_Wallpaper_6af13a39_531939fc.jpg` |
| `asset_wall_cream_subway_tile` | `room_surface` | `/assets/rooms/walls/wall_cream_subway_tile_01.png` | `1024×1024` | Seamless Opaque | `04_Seamless_Cottage_Cream_Subway_Tile_06648fd4_3424753a.jpg` |
| `asset_floor_honey_oak_plank` | `room_surface` | `/assets/rooms/floors/floor_honey_oak_plank_01.png` | `1024×1024` | Seamless Opaque | `05_Seamless_Warm_Honey_Oak_Plank_Floor_fc741c07_c7e7ae15.jpg` |
| `asset_char_pose_walk_right` | `character_reference` | `/assets/characters/poses/char_pose_walk_right_01.png` | `1005×1866` | Transparent | `03_Walk_Stride_Right_Foot_Forward_02022dfe_f5dad95e.jpg` |
| `asset_char_pose_seated` | `character_reference` | `/assets/characters/poses/char_pose_seated_01.png` | `501×946` | Transparent | `04_Cozy_Seated_Pose_60d84440_079a6a0f.jpg` |
| `asset_char_pose_sleeping` | `character_reference` | `/assets/characters/poses/char_pose_sleeping_01.png` | `937×367` | Transparent | `05_Peaceful_Sleeping_Reclined_Pose_89a460a8_2a8765f2.jpg` |
| `asset_face_eyes_calm_sleepy` | `character_face` | `/assets/characters/faces/face_eyes_calm_sleepy_01.png` | `1421×498` | Transparent | `04_Eyes_Calm_Sleepy_1e59ca7f_4307867c.jpg` |
| `asset_face_eyes_wide_curious` | `character_face` | `/assets/characters/faces/face_eyes_wide_curious_01.png` | `1161×305` | Transparent | `05_Eyes_Wide_Curious_Bright_21625b26_42192b77.jpg` |
| `asset_cloth_pajama_top_starry` | `clothing` | `/assets/characters/clothing/clothing_pajama_top_starry_01.png` | `905×840` | Transparent | `03_Starry_Cream_Cotton_Pajama_Top_2ba88727_d5a9b9ea.jpg` |
| `asset_cloth_pajama_pants_striped` | `clothing` | `/assets/characters/clothing/clothing_pajama_pants_striped_01.png` | `479×911` | Transparent | `04_Striped_Pajama_Pants_8f87c0b5_614852c4.jpg` |
| `asset_cloth_apron_baker_set` | `clothing` | `/assets/characters/clothing/clothing_apron_baker_set_01.png` | `463×906` | Transparent | `05_Bakers_Flour_Dusted_Apron_Kerchief_c4cb7520_752301ff.jpg` |
| `asset_cloth_apron_botanist_sage` | `clothing` | `/assets/characters/clothing/clothing_apron_botanist_sage_01.png` | `1219×1792` | Transparent | `05_Sweater_Sage_Botanist_Apron_9542b3e7_24b6ea1e.jpg` |
| `asset_acc_sun_hat_straw` | `clothing` | `/assets/characters/clothing/clothing_accessory_sun_hat_01.png` | `855×605` | Transparent | `05_Woven_Straw_Sun_Hat_Sage_Ribbon_ac69d88f_64dc22ca.jpg` |
| `asset_obj_wardrobe_maple_open` | `furniture` | `/assets/objects/storage/obj_wardrobe_maple_open_01.png` | `847×873` | Transparent | `05_Warm_Maple_Wardrobe_Open_12237520_7df5ae43.jpg` |
| `asset_obj_sink_farmhouse` | `furniture` | `/assets/objects/kitchen/obj_sink_farmhouse_01.png` | `795×919` | Transparent | `04_Farmhouse_Apron_Sink_Cabinet_469cefb0_d6d105c8.jpg` |
| `asset_obj_stove_mint_enamel` | `furniture` | `/assets/objects/kitchen/obj_stove_mint_enamel_01.png` | `690×803` | Transparent | `05_Mint_Enamel_Cottage_Stove_Oven_d55edbae_c496ce59.jpg` |
| `asset_obj_stand_mixer_cream` | `prop` | `/assets/objects/kitchen/obj_stand_mixer_cream_01.png` | `848×826` | Transparent | `05_Vintage_Cream_Stand_Mixer_Copper_Bowl_8c3f105c_52551f52.jpg` |
| `asset_obj_toilet_vintage` | `furniture` | `/assets/objects/bathroom/obj_toilet_vintage_01.png` | `644×834` | Transparent | `04_Compact_Vintage_Porcelain_Toilet_4df6e0f5_d491f2ba.jpg` |
| `asset_obj_mirror_vanity_brass` | `furniture` | `/assets/objects/bathroom/obj_mirror_vanity_brass_01.png` | `707×938` | Transparent | `05_Brass_Framed_Rounded_Vanity_Mirror_d54b377c_bd83aca2.jpg` |
| `asset_obj_bakery_cooling_rack` | `furniture` | `/assets/objects/bakery/obj_bakery_cooling_rack_01.png` | `715×930` | Transparent | `03_Tall_Wooden_Bakery_Cooling_Rack_2873cfc9_3092001c.jpg` |
| `asset_obj_bakery_baguette_rack` | `furniture` | `/assets/objects/bakery/obj_bakery_baguette_rack_01.png` | `749×957` | Transparent | `04_Wicker_Baguette_Display_Basket_65c9bab7_d1992626.jpg` |
| `asset_obj_boutique_garment_rack` | `furniture` | `/assets/objects/market/obj_boutique_garment_rack_01.png` | `796×928` | Transparent | `04_Boutique_Rolling_Garment_Rack_76e9bb42_e65037db.jpg` |
| `asset_obj_salon_styling_station` | `furniture` | `/assets/objects/salon/obj_salon_styling_station_01.png` | `911×961` | Transparent | `05_Salon_Vintage_Styling_Chair_Mirror_12ce43b6_798017d6.jpg` |
| `asset_obj_park_bench_wooden` | `furniture` | `/assets/world/props/obj_park_bench_wooden_01.png` | `923×679` | Transparent | `05_Wooden_Park_Bench_5f8fe6df_8a6db89e.jpg` |
| `asset_obj_summer_picnic_blanket` | `prop` | `/assets/objects/decor/obj_summer_picnic_blanket_01.png` | `1037×759` | Transparent | `04_Summer_Woven_Picnic_Blanket_7f4a3b88_d74ddafe.jpg` |
| `asset_obj_fiddle_leaf_fig` | `furniture` | `/assets/objects/plants/obj_fiddle_leaf_fig_01.png` | `548×975` | Transparent | `03_Tall_Fiddle_Leaf_Fig_Basket_d55e31c9_a7675e75.jpg` |
| `asset_obj_monstera_variant` | `furniture` | `/assets/objects/plants/obj_monstera_variant_01.png` | `1249×1739` | Transparent | `04_Plant_Potted_Monstera_fb62605b_b6db033d.jpg` |
| `asset_obj_wildflower_pitcher` | `prop` | `/assets/objects/plants/obj_wildflower_pitcher_01.png` | `758×932` | Transparent | `04_Ceramic_Pitcher_Yellow_Wildflowers_10c7ce5a_8852a3ae.jpg` |
| `asset_world_tree_bare` | `architecture` | `/assets/world/foliage/world_tree_bare_01.png` | `909×905` | Transparent | `04_Base_No_Leafs_Tree_67b93863_45e6cca0.jpg` |
| `asset_world_tree_green` | `architecture` | `/assets/world/foliage/world_tree_green_01.png` | `938×916` | Transparent | `04_Base_Green_Leafs_Tree_3f2f9036_915f67bf.jpg` |
| `asset_prop_watering_pitcher_spring` | `prop` | `/assets/objects/handheld/prop_watering_pitcher_spring_01.png` | `928×857` | Transparent | `03_Spring_Painted_Watering_Pitcher_09c00a77_fcea0667.jpg` |
| `asset_prop_watering_can_sage` | `prop` | `/assets/objects/handheld/prop_watering_can_sage_01.png` | `883×704` | Transparent | `05_Sage_Enameled_Watering_Can_953b4f59_f2d30a74.jpg` |
| `asset_obj_fruit_bowl_apples_pears` | `prop` | `/assets/objects/food/obj_fruit_bowl_apples_pears_01.png` | `806×797` | Transparent | `04_Bowl_Red_Apples_And_Pears_c0170d6c_b9a57441.jpg` |
| `asset_obj_chocolate_chip_biscuit` | `prop` | `/assets/objects/food/obj_chocolate_chip_biscuit_01.png` | `774×688` | Transparent | `04_Warm_Chocolate_Chip_Biscuit_6505da2c_7b00d99f.jpg` |
| `asset_obj_soup_bowl_steam` | `prop` | `/assets/objects/food/obj_soup_bowl_steam_01.png` | `740×866` | Transparent | `05_Ceramic_Soup_Bowl_With_Steam_c5c6d0a9_69c712bb.jpg` |
| `asset_obj_summer_lemonade_set` | `prop` | `/assets/objects/food/obj_summer_lemonade_set_01.png` | `903×784` | Transparent | `05_Summer_Lemonade_Pitcher_Glasses_b6518835_1061a3e3.jpg` |
| `asset_pet_dog_sheepdog_wagging` | `pet` | `/assets/pets/pet_dog_sheepdog_wagging_01.png` | `786×734` | Transparent | `04_Fluffy_Cream_Sheepdog_Puppy_Wagging_66d56887_642389a1.jpg` |
| `asset_pet_bunny_caramel_idle` | `pet` | `/assets/pets/pet_bunny_caramel_idle_01.png` | `769×826` | Transparent | `05_Lop_Eared_Caramel_Bunny_d9e007d4_21f40a8f.jpg` |
| `asset_ui_portrait_frame_linen` | `ui_nineslice` | `/assets/ui/frames/ui_portrait_frame_linen_01.png` | `915×920` | Transparent | `03_Stitched_Linen_Circular_Portrait_Frame_6bab6524_7be46985.jpg` |
| `asset_ui_hud_dock_linen` | `ui_nineslice` | `/assets/ui/frames/ui_hud_dock_linen_01.png` | `910×660` | Transparent | `04_Linen_HUD_Dock_Panel_a67b8786_2e502eca.jpg` |
| `asset_ui_popover_linen` | `ui_nineslice` | `/assets/ui/frames/ui_popover_linen_01.png` | `972×969` | Transparent | `05_Linen_Popover_Box_8506f8bc_5646daa4.jpg` |
| `asset_ui_showcase_card_paper` | `ui_nineslice` | `/assets/ui/frames/ui_showcase_card_paper_01.png` | `920×942` | Transparent | `05_Pressed_Paper_Item_Showcase_Card_da8075a2_36292bef.jpg` |
| `asset_ui_divider_wood_leaf` | `ui_control` | `/assets/ui/controls/ui_divider_wood_leaf_01.png` | `950×201` | Transparent | `04_Wooden_Divider_Rule_Leaf_Centerpiece_bc29cfb3_631a33cc.jpg` |
| `asset_ui_toggle_track_off` | `ui_control` | `/assets/ui/controls/ui_toggle_track_off_01.png` | `834×406` | Transparent | `03_Soft_Linen_Toggle_Track_Off_0a86b1b2_07250f3e.jpg` |
| `asset_ui_toggle_track_on` | `ui_control` | `/assets/ui/controls/ui_toggle_track_on_01.png` | `790×402` | Transparent | `04_Meadow_Sage_Toggle_Track_On_7db8627c_2eed1b73.jpg` |
| `asset_ui_toggle_handle_cream` | `ui_control` | `/assets/ui/controls/ui_toggle_handle_cream_01.png` | `721×721` | Transparent | `05_Cream_Toggle_Handle_Circle_2627a940_94a4d710.jpg` |
| `asset_ui_icon_furniture_armchair` | `ui_icon` | `/assets/ui/icons/ui_icon_furniture_armchair_01.png` | `908×905` | Transparent | `04_Cozy_Armchair_Furniture_05c11fab_281334c2.jpg` |
| `asset_ui_icon_plants_sprout` | `ui_icon` | `/assets/ui/icons/ui_icon_plants_sprout_01.png` | `699×713` | Transparent | `05_Potted_Sprout_Plants_45a9bc7e_a76e73f0.jpg` |
| `asset_fx_water_droplets` | `fx` | `/assets/fx/fx_water_droplets_01.png` | `847×705` | Transparent | `03_Soft_Sky_Blue_Water_Droplet_Trio_3e0e16f9_8a062306.jpg` |
| `asset_fx_teacup_steam_wisp` | `fx` | `/assets/fx/fx_teacup_steam_wisp_01.png` | `511×937` | Transparent | `04_Cozy_Curling_Teacup_Steam_Wisp_70e6b2a1_2f2d980b.jpg` |
| `asset_fx_sleepy_z` | `fx` | `/assets/fx/fx_sleepy_z_01.png` | `645×800` | Transparent | `05_Hand_Lettered_Sleepy_Z_Slate_Blue_49ba1461_bd669fdc.jpg` |

## Batch 04 — Imported & Organized Assets (6 Files)

| Asset ID | Category | Organized PNG Path | Dimensions | Mode | Preserved Original (`originals/batch_04/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_obj_art_easel_trolley` | `furniture` | `/assets/objects/studio/obj_art_easel_trolley_01.png` | `946×972` | Transparent | `06_Art_Studio_Wooden_Easel_Trolley_7648b8c2_d32f773e.jpg` |
| `asset_obj_lamp_floor_lit` | `furniture` | `/assets/objects/lighting/obj_lamp_floor_lit_01.png` | `419×942` | Transparent | `06_Brass_Pleated_Floor_Lamp_Lit_d0ec7360_85c2ae0f.jpg` |
| `asset_face_brows_soft_rounded` | `character_face` | `/assets/characters/faces/face_brows_soft_rounded_01.png` | `766×111` | Transparent | `06_Brows_Soft_Rounded_ef0c605e_34218ac4.jpg` |
| `asset_obj_butcher_block_island` | `furniture` | `/assets/objects/kitchen/obj_butcher_block_island_01.png` | `877×813` | Transparent | `06_Butcher_Block_Counter_Island_8e4424fe_17cf807f.jpg` |
| `asset_acc_messenger_satchel` | `clothing` | `/assets/characters/clothing/clothing_accessory_satchel_01.png` | `848×607` | Transparent | `06_Canvas_Crossbody_Messenger_Satchel_5388bb56_2df88d2d.jpg` |
| `asset_ui_icon_kitchen_teacup` | `ui_icon` | `/assets/ui/icons/ui_icon_kitchen_teacup_01.png` | `913×912` | Transparent | `06_Ceramic_Teacup_Kitchen_Food_807c7b11_dc8102d1.jpg` |

## Batch 05 — Imported & Organized Assets (30 Files)

| Asset ID | Category | Organized PNG Path | Dimensions | Mode | Preserved Original (`originals/batch_05/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_cloth_top_vest` | `clothing` | `/assets/characters/clothing/clothing_top_vest_01.png` | `714×726` | Transparent | `06_Pine_Teal_Botanist_Vest_f05e58ce_8a84f15c.jpg` |
| `asset_furn_rug_woven` | `furniture` | `/assets/objects/decor/obj_rug_woven_01.png` | `955×905` | Transparent | `07_Harvest_Braided_Oval_Floor_Rug_21a1d26e_383d8f82.jpg` |
| `asset_fx_confetti_burst` | `fx` | `/assets/fx/fx_confetti_burst_01.png` | `822×939` | Transparent | `07_Festive_Paper_Confetti_Swirl_7f2302e2_3a2995e2.jpg` |
| `asset_floor_cream_oat_checker` | `room_surface` | `/assets/rooms/floors/floor_cream_oat_checker_01.png` | `1024×1024` | Seamless Opaque | `06_Seamless_Cream_Oat_Checkerboard_Floor_c3e9557f_e58f2bff.jpg` |
| `asset_char_pose_reading` | `character_reference` | `/assets/characters/poses/char_pose_reading_01.png` | `358×964` | Transparent | `06_Holding_Open_Book_Reading_c18ccc76_e0729ac0.jpg` |
| `asset_face_brows_gently_arched` | `character_face` | `/assets/characters/faces/face_brows_gently_arched_01.png` | `1101×148` | Transparent | `07_Brows_Gently_Arched_efea8cf3_2f49efde.jpg` |
| `asset_cloth_jacket_track_knit` | `clothing` | `/assets/characters/clothing/clothing_jacket_track_knit_01.png` | `785×856` | Transparent | `06_Cozy_Knit_Athletic_Track_Jacket_6549a704_f89c22b3.jpg` |
| `asset_cloth_blazer_velvet_green` | `clothing` | `/assets/characters/clothing/clothing_blazer_velvet_green_01.png` | `845×863` | Transparent | `07_Formal_Forest_Green_Velvet_Blazer_9a5206f2_f163f9f3.jpg` |
| `asset_acc_beanie_mustard` | `clothing` | `/assets/characters/clothing/clothing_accessory_beanie_mustard_01.png` | `801×768` | Transparent | `07_Cozy_Mustard_Knit_Beanie_1589f974_b5e516e7.jpg` |
| `asset_obj_nightstand_oak` | `furniture` | `/assets/objects/bedroom/obj_nightstand_oak_01.png` | `771×811` | Transparent | `06_Oak_Nightstand_Brass_Handle_31849d2e_6cb750d7.jpg` |
| `asset_obj_apothecary_cabinet_sage` | `furniture` | `/assets/objects/storage/obj_apothecary_cabinet_sage_01.png` | `580×940` | Transparent | `06_Painted_Sage_Apothecary_Cabinet_fc20f58a_b7c16750.jpg` |
| `asset_obj_bookshop_checkout_desk` | `furniture` | `/assets/objects/bookshop/obj_bookshop_checkout_desk_01.png` | `958×840` | Transparent | `07_Bookshop_Wooden_Checkout_Desk_f62de23a_01aeb56b.jpg` |
| `asset_obj_street_lantern_iron` | `furniture` | `/assets/world/props/obj_street_lantern_iron_01.png` | `417×959` | Transparent | `06_Wrought_Iron_Vintage_Street_Lantern_ef14afc6_f1ccb75f.jpg` |
| `asset_obj_painting_sunlit_hills` | `furniture` | `/assets/objects/decor/obj_painting_sunlit_hills_01.png` | `906×789` | Transparent | `06_Sunlit_Hills_Gouache_Painting_26caf25e_ffd947a8.jpg` |
| `asset_obj_sunflower_pot` | `furniture` | `/assets/objects/plants/obj_sunflower_pot_01.png` | `704×932` | Transparent | `06_Summer_Sunflower_Pot_7ebbcfdc_0345baff.jpg` |
| `asset_obj_autumn_pumpkin_trio` | `prop` | `/assets/objects/decor/obj_autumn_pumpkin_trio_01.png` | `898×872` | Transparent | `07_Autumn_Carved_Ceramic_Pumpkin_Trio_b9c7a4ec_e10e7007.jpg` |
| `asset_obj_cake_cloche_berry` | `prop` | `/assets/objects/bakery/obj_cake_cloche_berry_01.png` | `765×964` | Transparent | `06_Glass_Cake_Cloche_Pedestal_Berry_Cake_df342eb1_5c861123.jpg` |
| `asset_obj_burlap_flour_sacks` | `prop` | `/assets/objects/bakery/obj_burlap_flour_sacks_01.png` | `863×857` | Transparent | `07_Burlap_Flour_Sacks_Wooden_Scoop_a5adcb14_e9949a4d.jpg` |
| `asset_obj_plate_pancakes` | `prop` | `/assets/objects/food/obj_plate_pancakes_01.png` | `850×869` | Transparent | `06_Plate_Warm_Pancakes_With_Butter_36d453f9_fa034681.jpg` |
| `asset_obj_teapot_and_scones` | `prop` | `/assets/objects/food/obj_teapot_and_scones_01.png` | `1824×962` | Transparent | `06_Tea_Plate_Teapot_and_Scones_df00c4e2_6f6b0665.jpg` |
| `asset_prop_paintbrush_palette` | `prop` | `/assets/objects/handheld/prop_paintbrush_palette_01.png` | `766×663` | Transparent | `06_Wooden_Paintbrush_Palette_7269b45a_bcb96576.jpg` |
| `asset_prop_bakery_bag_baguette` | `prop` | `/assets/objects/handheld/prop_bakery_bag_baguette_01.png` | `501×909` | Transparent | `07_Paper_Bakery_Bag_Baguette_aeba52ff_45102994.jpg` |
| `asset_pet_bird_bluebird_perched` | `pet` | `/assets/pets/pet_bird_bluebird_perched_01.png` | `734×763` | Transparent | `06_Plump_Bluebird_Perched_f31be23b_16211e94.jpg` |
| `asset_pet_goldfish_bowl` | `pet` | `/assets/pets/pet_goldfish_bowl_01.png` | `766×765` | Transparent | `07_Round_Glass_Bowl_Orange_Goldfish_ac1ee3b9_f7a51e34.jpg` |
| `asset_ui_bookmark_tab_terracotta` | `ui_control` | `/assets/ui/controls/ui_bookmark_tab_terracotta_01.png` | `326×897` | Transparent | `06_Cozy_Terracotta_Bookmark_Tab_2b636495_92eb6d13.jpg` |
| `asset_ui_checkbox_unchecked` | `ui_control` | `/assets/ui/controls/ui_checkbox_unchecked_01.png` | `650×652` | Transparent | `06_Hand_Inked_Checkbox_Unchecked_0fc18439_d33b6fe4.jpg` |
| `asset_ui_checkbox_checked_sage` | `ui_control` | `/assets/ui/controls/ui_checkbox_checked_sage_01.png` | `747×739` | Transparent | `07_Hand_Inked_Checkbox_Checked_Sage_b4bbbbb3_f410c764.jpg` |
| `asset_ui_tooltip_frame_linen` | `ui_nineslice` | `/assets/ui/frames/ui_tooltip_frame_linen_01.png` | `962×964` | Transparent | `06_Linen_Tooltip_Frame_030a58b3_5dc3b6ff.jpg` |
| `asset_ui_speech_bubble_cream` | `ui_nineslice` | `/assets/ui/frames/ui_speech_bubble_cream_01.png` | `885×780` | Transparent | `07_Cream_Speech_Bubble_Frame_b234f80e_7268020a.jpg` |
| `asset_fx_dust_puff_cloud` | `fx` | `/assets/fx/fx_dust_puff_cloud_01.png` | `827×734` | Transparent | `06_Soft_Cream_Puff_Dust_Cloud_eddda52c_3f40088c.jpg` |

## Batch 06 — Imported & Organized Assets (11 Files)

| Asset ID | Category | Organized PNG Path | Dimensions | Mode | Preserved Original (`originals/batch_06/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_cloth_bot_trousers` | `clothing` | `/assets/characters/clothing/clothing_bottom_trousers_01.png` | `456×881` | Transparent | `07_Walnut_Corduroy_Trousers_6c173a40_42cb0230.jpg` |
| `asset_ui_ns_decorative_modal` | `ui_nineslice` | `/assets/ui/nineslice/ui_nineslice_decorative_modal_01.png` | `1532×1531` | Transparent | `07_UI_Panel_Parchment_Dialog_Frame_9cf2442a_3360e149.jpg` |
| `asset_floor_terracotta_tile` | `room_surface` | `/assets/rooms/floors/floor_terracotta_tile_01.png` | `1024×1024` | Seamless Opaque | `07_Seamless_Warm_Terracotta_Tile_Floor_b80928bd_ef108240.jpg` |
| `asset_obj_dining_table_round_oak` | `furniture` | `/assets/objects/kitchen/obj_dining_table_round_oak_01.png` | `824×663` | Transparent | `07_Round_Wooden_Dining_Table_c837d190_05ddb70d.jpg` |
| `asset_char_pose_sipping_mug` | `character_reference` | `/assets/characters/poses/char_pose_sipping_mug_01.png` | `344×961` | Transparent | `07_Sipping_From_Ceramic_Mug_8c813594_2bc875c5.jpg` |
| `asset_obj_stone_garden_birdbath` | `furniture` | `/assets/world/props/obj_stone_garden_birdbath_01.png` | `865×814` | Transparent | `07_Stone_Garden_Birdbath_d5d6869a_3e0033f7.jpg` |
| `asset_obj_iced_berry_lemonade` | `prop` | `/assets/objects/food/obj_iced_berry_lemonade_01.png` | `493×930` | Transparent | `07_Tall_Glass_Iced_Berry_Lemonade_e8316754_c2d06da6.jpg` |
| `asset_ui_icon_relationships_hearts` | `ui_icon` | `/assets/ui/icons/ui_icon_relationships_hearts_01.png` | `526×639` | Transparent | `07_Two_Linked_Hearts_Relationships_ef05c014_2d52a573.jpg` |
| `asset_obj_pendulum_wall_clock` | `furniture` | `/assets/objects/decor/obj_pendulum_wall_clock_01.png` | `464×967` | Transparent | `07_Vintage_Wooden_Pendulum_Clock_34d17604_31365410.jpg` |
| `asset_obj_ladder_towel_rack` | `furniture` | `/assets/objects/bathroom/obj_ladder_towel_rack_01.png` | `431×969` | Transparent | `07_Wooden_Ladder_Towel_Rack_b21f7d9b_66979e95.jpg` |
| `asset_obj_writing_desk_cubbies` | `furniture` | `/assets/objects/living/obj_writing_desk_cubbies_01.png` | `821×809` | Transparent | `07_Writing_Desk_Stationery_Cubbies_53d4fbf5_09e9994a.jpg` |

## Batch 07 — Imported & Organized Assets (24 Files)

| Asset ID | Category | Organized PNG Path | Dimensions | Mode | Preserved Original (`originals/batch_07/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_furn_window_arch` | `furniture` | `/assets/objects/windows/obj_window_arch_01.png` | `905×942` | Transparent | `08_Arched_Garden_Window_Open_Curtains_60a6a83a_264cf0d0.jpg` |
| `asset_cloth_bot_skirt` | `clothing` | `/assets/characters/clothing/clothing_bottom_skirt_01.png` | `747×896` | Transparent | `08_Mulberry_Pleated_Midi_Skirt_a20b23ec_ce7e6157.jpg` |
| `asset_obj_autumn_leaf_wreath` | `furniture` | `/assets/objects/decor/obj_autumn_leaf_wreath_01.png` | `905×904` | Transparent | `08_Autumn_Dried_Maple_Leaf_Wreath_375ef1d3_9f68b44b.jpg` |
| `asset_fx_selection_ring_gold` | `fx` | `/assets/fx/fx_selection_ring_gold_01.png` | `849×581` | Transparent | `08_Dotted_Warm_Gold_Floor_Selection_Ring_04a3aee6_892dd9c0.jpg` |
| `asset_ui_button_wooden_frame` | `ui_nineslice` | `/assets/ui/frames/ui_button_wooden_frame_01.png` | `1516×1265` | Transparent | `08_Button_Wooden_Frame_9f1f2ed2_12272f4d.jpg` |
| `asset_char_pose_wave` | `character_reference` | `/assets/characters/poses/char_pose_wave_01.png` | `402×961` | Transparent | `08_Friendly_Raised_Hand_Wave_9c2bca7c_82ec84a0.jpg` |
| `asset_face_brows_thick_expressive` | `character_face` | `/assets/characters/faces/face_brows_thick_expressive_01.png` | `1214×162` | Transparent | `08_Brows_Thick_Expressive_cd44ae86_d513101f.jpg` |
| `asset_cloth_dress_tulle_rose` | `clothing` | `/assets/characters/clothing/clothing_dress_tulle_rose_01.png` | `861×914` | Transparent | `08_Storybook_Party_Tulle_Dress_Rose_Clay_9f2a1e83_cd518cb5.jpg` |
| `asset_acc_wooden_bead_headphones` | `clothing` | `/assets/characters/clothing/clothing_accessory_headphones_wood_01.png` | `816×922` | Transparent | `08_Wooden_Bead_Headphones_550c8d7f_21ed4d03.jpg` |
| `asset_obj_record_player_credenza` | `furniture` | `/assets/objects/living/obj_record_player_credenza_01.png` | `807×694` | Transparent | `08_Low_Wooden_Record_Player_Credenza_86bb180d_ea4eb9f3.jpg` |
| `asset_obj_kitchen_chair_spindle` | `furniture` | `/assets/objects/kitchen/obj_kitchen_chair_spindle_01.png` | `588×927` | Transparent | `08_Spindle_Back_Wooden_Kitchen_Chair_d6f41372_c0e76792.jpg` |
| `asset_obj_dressing_mirror_oval` | `furniture` | `/assets/objects/bedroom/obj_dressing_mirror_oval_01.png` | `654×984` | Transparent | `08_Carved_Oval_Dressing_Mirror_fdf97639_d8da5ed0.jpg` |
| `asset_obj_seagrass_laundry_hamper` | `furniture` | `/assets/objects/bathroom/obj_seagrass_laundry_hamper_01.png` | `726×863` | Transparent | `08_Woven_Seagrass_Laundry_Hamper_1e752aab_12d9c6d3.jpg` |
| `asset_obj_pet_cushion_bed` | `furniture` | `/assets/objects/pets/obj_pet_cushion_bed_01.png` | `839×634` | Transparent | `08_Quilted_Woven_Pet_Cushion_Bed_c3c1a448_d67e486a.jpg` |
| `asset_obj_paper_fairy_lights` | `furniture` | `/assets/objects/lighting/obj_paper_fairy_lights_01.png` | `885×919` | Transparent | `08_Warm_Glowing_Paper_Fairy_Lights_4168c90f_366b876a.jpg` |
| `asset_obj_flower_shop_stand` | `furniture` | `/assets/objects/shops/obj_flower_shop_stand_01.png` | `893×957` | Transparent | `08_Flower_Shop_Tiered_Bucket_Stand_d8e991ab_77312965.jpg` |
| `asset_obj_bakery_checkout_counter` | `furniture` | `/assets/objects/bakery/obj_bakery_checkout_counter_01.png` | `915×775` | Transparent | `08_Warm_Oak_Bakery_Checkout_Counter_ff5d1c9c_085049f7.jpg` |
| `asset_obj_picket_garden_fence` | `furniture` | `/assets/world/props/obj_picket_garden_fence_01.png` | `948×724` | Transparent | `08_Wooden_Picket_Garden_Fence_Segment_a9f51735_bb5500da.jpg` |
| `asset_obj_chamomile_glass_teapot` | `prop` | `/assets/objects/food/obj_chamomile_glass_teapot_01.png` | `899×783` | Transparent | `08_Frosted_Chamomile_Teapot_325ebbc1_a78b095d.jpg` |
| `asset_prop_woven_picnic_basket` | `prop` | `/assets/objects/handheld/prop_woven_picnic_basket_01.png` | `788×828` | Transparent | `08_Woven_Picnic_Basket_d9a23603_0f2aacea.jpg` |
| `asset_ui_btn_walnut_normal` | `ui_control` | `/assets/ui/controls/ui_btn_walnut_normal_01.png` | `943×712` | Transparent | `08_Walnut_Primary_Button_Normal_6ea4b0b8_59c7515f.jpg` |
| `asset_ui_dropdown_chevron_cocoa` | `ui_control` | `/assets/ui/controls/ui_dropdown_chevron_cocoa_01.png` | `688×625` | Transparent | `08_Dropdown_Chevron_Arrow_Cocoa_Ink_1734de54_94dc4545.jpg` |
| `asset_ui_icon_search_magnifying_lens` | `ui_icon` | `/assets/ui/icons/ui_icon_search_magnifying_lens_01.png` | `643×846` | Transparent | `08_Warm_Brass_Magnifying_Lens_Icon_92fdaf1c_5fb12bb9.jpg` |
| `asset_ui_icon_routines_clock` | `ui_icon` | `/assets/ui/icons/ui_icon_routines_clock_01.png` | `910×913` | Transparent | `08_Sunlit_Clock_Face_Routines_bdc8055e_06120d21.jpg` |

## Batch 08 — Imported & Organized Assets (77 Files)

| Asset ID | Category | Organized PNG Path | Dimensions | Mode | Preserved Original (`originals/batch_08/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_import_arched_garden_window_closed_curtains` | `furniture` | `/assets/objects/decor/obj_arched_garden_window_closed_curtains.png` | `930×994` | Transparent | `09_Arched_Garden_Window_Closed_Curtains_0b17acc4.jpg` |
| `asset_import_autumn_plaid_flannel_throw` | `furniture` | `/assets/objects/bedroom/obj_autumn_plaid_flannel_throw.png` | `945×758` | Transparent | `09_Autumn_Plaid_Flannel_Throw_5da63f31.jpg` |
| `asset_import_basket_fresh_croissants` | `food` | `/assets/objects/food/obj_basket_fresh_croissants.png` | `920×671` | Transparent | `09_Basket_Fresh_Croissants_9bb99edd.jpg` |
| `asset_import_brows_calm_straight` | `character_face` | `/assets/characters/faces/obj_brows_calm_straight.png` | `800×113` | Transparent | `09_Brows_Calm_Straight_83ab8c39.jpg` |
| `asset_import_ceramic_mushroom_bedside_lamp` | `furniture` | `/assets/objects/lighting/obj_ceramic_mushroom_bedside_lamp.png` | `782×793` | Transparent | `09_Ceramic_Mushroom_Bedside_Lamp_ad74381c.jpg` |
| `asset_import_ceramic_twin_pet_food_water_bowls` | `pet` | `/assets/pets/obj_ceramic_twin_pet_food_water_bowls.png` | `896×418` | Transparent | `09_Ceramic_Twin_Pet_Food_Water_Bowls_a3eb08f4.jpg` |
| `asset_import_cottage_house_rooms_locations` | `pet` | `/assets/pets/obj_cottage_house_rooms_locations.png` | `893×859` | Transparent | `09_Cottage_House_Rooms_Locations_63046933.jpg` |
| `asset_import_cozy_ceramic_fireplace_stove` | `furniture` | `/assets/objects/decor/obj_cozy_ceramic_fireplace_stove.png` | `487×946` | Transparent | `09_Cozy_Ceramic_Fireplace_Stove_d0d5e95c.jpg` |
| `asset_import_laughing_with_clasped_hands` | `furniture` | `/assets/objects/decor/obj_laughing_with_clasped_hands.png` | `340×962` | Transparent | `09_Laughing_With_Clasped_Hands_6c933ffa.jpg` |
| `asset_import_leather_garden_backpack` | `furniture` | `/assets/objects/decor/obj_leather_garden_backpack.png` | `789×851` | Transparent | `09_Leather_Garden_Backpack_70237a50.jpg` |
| `asset_import_pet_shop_grooming_treats_counter` | `pet` | `/assets/pets/obj_pet_shop_grooming_treats_counter.png` | `961×899` | Transparent | `09_Pet_Shop_Grooming_Treats_Counter_b2b89b80.jpg` |
| `asset_import_quilted_garden_vest_seed_pockets` | `clothing` | `/assets/characters/clothing/obj_quilted_garden_vest_seed_pockets.png` | `658×877` | Transparent | `09_Quilted_Garden_Vest_Seed_Pockets_cf0029ea.jpg` |
| `asset_cloth_bot_jeans` | `clothing` | `/assets/characters/clothing/clothing_bottom_jeans_01.png` | `454×934` | Transparent | `09_Rolled_Cuff_Dark_Denim_Jeans_0770bb4b.jpg` |
| `asset_import_rustic_wooden_mailbox_wildflowers` | `world` | `/assets/world/facades/obj_rustic_wooden_mailbox_wildflowers.png` | `392×916` | Transparent | `09_Rustic_Wooden_Mailbox_Wildflowers_a2ede482.jpg` |
| `asset_ref_duplicate_rustic_wooden_mailbox_wildflowers` | `asset_reference` | `/assets/references/ref_duplicate_rustic_wooden_mailbox_wildflowers.png` | `1024×1024` | Seamless Opaque | `09_Rustic_Wooden_Mailbox_Wildflowers_b7b155af.jpg` |
| `asset_import_stack_vintage_clothbound_books` | `furniture` | `/assets/objects/decor/obj_stack_vintage_clothbound_books.png` | `872×722` | Transparent | `09_Stack_Vintage_Clothbound_Books_f61393e6.jpg` |
| `asset_import_sun_moon_daylight_dial_medallion` | `ui` | `/assets/ui/frames/obj_sun_moon_daylight_dial_medallion.png` | `919×919` | Transparent | `09_Sun_Moon_Daylight_Dial_Medallion_ca8cd3bc.jpg` |
| `asset_import_tiered_brass_marble_pastry_stand` | `food` | `/assets/objects/food/obj_tiered_brass_marble_pastry_stand.png` | `661×943` | Transparent | `09_Tiered_Brass_Marble_Pastry_Stand_0a0c3318.jpg` |
| `asset_import_vintage_brass_hand_bell` | `furniture` | `/assets/objects/decor/obj_vintage_brass_hand_bell.png` | `504×905` | Transparent | `09_Vintage_Brass_Hand_Bell_e10647f7.jpg` |
| `asset_import_wall_mounted_spice_dish_rack` | `furniture` | `/assets/objects/storage/obj_wall_mounted_spice_dish_rack.png` | `702×928` | Transparent | `09_Wall_Mounted_Spice_Dish_Rack_fa83d73f.jpg` |
| `asset_import_warm_parchment_progress_bar_casing` | `ui` | `/assets/ui/frames/obj_warm_parchment_progress_bar_casing.png` | `1005×290` | Transparent | `09_Warm_Parchment_Progress_Bar_Casing_cd121a20.jpg` |
| `asset_import_wooden_bath_caddy_soap_duck` | `furniture` | `/assets/objects/bathroom/obj_wooden_bath_caddy_soap_duck.png` | `900×558` | Transparent | `09_Wooden_Bath_Caddy_Soap_Duck_62ac4478.jpg` |
| `asset_import_braided_cotton_oval_bath_mat` | `furniture` | `/assets/objects/bathroom/obj_braided_cotton_oval_bath_mat.png` | `971×759` | Transparent | `10_Braided_Cotton_Oval_Bath_Mat_c5f50cdc.jpg` |
| `asset_import_cheese_and_cracker_wooden_board` | `food` | `/assets/objects/food/obj_cheese_and_cracker_wooden_board.png` | `917×745` | Transparent | `10_Cheese_And_Cracker_Wooden_Board_190cfa32.jpg` |
| `asset_import_cotton_paper_inventory_slot_normal` | `ui` | `/assets/ui/frames/obj_cotton_paper_inventory_slot_normal.png` | `960×960` | Transparent | `10_Cotton_Paper_Inventory_Slot_Normal_e7f4711f.jpg` |
| `asset_import_cozy_knit_plush_bunny_toy` | `pet` | `/assets/pets/obj_cozy_knit_plush_bunny_toy.png` | `712×853` | Transparent | `10_Cozy_Knit_Plush_Bunny_Toy_799c4f2a.jpg` |
| `asset_import_cozy_village_market_awning_stall` | `world` | `/assets/world/facades/obj_cozy_village_market_awning_stall.png` | `988×930` | Transparent | `10_Cozy_Village_Market_Awning_Stall_30f433b1.jpg` |
| `asset_import_footstool_pouf_dusty_plum` | `furniture` | `/assets/objects/bedroom/obj_footstool_pouf_dusty_plum.png` | `797×688` | Transparent | `10_Footstool_Pouf_Dusty_Plum_47399510.jpg` |
| `asset_import_hand_thrown_ceramic_speckled_vase` | `furniture` | `/assets/objects/bedroom/obj_hand_thrown_ceramic_speckled_vase.png` | `568×757` | Transparent | `10_Hand_Thrown_Ceramic_Speckled_Vase_2574a043.jpg` |
| `asset_import_honey_gold_progress_fill_bar` | `ui` | `/assets/ui/frames/obj_honey_gold_progress_fill_bar.png` | `944×265` | Transparent | `10_Honey_Gold_Progress_Fill_Bar_db3712d1.jpg` |
| `asset_cloth_bot_shorts` | `clothing` | `/assets/characters/clothing/clothing_bottom_shorts_01.png` | `697×602` | Transparent | `10_Honey_Linen_Summer_Shorts_d7deb2e4.jpg` |
| `asset_import_leather_storybook_journal_worlds_saves` | `furniture` | `/assets/objects/decor/obj_leather_storybook_journal_worlds_saves.png` | `909×908` | Transparent | `10_Leather_Storybook_Journal_Worlds_Saves_52982147.jpg` |
| `asset_import_mouth_warm_gentle_smile` | `character_face` | `/assets/characters/faces/obj_mouth_warm_gentle_smile.png` | `538×226` | Transparent | `10_Mouth_Warm_Gentle_Smile_104522cd.jpg` |
| `asset_import_painted_cream_chest_of_drawers` | `furniture` | `/assets/objects/storage/obj_painted_cream_chest_of_drawers.png` | `830×811` | Transparent | `10_Painted_Cream_Chest_Of_Drawers_3a3be2b0.jpg` |
| `asset_import_retro_cream_breadbox_toaster_set` | `food` | `/assets/objects/food/obj_retro_cream_breadbox_toaster_set.png` | `963×501` | Transparent | `10_Retro_Cream_Breadbox_Toaster_Set_35b65ff5.jpg` |
| `asset_import_schoolroom_wooden_chalkboard_tray` | `furniture` | `/assets/objects/decor/obj_schoolroom_wooden_chalkboard_tray.png` | `847×948` | Transparent | `10_Schoolroom_Wooden_Chalkboard_Tray_a9995153.jpg` |
| `asset_import_stitched_cloth_notification_toast` | `pet` | `/assets/pets/obj_stitched_cloth_notification_toast.png` | `862×518` | Transparent | `10_Stitched_Cloth_Notification_Toast_15547730.jpg` |
| `asset_import_striped_linen_bakery_window_awning` | `world` | `/assets/world/facades/obj_striped_linen_bakery_window_awning.png` | `792×711` | Transparent | `10_Striped_Linen_Bakery_Window_Awning_d35b8b09.jpg` |
| `asset_import_sunlit_summer_straw_sundress` | `clothing` | `/assets/characters/clothing/obj_sunlit_summer_straw_sundress.png` | `606×920` | Transparent | `10_Sunlit_Summer_Straw_Sundress_58107337.jpg` |
| `asset_import_surprised_joyful_reaction` | `furniture` | `/assets/objects/decor/obj_surprised_joyful_reaction.png` | `515×965` | Transparent | `10_Surprised_Joyful_Reaction_53f0e797.jpg` |
| `asset_import_tiny_pressed_flower_hair_clips` | `clothing` | `/assets/characters/clothing/obj_tiny_pressed_flower_hair_clips.png` | `627×652` | Transparent | `10_Tiny_Pressed_Flower_Hair_Clips_fcd593d2.jpg` |
| `asset_import_warm_paneled_wooden_cottage_door` | `world` | `/assets/world/facades/obj_warm_paneled_wooden_cottage_door.png` | `652×964` | Transparent | `10_Warm_Paneled_Wooden_Cottage_Door_ed5ee33c.jpg` |
| `asset_import_winter_evergreen_pine_garland_berries` | `decoration` | `/assets/objects/plants/obj_winter_evergreen_pine_garland_berries.png` | `980×548` | Transparent | `10_Winter_Evergreen_Pine_Garland_Berries_0b99a0c6.jpg` |
| `asset_import_wooden_sisal_cat_scratching_post` | `pet` | `/assets/pets/obj_wooden_sisal_cat_scratching_post.png` | `593×908` | Transparent | `10_Wooden_Sisal_Cat_Scratching_Post_fe94f2d7.jpg` |
| `asset_import_brass_candleholder_beeswax_taper` | `furniture` | `/assets/objects/lighting/obj_brass_candleholder_beeswax_taper.png` | `552×896` | Transparent | `11_Brass_Candleholder_Beeswax_Taper_3094f238.jpg` |
| `asset_import_copper_hanging_pot_rail` | `furniture` | `/assets/objects/decor/obj_copper_hanging_pot_rail.png` | `849×199` | Transparent | `11_Copper_Hanging_Pot_Rail_23a2ec77.jpg` |
| `asset_import_cotton_paper_inventory_slot_selected` | `ui` | `/assets/ui/frames/obj_cotton_paper_inventory_slot_selected.png` | `935×934` | Transparent | `11_Cotton_Paper_Inventory_Slot_Selected_bc195863.jpg` |
| `asset_import_cozy_clinic_wooden_checkup_desk` | `furniture` | `/assets/objects/decor/obj_cozy_clinic_wooden_checkup_desk.png` | `942×883` | Transparent | `11_Cozy_Clinic_Wooden_Checkup_Desk_e31cc600.jpg` |
| `asset_import_honeycomb_glass_jar` | `furniture` | `/assets/objects/storage/obj_honeycomb_glass_jar.png` | `733×823` | Transparent | `11_Honeycomb_Glass_Jar_30cc4197.jpg` |
| `asset_import_knitted_yarn_ball_toy` | `furniture` | `/assets/objects/decor/obj_knitted_yarn_ball_toy.png` | `854×844` | Transparent | `11_Knitted_Yarn_Ball_Toy_487f01d5.jpg` |
| `asset_import_leaning_forward_watering_plant` | `decoration` | `/assets/objects/plants/obj_leaning_forward_watering_plant.png` | `685×951` | Transparent | `11_Leaning_Forward_Watering_Plant_1f25de3f.jpg` |
| `asset_import_modular_wooden_cutaway_staircase` | `room` | `/assets/rooms/shells/obj_modular_wooden_cutaway_staircase.png` | `892×929` | Transparent | `11_Modular_Wooden_Cutaway_Staircase_2c094ab3.jpg` |
| `asset_import_mouth_cheerful_open_grin` | `character_face` | `/assets/characters/faces/obj_mouth_cheerful_open_grin.png` | `753×350` | Transparent | `11_Mouth_Cheerful_Open_Grin_aaa81b24.jpg` |
| `asset_import_paintbrush_and_palette_decorate` | `furniture` | `/assets/objects/decor/obj_paintbrush_and_palette_decorate.png` | `920×919` | Transparent | `11_Paintbrush_And_Palette_Decorate_bb6bfc59.jpg` |
| `asset_import_playful_woodland_cape_leaf_clasp` | `clothing` | `/assets/characters/clothing/obj_playful_woodland_cape_leaf_clasp.png` | `876×918` | Transparent | `11_Playful_Woodland_Cape_Leaf_Clasp_b7284baf.jpg` |
| `asset_import_retro_pastel_flip_phone` | `furniture` | `/assets/objects/decor/obj_retro_pastel_flip_phone.png` | `429×840` | Transparent | `11_Retro_Pastel_Flip_Phone_8d740a11.jpg` |
| `asset_import_round_bistro_table_bentwood_chairs` | `clothing` | `/assets/characters/clothing/obj_round_bistro_table_bentwood_chairs.png` | `885×602` | Transparent | `11_Round_Bistro_Table_Bentwood_Chairs_f922e2b5.jpg` |
| `asset_import_side_end_table_brass_pull` | `furniture` | `/assets/objects/tables/obj_side_end_table_brass_pull.png` | `720×862` | Transparent | `11_Side_End_Table_Brass_Pull_25b4b614.jpg` |
| `asset_import_vintage_wristwatch` | `furniture` | `/assets/objects/decor/obj_vintage_wristwatch.png` | `772×862` | Transparent | `11_Vintage_Wristwatch_aa6c257a.jpg` |
| `asset_import_warm_oak_knee_high_socks` | `clothing` | `/assets/characters/clothing/obj_warm_oak_knee_high_socks.png` | `600×889` | Transparent | `11_Warm_Oak_Knee_High_Socks_3e20458a.jpg` |
| `asset_import_winter_knitted_hearth_stockings` | `furniture` | `/assets/objects/decor/obj_winter_knitted_hearth_stockings.png` | `956×798` | Transparent | `11_Winter_Knitted_Hearth_Stockings_d5ee8b48.jpg` |
| `asset_import_bowl_fresh_leafy_salad` | `food` | `/assets/objects/food/obj_bowl_fresh_leafy_salad.png` | `795×752` | Transparent | `12_Bowl_Fresh_Leafy_Salad_489653b4.jpg` |
| `asset_import_brass_wrench_and_compass_workbench` | `furniture` | `/assets/objects/tables/obj_brass_wrench_and_compass_workbench.png` | `845×832` | Transparent | `12_Brass_Wrench_And_Compass_Workbench_949c2ced.jpg` |
| `asset_import_carrying_small_tray_both_hands` | `furniture` | `/assets/objects/decor/obj_carrying_small_tray_both_hands.png` | `361×957` | Transparent | `12_Carrying_Small_Tray_Both_Hands_e9f50fc5.jpg` |
| `asset_import_carved_oak_room_divider_archway` | `room` | `/assets/rooms/shells/obj_carved_oak_room_divider_archway.png` | `774×950` | Transparent | `12_Carved_Oak_Room_Divider_Archway_b1874134.jpg` |
| `asset_import_ceramic_jam_jar_gingham_lid` | `food` | `/assets/objects/food/obj_ceramic_jam_jar_gingham_lid.png` | `648×700` | Transparent | `12_Ceramic_Jam_Jar_Gingham_Lid_f49aa7ea.jpg` |
| `asset_cloth_shoe_flats` | `clothing` | `/assets/characters/clothing/clothing_shoe_flats_01.png` | `847×681` | Transparent | `12_Chestnut_Mary_Jane_Flats_30984c9c.jpg` |
| `asset_import_cozy_breakfast_banquette_bench` | `furniture` | `/assets/objects/tables/obj_cozy_breakfast_banquette_bench.png` | `968×574` | Transparent | `12_Cozy_Breakfast_Banquette_Bench_939ce003.jpg` |
| `asset_import_cozy_knitted_winter_boots` | `clothing` | `/assets/characters/clothing/obj_cozy_knitted_winter_boots.png` | `880×814` | Transparent | `12_Cozy_Knitted_Winter_Boots_4ab647cd.jpg` |
| `asset_import_cozy_wicker_pet_carrier_basket` | `pet` | `/assets/pets/obj_cozy_wicker_pet_carrier_basket.png` | `754×815` | Transparent | `12_Cozy_Wicker_Pet_Carrier_Basket_17d85fb1.jpg` |
| `asset_import_framed_pressed_fern_herbarium` | `decoration` | `/assets/objects/plants/obj_framed_pressed_fern_herbarium.png` | `873×988` | Transparent | `12_Framed_Pressed_Fern_Herbarium_b479c124.jpg` |
| `asset_import_mouth_playful_cat_smile` | `character_face` | `/assets/characters/faces/obj_mouth_playful_cat_smile.png` | `818×190` | Transparent | `12_Mouth_Playful_Cat_Smile_7df29259.jpg` |
| `asset_import_pastel_pink_bakery_pastry_box_bag` | `food` | `/assets/objects/food/obj_pastel_pink_bakery_pastry_box_bag.png` | `880×692` | Transparent | `12_Pastel_Pink_Bakery_Pastry_Box_Bag_996b9d81.jpg` |
| `asset_import_post_office_mail_sorting_cubbies` | `furniture` | `/assets/objects/decor/obj_post_office_mail_sorting_cubbies.png` | `907×854` | Transparent | `12_Post_Office_Mail_Sorting_Cubbies_929abd9e.jpg` |
| `asset_import_soft_checkered_silk_bandana` | `clothing` | `/assets/characters/clothing/obj_soft_checkered_silk_bandana.png` | `589×853` | Transparent | `12_Soft_Checkered_Silk_Bandana_c4c329a4.jpg` |
| `asset_import_winter_warm_star_paper_lantern` | `decoration` | `/assets/objects/plants/obj_winter_warm_star_paper_lantern.png` | `813×998` | Transparent | `12_Winter_Warm_Star_Paper_Lantern_ee026abd.jpg` |
| `asset_import_wooden_rocking_chair` | `clothing` | `/assets/characters/clothing/obj_wooden_rocking_chair.png` | `733×898` | Transparent | `12_Wooden_Rocking_Chair_891e43df.jpg` |

## Batch 09 — Imported & Organized Assets (19 Files)

| Asset ID | Category | Organized PNG Path | Dimensions | Mode | Preserved Original (`originals/batch_09/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_import_cinnamon_roll_linen_napkin` | `food` | `/assets/objects/food/obj_cinnamon_roll_linen_napkin.png` | `974×801` | Transparent | `13_Cinnamon_Roll_Linen_Napkin_5ad65a83.jpg` |
| `asset_cloth_shoe_sneakers` | `clothing` | `/assets/characters/clothing/clothing_shoe_sneakers_01.png` | `812×801` | Transparent | `13_Cream_Canvas_Sneakers_a9fcc8c6.jpg` |
| `asset_import_hanging_macrame_wall_shelf` | `furniture` | `/assets/objects/storage/obj_hanging_macrame_wall_shelf.png` | `865×931` | Transparent | `13_Hanging_Macrame_Wall_Shelf_2b4888fb.jpg` |
| `asset_import_mouth_serene_calm_line` | `character_face` | `/assets/characters/faces/obj_mouth_serene_calm_line.png` | `287×69` | Transparent | `13_Mouth_Serene_Calm_Line_1afa3884.jpg` |
| `asset_ui_ns_utility` | `ui_frame` | `/assets/ui/nineslice/ui_nineslice_neutral_utility_01.png` | `879×868` | Transparent | `13_Studio_Slate_Workbench_Panel_efdd680d.jpg` |
| `asset_import_mouth_surprised_joyful_o` | `character_face` | `/assets/characters/faces/obj_mouth_surprised_joyful_o.png` | `198×233` | Transparent | `14_Mouth_Surprised_Joyful_O_181b0850.jpg` |
| `asset_import_mug_hot_cocoa_marshmallows` | `food` | `/assets/objects/food/obj_mug_hot_cocoa_marshmallows.png` | `771×819` | Transparent | `14_Mug_Hot_Cocoa_Marshmallows_ea500f10.jpg` |
| `asset_ui_studio_studio_slate_inspector_field` | `ui_frame` | `/assets/ui/frames/ui_studio_slate_inspector_field.png` | `906×900` | Transparent | `14_Studio_Slate_Inspector_Field_ea5ecf8c.jpg` |
| `asset_cloth_shoe_slippers` | `clothing` | `/assets/characters/clothing/clothing_shoe_slippers_01.png` | `814×775` | Transparent | `14_Terracotta_Felt_House_Slippers_5bf1463b.jpg` |
| `asset_import_woven_wicker_basket_blankets` | `furniture` | `/assets/objects/bedroom/obj_woven_wicker_basket_blankets.png` | `860×826` | Transparent | `14_Woven_Wicker_Basket_Blankets_357ce0cc.jpg` |
| `asset_import_berry_jam_tart` | `food` | `/assets/objects/food/obj_berry_jam_tart.png` | `939×673` | Transparent | `15_Berry_Jam_Tart_e57afbff.jpg` |
| `asset_import_cheeks_soft_rosy_oval_blush` | `character_face` | `/assets/characters/faces/obj_cheeks_soft_rosy_oval_blush.png` | `769×223` | Transparent | `15_Cheeks_Soft_Rosy_Oval_Blush_4b99e722.jpg` |
| `asset_import_cozy_oatmeal_cardigan_shawl` | `clothing` | `/assets/characters/clothing/obj_cozy_oatmeal_cardigan_shawl.png` | `745×901` | Transparent | `15_Cozy_Oatmeal_Cardigan_Shawl_8eb6d048.jpg` |
| `asset_ui_studio_studio_slate_active_tab` | `ui_frame` | `/assets/ui/frames/ui_studio_slate_active_tab.png` | `870×869` | Transparent | `15_Studio_Slate_Active_Tab_c7d69474.jpg` |
| `asset_import_cheeks_subtle_freckled_blush` | `character_face` | `/assets/characters/faces/obj_cheeks_subtle_freckled_blush.png` | `820×258` | Transparent | `16_Cheeks_Subtle_Freckled_Blush_729ffac4.jpg` |
| `asset_import_picnic_sandwich_stack` | `food` | `/assets/objects/food/obj_picnic_sandwich_stack.png` | `954×865` | Transparent | `16_Picnic_Sandwich_Stack_0d1052ce.jpg` |
| `asset_import_soft_sage_bib_overalls` | `clothing` | `/assets/characters/clothing/obj_soft_sage_bib_overalls.png` | `358×936` | Transparent | `16_Soft_Sage_Bib_Overalls_0dbf1693.jpg` |
| `asset_import_storybook_modal_large_dialog_frame` | `ui` | `/assets/ui/frames/obj_storybook_modal_large_dialog_frame.png` | `972×971` | Transparent | `16_Storybook_Modal_Large_Dialog_Frame_c3c38fab.jpg` |
| `asset_import_storybook_modal_secondary_header_bar` | `ui` | `/assets/ui/frames/obj_storybook_modal_secondary_header_bar.png` | `942×488` | Transparent | `17_Storybook_Modal_Secondary_Header_Bar_1f4051a9.jpg` |

## Batch 10 — Imported & Organized Assets (41 Files)

| Asset ID | Category | Organized PNG Path | Dimensions | Mode | Preserved Original (`originals/batch_10/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_char_body_cozy_back` | `character_body` | `/assets/characters/bodies/body_cozy_back_01_d7b40cf0.png` | `826×2043` | Transparent | `body_cozy_back_01_d7b40cf0.jpg` |
| `asset_char_body_cozy` | `character_body` | `/assets/characters/bodies/body_cozy_front_01.png` | `770×1819` | Transparent | `body_cozy_front_01_c64655d3.jpg` |
| `asset_char_body_cozy_side` | `character_body` | `/assets/characters/bodies/body_cozy_side_01_41f25563.png` | `531×1911` | Transparent | `body_cozy_side_01_41f25563.jpg` |
| `asset_char_body_standard_back` | `character_body` | `/assets/characters/bodies/body_standard_back_01_d4911ede.png` | `861×1976` | Transparent | `body_standard_back_01_d4911ede.jpg` |
| `asset_char_body_standard` | `character_body` | `/assets/characters/bodies/body_standard_front_01.png` | `800×2071` | Transparent | `body_standard_front_01_ad27237b.jpg` |
| `asset_char_body_standard_side` | `character_body` | `/assets/characters/bodies/body_standard_side_01_f2274f51.png` | `535×2057` | Transparent | `body_standard_side_01_f2274f51.jpg` |
| `asset_char_body_tall_back` | `character_body` | `/assets/characters/bodies/body_tall_back_01_333aacf1.png` | `687×2222` | Transparent | `body_tall_back_01_333aacf1.jpg` |
| `asset_char_body_tall` | `character_body` | `/assets/characters/bodies/body_tall_front_01.png` | `736×2186` | Transparent | `body_tall_front_01_4d62f32b.jpg` |
| `asset_char_body_tall_side` | `character_body` | `/assets/characters/bodies/body_tall_side_01_4aa0c8ac.png` | `431×2127` | Transparent | `body_tall_side_01_4aa0c8ac.jpg` |
| `asset_ref_generating_gouache_storybook_ill` | `asset_reference` | `/assets/characters/references/ref_generating_gouache_storybook_ill.png` | `2048×2048` | Seamless Opaque | `Generating_gouache_storybook_ill…_50dc78b6.jpg` |
| `asset_ref_generating_gouache_storybook_ill_9efa21` | `asset_reference` | `/assets/characters/references/ref_generating_gouache_storybook_ill_817ac6ad.png` | `2048×2048` | Seamless Opaque | `Generating_gouache_storybook_ill…_817ac6ad.jpg` |
| `asset_hair_bob_front` | `character_hair` | `/assets/characters/hair/hair_bob_soft_front_01.png` | `1287×1253` | Transparent | `hair_bob_soft_front_01_29736955.jpg` |
| `asset_hair_bob_rear` | `character_hair` | `/assets/characters/hair/hair_bob_soft_rear_01.png` | `1188×1705` | Transparent | `hair_bob_soft_rear_01_0b24c4fb.jpg` |
| `asset_hair_braid_front` | `character_hair` | `/assets/characters/hair/hair_braid_side_front_01.png` | `895×1537` | Transparent | `hair_braid_side_front_01_60cb1595.jpg` |
| `asset_hair_braid_rear` | `character_hair` | `/assets/characters/hair/hair_braid_side_rear_01.png` | `972×1763` | Transparent | `hair_braid_side_rear_01_48d33ace.jpg` |
| `asset_hair_curly_front` | `character_hair` | `/assets/characters/hair/hair_curly_puff_front_01.png` | `1323×1006` | Transparent | `hair_curly_puff_front_01_40e46f15.jpg` |
| `asset_hair_curly_rear` | `character_hair` | `/assets/characters/hair/hair_curly_puff_rear_01.png` | `1425×1517` | Transparent | `hair_curly_puff_rear_01_20edc4f6.jpg` |
| `asset_hair_wavy_front` | `character_hair` | `/assets/characters/hair/hair_long_wavy_front_01.png` | `1761×1653` | Transparent | `hair_long_wavy_front_01_74200f15.jpg` |
| `asset_hair_wavy_rear` | `character_hair` | `/assets/characters/hair/hair_long_wavy_rear_01.png` | `1339×1609` | Transparent | `hair_long_wavy_rear_01_8886d1ae.jpg` |
| `asset_char_hair_hair_ponytail_rear_01` | `character_hair` | `/assets/characters/hair/hair_ponytail_rear_01_17e1a385.png` | `917×1703` | Transparent | `hair_ponytail_rear_01_17e1a385.jpg` |
| `asset_hair_crop_front` | `character_hair` | `/assets/characters/hair/hair_short_crop_front_01.png` | `1355×1344` | Transparent | `hair_short_crop_front_01_aaac579d.jpg` |
| `asset_hair_buns_front` | `character_hair` | `/assets/characters/hair/hair_twin_buns_front_01.png` | `1439×1379` | Transparent | `hair_twin_buns_front_01_2e7e7548.jpg` |
| `asset_hair_buns_rear` | `character_hair` | `/assets/characters/hair/hair_twin_buns_rear_01.png` | `1230×1302` | Transparent | `hair_twin_buns_rear_01_f2978b2e.jpg` |
| `asset_ref_image_png` | `asset_reference` | `/assets/characters/references/ref_image_png.png` | `850×690` | Seamless Opaque | `image.png_5396f58f.jpg` |
| `asset_ref_master_char_back_01` | `asset_reference` | `/assets/characters/references/ref_master_char_back_01.png` | `2048×2048` | Seamless Opaque | `master_char_back_01_e204763e.jpg` |
| `asset_ref_master_char_expressions_01` | `asset_reference` | `/assets/characters/references/ref_master_char_expressions_01.png` | `2048×2048` | Seamless Opaque | `master_char_expressions_01_69972778.jpg` |
| `asset_ref_master_char_expressions_02` | `asset_reference` | `/assets/characters/references/ref_master_char_expressions_02.png` | `2048×2048` | Seamless Opaque | `master_char_expressions_02_e814b51d.jpg` |
| `asset_ref_master_char_expressions_03` | `asset_reference` | `/assets/characters/references/ref_master_char_expressions_03.png` | `2048×2048` | Seamless Opaque | `master_char_expressions_03_6e7c57c9.jpg` |
| `asset_ref_master_char_front_01` | `asset_reference` | `/assets/characters/references/ref_master_char_front_01.png` | `2048×2048` | Seamless Opaque | `master_char_front_01_2aa4890c.jpg` |
| `asset_ref_master_char_side_01` | `asset_reference` | `/assets/characters/references/ref_master_char_side_01.png` | `2048×2048` | Seamless Opaque | `master_char_side_01_a0c982c3.jpg` |
| `asset_ref_master_clothing_sweater_01` | `asset_reference` | `/assets/references/ref_master_clothing_sweater_01.png` | `2048×2048` | Seamless Opaque | `master_clothing_sweater_01_6c1732d3.jpg` |
| `asset_ref_master_furniture_sofa_01` | `asset_reference` | `/assets/references/ref_master_furniture_sofa_01.png` | `2048×2048` | Seamless Opaque | `master_furniture_sofa_01_42ade329.jpg` |
| `asset_ref_master_prop_tea_01` | `asset_reference` | `/assets/references/ref_master_prop_tea_01.png` | `2048×2048` | Seamless Opaque | `master_prop_tea_01_6b1b1285.jpg` |
| `asset_ref_master_room_cutaway_01` | `asset_reference` | `/assets/references/ref_master_room_cutaway_01.png` | `2720×1530` | Seamless Opaque | `master_room_cutaway_01_0f3fbce6.jpg` |
| `asset_ref_master_ui_button_01` | `asset_reference` | `/assets/ui/frames/ref_master_ui_button_01.png` | `2048×2048` | Seamless Opaque | `master_ui_button_01_0b545950.jpg` |
| `asset_ref_master_ui_panel_01` | `asset_reference` | `/assets/ui/frames/ref_master_ui_panel_01.png` | `2048×2048` | Seamless Opaque | `master_ui_panel_01_91cdbffe.jpg` |
| `asset_ui_ns_warm_panel` | `ui_frame` | `/assets/ui/nineslice/ui_nineslice_warm_illustrated_01.png` | `989×989` | Transparent | `Parchment_UI_frame_texture_3ccca649.jpg` |
| `asset_ui_ns_paper_card` | `ui_frame` | `/assets/ui/nineslice/ui_nineslice_pressed_paper_01.png` | `1011×1011` | Transparent | `Pressed_cotton_paper_UI_frame_41679677.jpg` |
| `asset_ui_ns_soft_rounded` | `ui_frame` | `/assets/ui/nineslice/ui_nineslice_soft_rounded_01.png` | `939×713` | Transparent | `UI_frame_texture_design_fd8b3981.jpg` |
| `asset_ui_ns_wood_plaque` | `ui_frame` | `/assets/ui/nineslice/ui_nineslice_handcrafted_wood_01.png` | `870×868` | Transparent | `Walnut_wood_UI_frame_texture_ba73a8aa.jpg` |
| `asset_import_wooden_ui_frame_texture` | `ui` | `/assets/ui/frames/ui_wooden_ui_frame_texture.png` | `968×747` | Transparent | `Wooden_UI_frame_texture_dbf2cc97.jpg` |

## Auditing References

Open **Developer Workbench → Assets & 9-Slice** (to inspect live thumbnails, dimensions, and preserved original paths) or run `npx tsx --test src/domain/domain.test.ts` to execute `auditAssetRegistry()`.
