# Meadowloom — Product Strategy & Market Analysis

## 1. Genre & Competitive Positioning

The 2D digital dollhouse genre is anchored by mobile leaders such as **Toca Boca World** and **Avatar World** (Pazu), alongside cozy PC/web life sandboxes.

- **Verified Genre Observations**:
  - Core engagement comes from self-directed storytelling, character dressing, and interior decorating—not progression treadmills.
  - Players frequently create recurring characters and film/share narratives across customized rooms.
- **Unverified / Market Estimates (Treat with Caution)**:
  - Competitor mobile revenues are driven by multi-year IP brand recognition and massive marketing spend; a new indie project should **not** assume comparable conversion or retention curves.

## 2. Original Positioning for Meadowloom

Meadowloom differentiates itself along three axes:

1. **Storybook Gouache Editorial Craft**: Handcrafted children's-book illustration warmth rather than flat glossy mobile vector vectors.
2. **Desktop-First + Touch-Friendly Creative Depth**: Richer room editing (undo/redo, locking, layering, wall/floor materials), editable character relationships, and optional autonomous routines.
3. **Creator & Modder DNA**: A built-in Developer Content Workbench and structured Content Package format (`schemaVersion: 1`) designed for long-term content packs and eventual creator-made collections.

## 3. Target Audience

- **Primary**: Cozy sandbox fans (teens & adults) who enjoy interior decorating, character design, and light storytelling.
- **Secondary**: Families and younger creative players who benefit from zero-failure, intuitive drag-and-drop play.
- **Tertiary**: Indie creators and technical artists interested in authoring custom furniture, outfits, and themed packs.

## 4. Ethical Monetization Exploration

- **Preferred Model**: Free core neighborhood (starter cottage + core wardrobe + core tools) paired with optional, transparently priced **Themed Content Packs** (e.g., *Bramble Bakery*, *Botanical Conservatory*, *Autumn Bookshop*) or a single **Premium Base Edition + Optional Expansions**.
- **Explicitly Excluded**: Loot boxes / gacha randomizers, energy timers, intrusive third-party ads, FOMO countdowns, or pay-to-remove friction.

## 5. Safety, Privacy & Risks

- **Local-First Today**: All worlds persist locally in IndexedDB; zero user tracking or accounts required.
- **Future Sharing Gate**: Before introducing online community sharing (Phase 6), implement COPPA/GDPR-K compliance review, strict content moderation, and zero open free-text chat for younger accounts.
- **Key Production Risk**: Visual drift across hundreds of generated assets. Mitigated via locked Master Style References, explicit Flow prompts (`docs/FLOW_PROMPT_CATALOG.md`), and the Asset Registry audit workflow.
