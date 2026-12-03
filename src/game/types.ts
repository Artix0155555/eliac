export type SpriteAnimName =
  | 'IDLE'
  | 'WALK'
  | 'WALK_FORWARD'
  | 'WALK_BACK'
  | 'RUN'
  | 'TURN_LEFT'
  | 'TURN_RIGHT'
  | 'ATTACK_SWORD'
  | 'ATTACK_OVERHEAD'
  | 'ATTACK_BOW'
  | 'DEFEND'
  | 'HURT'
  | 'DIE'
  | 'CAST'
  | 'ITEM_USE'
  | 'PICK_UP'
  | 'TALK'
  | 'CHEER'
  | 'SNEAK'
  | 'JUMP'
  | 'PAIN'
  | 'SHOUT';

export type NpcSpriteKind =
  | 'warrior'
  | 'peasant_woman'
  | 'peasant_man'
  | 'noble_woman'
  | 'townsfolk_elder';

export type PaletteVariant =
  | 'gold'
  | 'crimson'
  | 'cobalt'
  | 'emerald'
  | 'violet'
  | 'bone';

export type GameState =
  | 'TITLE_MENU'
  | 'PLAYING'
  | 'DIALOGUE'
  | 'CHARACTER_SHEET'
  | 'INVENTORY'
  | 'CRAFTING'
  | 'AUTOMAP'
  | 'GAME_OVER';

export type WeatherKind = 'clear' | 'mist' | 'rain' | 'storm' | 'snow';

export type KingdomId =
  | 'daggerford'
  | 'wayrest'
  | 'wrothgar'
  | 'alikr'
  | 'glenumbra'
  | 'dragontail';

export type BiomeKind =
  | 'city'
  | 'plains'
  | 'forest'
  | 'hills'
  | 'mountain'
  | 'water'
  | 'desert'
  | 'swamp'
  | 'tundra'
  | 'volcanic'
  | 'ruins'
  | 'temple';

export type CharacterClassId =
  | 'knight'
  | 'nightblade'
  | 'battlemage'
  | 'pilgrim'
  | 'ranger'
  | 'templar'
  | 'barbarian';

export interface PlayerAttributes {
  strength: number;     // FOR - dano corpo a corpo e carga
  intelligence: number; // INT - mana máxima e poder arcano
  willpower: number;    // VON - resistência mágica e intimidação
  agility: number;      // AGI - esquiva, crítico e acerto
  endurance: number;    // RES - vida máxima e vigor
  personality: number;  // PER - disposição inicial e persuasão
  speed: number;        // VEL - velocidade de movimento
  luck: number;         // SOR - saques e rolagens críticas
}

export interface PlayerSkills {
  longBlade: number;    // Lâmina Longa
  heavyArms: number;    // Machados e Clavas
  archery: number;      // Arqueirismo
  blocking: number;     // Bloqueio
  destruction: number;  // Destruição
  restoration: number;  // Restauração
  stealth: number;      // Furtividade
  acrobatics: number;   // Acrobacia
  etiquette: number;    // Etiqueta (cortesia)
  streetwise: number;   // Gíria das Ruas
  mercantile: number;   // Mercantil (preços)
  lockpicking: number;  // Arrombamento
}

export type ItemKind =
  | 'weapon'
  | 'armor'
  | 'helmet'
  | 'amulet'
  | 'potion_hp'
  | 'potion_mp'
  | 'potion_breath'
  | 'reagent'
  | 'lockpick'
  | 'torch'
  | 'repair_kit'
  | 'consumable'
  | 'relic';

export type WeaponKind = 'sword' | 'dagger' | 'axe' | 'bow' | 'staff';

export type HelmetStyle =
  | 'iron_helm'
  | 'hood'
  | 'knight_helm'
  | 'arcane_circlet'
  | 'royal_helm';

export type ArmorStyle = 'brigandine' | 'leather' | 'robe' | 'plate';

