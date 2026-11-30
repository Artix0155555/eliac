import { generateCity } from './dungeonGen';
import {
  getKingdomAtWorld,
  hash2dWorld,
  KINGDOM_DEFS,
  sampleInfiniteTerrainHeight,
} from './kingdoms';
import type {
  AnimalKind,
  BiomeKind,
  ComplexNpc,
  CraftingStation,
  DiscoveredLocation,
  DungeonChest,
  DungeonEnemy,
  DungeonFloor,
  DungeonRoom,
  DungeonShrine,
  DungeonTorch,
  GameItem,
  HarvestNode,
  KingdomId,
  NpcSpriteKind,
  PaletteVariant,
  Quest,
  TileKind,
  TreeProp,
  WorldAnimal,
  WorldPortal,
  WorldProp,
} from './types';

export const CHUNK_SIZE = 32;

export interface WorldChunk {
  cx: number;
  cy: number;
  key: string;
  kingdomId: KingdomId;
  poiType: 'daggerford' | 'city' | 'temple' | 'ruins' | 'dungeon' | 'wilderness';
  poiName?: string;
  tiles: TileKind[][];
  elevation: number[][];
  biomes: BiomeKind[][];
  explored: boolean[][];
  npcs: ComplexNpc[];
  enemies: DungeonEnemy[];
  chests: DungeonChest[];
  shrines: DungeonShrine[];
  torches: DungeonTorch[];
  trees: TreeProp[];
  worldProps: WorldProp[];
  animals: WorldAnimal[];
  harvestNodes: HarvestNode[];
  craftingStations: CraftingStation[];
  interiors: { x: number; y: number; w: number; h: number }[];
  portals: WorldPortal[];
  rooms: DungeonRoom[];
}

// =========================================================================
// Unified O(1) Grid Helpers (support both Infinite Overworld & Finite Dungeons)
// =========================================================================

export function getFloorTile(floor: DungeonFloor, gx: number, gy: number): TileKind {
  const ox = floor.originX ?? 0;
  const oy = floor.originY ?? 0;
  const lx = gx - ox;
  const ly = gy - oy;
  if (lx < 0 || ly < 0 || lx >= floor.width || ly >= floor.height) {
    return floor.isInfinite ? 0 : 1;
  }
  return floor.tiles[ly]?.[lx] ?? 0;
}

export function setFloorTile(
  floor: DungeonFloor,
  gx: number,
  gy: number,
  tile: TileKind,
  world?: InfiniteWorldManager | null
): void {
  const ox = floor.originX ?? 0;
  const oy = floor.originY ?? 0;
  const lx = gx - ox;
  const ly = gy - oy;
  if (lx >= 0 && ly >= 0 && lx < floor.width && ly < floor.height) {
    floor.tiles[ly][lx] = tile;
  }
  if (floor.depth === 0 && world) {
    world.setChunkTile(gx, gy, tile);
  }
}

export function getFloorElev(floor: DungeonFloor, gx: number, gy: number): number {
  if (!floor.elevation) return 0;
  const ox = floor.originX ?? 0;
  const oy = floor.originY ?? 0;
  const lx = Math.max(0, Math.min(floor.width - 1, gx - ox));
  const ly = Math.max(0, Math.min(floor.height - 1, gy - oy));
  return floor.elevation[ly]?.[lx] ?? 0;
}

export function getFloorBiome(floor: DungeonFloor, gx: number, gy: number): BiomeKind {
  if (!floor.biomes) return 'city';
  const ox = floor.originX ?? 0;
  const oy = floor.originY ?? 0;
  const lx = Math.max(0, Math.min(floor.width - 1, gx - ox));
  const ly = Math.max(0, Math.min(floor.height - 1, gy - oy));
  return floor.biomes[ly]?.[lx] ?? 'plains';
}

export function getFloorExplored(floor: DungeonFloor, gx: number, gy: number): boolean {
  const ox = floor.originX ?? 0;
  const oy = floor.originY ?? 0;
  const lx = gx - ox;
  const ly = gy - oy;
  if (lx < 0 || ly < 0 || lx >= floor.width || ly >= floor.height) return false;
  return Boolean(floor.explored[ly]?.[lx]);
}

export function setFloorExplored(
  floor: DungeonFloor,
  gx: number,
  gy: number,
  val: boolean,
  world?: InfiniteWorldManager | null
): void {
  const ox = floor.originX ?? 0;
  const oy = floor.originY ?? 0;
  const lx = gx - ox;
  const ly = gy - oy;
  if (lx >= 0 && ly >= 0 && lx < floor.width && ly < floor.height) {
    floor.explored[ly][lx] = val;
  }
  if (floor.depth === 0 && world) {
    world.setChunkExplored(gx, gy, val);
  }
}

export function sampleFloorElevation(floor: DungeonFloor, x: number, y: number): number {
  const elev = floor.elevation;
  if (!elev) return 0;
  const ox = floor.originX ?? 0;
  const oy = floor.originY ?? 0;
  const maxX = floor.width - 1;
  const maxY = floor.height - 1;
  const cx = Math.max(0, Math.min(maxX - 0.001, x - ox - 0.5));
  const cy = Math.max(0, Math.min(maxY - 0.001, y - oy - 0.5));
  const ix = Math.floor(cx);
  const iy = Math.floor(cy);
  const fx = cx - ix;
  const fy = cy - iy;
  const h00 = elev[iy][ix];
  const h10 = elev[iy][Math.min(maxX, ix + 1)];
  const h01 = elev[Math.min(maxY, iy + 1)][ix];
  const h11 = elev[Math.min(maxY, iy + 1)][Math.min(maxX, ix + 1)];
  const top = h00 + (h10 - h00) * fx;
  const bot = h01 + (h11 - h01) * fx;
  return top + (bot - top) * fy;
}

export function getFloorBiomeAt(floor: DungeonFloor, x: number, y: number): BiomeKind {
  return getFloorBiome(floor, Math.floor(x), Math.floor(y));
}

// =========================================================================
// Procedural Chunk & Kingdom Generator
// =========================================================================

let worldUid = 5000;
function wuid(prefix: string): string {
  worldUid += 1;
  return `${prefix}_${worldUid}`;
}

