import type {
  BiomeKind,
  DungeonFloor,
  EnemyArchetype,
  FactionId,
  KingdomId,
  PaletteVariant,
  TileKind,
  WeatherKind,
} from './types';

export interface KingdomDef {
  id: KingdomId;
  name: string;
  subtitle: string;
  primaryFaction: FactionId;
  wallTile: TileKind;
  houseTile: TileKind;
  shopTile: TileKind;
  ruinTile: TileKind;
  dungeonTheme: DungeonFloor['theme'];
  weatherPool: WeatherKind[];
  cityNames: string[];
  templeNames: string[];
  ruinNames: string[];
  dungeonNames: string[];
  palette: PaletteVariant;
  enemyPool: {
    archetype: EnemyArchetype;
    name: string;
    palette: PaletteVariant;
    hp: number;
    dmg: number;
  }[];
  npcNames: string[];
  npcTitles: string[];
}

export const KINGDOM_DEFS: Record<KingdomId, KingdomDef> = {
  daggerford: {
    id: 'daggerford',
    name: 'Reino de Daggerford',
    subtitle: 'Planícies Reais e Lagos de Iliac',
    primaryFaction: 'ordem_vigilia',
    wallTile: 12,
    houseTile: 10,
    shopTile: 11,
    ruinTile: 1,
    dungeonTheme: 'catacomb',
    weatherPool: ['clear', 'clear', 'mist', 'rain', 'storm'],
    cityNames: ['Alderwick', 'Valverde', 'Ponte Real', 'Vila do Carvalho', 'Oakhaven'],
    templeNames: ['Capela de Stendarr', 'Santuário da Luz', 'Abadia de Kynareth'],
    ruinNames: ['Ruínas de Ashfort', 'Vigília Quebrada', 'Torre dos Antigos', 'Arco Caído'],
    dungeonNames: ['Catacumbas Antigas', 'Tumba dos Lordes', 'Cripta da Vigília'],
    palette: 'gold',
    enemyPool: [
      { archetype: 'skeleton_knight', name: 'Guardião Esqueleto', palette: 'bone', hp: 46, dmg: 9 },
      { archetype: 'blood_guard', name: 'Salteador da Estrada', palette: 'crimson', hp: 54, dmg: 11 },
      { archetype: 'ash_warlock', name: 'Acólito das Cinzas', palette: 'violet', hp: 44, dmg: 12 },
    ],
    npcNames: ['Cedric', 'Rowena', 'Halvor', 'Mirabel', 'Otis', 'Beatriz'],
    npcTitles: ['Ferreiro Real', 'Boticária da Praça', 'Batedor da Fronteira', 'Taberneira', 'Cronista'],
  },
  wayrest: {
    id: 'wayrest',
    name: 'Principado de Wayrest',
    subtitle: 'Colinas Esmeralda e Claustros Arcanos',
    primaryFaction: 'circulo_arcano',
    wallTile: 2,
    houseTile: 11,
    shopTile: 10,
    ruinTile: 2,
    dungeonTheme: 'bone_sanctum',
    weatherPool: ['clear', 'mist', 'rain', 'clear'],
    cityNames: ['Portorosa', 'Menevia', 'Kambria', 'Claustro Real', 'Alcaire'],
    templeNames: ['Templo de Julianos', 'Claustro de Mara', 'Santuário das Marés'],
    ruinNames: ['Observatório Antigo', 'Claustro Arruinado', 'Bastião Arcano', 'Oratório Perdido'],
    dungeonNames: ['Santuário de Wayrest', 'Claustro Submerso', 'Câmara dos Magos'],
    palette: 'cobalt',
    enemyPool: [
      { archetype: 'ash_warlock', name: 'Feiticeiro Renegado', palette: 'cobalt', hp: 52, dmg: 14 },
      { archetype: 'skeleton_knight', name: 'Sentinela Rúnico', palette: 'bone', hp: 50, dmg: 11 },
      { archetype: 'blood_guard', name: 'Mercenário de Alcaire', palette: 'crimson', hp: 58, dmg: 12 },
    ],
    npcNames: ['Archibald', 'Selene', 'Cassian', 'Lyra', 'Theron', 'Valéria'],
    npcTitles: ['Arquimago Itinerante', 'Alquimista do Círculo', 'Escriba Nobre', 'Mercadora de Relíquias'],
  },
  wrothgar: {
    id: 'wrothgar',
    name: 'Marcas de Wrothgar',
    subtitle: 'Picos Nevados e Fortalezas Nórdicas',
    primaryFaction: 'ordem_vigilia',
    wallTile: 12,
    houseTile: 10,
    shopTile: 11,
    ruinTile: 2,
    dungeonTheme: 'bone_sanctum',
    weatherPool: ['snow', 'snow', 'mist', 'clear', 'storm'],
    cityNames: ['Forte Geada', 'Pico Branco', 'Estalagem do Norte', 'Orsinium', 'Vigia Gelada'],
    templeNames: ['Templo de Kyne', 'Altar do Lobo Branco', 'Santuário de Geada'],
    ruinNames: ['Cidadela Congelada', 'Monólito da Neve', 'Altar de Ysmir', 'Muralha Partida'],
    dungeonNames: ['Fornalha do Gelo', 'Ossário Nórdico', 'Abismo Branco'],
    palette: 'bone',
    enemyPool: [
      { archetype: 'skeleton_knight', name: 'Draugr Blindado', palette: 'bone', hp: 62, dmg: 13 },
      { archetype: 'blood_guard', name: 'Saqueador da Neve', palette: 'crimson', hp: 66, dmg: 14 },
      { archetype: 'ash_warlock', name: 'Xamã da Geada', palette: 'cobalt', hp: 54, dmg: 15 },
    ],
    npcNames: ['Torvald', 'Astrid', 'Balgruuf', 'Freya', 'Ulfrik', 'Sigrid'],
    npcTitles: ['Forjador de Aço Frio', 'Caçadora das Montanhas', 'Escaldo do Norte', 'Guarda Real'],
  },
  alikr: {
    id: 'alikr',
    name: "Sultanato de Alik'r",
    subtitle: 'Dunas Douradas e Oásis de Sentinel',
    primaryFaction: 'mercadores_iliac',
    wallTile: 11,
    houseTile: 11,
    shopTile: 10,
    ruinTile: 1,
    dungeonTheme: 'catacomb',
    weatherPool: ['clear', 'clear', 'clear', 'mist'],
    cityNames: ['Bergama', 'Kozanset', 'Oásis de Sentinel', 'Bazar Dourado', 'Tava'],
    templeNames: ['Templo de Tu\'whacca', 'Santuário do Oásis', 'Capela Solar de Akatosh'],
    ruinNames: ['Templo das Dunas', 'Obelisco Enterrado', 'Ruínas Yokudanas', 'Colunata Solar'],
    dungeonNames: ['Cripta de Areia', 'Catacumba Antiga', 'Santuário Solar'],
    palette: 'gold',
    enemyPool: [
      { archetype: 'blood_guard', name: 'Corsário das Dunas', palette: 'gold', hp: 58, dmg: 13 },
      { archetype: 'skeleton_knight', name: 'Guardião Mumificado', palette: 'bone', hp: 54, dmg: 12 },
      { archetype: 'ash_warlock', name: 'Místico da Miragem', palette: 'violet', hp: 50, dmg: 15 },
    ],
    npcNames: ['Zahir', 'Nadia', 'Tariq', 'Samira', 'Khalid', 'Yasmin'],
    npcTitles: ['Mestre de Caravanas', 'Alquimista do Oásis', 'Mercadora de Especiarias', 'Espadachim'],
  },
  glenumbra: {
    id: 'glenumbra',
    name: 'Pântanos de Glenumbra',
    subtitle: 'Banhados Enevoados e Ruínas Sombrias',
    primaryFaction: 'guilda_sombras',
    wallTile: 1,
    houseTile: 10,
    shopTile: 11,
    ruinTile: 1,
    dungeonTheme: 'catacomb',
    weatherPool: ['mist', 'rain', 'mist', 'storm'],
    cityNames: ['Camloen', 'Aldcroft', 'Porto Nevoeiro', 'Vila da Bruma', 'Crosswych'],
    templeNames: ['Capela de Arkay', 'Abadia da Bruma', 'Santuário do Salgueiro'],
    ruinNames: ['Abadia Afogada', 'Torre do Corvo', 'Ruínas da Névoa', 'Sepulcro Verde'],
    dungeonNames: ['Covil das Sombras', 'Catacumbas do Lodo', 'Cripta do Corvo'],
    palette: 'emerald',
    enemyPool: [
      { archetype: 'ash_warlock', name: 'Bruxo do Pântano', palette: 'emerald', hp: 52, dmg: 14 },
      { archetype: 'skeleton_knight', name: 'Cavaleiro Afogado', palette: 'bone', hp: 56, dmg: 12 },
      { archetype: 'blood_guard', name: 'Assassino da Bruma', palette: 'violet', hp: 60, dmg: 14 },
    ],
    npcNames: ['Morwen', 'Garrett', 'Vesper', 'Isolde', 'Corbin', 'Nyx'],
    npcTitles: ['Batedora das Sombras', 'Herborista do Brejo', 'Contrabandista', 'Erudito Oculto'],
  },
  dragontail: {
    id: 'dragontail',
    name: 'Terras de Dragontail',
    subtitle: 'Serra de Basalto e Cidadelas Rubras',
    primaryFaction: 'culto_cinzas',
    wallTile: 3,
    houseTile: 3,
    shopTile: 9,
    ruinTile: 9,
    dungeonTheme: 'obsidian_abyss',
    weatherPool: ['storm', 'mist', 'clear'],
    cityNames: ['Forte Escarlate', 'Pedra Negra', 'Bastião Rubro', 'Vigia do Dragão', 'Elinhir'],
    templeNames: ['Templo do Fogo Eterno', 'Altar de Basalto', 'Santuário dos Antigos'],
    ruinNames: ['Templo de Obsidiana', 'Arena Quebrada', 'Ruínas das Cinzas', 'Trono Calcinado'],
    dungeonNames: ['Abismo Vulcânico', 'Forja da Cinza', 'Cidadela Profunda'],
    palette: 'crimson',
    enemyPool: [
      { archetype: 'blood_guard', name: 'Templário das Cinzas', palette: 'crimson', hp: 68, dmg: 15 },
      { archetype: 'ash_warlock', name: 'Piromante Sombrio', palette: 'violet', hp: 58, dmg: 16 },
      { archetype: 'skeleton_knight', name: 'Sentinela de Obsidiana', palette: 'bone', hp: 64, dmg: 14 },
    ],
    npcNames: ['Kaelos', 'Valkiria', 'Darius', 'Morgana', 'Draven', 'Soren'],
    npcTitles: ['Ferreiro de Obsidiana', 'Mercenário Veterano', 'Desertor da Ordem', 'Arcanista'],
  },
};

