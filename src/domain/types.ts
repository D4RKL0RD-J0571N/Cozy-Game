// ============================================================================
// MEADOWLOOM — CORE DOMAIN TYPES
// Clean separation between:
//   1. DEFINITIONS   (reusable blueprints, immutable)
//   2. CONFIGURATIONS (player-editable variations, outfits, routines, links)
//   3. RUNTIME INSTANCES (mutable world entities inside rooms)
// ============================================================================

export type StableId = string;

// --- 1. DEFINITIONS ---------------------------------------------------------

export type BodySilhouetteId = 'body_standard' | 'body_tall' | 'body_cozy';
export type HeadShapeId = 'head_oval' | 'head_round' | 'head_soft_square';

export interface BodyDef {
  readonly id: BodySilhouetteId;
  readonly name: string;
  readonly heightScale: number;
  readonly widthScale: number;
  readonly headScale: number;
  readonly shoulderWidth: number;
  readonly compatibleClothingTags: readonly string[];
  readonly anchors: {
    feetY: number; // offset from origin (0,0) = feet
    hipY: number;
    torsoY: number;
    headY: number;
    handOffsetX: number;
    handOffsetY: number;
  };
  readonly assetId: StableId;
}

export interface HairDef {
  readonly id: StableId;
  readonly name: string;
  readonly style: 'bob' | 'long_wavy' | 'curly_puff' | 'short_crop' | 'twin_buns' | 'braid_side';
  readonly hasRearLayer: boolean;
  readonly compatibleHeads: readonly HeadShapeId[];
  readonly frontAssetId: StableId;
  readonly rearAssetId?: StableId;
}

export interface FaceStyleDef {
  readonly id: StableId;
  readonly name: string;
  readonly eyeShape: 'round' | 'almond' | 'happy_arc' | 'sleepy' | 'wide';
  readonly browStyle: 'soft' | 'arched' | 'thick' | 'gentle';
  readonly mouthStyle: 'smile' | 'grin' | 'cat_smile' | 'calm' | 'open_joy';
}

export type ClothingSlot = 'top' | 'bottom' | 'shoes' | 'accessory';

export interface ClothingDef {
  readonly id: StableId;
  readonly name: string;
  readonly slot: ClothingSlot;
  readonly category: string;
  readonly visualKind: string;
  readonly defaultColor: string;
  readonly secondaryColor?: string;
  readonly compatibleBodies: readonly BodySilhouetteId[];
  readonly layerOrder: number;
  readonly assetId: StableId;
}

export interface OutfitPresetDef {
  readonly id: StableId;
  readonly name: string;
  readonly topId: StableId;
  readonly topColor: string;
  readonly bottomId: StableId;
  readonly bottomColor: string;
  readonly shoesId: StableId;
  readonly shoesColor: string;
  readonly accessoryId: StableId | null;
  readonly accessoryColor: string;
}

// --- CAPABILITIES & INTERACTIONS --------------------------------------------

export type CapabilityId =
  | 'sit'
  | 'stand'
  | 'sleep'
  | 'rest'
  | 'read'
  | 'toggle_light'
  | 'open_close'
  | 'take_snack'
  | 'make_tea'
  | 'drink'
  | 'water_plant'
  | 'admire'
  | 'open_wardrobe'
  | 'pick_up'
  | 'put_down'
  | 'open_curtain'
  | 'surface_place'
  | 'wave_chat';

export type CharacterPose =
  | 'idle'
  | 'walk'
  | 'sit'
  | 'sleep'
  | 'read'
  | 'drink'
  | 'water'
  | 'wave';

export type CharacterExpression =
  | 'happy'
  | 'calm'
  | 'excited'
  | 'sleepy'
  | 'curious';

export interface InteractionDef {
  readonly id: CapabilityId;
  readonly label: string;
  readonly verbPresent: string;
  readonly requiredCapability: CapabilityId;
  readonly targetPose: CharacterPose;
  readonly targetExpression: CharacterExpression;
  readonly durationSec: number;
  readonly requiresReach: boolean;
  readonly requiresUnoccupied?: boolean;
  readonly stateMutation?:
    | 'toggle_lit'
    | 'toggle_open'
    | 'water_plant'
    | 'toggle_curtain'
    | 'give_tea'
    | 'give_book'
    | 'eat_snack'
    | 'open_wardrobe_ui'
    | 'pick_up_prop'
    | 'none';
  readonly bubbleIcon: 'heart' | 'tea' | 'book' | 'zzz' | 'sparkle' | 'water' | 'note' | 'wave';
  readonly failureFallback: 'idle' | 'admire_nearby';
}