function buildProcShop(includeGear: boolean): GameItem[] {
  const items: GameItem[] = [
    {
      id: wuid('shp_hp'),
      name: 'Poção de Vitalidade',
      kind: 'potion_hp',
      description: 'Restaura 45 pontos de Vida.',
      value: 35,
      power: 45,
      qty: 4,
    },
    {
      id: wuid('shp_mp'),
      name: 'Elixir de Magicka',
      kind: 'potion_mp',
      description: 'Restaura 45 pontos de Mana.',
      value: 38,
      power: 45,
      qty: 3,
    },
    {
      id: wuid('shp_lp'),
      name: 'Gazua de Ferro',
      kind: 'lockpick',
      description: 'Abre fechaduras sem quebrar portas.',
      value: 18,
      power: 1,
      qty: 3,
    },
    {
      id: wuid('shp_torch'),
      name: 'Óleo de Tocha',
      kind: 'torch',
      description: 'Recarrega 60% da chama da sua tocha.',
      value: 20,
      power: 60,
      qty: 3,
    },
    {
      id: wuid('shp_rep'),
      name: 'Kit de Reparo do Ferreiro',
      kind: 'consumable',
      description: 'Restaura 45 pontos de durabilidade de armas e armaduras.',
      value: 65,
      power: 45,
      qty: 2,
    },
  ];
  if (includeGear) {
    items.push({
      id: wuid('shp_wpn'),
      name: 'Lâmina Temperada do Reino',
      kind: 'weapon',
      weaponKind: 'sword',
      description: 'Aço forjado nas fronteiras distantes de Iliac.',
      value: 195,
      power: 24,
      qty: 1,
    });
    items.push({
      id: wuid('shp_bow'),
      name: 'Arco de Caça da Fronteira',
      kind: 'weapon',
      weaponKind: 'bow',
      description: 'Arco longo reforçado para caçadores e patrulheiros.',
      value: 175,
      power: 21,
      qty: 1,
    });
    items.push({
      id: wuid('shp_axe'),
      name: 'Machado Pesado de Ferro',
      kind: 'weapon',
      weaponKind: 'axe',
      description: 'Lâmina pesada forjada para romper escudos.',
      value: 205,
      power: 25,
      qty: 1,
    });
    items.push({
      id: wuid('shp_arm'),
      name: 'Cota Reforçada da Fronteira',
      kind: 'armor',
      armorStyle: 'brigandine',
      description: 'Proteção robusta para longas viagens.',
      value: 210,
      power: 14,
      qty: 1,
    });
    items.push({
      id: wuid('shp_hlm'),
      name: 'Elmo de Ferro Batido',
      kind: 'helmet',
      helmetStyle: 'knight_helm',
      description: 'Elmo reforçado dos guardas provinciais.',
      value: 130,
      power: 6,
      qty: 1,
    });
  }
  return items;
}

export class InfiniteWorldManager {
  public readonly seed: number;
  public readonly chunks = new Map<string, WorldChunk>();
  public readonly openDoors: Record<string, number> = {};
  public readonly pendingQuests = new Map<string, Quest>();
  public readonly dungeons = new Map<string, DungeonFloor>();
  public readonly discoveredLocations = new Map<string, DiscoveredLocation>();

  private activeKey = '';
  private activeFloor: DungeonFloor | null = null;

  constructor(existingQuests: Quest[] = []) {
    this.seed = Math.floor(Math.random() * 9000) + 1000;
    const base = generateCity(existingQuests);
    Object.assign(this.openDoors, base.floor.openDoors);
    for (const q of base.newQuests) {
      this.pendingQuests.set(q.id, q);
    }
    this.discoveredLocations.set('daggerford_city', {
      id: 'daggerford_city',
      name: 'Daggerford (Praça Central)',
      kind: 'city',
      kingdomId: 'daggerford',
      x: 32.5,
      y: 35.5,
    });
    this.discoveredLocations.set('daggerford_temple', {
      id: 'daggerford_temple',
      name: 'Templo de Stendarr (Daggerford)',
      kind: 'temple',
      kingdomId: 'daggerford',
      x: 28.5,
      y: 34.8,
    });
    this.discoveredLocations.set('daggerford_catacombs_gate', {
      id: 'daggerford_catacombs_gate',
      name: 'Portão das Catacumbas',
      kind: 'dungeon',
      kingdomId: 'daggerford',
      x: 32.5,
      y: 18.5,
    });

    // Slice Daggerford's 64x64 heartland into 4 base 32x32 chunks (0..1, 0..1)
    for (let cy = 0; cy < 2; cy++) {
      for (let cx = 0; cx < 2; cx++) {
        const key = `${cx},${cy}`;
        const ox = cx * CHUNK_SIZE;
        const oy = cy * CHUNK_SIZE;

        const tiles: TileKind[][] = [];
        const elevation: number[][] = [];
        const biomes: BiomeKind[][] = [];
        const explored: boolean[][] = [];
        for (let ly = 0; ly < CHUNK_SIZE; ly++) {
          tiles.push(base.floor.tiles[oy + ly].slice(ox, ox + CHUNK_SIZE));
          elevation.push(base.floor.elevation![oy + ly].slice(ox, ox + CHUNK_SIZE));
          biomes.push(base.floor.biomes![oy + ly].slice(ox, ox + CHUNK_SIZE));
          explored.push(base.floor.explored[oy + ly].slice(ox, ox + CHUNK_SIZE));
        }

        const inChunk = (x: number, y: number) =>
          x >= ox && x < ox + CHUNK_SIZE && y >= oy && y < oy + CHUNK_SIZE;

        const portals: WorldPortal[] = [];
        if (inChunk(base.floor.stairsDown.x, base.floor.stairsDown.y)) {
          portals.push({
            id: 'daggerford_catacombs',
            x: base.floor.stairsDown.x,
            y: base.floor.stairsDown.y,
            name: 'Catacumbas de Daggerford',
            kingdomId: 'daggerford',
            theme: 'catacomb',
          });
        }

        this.chunks.set(key, {
          cx,
          cy,
          key,
          kingdomId: 'daggerford',
          poiType: 'daggerford',
          poiName: 'Daggerford',
          tiles,
          elevation,
          biomes,
          explored,
          npcs: base.floor.npcs.filter((n) => inChunk(n.x, n.y)),
          enemies: base.floor.enemies.filter((e) => inChunk(e.x, e.y)),
          chests: base.floor.chests.filter((c) => inChunk(c.x, c.y)),
          shrines: base.floor.shrines.filter((s) => inChunk(s.x, s.y)),
          torches: base.floor.torches.filter((t) => inChunk(t.x, t.y)),
          trees: (base.floor.trees ?? []).filter((t) => inChunk(t.x, t.y)),
          worldProps: (base.floor.worldProps ?? []).filter((p) => inChunk(p.x, p.y)),
          animals: (base.floor.animals ?? []).filter((a) => inChunk(a.x, a.y)),
          harvestNodes: (base.floor.harvestNodes ?? []).filter((h) => inChunk(h.x, h.y)),
          craftingStations: (base.floor.craftingStations ?? []).filter((s) => inChunk(s.x, s.y)),
          interiors: (base.floor.interiors ?? []).filter((b) => inChunk(b.x, b.y)),
          portals,
          rooms: base.floor.rooms.filter((r) => inChunk(r.cx, r.cy)),
        });
      }
    }
  }

  public getStarterQuests(): Quest[] {
    return Array.from(this.pendingQuests.values());
  }

  public getDiscoveredLocations(): DiscoveredLocation[] {
    return Array.from(this.discoveredLocations.values());
  }

  public setChunkTile(gx: number, gy: number, tile: TileKind): void {
    const cx = Math.floor(gx / CHUNK_SIZE);
    const cy = Math.floor(gy / CHUNK_SIZE);
    const chunk = this.chunks.get(`${cx},${cy}`);
    if (!chunk) return;
    const lx = gx - cx * CHUNK_SIZE;
    const ly = gy - cy * CHUNK_SIZE;
    if (chunk.tiles[ly]) chunk.tiles[ly][lx] = tile;
  }