export interface GameItem {
  id: string;
  name: string;
  kind: ItemKind;
  description: string;
  value: number;
  power: number;
  qty: number;
  questId?: string;
  weaponKind?: WeaponKind;
  helmetStyle?: HelmetStyle;
  armorStyle?: ArmorStyle;
  durability?: number; // 0..100
  maxDurability?: number;
  tempered?: boolean;
  enchantments?: ItemEnchantment[];
}

export interface ItemEnchantment {
  id: string;
  name: string;
  bonusDesc: string;
  stat: 'damage' | 'armor' | 'regenHp' | 'regenMp' | 'maxHp' | 'maxMp';
  bonus: number;
}

export type PlayerGender = 'homem' | 'mulher';
export type PlayerRace = 'humano' | 'elfo' | 'dark_elf';
export type HairStyle = 'curto' | 'longo' | 'tranca' | 'rapado' | 'moicano';
export type HairColor =
  | 'castanho'
  | 'preto'
  | 'loiro'
  | 'ruivo'
  | 'grisalho'
  | 'prateado'
  | 'azul';
export type SkinTone =
  | 'claro'
  | 'bronzeado'
  | 'palido'
  | 'escuro'
  | 'elfico'
  | 'dark_elf';
export type EyeColor = 'castanho' | 'azul' | 'verde' | 'dourado' | 'carmesim';

export interface PlayerAppearance {
  gender?: PlayerGender;
  race?: PlayerRace;
  hairStyle: HairStyle;
  hairColor: HairColor;
  skinTone: SkinTone;
  eyeColor?: EyeColor;
  portraitId?: number;
}

export interface SavedHeroAccount {
  id: string;
  name: string;
  classId: CharacterClassId;
  className: string;
  level: number;
  gold: number;
  appearance: PlayerAppearance;
  createdAt: number;
  lastPlayedAt: number;
}

export type FactionId =
  | 'ordem_vigilia'
  | 'guilda_sombras'
  | 'circulo_arcano'
  | 'mercadores_iliac'
  | 'culto_cinzas';

export type PersuasionTone = 'etiquette' | 'streetwise' | 'intimidate';

export type NpcTemperament =
  | 'nobre'
  | 'ladino'
  | 'erudito'
  | 'fanatico'
  | 'mercenario';

export type QuestKind = 'relic' | 'bounty' | 'shrine' | 'delivery';

export interface Quest {
  id: string;
  title: string;
  description: string;
  giverNpcId: string;
  giverName: string;
  faction: FactionId;
  floorDepth: number;
  kind: QuestKind;
  targetId: string;
  targetName: string;
  progress: number;
  goal: number;
  status: 'active' | 'ready_to_turn_in' | 'completed' | 'failed';
  rewardGold: number;
  rewardXp: number;
  rewardItem?: GameItem;
  portalId?: string;
  targetX?: number;
  targetY?: number;
}

export interface NpcMemory {
  metCount: number;
  insulted: boolean;
  intimidated: boolean;
  bribed: boolean;
  persuadedCooldown: number;
  secretShared: boolean;
  questOffered: boolean;
  lastReaction: string;
}

export interface ComplexNpc {
  id: string;
  name: string;
  title: string;
  faction: FactionId;
  temperament: NpcTemperament;
  spriteKind: NpcSpriteKind;
  palette: PaletteVariant;
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  facingAngle: number;
  wanderTimer: number;
  wanderAngle: number;
  isMoving: boolean;
  hp: number;
  maxHp: number;
  disposition: number; // 0-100
  hostile: boolean;
  dead: boolean;
  anim: SpriteAnimName;
  animTimer: number;
  greeting: string;
  rumor: string;
  secretHint: string;
  secretTarget?: { x: number; y: number; label: string };
  trainSkill: keyof PlayerSkills;
  trainCost: number;
  shopItems: GameItem[];
  questId?: string;
  isPriest?: boolean;
  isBlacksmith?: boolean;
  isEnchanter?: boolean;
  appearance?: {
    hairColor: string;
    skinTone: string;
    scale: number;
    role?: string;
  };
  memory: NpcMemory;
  dialogueAnimOverride?: { anim: SpriteAnimName; until: number };
}