export function hash2dWorld(x: number, y: number, seed: number): number {
  let h = Math.imul((x | 0) ^ (seed | 0), 0x27d4eb2d);
  h = Math.imul(h ^ (h >>> 15) ^ (y | 0), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

export function smoothNoiseWorld(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2dWorld(ix, iy, seed);
  const b = hash2dWorld(ix + 1, iy, seed);
  const c = hash2dWorld(ix, iy + 1, seed);
  const d = hash2dWorld(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

export function fbmWorld(x: number, y: number, seed: number): number {
  let val = 0;
  let amp = 0.55;
  let freq = 1;
  for (let i = 0; i < 4; i++) {
    val += smoothNoiseWorld(x * freq, y * freq, seed + i * 31) * amp;
    freq *= 2.05;
    amp *= 0.48;
  }
  return val;
}

const NON_HOME_KINGDOMS: KingdomId[] = [
  'wayrest',
  'wrothgar',
  'alikr',
  'glenumbra',
  'dragontail',
  'daggerford',
];

/**
 * Deterministically assigns any infinite world coordinate (wx, wy) to one of 6 Kingdoms.
 * Daggerford Heartland occupies around (0..64, 0..64), while infinite Voronoï regions span outward.
 */
export function getKingdomAtWorld(seed: number, wx: number, wy: number): KingdomId {
  if (wx >= -10 && wx <= 74 && wy >= -10 && wy <= 74) {
    return 'daggerford';
  }
  const cellSpan = 104;
  const gx = Math.floor((wx - 32) / cellSpan);
  const gy = Math.floor((wy - 32) / cellSpan);

  let bestDist = 1e12;
  let bestId: KingdomId = 'daggerford';
  // Domain warp slightly so kingdom borders meander organically
  const warpX = (smoothNoiseWorld(wx * 0.015, wy * 0.015, seed + 511) - 0.5) * 28;
  const warpY = (smoothNoiseWorld(wx * 0.015 + 7, wy * 0.015 - 3, seed + 619) - 0.5) * 28;
  const px = wx + warpX;
  const py = wy + warpY;

  for (let oy = -1; oy <= 1; oy++) {
    for (let ox = -1; ox <= 1; ox++) {
      const cx = gx + ox;
      const cy = gy + oy;
      if (cx === 0 && cy === 0) {
        const d = Math.hypot(px - 32, py - 32);
        if (d < bestDist) {
          bestDist = d;
          bestId = 'daggerford';
        }
        continue;
      }
      const jx = 32 + cx * cellSpan + (hash2dWorld(cx, cy, seed + 17) - 0.5) * 46;
      const jy = 32 + cy * cellSpan + (hash2dWorld(cx, cy, seed + 39) - 0.5) * 46;
      const d = Math.hypot(px - jx, py - jy);
      if (d < bestDist) {
        bestDist = d;
        // Directional bias + hash so Wrothgar favors North, Alikr favors South, Dragontail favors East/NE
        const idxRaw = Math.floor(hash2dWorld(cx, cy, seed + 93) * NON_HOME_KINGDOMS.length);
        if (cy <= -2 && hash2dWorld(cx, cy, seed + 101) > 0.35) bestId = 'wrothgar';
        else if (cy >= 2 && hash2dWorld(cx, cy, seed + 103) > 0.35) bestId = 'alikr';
        else bestId = NON_HOME_KINGDOMS[idxRaw % NON_HOME_KINGDOMS.length];
      }
    }
  }
  return bestId;
}

/**
 * Continuous heightmap across infinite world coordinates outside the Daggerford 64x64 core.
 */
export function sampleInfiniteTerrainHeight(
  seed: number,
  wx: number,
  wy: number,
  kingdom: KingdomId
): { h: number; biome: BiomeKind } {
  const waterLevel = 0.28;
  const baseN = fbmWorld(wx * 0.052, wy * 0.052, seed + 11);
  const detailN = fbmWorld(wx * 0.13 + 5.2, wy * 0.13 - 3.4, seed + 29);
  const ridgeRaw = 1 - Math.abs(fbmWorld(wx * 0.065 + 12, wy * 0.065 - 7, seed + 55) - 0.5) * 2;
  const ridgeSharp = Math.pow(Math.max(0, ridgeRaw), 1.55);

  const rollingHills = Math.sin(wx * 0.085) * Math.cos(wy * 0.085) * 0.16;
  let h = 0.35 + baseN * 0.88 + (detailN - 0.5) * 0.28 + rollingHills;

  // Rolling hills & dramatic mountain ranges
  const mountainNoise = fbmWorld(wx * 0.028 - 4.5, wy * 0.028 + 8.1, seed + 333);
  if (mountainNoise > 0.5) {
    const mf = (mountainNoise - 0.5) * 2.55;
    h += Math.pow(mf, 1.12) * 1.25 + Math.pow(Math.max(0, mf - 0.2), 1.55) * (0.95 + ridgeSharp * 1.85);
  }

  // Winding rivers & lakes across infinite world
  const riverMask = Math.abs(fbmWorld(wx * 0.022 + 19, wy * 0.022 - 14, seed + 701) - 0.5);
  if (riverMask < 0.042 && h < 1.35) {
    h -= (0.042 - riverMask) * 16.5;
  }

  // Kingdom elevation signatures
  if (kingdom === 'wrothgar') {
    h += 0.34 + Math.max(0, mountainNoise - 0.38) * 1.05;
  } else if (kingdom === 'dragontail') {
    h += 0.28 + ridgeSharp * 0.58;
  } else if (kingdom === 'alikr') {
    // Sweeping desert dunes
    h = 0.42 + Math.sin(wx * 0.16 + wy * 0.08) * 0.2 + baseN * 0.58;
    if (riverMask < 0.032) h = 0.12; // Desert oases
  } else if (kingdom === 'glenumbra') {
    h = h * 0.76 + 0.16; // Lowland misty marshes & rolling knolls
  }

  // Keep world-spanning highways walkable along cardinal axes from Daggerford
  const onNSRoad = Math.abs(wx - (32.5 + Math.sin(wy * 0.06) * 4.5)) < 1.65;
  const onEWRoad = Math.abs(wy - (32.5 + Math.cos(wx * 0.06) * 4.5)) < 1.65;
  if ((onNSRoad || onEWRoad) && h < waterLevel + 0.06) {
    h = waterLevel + 0.12; // Elevated stone causeway / bridge over water
  } else if ((onNSRoad || onEWRoad) && h > 1.35) {
    h = 1.05; // Mountain pass
  }

  let biome: BiomeKind = 'plains';
  if (h < waterLevel) {
    biome = 'water';
  } else if (h >= 1.55) {
    biome = 'mountain';
  } else if (kingdom === 'alikr') {
    biome = h >= 1.25 ? 'hills' : 'desert';
  } else if (kingdom === 'wrothgar') {
    biome = h >= 0.44 ? 'tundra' : 'hills';
  } else if (kingdom === 'glenumbra') {
    biome = h >= 0.92 ? 'hills' : 'swamp';
  } else if (kingdom === 'dragontail') {
    biome = h >= 0.88 ? 'mountain' : 'volcanic';
  } else if (h >= 0.88) {
    biome = 'hills';
  } else {
    const forestN = fbmWorld(wx * 0.11 + 4.1, wy * 0.11 - 2.7, seed + 202);
    biome = !onNSRoad && !onEWRoad && forestN > 0.46 ? 'forest' : 'plains';
  }

  return { h: Number(h.toFixed(3)), biome };
}