  public setChunkExplored(gx: number, gy: number, val: boolean): void {
    const cx = Math.floor(gx / CHUNK_SIZE);
    const cy = Math.floor(gy / CHUNK_SIZE);
    const chunk = this.chunks.get(`${cx},${cy}`);
    if (!chunk) return;
    const lx = gx - cx * CHUNK_SIZE;
    const ly = gy - cy * CHUNK_SIZE;
    if (chunk.explored[ly]) chunk.explored[ly][lx] = val;
  }

  public getOrCreateChunk(cx: number, cy: number): WorldChunk {
    const key = `${cx},${cy}`;
    const existing = this.chunks.get(key);
    if (existing) return existing;

    const ox = cx * CHUNK_SIZE;
    const oy = cy * CHUNK_SIZE;
    const centerWX = ox + CHUNK_SIZE / 2;
    const centerWY = oy + CHUNK_SIZE / 2;
    const kingdomId = getKingdomAtWorld(this.seed, centerWX, centerWY);
    const kDef = KINGDOM_DEFS[kingdomId];
    const waterLevel = 0.28;

    const tiles: TileKind[][] = Array.from({ length: CHUNK_SIZE }, () =>
      Array<TileKind>(CHUNK_SIZE).fill(0)
    );
    const elevation: number[][] = Array.from({ length: CHUNK_SIZE }, () =>
      Array<number>(CHUNK_SIZE).fill(0.5)
    );
    const biomes: BiomeKind[][] = Array.from({ length: CHUNK_SIZE }, () =>
      Array<BiomeKind>(CHUNK_SIZE).fill('plains')
    );
    const explored: boolean[][] = Array.from({ length: CHUNK_SIZE }, () =>
      Array<boolean>(CHUNK_SIZE).fill(false)
    );

    // Base continuous heightmap & biome per tile
    for (let ly = 0; ly < CHUNK_SIZE; ly++) {
      const wy = oy + ly;
      for (let lx = 0; lx < CHUNK_SIZE; lx++) {
        const wx = ox + lx;
        const sample = sampleInfiniteTerrainHeight(this.seed, wx, wy, kingdomId);
        elevation[ly][lx] = sample.h;
        biomes[ly][lx] = sample.biome;
      }
    }

    // Decide POI type deterministically (keep cities spaced by parity, never touching Daggerford)
    const centerElev = elevation[16][16];
    const nearDaggerford = cx >= -1 && cx <= 2 && cy >= -1 && cy <= 2;
    const poiRoll = hash2dWorld(cx, cy, this.seed + 809);

    let poiType: WorldChunk['poiType'] = 'wilderness';
    let poiName: string | undefined;

    const canCity =
      !nearDaggerford &&
      Math.abs(cx) % 2 === 1 &&
      Math.abs(cy) % 2 === 1 &&
      centerElev >= waterLevel + 0.08 &&
      centerElev < 1.55;

    if (canCity && poiRoll > 0.25) {
      poiType = 'city';
      const idx = Math.floor(hash2dWorld(cx, cy, this.seed + 13) * kDef.cityNames.length);
      poiName = kDef.cityNames[idx % kDef.cityNames.length];
    } else if (!nearDaggerford && centerElev >= waterLevel + 0.06 && centerElev < 1.55 && poiRoll > 0.68) {
      poiType = 'temple';
      const idx = Math.floor(hash2dWorld(cx, cy, this.seed + 23) * kDef.templeNames.length);
      poiName = kDef.templeNames[idx % kDef.templeNames.length];
    } else if (centerElev >= waterLevel + 0.06 && centerElev < 1.65 && poiRoll > 0.48) {
      poiType = 'ruins';
      const idx = Math.floor(hash2dWorld(cx, cy, this.seed + 29) * kDef.ruinNames.length);
      poiName = kDef.ruinNames[idx % kDef.ruinNames.length];
    } else if (centerElev >= waterLevel + 0.08 && poiRoll > 0.28) {
      poiType = 'dungeon';
      const idx = Math.floor(hash2dWorld(cx, cy, this.seed + 43) * kDef.dungeonNames.length);
      poiName = kDef.dungeonNames[idx % kDef.dungeonNames.length];
    }

    const npcs: ComplexNpc[] = [];
    const enemies: DungeonEnemy[] = [];
    const chests: DungeonChest[] = [];
    const shrines: DungeonShrine[] = [];
    const torches: DungeonTorch[] = [];
    const trees: TreeProp[] = [];
    const worldProps: WorldProp[] = [];
    const animals: WorldAnimal[] = [];
    const harvestNodes: HarvestNode[] = [];
    const craftingStations: CraftingStation[] = [];
    const interiors: { x: number; y: number; w: number; h: number }[] = [];
    const portals: WorldPortal[] = [];
    const rooms: DungeonRoom[] = [];

    const distTier = Math.max(1, Math.min(5, Math.floor(Math.hypot(cx, cy) / 2)));

    // ---------------------------------------------------------------------
    // POI: Procedural City / Town in Kingdom
    // ---------------------------------------------------------------------
    if (poiType === 'city') {
      const plateauH = Math.max(0.56, Math.min(1.15, Number(centerElev.toFixed(2))));
      const c0 = 6;
      const c1 = 25;
      for (let ly = c0 - 2; ly <= c1 + 2; ly++) {
        for (let lx = c0 - 2; lx <= c1 + 2; lx++) {
          const distEdge = Math.max(c0 - lx, lx - c1, c0 - ly, ly - c1, 0);
          if (distEdge === 0) {
            elevation[ly][lx] = plateauH;
            biomes[ly][lx] = 'city';
          } else {
            const blend = distEdge / 3;
            elevation[ly][lx] = Number((plateauH * (1 - blend) + elevation[ly][lx] * blend).toFixed(3));
          }
        }
      }

      // City perimeter wall with 4 cardinal gates
      for (let ly = c0; ly <= c1; ly++) {
        for (let lx = c0; lx <= c1; lx++) {
          const perim = lx === c0 || lx === c1 || ly === c0 || ly === c1;
          if (!perim) continue;
          const gate = (lx >= 15 && lx <= 16) || (ly >= 15 && ly <= 16);
          if (!gate) tiles[ly][lx] = kDef.wallTile;
        }
      }

      // 3 Procedural City Buildings (Guild/Tavern, Forge/Shop, Townhouse)
      const cityBuildings = [
        { lx: 8, ly: 8, w: 6, h: 5, doorLx: 11, doorLy: 12, tile: kDef.shopTile, label: `Taverna de ${poiName}` },
        { lx: 18, ly: 8, w: 6, h: 5, doorLx: 20, doorLy: 12, tile: kDef.shopTile, label: `Forja & Boticário de ${poiName}` },
        { lx: 8, ly: 19, w: 6, h: 4, doorLx: 11, doorLy: 19, tile: kDef.houseTile, label: `Câmara Cívica de ${poiName}` },
      ];

      for (const b of cityBuildings) {
        interiors.push({ x: ox + b.lx, y: oy + b.ly, w: b.w, h: b.h });
        for (let y = b.ly; y < b.ly + b.h; y++) {
          for (let x = b.lx; x < b.lx + b.w; x++) {
            const edge = x === b.lx || x === b.lx + b.w - 1 || y === b.ly || y === b.ly + b.h - 1;
            tiles[y][x] = edge ? b.tile : 0;
          }
        }
        tiles[b.doorLy][b.doorLx] = 4;
        this.openDoors[`${ox + b.doorLx},${oy + b.doorLy}`] = 0;
        worldProps.push({
          id: wuid('tbl_c'),
          x: ox + b.lx + 2.5,
          y: oy + b.ly + 2.2,
          kind: 'tavern_table',
          scale: 0.65,
          variant: 0,
        });
      }

      // Plaza lamp posts, crafting station, shrine & chest
      for (const [lx, ly] of [[13.5, 13.5], [18.5, 13.5], [13.5, 18.5], [18.5, 18.5]]) {
        worldProps.push({
          id: wuid('lamp_c'),
          x: ox + lx,
          y: oy + ly,
          kind: 'lamp_post',
          scale: 1.25,
          variant: 0,
        });
      }
      torches.push(
        { x: ox + 14.5, y: oy + 7.2, phase: 0.4 },
        { x: ox + 17.5, y: oy + 7.2, phase: 2.1 }
      );
      craftingStations.push(
        {
          id: wuid('st_alc'),
          x: ox + 20.5,
          y: oy + 10.2,
          name: 'Mesa de Alquimia',
          kind: 'alchemy',
        },
        {
          id: wuid('st_frg'),
          x: ox + 21.8,
          y: oy + 10.2,
          name: 'Bigorna da Forja',
          kind: 'forge',
        }
      );
      shrines.push({
        id: wuid('shrine_c'),
        x: ox + 16.5,
        y: oy + 15.8,
        name: `Altar de ${poiName}`,
        blessing: 'heal',
        used: false,
        corrupted: false,
      });
      chests.push({
        id: wuid('chest_c'),
        x: ox + 9.5,
        y: oy + 20.8,
        opened: false,
        locked: true,
        gold: 45 + distTier * 25,
        items: [
          {
            id: wuid('pot_c'),
            name: 'Poção de Vitalidade',
            kind: 'potion_hp',
            description: 'Restaura 45 pontos de Vida.',
            value: 35,
            power: 45,
            qty: 2,
          },
        ],
      });

      // Local dungeon portal just outside north city gate
      const pWx = ox + 16;
      const pWy = oy + 4;
      tiles[4][16] = 7;
      tiles[4][15] = kDef.wallTile;
      tiles[4][17] = kDef.wallTile;
      tiles[3][16] = kDef.wallTile;
      const portalId = `crypt_${cx}_${cy}`;
      portals.push({
        id: portalId,
        x: pWx,
        y: pWy,
        name: `Cripta de ${poiName}`,
        kingdomId,
        theme: kDef.dungeonTheme,
      });

      // Spawn 4 Kingdom NPCs + 1 Procedural Bounty Quest!
      const npcSprites: NpcSpriteKind[] = [
        'warrior',
        'noble_woman',
        'townsfolk_elder',
        'peasant_woman',
        'peasant_man',
      ];
      const questEnemyTpl = kDef.enemyPool[0];
      const qBossId = wuid('q_boss');
      const bountyId = wuid('quest_k');
      const targetEx = ox + 28.5;
      const targetEy = oy + 28.5;

      // Guarantee boss target exists in the outskirts of the city chunk
      enemies.push({
        id: qBossId,
        name: `Líder ${questEnemyTpl.name}`,
        archetype: questEnemyTpl.archetype,
        palette: questEnemyTpl.palette,
        x: targetEx,
        y: targetEy,
        vx: 0,
        vy: 0,
        hp: questEnemyTpl.hp + distTier * 28,
        maxHp: questEnemyTpl.hp + distTier * 28,
        damage: questEnemyTpl.dmg + distTier * 3,
        xpValue: 85 + distTier * 25,
        goldValue: 75 + distTier * 20,
        state: 'PATROL',
        anim: 'IDLE',
        animTime: 0,
        stateTimer: 0,
        attackCooldown: 0,
        patrolAngle: Math.random() * Math.PI * 2,
        isBoss: true,
        faction: 'culto_cinzas',
        bountyQuestId: bountyId,
      });

      const npcCount = 5;
      const cityPalettes: PaletteVariant[] = ['gold', 'crimson', 'cobalt', 'emerald', 'violet'];
      const hairColors = ['#3b281c', '#1c1917', '#c59b47', '#8e3a24', '#8e959e'];
      const skinTones = ['#eac2a4', '#c98e68', '#f0d8c8', '#7d5238', '#d6a481'];
      for (let i = 0; i < npcCount; i++) {
        const npcId = wuid('knpc');
        const baseName = kDef.npcNames[(Math.abs(cx * 3 + cy * 5) + i) % kDef.npcNames.length];
        const isBlacksmith = i === 1;
        const isPriest = i === 2;
        const isEnchanter = i === 3;
        const rolePrefix = isBlacksmith
          ? 'Ferreiro '
          : isPriest
            ? 'Sacerdote '
            : isEnchanter
              ? 'Encantador '
              : '';
        const name = `${rolePrefix}${baseName}`;
        const title = isBlacksmith
          ? `Mestre Ferreiro · ${poiName}`
          : isEnchanter
            ? `Encantador Arcano · ${poiName}`
            : `${kDef.npcTitles[(Math.abs(cx + cy * 2) + i) % kDef.npcTitles.length]} · ${kDef.name}`;
        // Guarantee every NPC in the same city has a distinct spriteKind & palette
        const spriteKind = npcSprites[(i + Math.abs(cx + cy)) % npcSprites.length];
        const npcPalette = cityPalettes[(i + Math.abs(cx * 2 + cy)) % cityPalettes.length];
        const nWx = ox + 11.2 + i * 2.1;
        const nWy = oy + 14.5 + (i % 2 === 0 ? 1.8 : -1.4);

        let questId: string | undefined;
        if (i === 0) {
          questId = bountyId;
          this.pendingQuests.set(bountyId, {
            id: bountyId,
            title: `Ameaça às Portas de ${poiName}`,
            description: `${baseName} pede que você derrote o Líder ${questEnemyTpl.name} rondando os arredores de ${poiName} (${Math.floor(targetEx)}, ${Math.floor(targetEy)}).`,
            giverNpcId: npcId,
            giverName: `${baseName} (${poiName})`,
            faction: kDef.primaryFaction,
            floorDepth: 0,
            kind: 'bounty',
            targetId: qBossId,
            targetName: `Líder ${questEnemyTpl.name}`,
            targetX: Math.floor(targetEx),
            targetY: Math.floor(targetEy),
            progress: 0,
            goal: 1,
            status: 'active',
            rewardGold: 140 + distTier * 45,
            rewardXp: 120 + distTier * 35,
          });
        }

        npcs.push({
          id: npcId,
          name: `${name} de ${poiName}`,
          title,
          faction: kDef.primaryFaction,
          temperament: i === 1 ? 'mercenario' : i === 2 ? 'erudito' : i === 3 ? 'erudito' : i === 4 ? 'nobre' : 'ladino',
          spriteKind,
          palette: npcPalette,
          x: nWx,
          y: nWy,
          homeX: nWx,
          homeY: nWy,
          facingAngle: Math.PI * 0.5,
          wanderTimer: 1.5 + i * 0.7,
          wanderAngle: Math.random() * Math.PI * 2,
          isMoving: false,
          hp: 110 + distTier * 15,
          maxHp: 110 + distTier * 15,
          disposition: 56,
          hostile: false,
          dead: false,
          anim: 'IDLE',
          animTimer: Math.random() * 2,
          greeting: isBlacksmith
            ? `Bem-vindo à forja de ${poiName}! Traga aço gasto que eu o reparo e tempero na hora.`
            : isEnchanter
              ? `As energias de ${kDef.name} fluem fortes aqui. Traga essências se quiser encantar seu equipamento.`
              : `Bem-vindo a ${poiName}, viajante! Estas terras pertencem a ${kDef.name}.`,
          rumor: `Há ruínas antigas e masmorras escondidas além das estradas de ${poiName}.`,
          secretHint: `A entrada da ${`Cripta de ${poiName}`} fica logo ao norte da muralha em (${pWx}, ${pWy}).`,
          secretTarget: { x: pWx, y: pWy, label: `Cripta de ${poiName}` },
          trainSkill: i === 0 ? 'longBlade' : isBlacksmith ? 'heavyArms' : isPriest ? 'restoration' : isEnchanter ? 'destruction' : 'mercantile',
          trainCost: 42 + distTier * 10,
          isPriest,
          isBlacksmith,
          isEnchanter,
          appearance: {
            hairColor: hairColors[(i + Math.abs(cx)) % hairColors.length],
            skinTone: skinTones[(i + Math.abs(cy)) % skinTones.length],
            scale: 0.87 + i * 0.03,
            role: title,
          },
          shopItems: buildProcShop(i === 0 || isBlacksmith || i === 4),
          questId,
          memory: {
            metCount: 0,
            insulted: false,
            intimidated: false,
            bribed: false,
            persuadedCooldown: 0,
            secretShared: false,
            questOffered: false,
            lastReaction: '',
          },
        });
      }
    }
    // ---------------------------------------------------------------------
    // POI: Sacred Temple Sanctuary (Colonnades, Altar, Priest, Torchlight)
    // ---------------------------------------------------------------------
    else if (poiType === 'temple') {
      const baseH = Math.max(0.55, Math.min(1.25, Number(centerElev.toFixed(2))));
      for (let ly = 10; ly <= 22; ly++) {
        for (let lx = 10; lx <= 22; lx++) {
          elevation[ly][lx] = baseH;
          biomes[ly][lx] = 'temple';
        }
      }
      // Sanctuary marble courtyard + colonnade walls + front entrance door
      interiors.push({ x: ox + 12, y: oy + 12, w: 9, h: 9 });
      for (let ly = 12; ly <= 20; ly++) {
        for (let lx = 12; lx <= 20; lx++) {
          const perim = lx === 12 || lx === 20 || ly === 12 || ly === 20;
          const pillar = (lx === 14 || lx === 18) && (ly === 14 || ly === 18);
          if (perim) tiles[ly][lx] = 2;
          else if (pillar) tiles[ly][lx] = 12;
        }
      }
      tiles[20][16] = 4;
      this.openDoors[`${ox + 16},${oy + 20}`] = 0;

      shrines.push({
        id: wuid('shrine_t'),
        x: ox + 16.5,
        y: oy + 15.2,
        name: `Altar de ${poiName}`,
        blessing: 'heal',
        used: false,
        corrupted: false,
      });
      torches.push(
        { x: ox + 14.5, y: oy + 15.5, phase: 0.4 },
        { x: ox + 18.5, y: oy + 15.5, phase: 1.8 },
        { x: ox + 15.2, y: oy + 21.3, phase: 2.9 },
        { x: ox + 17.8, y: oy + 21.3, phase: 4.1 }
      );
      // Flanking temple pillars (only at temple sanctuary entrance)
      worldProps.push(
        { id: wuid('tpl_pil1'), x: ox + 14.1, y: oy + 21.6, kind: 'ruin_pillar', scale: 1.15, variant: 0 },
        { id: wuid('tpl_pil2'), x: ox + 18.9, y: oy + 21.6, kind: 'ruin_pillar', scale: 1.15, variant: 0 }
      );
      chests.push({
        id: wuid('chest_t'),
        x: ox + 13.5,
        y: oy + 13.5,
        opened: false,
        locked: false,
        gold: 40 + distTier * 20,
        items: [
          {
            id: wuid('pot_t'),
            name: 'Poção de Vitalidade',
            kind: 'potion_hp',
            description: 'Restaura 45 pontos de Vida.',
            value: 35,
            power: 45,
            qty: 2,
          },
          {
            id: wuid('mp_t'),
            name: 'Elixir de Magicka',
            kind: 'potion_mp',
            description: 'Restaura 45 pontos de Mana.',
            value: 38,
            power: 45,
            qty: 1,
          },
        ],
      });

      const priestName = kDef.npcNames[Math.abs(cx * 5 + cy * 3) % kDef.npcNames.length];
      npcs.push({
        id: wuid('priest'),
        name: `Sacerdote ${priestName}`,
        title: `Guardião de ${poiName} · ${kDef.name}`,
        faction: 'ordem_vigilia',
        temperament: 'erudito',
        spriteKind: (Math.abs(cx + cy) % 2 === 0 ? 'noble_woman' : 'townsfolk_elder') as NpcSpriteKind,
        palette: 'cobalt',
        x: ox + 16.5,
        y: oy + 17.2,
        homeX: ox + 16.5,
        homeY: oy + 17.2,
        facingAngle: Math.PI * 0.5,
        wanderTimer: 999,
        wanderAngle: Math.PI * 0.5,
        isMoving: false,
        hp: 130,
        maxHp: 130,
        disposition: 68,
        hostile: false,
        dead: false,
        anim: 'IDLE',
        animTimer: 0,
        greeting: `Paz dos Divinos, peregrino. ${poiName} oferece abrigo, cura e instrução espiritual aos viajantes de ${kDef.name}.`,
        rumor: `Este templo guarda a antiga fonte de bênçãos; nenhum morto-vivo ousa cruzar seus portais.`,
        secretHint: `As estradas de ${kDef.name} ligam santuários antigos a cidades fortificadas e ruínas esquecidas.`,
        trainSkill: 'restoration',
        trainCost: 35,
        isPriest: true,
        shopItems: buildProcShop(false),
        memory: {
          metCount: 0,
          insulted: false,
          intimidated: false,
          bribed: false,
          persuadedCooldown: 0,
          secretShared: false,
          questOffered: false,
          lastReaction: '',
        },
      });
    }
    // ---------------------------------------------------------------------
    // POI: Ancient Ruins (Crumbling walls, Shrines, Chests, Enemies, Crypt Portal)
    // ---------------------------------------------------------------------
    else if (poiType === 'ruins') {
      const baseH = Math.max(0.48, Math.min(1.35, Number(centerElev.toFixed(2))));
      for (let ly = 9; ly <= 22; ly++) {
        for (let lx = 9; lx <= 22; lx++) {
          elevation[ly][lx] = baseH;
          biomes[ly][lx] = 'ruins';
        }
      }
      // Crumbling stone perimeter & pillars
      for (let ly = 11; ly <= 20; ly++) {
        for (let lx = 11; lx <= 20; lx++) {
          const perim = lx === 11 || lx === 20 || ly === 11 || ly === 20;
          const pillar = (lx === 14 || lx === 17) && (ly === 14 || ly === 17);
          if (perim && hash2dWorld(ox + lx, oy + ly, this.seed + 71) > 0.42) {
            tiles[ly][lx] = kDef.ruinTile;
          } else if (pillar) {
            tiles[ly][lx] = kDef.ruinTile;
          }
        }
      }
      // Open gaps for easy entry
      tiles[11][15] = 0;
      tiles[20][15] = 0;
      tiles[15][11] = 0;
      tiles[15][20] = 0;

      // Corrupted or ancient shrine + chest + sparse ruin pillars/arches exclusively at ruins
      shrines.push({
        id: wuid('shrine_r'),
        x: ox + 15.5,
        y: oy + 15.5,
        name: `Altar de ${poiName}`,
        blessing: 'mana',
        used: false,
        corrupted: hash2dWorld(cx, cy, this.seed + 19) > 0.4,
      });
      worldProps.push(
        { id: wuid('ruin_arch'), x: ox + 15.5, y: oy + 10.6, kind: 'ruin_arch', scale: 1.45, variant: 0 },
        { id: wuid('ruin_pil1'), x: ox + 13.4, y: oy + 15.5, kind: 'ruin_pillar', scale: 1.05, variant: 0 },
        { id: wuid('ruin_pil2'), x: ox + 17.6, y: oy + 15.5, kind: 'ruin_pillar', scale: 1.05, variant: 0 },
        { id: wuid('ruin_brk'), x: ox + 19.4, y: oy + 19.2, kind: 'ruin_broken_arch', scale: 1.35, variant: 0 }
      );
      chests.push({
        id: wuid('chest_r'),
        x: ox + 18.5,
        y: oy + 12.5,
        opened: false,
        locked: hash2dWorld(cx, cy, this.seed + 37) > 0.45,
        gold: 55 + distTier * 30,
        items: [
          {
            id: wuid('pot_r'),
            name: 'Poção de Vitalidade',
            kind: 'potion_hp',
            description: 'Restaura 45 pontos de Vida.',
            value: 35,
            power: 45,
            qty: 1,
          },
          {
            id: wuid('lp_r'),
            name: 'Gazua de Ferro',
            kind: 'lockpick',
            description: 'Abre fechaduras antigas.',
            value: 18,
            power: 1,
            qty: 2,
          },
        ],
      });

      // Ruins Dungeon Portal (65% of ruins lead underground)
      if (hash2dWorld(cx, cy, this.seed + 67) > 0.32) {
        tiles[12][15] = 7;
        tiles[12][14] = kDef.ruinTile;
        tiles[12][16] = kDef.ruinTile;
        portals.push({
          id: `ruin_${cx}_${cy}`,
          x: ox + 15,
          y: oy + 12,
          name: `Subsolo de ${poiName}`,
          kingdomId,
          theme: kDef.dungeonTheme,
        });
      }

      torches.push(
        { x: ox + 13.5, y: oy + 13.5, phase: 0.7 },
        { x: ox + 18.5, y: oy + 18.5, phase: 2.9 }
      );

      // 2-3 Ruins Guardians
      const guardCount = 2 + (hash2dWorld(cx, cy, this.seed + 83) > 0.5 ? 1 : 0);
      for (let i = 0; i < guardCount; i++) {
        const def = kDef.enemyPool[i % kDef.enemyPool.length];
        enemies.push({
          id: wuid('ruin_en'),
          name: def.name,
          archetype: def.archetype,
          palette: def.palette,
          x: ox + 13 + i * 2.5,
          y: oy + 17.5,
          vx: 0,
          vy: 0,
          hp: def.hp + distTier * 18,
          maxHp: def.hp + distTier * 18,
          damage: def.dmg + distTier * 2,
          xpValue: 48 + distTier * 15,
          goldValue: 22 + distTier * 10,
          state: 'PATROL',
          anim: 'IDLE',
          animTime: Math.random() * 2,
          stateTimer: 0,
          attackCooldown: 0,
          patrolAngle: Math.random() * Math.PI * 2,
          faction: 'culto_cinzas',
        });
      }
    }
    // ---------------------------------------------------------------------
    // POI: Standalone Dungeon / Crypt Entrance
    // ---------------------------------------------------------------------
    else if (poiType === 'dungeon') {
      const baseH = Math.max(0.45, Math.min(1.45, Number(centerElev.toFixed(2))));
      for (let ly = 13; ly <= 18; ly++) {
        for (let lx = 13; lx <= 18; lx++) {
          elevation[ly][lx] = baseH;
        }
      }
      tiles[15][15] = 7;
      tiles[15][14] = kDef.ruinTile;
      tiles[15][16] = kDef.ruinTile;
      tiles[14][15] = kDef.ruinTile;
      portals.push({
        id: `dng_${cx}_${cy}`,
        x: ox + 15,
        y: oy + 15,
        name: poiName || `Masmorra de ${kDef.name}`,
        kingdomId,
        theme: kDef.dungeonTheme,
      });
      torches.push(
        { x: ox + 14.2, y: oy + 16.5, phase: 0.3 },
        { x: ox + 16.8, y: oy + 16.5, phase: 1.9 }
      );
      chests.push({
        id: wuid('chest_d'),
        x: ox + 17.5,
        y: oy + 17.5,
        opened: false,
        locked: false,
        gold: 35 + distTier * 20,
        items: [],
      });
      const def = kDef.enemyPool[distTier % kDef.enemyPool.length];
      enemies.push({
        id: wuid('dng_guard'),
        name: `Sentinela de ${poiName}`,
        archetype: def.archetype,
        palette: def.palette,
        x: ox + 15.5,
        y: oy + 18.2,
        vx: 0,
        vy: 0,
        hp: def.hp + distTier * 22,
        maxHp: def.hp + distTier * 22,
        damage: def.dmg + distTier * 2,
        xpValue: 52 + distTier * 16,
        goldValue: 28 + distTier * 12,
        state: 'PATROL',
        anim: 'IDLE',
        animTime: 0,
        stateTimer: 0,
        attackCooldown: 0,
        patrolAngle: Math.PI * 0.5,
        faction: 'culto_cinzas',
      });
    }
    // ---------------------------------------------------------------------
    // POI: Wilderness Wandering Merchant / Pilgrim NPC (28% of wilderness)
    // ---------------------------------------------------------------------
    else if (centerElev >= waterLevel + 0.06 && hash2dWorld(cx, cy, this.seed + 503) > 0.72) {
      const name = kDef.npcNames[Math.abs(cx + cy) % kDef.npcNames.length];
      const spriteKind: NpcSpriteKind =
        Math.abs(cx * 3 + cy) % 2 === 0 ? 'peasant_man' : 'peasant_woman';
      npcs.push({
        id: wuid('wnpc'),
        name: `${name}, o Errante`,
        title: `Viajante de ${kDef.name}`,
        faction: kDef.primaryFaction,
        temperament: 'ladino',
        spriteKind,
        palette: kDef.palette,
        x: ox + 16.5,
        y: oy + 16.5,
        homeX: ox + 16.5,
        homeY: oy + 16.5,
        facingAngle: Math.random() * Math.PI * 2,
        wanderTimer: 2,
        wanderAngle: Math.random() * Math.PI * 2,
        isMoving: false,
        hp: 95,
        maxHp: 95,
        disposition: 55,
        hostile: false,
        dead: false,
        anim: 'IDLE',
        animTimer: 0,
        greeting: `Saudações na estrada! Estas terras pertencem a ${kDef.name}. Precisa de suprimentos?`,
        rumor: `${kDef.subtitle} — mantenha a espada pronta e explore cada ruína que encontrar.`,
        secretHint: `Dizem que cada reino distante guarda cidades muradas e masmorras mais ricas que Daggerford.`,
        trainSkill: 'streetwise',
        trainCost: 38,
        shopItems: buildProcShop(false),
        memory: {
          metCount: 0,
          insulted: false,
          intimidated: false,
          bribed: false,
          persuadedCooldown: 0,
          secretShared: false,
          questOffered: false,
          lastReaction: '',
        },
      });
    }

    // Populate Flora, Trees, Palms, Wildflowers, Rocks, Herbs/Ores/Pearls & Wildlife
    for (let ly = 1; ly < CHUNK_SIZE - 1; ly += 2) {
      for (let lx = 1; lx < CHUNK_SIZE - 1; lx += 2) {
        if (tiles[ly][lx] !== 0) continue;
        const wx = ox + lx;
        const wy = oy + ly;
        const biome = biomes[ly][lx];
        const h = elevation[ly][lx];
        if (biome === 'city' || biome === 'ruins' || biome === 'temple') continue;

        const r = hash2dWorld(wx, wy, this.seed + 777);
        const propR = hash2dWorld(wx, wy, this.seed + 515);

        // Trees matched to Kingdom & Biome (denser forests & Daggerfall diversity)
        if (biome === 'forest' && r > 0.28) {
          trees.push({
            id: wuid('tr'),
            x: wx + 0.5,
            y: wy + 0.5,
            kind:
              h > 1.05
                ? 'snow_pine'
                : h > 0.78
                  ? 'tall_pine'
                  : r > 0.78
                    ? 'autumn_oak'
                    : r > 0.62
                      ? 'cypress'
                      : 'oak',
            scale: 1.02 + r * 0.55,
          });
        } else if (biome === 'tundra' && r > 0.42) {
          trees.push({
            id: wuid('tr_t'),
            x: wx + 0.5,
            y: wy + 0.5,
            kind: r > 0.72 ? 'snow_pine' : r > 0.56 ? 'tall_pine' : 'pine',
            scale: 1.05 + r * 0.5,
          });
        } else if (biome === 'swamp' && r > 0.42) {
          trees.push({
            id: wuid('tr_s'),
            x: wx + 0.5,
            y: wy + 0.5,
            kind: 'gnarled',
            scale: 1.08 + r * 0.48,
          });
        } else if (biome === 'desert' && h < waterLevel + 0.25 && r > 0.5) {
          trees.push({
            id: wuid('tr_p'),
            x: wx + 0.5,
            y: wy + 0.5,
            kind: 'palm',
            scale: 1.08 + r * 0.38,
          });
        } else if ((biome === 'plains' || biome === 'hills') && r > 0.74) {
          trees.push({
            id: wuid('tr_pl'),
            x: wx + 0.5,
            y: wy + 0.5,
            kind:
              kingdomId === 'wrothgar'
                ? h > 0.85
                  ? 'snow_pine'
                  : 'pine'
                : r > 0.9
                  ? 'cypress'
                  : r > 0.82
                    ? 'gnarled'
                    : 'oak',
            scale: 0.98 + r * 0.38,
          });
        }

        // Tall grass, wildflowers, giant mushrooms, boulders & spires
        if (h >= waterLevel + 0.04) {
          if ((biome === 'plains' || biome === 'hills' || biome === 'forest') && propR > 0.42) {
            worldProps.push({
              id: wuid('tg'),
              x: wx + 0.4,
              y: wy + 0.4,
              kind: 'tall_grass',
              scale: 0.5 + propR * 0.28,
              variant: (wx + wy) % 2,
            });
          }
          if ((biome === 'plains' || biome === 'hills') && propR > 0.74) {
            worldProps.push({
              id: wuid('flw'),
              x: wx + 0.6,
              y: wy + 0.3,
              kind: (wx + wy) % 2 === 0 ? 'purple_flowers' : 'yellow_flowers',
              scale: 0.48 + propR * 0.2,
              variant: 0,
            });
          }
          if ((biome === 'swamp' || biome === 'forest') && propR > 0.84) {
            worldProps.push({
              id: wuid('gm'),
              x: wx + 0.5,
              y: wy + 0.5,
              kind: 'giant_mushroom',
              scale: 0.68,
              variant: 0,
            });
          }
          if ((biome === 'mountain' || biome === 'volcanic') && propR > 0.84) {
            const isRareCrag = h > 2.05 && propR > 0.955;
            worldProps.push({
              id: wuid('sp'),
              x: wx + 0.5,
              y: wy + 0.5,
              kind: isRareCrag ? 'spire_rock' : 'rock',
              scale: isRareCrag ? 1.35 : 0.65,
              variant: (wx + wy) % 2,
            });
          }
        }

        // Gatherable reagents
        const nodeR = hash2dWorld(wx, wy, this.seed + 999);
        if (biome === 'water' && h < waterLevel - 0.14 && nodeR > 0.82) {
          harvestNodes.push({
            id: wuid('prl'),
            x: wx + 0.5,
            y: wy + 0.5,
            name: 'Ostra com Pérola Abissal',
            reagentName: 'Pérola Abissal',
            kind: 'pearl',
            collected: false,
            underwater: true,
          });
        } else if ((biome === 'mountain' || biome === 'volcanic') && nodeR > 0.85) {
          harvestNodes.push({
            id: wuid('ore'),
            x: wx + 0.5,
            y: wy + 0.5,
            name: 'Veio de Minério de Ferro',
            reagentName: 'Minério de Ferro',
            kind: 'ore',
            collected: false,
          });
        } else if (h >= waterLevel + 0.05 && nodeR > 0.88) {
          const label =
            biome === 'swamp' || biome === 'forest'
              ? 'Flor de Luar'
              : biome === 'desert'
                ? 'Lírio Dourado'
                : 'Erva Carmesim';
          harvestNodes.push({
            id: wuid('hrb'),
            x: wx + 0.5,
            y: wy + 0.5,
            name: label,
            reagentName: label,
            kind: 'herb',
            collected: false,
          });
        }
      }
    }

    // Wildlife per chunk
    if (centerElev >= waterLevel + 0.05 && poiType !== 'city') {
      const animalPool: { kind: AnimalKind; name: string; hp: number; aggressive: boolean }[] =
        biomeToAnimals(kingdomId);
      const count = 2 + (hash2dWorld(cx, cy, this.seed + 311) > 0.55 ? 1 : 0);
      for (let i = 0; i < count; i++) {
        const alx = 4 + Math.floor(hash2dWorld(cx * 7 + i, cy, this.seed + 41) * 24);
        const aly = 4 + Math.floor(hash2dWorld(cx, cy * 7 + i, this.seed + 43) * 24);
        if (tiles[aly][alx] !== 0 || elevation[aly][alx] < waterLevel + 0.05) continue;
        const tpl = animalPool[i % animalPool.length];
        animals.push({
          id: wuid('ani'),
          name: tpl.name,
          kind: tpl.kind,
          x: ox + alx + 0.5,
          y: oy + aly + 0.5,
          hp: tpl.hp,
          maxHp: tpl.hp,
          aggressive: tpl.aggressive,
          dead: false,
          angle: Math.random() * Math.PI * 2,
          wanderTimer: 1 + Math.random() * 2,
          isMoving: Math.random() < 0.6,
          animTime: Math.random() * 3,
          attackCooldown: 0,
        });
      }
    }

    const chunk: WorldChunk = {
      cx,
      cy,
      key,
      kingdomId,
      poiType,
      poiName,
      tiles,
      elevation,
      biomes,
      explored,
      npcs,
      enemies,
      chests,
      shrines,
      torches,
      trees,
      worldProps,
      animals,
      harvestNodes,
      craftingStations,
      interiors,
      portals,
      rooms,
    };

    this.chunks.set(key, chunk);
    if (poiType === 'city' || poiType === 'temple' || poiType === 'ruins' || poiType === 'dungeon') {
      const tx = poiType === 'city' ? ox + 16.5 : poiType === 'temple' ? ox + 16.5 : ox + 15.5;
      const ty = poiType === 'city' ? oy + 16.5 : poiType === 'temple' ? oy + 21.5 : oy + 18.5;
      this.discoveredLocations.set(`poi_${key}`, {
        id: `poi_${key}`,
        name: poiName || kDef.name,
        kind: poiType,
        kingdomId,
        x: tx,
        y: ty,
      });
    }
    return chunk;
  }