export type EnemyArchetype =
  | 'skeleton_knight'
  | 'blood_guard'
  | 'ash_warlock'
  | 'crypt_champion';

export interface DungeonEnemy {
  id: string;
  name: string;
  archetype: EnemyArchetype;
  palette: PaletteVariant;
  x: number;
  y: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  damage: number;
  xpValue: number;
  goldValue: number;
  state: 'PATROL' | 'ALERT' | 'WINDUP' | 'ATTACK' | 'HURT' | 'DEAD';
  anim: SpriteAnimName;
  animTime: number;
  stateTimer: number;
  attackCooldown: number;
  patrolAngle: number;
  isBoss?: boolean;
  isNightCreature?: boolean;
  faction?: FactionId;
  bountyQuestId?: string;
}

export type TileKind =
  | 0 // empty floor / open terrain
  | 1 // mossy stone wall
  | 2 // carved crypt stone
  | 3 // red order masonry
  | 4 // door (closed)
  | 5 // locked door
  | 6 // secret wall (looks like 1/2, opens on interact)
  | 7 // stairs down / dungeon gate
  | 8 // stairs up / city return gate
  | 9 // obsidian vault wall
  | 10 // medieval city half-timbered house wall
  | 11 // commercial shop / tavern stone-and-timber wall
  | 12; // city rampart / stone pillar

export interface DungeonChest {
  id: string;
  x: number;
  y: number;
  opened: boolean;
  locked: boolean;
  gold: number;
  items: GameItem[];
}

export interface DungeonShrine {
  id: string;
  x: number;
  y: number;
  name: string;
  blessing: 'heal' | 'mana' | 'valor';
  used: boolean;
  corrupted: boolean;
  questId?: string;
}

export interface DungeonTorch {
  x: number;
  y: number;
  phase: number;
}

export interface DungeonRoom {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
  tag: 'entrance' | 'crypt' | 'vault' | 'shrine' | 'barracks' | 'sanctum' | 'hall';
  label: string;
}

export interface TreeProp {
  id: string;
  x: number;
  y: number;
  kind: 'pine' | 'snow_pine' | 'cypress' | 'oak' | 'autumn_oak' | 'gnarled' | 'tall_pine' | 'palm';
  scale: number;
}

export interface WorldProp {
  id: string;
  x: number;
  y: number;
  kind:
    | 'tall_grass'
    | 'rock'
    | 'bush'
    | 'stump'
    | 'giant_mushroom'
    | 'purple_flowers'
    | 'yellow_flowers'
    | 'fence'
    | 'lamp_post'
    | 'spire_rock'
    | 'ruin_pillar'
    | 'ruin_arch'
    | 'ruin_broken_arch'
    | 'tavern_table';
  scale: number;
  variant: number;
}

export type AnimalKind = 'deer' | 'rabbit' | 'boar' | 'wolf';

export interface WorldAnimal {
  id: string;
  name: string;
  kind: AnimalKind;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  aggressive: boolean;
  dead: boolean;
  angle: number;
  wanderTimer: number;
  isMoving: boolean;
  animTime: number;
  attackCooldown: number;
}

export interface HarvestNode {
  id: string;
  x: number;
  y: number;
  name: string;
  reagentName: string;
  kind: 'herb' | 'mushroom' | 'ore' | 'pearl';
  collected: boolean;
  underwater?: boolean;
}

export interface CraftingStation {
  id: string;
  x: number;
  y: number;
  name: string;
  kind: 'alchemy' | 'forge';
}