export type PlacementLayer = 'floor_decor' | 'floor' | 'wall' | 'surface';

export type ObjectCategory =
  | 'seating'
  | 'tables'
  | 'storage'
  | 'kitchen'
  | 'bedroom'
  | 'lighting'
  | 'plants'
  | 'decor'
  | 'handheld';

export interface ObjectVariantDef {
  readonly id: StableId;
  readonly name: string;
  readonly primaryColor: string;
  readonly accentColor: string;
  readonly woodColor?: string;
}

export interface ObjectDef {
  readonly id: StableId;
  readonly name: string;
  readonly category: ObjectCategory;
  readonly description: string;
  readonly placementLayer: PlacementLayer;
  readonly width: number;
  readonly height: number;
  // Editable in Developer Anchor/Hitbox Editor (cloned into runtime overrides)
  readonly anchorX: number; // 0..1 normalized
  readonly anchorY: number; // 0..1 normalized (depth sort reference)
  readonly interactionOffsetX: number; // world px relative to object x
  readonly interactionOffsetY: number; // world px relative to object y
  readonly sitOffsetX?: number;
  readonly sitOffsetY?: number;
  readonly hitboxWidth: number;
  readonly hitboxHeight: number;
  readonly capabilities: readonly CapabilityId[];
  readonly variants: readonly ObjectVariantDef[];
  readonly tags: readonly string[];
  readonly assetId: StableId;
  readonly visualKind: string;
  readonly maxOccupants?: number;
}

export interface WallStyleDef {
  readonly id: StableId;
  readonly name: string;
  readonly baseColor: string;
  readonly pattern: 'solid' | 'stripe' | 'botanical' | 'wainscot' | 'tile';
  readonly accentColor: string;
}

export interface FloorStyleDef {
  readonly id: StableId;
  readonly name: string;
  readonly baseColor: string;
  readonly pattern: 'oak_planks' | 'checker_cream' | 'terracotta' | 'herringbone';
  readonly accentColor: string;
}

export interface AnimationDef {
  readonly id: CharacterPose;
  readonly name: string;
  readonly loop: boolean;
  readonly frameRate: number;
  readonly cycleLengthSec: number;
  readonly description: string;
}

// --- 2. CONFIGURATIONS (Player-Editable) ------------------------------------

export interface CharacterAppearanceConfig {
  bodyId: BodySilhouetteId;
  headShape: HeadShapeId;
  skinTone: string;
  eyeShape: FaceStyleDef['eyeShape'];
  eyeColor: string;
  browStyle: FaceStyleDef['browStyle'];
  mouthStyle: FaceStyleDef['mouthStyle'];
  blushIntensity: number; // 0..1
  hairId: StableId;
  hairColor: string;
  topId: StableId;
  topColor: string;
  bottomId: StableId;
  bottomColor: string;
  shoesId: StableId;
  shoesColor: string;
  accessoryId: StableId | null;
  accessoryColor: string;
}

export interface ObjectCustomizationConfig {
  variantId: StableId;
  flipped: boolean;
  locked: boolean;
  layerBias: number; // fine depth nudge (-20..20)
}

export type RelationshipKind =
  | 'family'
  | 'best_friends'
  | 'roommates'
  | 'romantic'
  | 'colleagues'
  | 'neighbors'
  | 'custom';

export interface RelationshipConfig {
  id: StableId;
  characterAId: StableId;
  characterBId: StableId;
  kind: RelationshipKind;
  customLabel?: string;
  note?: string;
}

export interface RoutineStepConfig {
  id: StableId;
  startHour: number; // 0..23
  endHour: number; // 1..24
  label: string;
  capability: CapabilityId;
  preferredObjectTag?: string;
  preferredRoomId?: StableId;
}

export interface RoutineConfig {
  enabled: boolean;
  steps: RoutineStepConfig[];
}

// --- 3. RUNTIME INSTANCES ---------------------------------------------------

export interface ObjectRuntimeState {
  isOpen: boolean;
  isLit: boolean;
  isWatered: boolean;
  curtainOpen: boolean;
  occupantIds: StableId[];
  storedItems: StableId[];
}

export interface ObjectInstance {
  id: StableId;
  defId: StableId;
  roomId: StableId;
  x: number;
  y: number;
  config: ObjectCustomizationConfig;
  state: ObjectRuntimeState;
}