  public syncActiveWindow(playerX: number, playerY: number): {
    floor: DungeonFloor;
    changed: boolean;
    currentChunk: WorldChunk;
  } {
    const pcx = Math.floor(playerX / CHUNK_SIZE);
    const pcy = Math.floor(playerY / CHUNK_SIZE);
    const key = `${pcx},${pcy}`;
    const centerChunk = this.getOrCreateChunk(pcx, pcy);

    if (this.activeKey === key && this.activeFloor) {
      return { floor: this.activeFloor, changed: false, currentChunk: centerChunk };
    }

    const winSize = CHUNK_SIZE * 3; // 96x96 tiles centered around player's chunk
    const originX = (pcx - 1) * CHUNK_SIZE;
    const originY = (pcy - 1) * CHUNK_SIZE;

    const tiles: TileKind[][] = Array.from({ length: winSize }, () =>
      Array<TileKind>(winSize).fill(0)
    );
    const elevation: number[][] = Array.from({ length: winSize }, () =>
      Array<number>(winSize).fill(0.5)
    );
    const biomes: BiomeKind[][] = Array.from({ length: winSize }, () =>
      Array<BiomeKind>(winSize).fill('plains')
    );
    const explored: boolean[][] = Array.from({ length: winSize }, () =>
      Array<boolean>(winSize).fill(false)
    );

    const npcs: ComplexNpc[] = [];
    const enemies: DungeonEnemy[] = [];
    const chests: DungeonChest[] = [];
    const shrines: DungeonShrine[] = [];
    const torches: DungeonTorch[] = [];
    const trees: TreeProp[] = [];
    const worldProps: WorldProp[] = [];
    const animals: WorldAnimal[] = [];
    const harvestNodes: HarvestNode[] = [];
    const craftingStations: CraftingStation[] = [];
    const interiors: { x: number; y: number; w: number; h: number }[] = [];
    const portals: WorldPortal[] = [];
    const rooms: DungeonRoom[] = [];

    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const ch = this.getOrCreateChunk(pcx + dx, pcy + dy);
        const destOffX = (dx + 1) * CHUNK_SIZE;
        const destOffY = (dy + 1) * CHUNK_SIZE;

        for (let ly = 0; ly < CHUNK_SIZE; ly++) {
          const rowDestY = destOffY + ly;
          for (let lx = 0; lx < CHUNK_SIZE; lx++) {
            const colDestX = destOffX + lx;
            tiles[rowDestY][colDestX] = ch.tiles[ly][lx];
            elevation[rowDestY][colDestX] = ch.elevation[ly][lx];
            biomes[rowDestY][colDestX] = ch.biomes[ly][lx];
            explored[rowDestY][colDestX] = ch.explored[ly][lx];
          }
        }

        npcs.push(...ch.npcs);
        enemies.push(...ch.enemies);
        chests.push(...ch.chests);
        shrines.push(...ch.shrines);
        torches.push(...ch.torches);
        trees.push(...ch.trees);
        worldProps.push(...ch.worldProps);
        animals.push(...ch.animals);
        harvestNodes.push(...ch.harvestNodes);
        craftingStations.push(...ch.craftingStations);
        interiors.push(...ch.interiors);
        portals.push(...ch.portals);
        rooms.push(...ch.rooms);
      }
    }

    const kDef = KINGDOM_DEFS[centerChunk.kingdomId];
    const regionLabel = centerChunk.poiName
      ? `${centerChunk.poiName} · ${kDef.name}`
      : kDef.name;

    const floor: DungeonFloor = {
      depth: 0,
      name: regionLabel,
      theme: 'city',
      kingdomId: centerChunk.kingdomId,
      isInfinite: true,
      originX,
      originY,
      width: winSize,
      height: winSize,
      tiles,
      explored,
      openDoors: this.openDoors,
      rooms,
      spawnX: 32.5,
      spawnY: 36.2,
      spawnAngle: -Math.PI / 2,
      stairsDown: { x: 32, y: 17 },
      chests,
      shrines,
      torches,
      npcs,
      enemies,
      elevation,
      biomes,
      waterLevel: 0.28,
      trees,
      worldProps,
      animals,
      harvestNodes,
      craftingStations,
      interiors,
      portals,
    };

    this.activeKey = key;
    this.activeFloor = floor;
    return { floor, changed: true, currentChunk: centerChunk };
  }
}