export interface WorldPortal {
  id: string;
  x: number;
  y: number;
  name: string;
  kingdomId: KingdomId;
  theme: DungeonFloor['theme'];
}

export interface DiscoveredLocation {
  id: string;
  name: string;
  kind: 'city' | 'temple' | 'ruins' | 'dungeon';
  kingdomId: KingdomId;
  x: number;
  y: number;
}

export interface DungeonFloor {
  depth: number;
  name: string;
  theme: 'city' | 'catacomb' | 'crimson_keep' | 'bone_sanctum' | 'obsidian_abyss';
  width: number;
  height: number;
  originX?: number;
  originY?: number;
  isInfinite?: boolean;
  kingdomId?: KingdomId;
  portals?: WorldPortal[];
  tiles: TileKind[][];
  explored: boolean[][];
  openDoors: Record<string, number>; // "x,y" -> 0..1 open progress
  rooms: DungeonRoom[];
  spawnX: number;
  spawnY: number;
  spawnAngle: number;
  stairsDown: { x: number; y: number };
  chests: DungeonChest[];
  shrines: DungeonShrine[];
  torches: DungeonTorch[];
  npcs: ComplexNpc[];
  enemies: DungeonEnemy[];
  elevation?: number[][];
  biomes?: BiomeKind[][];
  waterLevel?: number;
  trees?: TreeProp[];
  worldProps?: WorldProp[];
  animals?: WorldAnimal[];
  harvestNodes?: HarvestNode[];
  craftingStations?: CraftingStation[];
  interiors?: { x: number; y: number; w: number; h: number }[];
}

export interface Projectile {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  fromPlayer: boolean;
  color: string;
  life: number;
  kind?:
    | 'firebolt'
    | 'frostbolt'
    | 'arrow'
    | 'enemy_bolt'
    | 'shadow_bolt'
    | 'holy_bolt'
    | 'axe_throw';
  label?: string;
  angle?: number;
}

export type WorldVfxKind =
  | 'slash'
  | 'heavy_slash'
  | 'fire_burst'
  | 'frost_burst'
  | 'holy'
  | 'shockwave'
  | 'shadow_burst';

export interface WorldVfx {
  id: string;
  kind: WorldVfxKind;
  x: number;
  y: number;
  zOffset: number;
  scale: number;
  age: number;
  duration: number;
  flipX?: boolean;
}

export interface PlayerState {
  name: string;
  classId: CharacterClassId;
  className: string;
  level: number;
  xp: number;
  xpNext: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  stamina: number;
  maxStamina: number;
  gold: number;
  torchFuel: number; // 0..100
  breath: number; // 0..100 underwater diving breath
  maxBreath: number;
  diving: boolean;
  inWater: boolean;
  waterBuffTimer: number;
  x: number;
  y: number;
  z: number; // current ground/swim/dive elevation
  angle: number;
  pitch: number;
  bobPhase: number;
  jumpZ: number;
  jumpVel: number;
  sneaking: boolean;
  blocking: boolean;
  cameraMode: 'first' | 'third';
  kingdomId?: KingdomId;
  moveStrafe?: number;
  weaponDrawn: boolean;
  lastFacingView?: 'front' | 'back' | 'side';
  lastFlipX?: boolean;
  attackSide?: 'left' | 'right';
  defeatedEnemies?: Record<string, number>;
  appearance?: PlayerAppearance;
  anim: SpriteAnimName;
  animTimer: number;
  actionLock: number;
  hurtFlash: number;
  attributes: PlayerAttributes;
  skills: PlayerSkills;
  factionRep: Record<FactionId, number>;
  equippedWeapon: GameItem;
  equippedArmor: GameItem;
  equippedHelmet: GameItem | null;
  equippedAmulet: GameItem | null;
  inventory: GameItem[];
}

export interface LogEntry {
  id: number;
  text: string;
  tone: 'info' | 'combat' | 'dialogue' | 'quest' | 'danger' | 'loot';
}