export interface CharacterRuntimeState {
  pose: CharacterPose;
  expression: CharacterExpression;
  facing: 1 | -1;
  targetX: number | null;
  targetY: number | null;
  activeObjectId: StableId | null;
  activeCapability: CapabilityId | null;
  pendingInteraction: {
    objectId: StableId;
    capability: CapabilityId;
  } | null;
  interactionTimerSec: number;
  heldItemKind: 'none' | 'teacup' | 'storybook' | 'cookie';
  walkDistance: number;
  bubble: {
    icon: InteractionDef['bubbleIcon'];
    text: string;
    ttlSec: number;
  } | null;
  lastRoutineStatus: string;
}

export interface CharacterInstance {
  id: StableId;
  name: string;
  personality: string;
  favoriteTag: string;
  roomId: StableId;
  x: number;
  y: number;
  appearance: CharacterAppearanceConfig;
  savedOutfits: OutfitPresetDef[];
  routine: RoutineConfig;
  runtime: CharacterRuntimeState;
}

export interface RoomInstance {
  id: StableId;
  name: string;
  locationName: string;
  kind: 'living' | 'kitchen' | 'bedroom' | 'studio';
  width: number;
  height: number;
  floorTopY: number;
  floorBottomY: number;
  wallStyleId: StableId;
  floorStyleId: StableId;
}

// --- WORLD SAVE & DEVELOPER WORKBENCH MODELS --------------------------------

export interface AnchorOverride {
  anchorX: number;
  anchorY: number;
  interactionOffsetX: number;
  interactionOffsetY: number;
  hitboxWidth: number;
  hitboxHeight: number;
}

export interface WorldSaveData {
  schemaVersion: number;
  id: StableId;
  name: string;
  updatedAt: number;
  activeRoomId: StableId;
  activeCharacterId: StableId;
  timeOfDayMinutes: number; // 0..1440 (e.g. 540 = 09:00)
  clockRunning: boolean;
  rooms: RoomInstance[];
  characters: CharacterInstance[];
  objects: ObjectInstance[];
  relationships: RelationshipConfig[];
  anchorOverrides?: Record<StableId, AnchorOverride>;
}

export interface WorldSummary {
  id: StableId;
  name: string;
  updatedAt: number;
  roomCount: number;
  characterCount: number;
  objectCount: number;
}

export interface DomainEvent {
  id: string;
  timestamp: number;
  category: 'interaction' | 'routine' | 'edit' | 'persistence' | 'validation';
  message: string;
}

// --- ASSET REGISTRY & NINE-SLICE MODELS -------------------------------------

export type AssetValidationStatus =
  | 'flow_imported'
  | 'procedural_ready'
  | 'flow_planned'
  | 'missing_ref';

export interface AssetRecord {
  readonly id: StableId;
  readonly filename: string;
  readonly path: string;
  readonly originalPath?: string;
  readonly category:
    | 'character_body'
    | 'character_face'
    | 'character_hair'
    | 'character_reference'
    | 'clothing'
    | 'furniture'
    | 'prop'
    | 'pet'
    | 'architecture'
    | 'room_surface'
    | 'ui_nineslice'
    | 'ui_control'
    | 'ui_icon'
    | 'fx';
  readonly width: number;
  readonly height: number;
  readonly transparent: boolean;
  readonly animated: boolean;
  readonly sourceBatch: string;
  readonly status: AssetValidationStatus;
  readonly notes: string;
}

export type NineSliceFamilyId =
  | 'warm_illustrated'
  | 'soft_rounded'
  | 'handcrafted_wood'
  | 'pressed_paper'
  | 'neutral_utility'
  | 'decorative_modal';

export interface NineSliceSpec {
  readonly id: NineSliceFamilyId;
  readonly name: string;
  readonly assetId: StableId;
  readonly sourceWidth: number;
  readonly sourceHeight: number;
  readonly borderTop: number;
  readonly borderRight: number;
  readonly borderBottom: number;
  readonly borderLeft: number;
  readonly edgeMode: 'stretch' | 'tile';
  readonly decoratedCorners: boolean;
  readonly minWidth: number;
  readonly minHeight: number;
  readonly intendedComponents: readonly string[];
  readonly palette: {
    fill: string;
    border: string;
    innerLine: string;
    cornerAccent: string;
    shadow: string;
  };
}

export interface ContentPackage {
  packageId: string;
  name: string;
  version: string;
  schemaVersion: number;
  exportedAt: string;
  objects: ObjectDef[];
  clothing: ClothingDef[];
  hair: HairDef[];
  assets: AssetRecord[];
}

export interface DebugOverlayFlags {
  showAnchors: boolean;
  showHitboxes: boolean;
  showInteractionPoints: boolean;
  showDepthLines: boolean;
  showWalkBounds: boolean;
  showIds: boolean;
}