function biomeToAnimals(
  kingdom: KingdomId
): { kind: AnimalKind; name: string; hp: number; aggressive: boolean }[] {
  if (kingdom === 'wrothgar') {
    return [
      { kind: 'wolf', name: 'Lobo das Neves', hp: 48, aggressive: true },
      { kind: 'deer', name: 'Rena do Norte', hp: 40, aggressive: false },
    ];
  }
  if (kingdom === 'alikr') {
    return [
      { kind: 'boar', name: 'Fera das Dunas', hp: 46, aggressive: true },
      { kind: 'rabbit', name: 'Lebre do Deserto', hp: 16, aggressive: false },
    ];
  }
  if (kingdom === 'glenumbra' || kingdom === 'dragontail') {
    return [
      { kind: 'wolf', name: 'Lobo Sombrio', hp: 46, aggressive: true },
      { kind: 'boar', name: 'Javali Selvagem', hp: 50, aggressive: false },
    ];
  }
  return [
    { kind: 'deer', name: 'Cervo das Planícies', hp: 36, aggressive: false },
    { kind: 'rabbit', name: 'Coelho Selvagem', hp: 14, aggressive: false },
    { kind: 'boar', name: 'Javali da Mata', hp: 48, aggressive: false },
    { kind: 'wolf', name: 'Lobo Cinzento', hp: 42, aggressive: true },
  ];
}
