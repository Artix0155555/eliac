import type {
  AnimalKind,
  BiomeKind,
  ComplexNpc,
  CraftingStation,
  DungeonChest,
  DungeonEnemy,
  DungeonFloor,
  DungeonRoom,
  DungeonShrine,
  DungeonTorch,
  EnemyArchetype,
  FactionId,
  GameItem,
  HarvestNode,
  KingdomId,
  NpcSpriteKind,
  NpcTemperament,
  PaletteVariant,
  Quest,
  TileKind,
  TreeProp,
  WorldAnimal,
  WorldProp,
} from './types';
import { KINGDOM_DEFS, sampleInfiniteTerrainHeight } from './kingdoms';

function rngRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function hash2d(x: number, y: number, seed: number): number {
  let h = Math.imul((x | 0) ^ (seed | 0), 0x27d4eb2d);
  h = Math.imul(h ^ (h >>> 15) ^ (y | 0), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function smoothNoise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2d(ix, iy, seed);
  const b = hash2d(ix + 1, iy, seed);
  const c = hash2d(ix, iy + 1, seed);
  const d = hash2d(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number, seed: number): number {
  let val = 0;
  let amp = 0.55;
  let freq = 1;
  for (let i = 0; i < 4; i++) {
    val += smoothNoise(x * freq, y * freq, seed + i * 31) * amp;
    freq *= 2.05;
    amp *= 0.48;
  }
  return val;
}

const FLOOR_TITLES = [
  'Catacumbas de Daggerford',
  'Bastilha da Ordem Rubra',
  'Ossário do Rei Lysandus',
  'Abismo de Pedra Negra',
  'Cidadela das Cinzas Eternas',
];

const ROOM_LABELS: Record<DungeonRoom['tag'], string[]> = {
  entrance: ['Átrio da Descida', 'Vestíbulo das Tochas'],
  crypt: ['Ala dos Sarcófagos', 'Cripta dos Antigos', 'Galeria Fúnebre'],
  vault: ['Cofre Subterrâneo', 'Câmara do Tesouro', 'Depósito Selado'],
  shrine: ['Capela Esquecida', 'Altar das Brumas', 'Oratório de Stendarr'],
  barracks: ['Alojamento da Guarda', 'Sala de Armas', 'Corpo da Vigília'],
  sanctum: ['Santuário Profundo', 'Salão do Campeão', 'Câmara do Selo'],
  hall: ['Salão das Colunas', 'Cruzamento de Pedra', 'Galeria Sul'],
};

const LOOT_WEAPONS: Omit<GameItem, 'id' | 'qty'>[] = [
  {
    name: 'Lâmina de Prata de Wayrest',
    kind: 'weapon',
    weaponKind: 'sword',
    description: 'Forjada para ferir mortos-vivos e guardiões antigos.',
    value: 165,
    power: 21,
  },
  {
    name: 'Arco Longo de Ébano',
    kind: 'weapon',
    weaponKind: 'bow',
    description: 'Arco de caça preciso capaz de abater inimigos à longa distância.',
    value: 185,
    power: 22,
  },
  {
    name: 'Machado Pesado de Wrothgar',
    kind: 'weapon',
    weaponKind: 'axe',
    description: 'Machado largo de guerra que atravessa armaduras de ferro.',
    value: 215,
    power: 26,
  },
  {
    name: 'Cajado Arcano de Wayrest',
    kind: 'weapon',
    weaponKind: 'staff',
    description: 'Canaliza energia arcana e regenera Magicka ao golpear.',
    value: 205,
    power: 21,
  },
  {
    name: 'Montante do Juramento',
    kind: 'weapon',
    weaponKind: 'sword',
    description: 'Espada pesada com punho envolto em couro vermelho.',
    value: 230,
    power: 27,
  },
  {
    name: 'Alfange Daédrico Fragmentado',
    kind: 'weapon',
    weaponKind: 'sword',
    description: 'Lâmina escura de fio implacável encontrada apenas nas profundezas.',
    value: 340,
    power: 34,
  },
];

const LOOT_HELMETS: Omit<GameItem, 'id' | 'qty'>[] = [
  {
    name: 'Elmo da Vigília Reforçado',
    kind: 'helmet',
    helmetStyle: 'knight_helm',
    description: 'Elmo fechado com viseira de aço temperado.',
    value: 135,
    power: 6,
  },
  {
    name: 'Capuz Sombrio da Guilda',
    kind: 'helmet',
    helmetStyle: 'hood',
    description: 'Capuz silencioso que oculta o rosto e protege contra o frio.',
    value: 115,
    power: 4,
  },
  {
    name: 'Diadema Arcano de Safira',
    kind: 'helmet',
    helmetStyle: 'arcane_circlet',
    description: 'Tiara dourada encantada que protege a mente sem cobrir o rosto.',
    value: 155,
    power: 5,
  },
  {
    name: 'Elmo Real Dourado',
    kind: 'helmet',
    helmetStyle: 'royal_helm',
    description: 'Elmo cerimonial de aço dourado com penacho escarlate.',
    value: 245,
    power: 8,
  },
];

const LOOT_ARMORS: Omit<GameItem, 'id' | 'qty'>[] = [
  {
    name: 'Armadura de Placas da Baía',
    kind: 'armor',
    armorStyle: 'plate',
    description: 'Placas articuladas que absorvem impactos pesados.',
    value: 185,
    power: 12,
  },
  {
    name: 'Couraça dos Guardiões Reais',
    kind: 'armor',
    armorStyle: 'plate',
    description: 'Aço dourado gravado com brasões da Ordem.',
    value: 260,
    power: 17,
  },
];

const LOOT_AMULETS: Omit<GameItem, 'id' | 'qty'>[] = [
  {
    name: 'Amuleto da Vigília',
    kind: 'amulet',
    description: 'Concede +5 de resistência passiva contra ataques.',
    value: 150,
    power: 5,
  },
  {
    name: 'Selo do Sábio de Iliac',
    kind: 'amulet',
    description: 'Amplifica magias de Destruição (+8 de dano arcano).',
    value: 190,
    power: 8,
  },
];

interface NpcArchetypeTemplate {
  name: string;
  title: string;
  faction: FactionId;
  temperament: NpcTemperament;
  spriteKind: NpcSpriteKind;
  palette: PaletteVariant;
  trainSkill: ComplexNpc['trainSkill'];
  greeting: string;
  rumorPool: string[];
  isBlacksmith?: boolean;
  isEnchanter?: boolean;
  appearance?: ComplexNpc['appearance'];
}

const CITY_NPC_TEMPLATES: NpcArchetypeTemplate[] = [
  {
    name: 'Marta, a Camponesa',
    title: 'Moradora da Praça Sul',
    faction: 'mercadores_iliac',
    temperament: 'ladino',
    spriteKind: 'peasant_woman',
    palette: 'gold',
    trainSkill: 'streetwise',
    greeting:
      'Bons ventos, viajante! Se vai descer até as catacumbas pelo portão norte, leve poções extras e olhos abertos.',
    rumorPool: [
      'Dizem que há paredes rachadas lá embaixo que cedem ao toque e escondem cofres inteiros dos antigos lordes.',
    ],
  },
  {
    name: 'Alden, o Lavrador',
    title: 'Camponês dos Campos de Daggerford',
    faction: 'mercadores_iliac',
    temperament: 'mercenario',
    spriteKind: 'peasant_man',
    palette: 'gold',
    trainSkill: 'blocking',
    greeting:
      'Mal dormimos esta noite com os gemidos vindos debaixo da praça e uivos na floresta. Ainda bem que gente armada apareceu na cidade.',
    rumorPool: [
      'Nas planícies e florestas ao redor crescem Ervas Carmesins e Flores de Luar ótimas para poções.',
    ],
  },
  {
    name: 'Lady Genevieve',
    title: 'Patrona da Casa de Iliac',
    faction: 'ordem_vigilia',
    temperament: 'nobre',
    spriteKind: 'noble_woman',
    palette: 'gold',
    trainSkill: 'etiquette',
    greeting:
      'Saudações formais, aventureiro. A cidade espera que aqueles que portam aço demonstrem civilidade e coragem.',
    rumorPool: [
      'As famílias nobres pagam generosamente por contratos cumpridos no subsolo sem desonrar a Ordem.',
    ],
  },
  {
    name: 'Mestre Gorin, o Ferreiro',
    title: 'Ferreiro e Artesão Veterano',
    faction: 'mercadores_iliac',
    temperament: 'mercenario',
    spriteKind: 'townsfolk_elder',
    palette: 'crimson',
    trainSkill: 'longBlade',
    isBlacksmith: true,
    appearance: { hairColor: '#7a7d82', skinTone: '#c98e68', scale: 0.96, role: 'blacksmith' },
    greeting:
      'Aço bom não enferruja com lágrimas, jovem. Posso reparar e temperar suas armas e armaduras desgastadas ou vender kits de reparo!',
    rumorPool: [
      'Equipamentos temperados na minha bigorna resistem o dobro do tempo ao desgaste das batalhas.',
    ],
  },
  {
    name: 'Elena, a Taverneira',
    title: 'Estalajadeira da Caneca Dourada',
    faction: 'guilda_sombras',
    temperament: 'ladino',
    spriteKind: 'peasant_woman',
    palette: 'emerald',
    trainSkill: 'mercantile',
    greeting:
      'Entre, sente-se ou abasteça a mochila! Tenho elixires frescos, poções de mergulho e muitos ouvidos na taverna.',
    rumorPool: [
      'Há pérolas raras no fundo do Lago Sul — com uma Poção de Fôlego Aquático dá para mergulhar tranquilo!',
    ],
  },
  {
    name: 'Tovin, o Batedor Urbano',
    title: 'Morador dos Becos do Mercado',
    faction: 'guilda_sombras',
    temperament: 'ladino',
    spriteKind: 'peasant_man',
    palette: 'cobalt',
    trainSkill: 'lockpicking',
    greeting:
      'Psiu... quer saber como abrir baús trancados sem quebrar todas as gazuas? Conversa comigo.',
    rumorPool: [
      'Quando cair a noite, feras sombrias e espectros rondam os bosques e morros fora dos portões!',
    ],
  },
  {
    name: 'Sacerdotisa Clara',
    title: 'Clériga do Templo de Stendarr',
    faction: 'circulo_arcano',
    temperament: 'erudito',
    spriteKind: 'noble_woman',
    palette: 'cobalt',
    trainSkill: 'restoration',
    greeting:
      'Que Stendarr abençoe seus passos, viajante. Este templo está aberto para cura espiritual, bênçãos e estudos da Restauração.',
    rumorPool: [
      'Alguns altares nas profundezas foram profanados pelas cinzas; purificá-los restaura força e traz bênçãos.',
    ],
  },
  {
    name: 'Velho Bardo Brom',
    title: 'Cronista e Morador Antigo',
    faction: 'circulo_arcano',
    temperament: 'erudito',
    spriteKind: 'townsfolk_elder',
    palette: 'crimson',
    trainSkill: 'stealth',
    greeting:
      'Ah, mais um nome prestes a ser escrito nas crônicas da Baía de Iliac! Ouça um conselho de quem já viu reis caírem.',
    rumorPool: [
      'O Campeão da Cripta guarda as escadas para o segundo nível das profundezas.',
    ],
  },
  {
    name: 'Capitão Vane',
    title: 'Comandante da Guarda de Daggerford',
    faction: 'ordem_vigilia',
    temperament: 'nobre',
    spriteKind: 'warrior',
    palette: 'cobalt',
    trainSkill: 'longBlade',
    appearance: { hairColor: '#2a221d', skinTone: '#e6b89c', scale: 0.98, role: 'guard' },
    greeting:
      'Alto lá, cidadão. Este portão ao norte leva às Catacumbas de Daggerford, e os portões leste e oeste levam às florestas e montanhas.',
    rumorPool: [
      'Se algum guarda nas profundezas ainda tiver razão, tente conversar antes de sacar a espada.',
    ],
  },
  {
    name: 'Mestre Varis, o Encantador',
    title: 'Arcanista dos Artefatos de Wayrest',
    faction: 'circulo_arcano',
    temperament: 'erudito',
    spriteKind: 'townsfolk_elder',
    palette: 'violet',
    trainSkill: 'destruction',
    isEnchanter: true,
    appearance: { hairColor: '#c9d1d9', skinTone: '#d9c0ab', scale: 0.93, role: 'enchanter' },
    greeting:
      'As correntes etéreas convergem nesta praça. Traga essências raras das terras selvagens para eu encantar suas armas e armaduras.',
    rumorPool: [
      'Um encantamento ígneo ou sagrado transforma lâminas comuns em ruína para mortos-vivos.',
    ],
  },
];

const DUNGEON_NPC_TEMPLATES: NpcArchetypeTemplate[] = [
  {
    name: 'Sir Aldric',
    title: 'Cavaleiro Exilado da Vigília',
    faction: 'ordem_vigilia',
    temperament: 'nobre',
    spriteKind: 'warrior',
    palette: 'gold',
    trainSkill: 'longBlade',
    greeting:
      'Mantenha sua lâmina erguida, viajante. Estas galerias não perdoam hesitação nem falta de honra.',
    rumorPool: [
      'Ouvi passos pesados de ferro nas alas mais distantes; antigos irmãos juramentados perderam a razão aqui embaixo.',
    ],
  },
  {
    name: 'Vespera',
    title: 'Batedora da Guilda das Sombras',
    faction: 'guilda_sombras',
    temperament: 'ladino',
    spriteKind: 'peasant_woman',
    palette: 'violet',
    trainSkill: 'lockpicking',
    greeting:
      'Psiu... abaixe a tocha. Se você sobreviveu até aqui, talvez tenha estômago para negócios lucrativos.',
    rumorPool: [
      'Os baús trancados guardam relíquias que pagam o dobro na cidade.',
    ],
  },
  {
    name: 'Magister Corvus',
    title: 'Erudito do Círculo de Wayrest',
    faction: 'circulo_arcano',
    temperament: 'erudito',
    spriteKind: 'townsfolk_elder',
    palette: 'violet',
    trainSkill: 'destruction',
    greeting:
      'Fascinante... as correntes de mana nesta profundidade estão densas como óleo. Diga-me o que busca.',
    rumorPool: [
      'Chama Arcana atravessa corredores estreitos com precisão mortal antes mesmo que o inimigo alcance sua espada.',
    ],
  },
  {
    name: 'Bramwell',
    title: 'Mercador Itinerante do Consórcio',
    faction: 'mercadores_iliac',
    temperament: 'mercenario',
    spriteKind: 'peasant_man',
    palette: 'crimson',
    trainSkill: 'mercantile',
    greeting:
      'Ouro vivo vale mais que aço enferrujado! Veja minhas mercadorias antes que os mortos-vivos nos cerquem.',
    rumorPool: [
      'Quanto maior sua reputação comigo e seu talento Mercantil, mais barato sairá cada elixir e aço novo.',
    ],
  },
  {
    name: 'Irmã Isolde',
    title: 'Confessora da Vigília',
    faction: 'ordem_vigilia',
    temperament: 'nobre',
    spriteKind: 'noble_woman',
    palette: 'emerald',
    trainSkill: 'etiquette',
    greeting:
      'Que a luz firme guie seus passos nestas pedras frias. Poucos descem com a mente intacta.',
    rumorPool: [
      'Um campeão amaldiçoado guarda a câmara profunda deste nível.',
    ],
  },
];

let uidCounter = 100;
function uid(prefix: string): string {
  uidCounter += 1;
  return `${prefix}_${uidCounter}`;
}

function buildNpcShop(depth: number, includeGear: boolean): GameItem[] {
  const shopItems: GameItem[] = [
    {
      id: uid('shop_hp'),
      name: 'Poção de Vitalidade',
      kind: 'potion_hp',
      description: 'Restaura 45 pontos de Vida.',
      value: 35,
      power: 45,
      qty: 4,
    },
    {
      id: uid('shop_mp'),
      name: 'Elixir de Magicka',
      kind: 'potion_mp',
      description: 'Restaura 45 pontos de Mana.',
      value: 38,
      power: 45,
      qty: 3,
    },
    {
      id: uid('shop_breath'),
      name: 'Poção de Fôlego Aquático',
      kind: 'potion_breath',
      description: 'Permite mergulhar profundamente sem perder fôlego por 60s.',
      value: 52,
      power: 60,
      qty: 2,
    },
    {
      id: uid('shop_lp'),
      name: 'Gazua de Ferro',
      kind: 'lockpick',
      description: 'Abre fechaduras sem quebrar portas.',
      value: 18,
      power: 1,
      qty: 4,
    },
    {
      id: uid('shop_torch'),
      name: 'Óleo de Tocha',
      kind: 'torch',
      description: 'Recarrega 60% da chama da sua tocha.',
      value: 20,
      power: 60,
      qty: 3,
    },
    {
      id: uid('shop_repair_kit'),
      name: 'Kit de Reparo do Ferreiro',
      kind: 'consumable',
      description: 'Restaura 45 pontos de durabilidade de armas e armaduras.',
      value: 65,
      power: 45,
      qty: 2,
    },
  ];
  if (includeGear) {
    shopItems.push({ ...pick(LOOT_WEAPONS), id: uid('shop_wpn'), qty: 1, durability: 100, maxDurability: 100 });
    shopItems.push({ ...pick(LOOT_ARMORS), id: uid('shop_arm'), qty: 1, durability: 100, maxDurability: 100 });
    shopItems.push({ ...pick(LOOT_HELMETS), id: uid('shop_hlm'), qty: 1, durability: 100, maxDurability: 100 });
    if (depth === 0) {
      shopItems.push({ ...pick(LOOT_AMULETS), id: uid('shop_amu'), qty: 1 });
    }
  }
  return shopItems;
}

export function generateCity(existingQuests: Quest[] = []): {
  floor: DungeonFloor;
  newQuests: Quest[];
} {
  const width = 64;
  const height = 64;
  const waterLevel = 0.28;
  const seed = Math.floor(Math.random() * 9000) + 1000;

  const tiles: TileKind[][] = Array.from({ length: height }, () =>
    Array<TileKind>(width).fill(0)
  );
  const explored: boolean[][] = Array.from({ length: height }, () =>
    Array<boolean>(width).fill(false)
  );
  const elevation: number[][] = Array.from({ length: height }, () =>
    Array<number>(width).fill(0.55)
  );
  const biomes: BiomeKind[][] = Array.from({ length: height }, () =>
    Array<BiomeKind>(width).fill('plains')
  );

  // City bounds: x = 20..44, y = 20..44 (center at 32, 32)
  const C0 = 20;
  const C1 = 44;
  const CX = 32;
  const CY = 32;
  const cityElev = 0.62;

  // 1. Procedural terrain heightmap: plains, gentle rolling hills, steep sculpted mountains, and deep diveable lake
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dxC = x - CX;
      const dyC = y - CY;
      const distFromCity = Math.max(Math.abs(dxC) - 12, Math.abs(dyC) - 12, 0);

      // Base rolling plains + gentle hills (elevações suaves)
      const baseN = fbm(x * 0.065, y * 0.065, seed);
      const detailN = fbm(x * 0.14 + 5.2, y * 0.14 - 3.4, seed + 29);
      const ridgeRaw = 1 - Math.abs(fbm(x * 0.08 + 12, y * 0.08 - 7, seed + 55) - 0.5) * 2;
      const ridgeSharp = Math.pow(Math.max(0, ridgeRaw), 1.45);

      let h = 0.38 + baseN * 0.72 + (detailN - 0.5) * 0.22;

      // Gentle rolling foothills starting outside the city walls
      const hillMask = Math.max(0, fbm(x * 0.055 - 8, y * 0.055 + 9, seed + 88) - 0.42) * 1.9;
      h += hillMask * 0.65;

      // Dramatic mountain ranges with gentle foothills rising into steep rocky & snowy peaks (elevações íngremes)
      const nwPeak = Math.max(0, 1 - Math.hypot((x - 10) / 14, (y - 10) / 13));
      const nePeak = Math.max(0, 1 - Math.hypot((x - 53) / 14, (y - 11) / 13));
      const eastRidge = Math.max(0, (x - 46) / 17) * Math.max(0, (44 - y) / 36);
      const westRidge = Math.max(0, (16 - x) / 16) * Math.max(0, (42 - y) / 34);
      const northWall = Math.max(0, (14 - y) / 14);
      const mountainFactor = Math.min(
        1.45,
        nwPeak * 1.15 + nePeak * 1.1 + eastRidge * 0.95 + westRidge * 0.85 + northWall * 0.65
      );
      if (mountainFactor > 0.05) {
        // Gentle lower slope -> steep upper crags
        const gentleFoot = Math.pow(mountainFactor, 1.1) * 1.1;
        const steepSpire = Math.pow(Math.max(0, mountainFactor - 0.28), 1.65) * (1.2 + ridgeSharp * 1.85);
        h += gentleFoot + steepSpire;
      }

      // Deep scenic diveable lake & river to the South-East (centered ~ 45, 50)
      const lakeDist = Math.hypot((x - 45) / 8.2, (y - 50) / 7.2);
      const riverDist = Math.abs(y - (49 + Math.sin(x * 0.22) * 2.2)) + Math.max(0, 34 - x) * 0.35;
      if (lakeDist < 1.25) {
        const depthPull = (1.25 - lakeDist) * 1.05;
        h -= depthPull;
      } else if (x >= 35 && x <= 57 && riverDist < 2.3) {
        h -= (2.3 - riverDist) * 0.32;
      }

      // Smoothly blend Daggerford heartland edges into the infinite world terrain
      const edgeDist = Math.min(x, y, width - 1 - x, height - 1 - y);
      if (edgeDist < 6) {
        const inf = sampleInfiniteTerrainHeight(seed, x, y, 'daggerford');
        const blendOut = 1 - edgeDist / 6;
        h = h * (1 - blendOut) + inf.h * blendOut;
      }

      // Smoothly flatten City plateau & main country roads extending all the way to the border
      const onRoad =
        Math.abs(x - CX) <= 1 ||
        Math.abs(y - CY) <= 1;
      if (distFromCity === 0) {
        h = cityElev;
      } else if (distFromCity < 5) {
        const blend = distFromCity / 5;
        const target = onRoad ? Math.min(h, 0.72) : h;
        h = cityElev * (1 - blend) + target * blend;
      } else if (onRoad && h > 0.32) {
        h = Math.min(h, 0.92);
      } else if (onRoad && h < waterLevel + 0.05) {
        h = waterLevel + 0.1;
      }

      elevation[y][x] = h;
    }
  }

  // Gentle smoothing pass on lowlands/foothills while preserving steep mountain ridges
  for (let pass = 0; pass < 2; pass++) {
    const copy = elevation.map((row) => [...row]);
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        if (x >= C0 && x <= C1 && y >= C0 && y <= C1) continue;
        const centerWeight = copy[y][x] > 1.75 && pass === 1 ? 8 : 4;
        const avg =
          (copy[y][x] * centerWeight +
            copy[y - 1][x] +
            copy[y + 1][x] +
            copy[y][x - 1] +
            copy[y][x + 1]) /
          (centerWeight + 4);
        elevation[y][x] = Number(avg.toFixed(3));
      }
    }
  }

  // Assign biomes after smoothing
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const h = elevation[y][x];
      const onRoad =
        (Math.abs(x - CX) <= 1 && y >= 15 && y <= 52) ||
        (Math.abs(y - CY) <= 1 && x >= 10 && x <= 54);
      if (x >= C0 && x <= C1 && y >= C0 && y <= C1) {
        biomes[y][x] = 'city';
      } else if (h < waterLevel) {
        biomes[y][x] = 'water';
      } else if (h >= 1.65) {
        biomes[y][x] = 'mountain';
      } else if (h >= 0.92) {
        biomes[y][x] = 'hills';
      } else {
        const forestN = fbm(x * 0.11 + 4.1, y * 0.11 - 2.7, seed + 202);
        biomes[y][x] = !onRoad && forestN > 0.47 ? 'forest' : 'plains';
      }
    }
  }

  // 2. City Rampart Walls (Tile 12) with 4 grand open Gateways (North, South, East, West)
  for (let y = C0; y <= C1; y++) {
    for (let x = C0; x <= C1; x++) {
      const onPerimeter = x === C0 || x === C1 || y === C0 || y === C1;
      if (!onPerimeter) continue;
      const isGate =
        ((x >= CX - 1 && x <= CX + 1) && (y === C0 || y === C1)) ||
        ((y >= CY - 1 && y <= CY + 1) && (x === C0 || x === C1));
      if (!isGate) {
        tiles[y][x] = 12;
      }
    }
  }

  // 3. Detailed Medieval Houses (10) & Commercial Shops (11) inside Daggerford City
  const buildings: {
    x: number;
    y: number;
    w: number;
    h: number;
    doorX: number;
    doorY: number;
    tile: TileKind;
    tag: DungeonRoom['tag'];
    label: string;
  }[] = [
    // Commercial Districts (Tile 11: Shops, Forge, Alchemy, Tavern, Guild)
    {
      x: 22,
      y: 22,
      w: 6,
      h: 5,
      doorX: 25,
      doorY: 26,
      tile: 11,
      tag: 'vault',
      label: 'Guilda & Empório de Iliac',
    },
    {
      x: 36,
      y: 22,
      w: 6,
      h: 5,
      doorX: 38,
      doorY: 26,
      tile: 11,
      tag: 'barracks',
      label: 'Forja de Mestre Gorin',
    },
    {
      x: 21,
      y: 35,
      w: 5,
      h: 5,
      doorX: 25,
      doorY: 37,
      tile: 11,
      tag: 'hall',
      label: 'Taverna A Caneca Dourada',
    },
    {
      x: 26,
      y: 36,
      w: 5,
      h: 5,
      doorX: 28,
      doorY: 36,
      tile: 2,
      tag: 'shrine',
      label: 'Templo de Stendarr',
    },
    {
      x: 36,
      y: 35,
      w: 6,
      h: 6,
      doorX: 38,
      doorY: 35,
      tile: 11,
      tag: 'shrine',
      label: 'Boticário & Alquimia Real',
    },
    // Detailed Residential Townhouses (Tile 10)
    {
      x: 22,
      y: 28,
      w: 5,
      h: 3,
      doorX: 26,
      doorY: 29,
      tile: 10,
      tag: 'hall',
      label: 'Casa da Família Alden',
    },
    {
      x: 37,
      y: 28,
      w: 5,
      h: 3,
      doorX: 37,
      doorY: 29,
      tile: 10,
      tag: 'hall',
      label: 'Residência de Lady Genevieve',
    },
  ];

  const openDoors: Record<string, number> = {};
  const rooms: DungeonRoom[] = [
    {
      id: 0,
      x: 28,
      y: 27,
      w: 9,
      h: 10,
      cx: CX,
      cy: CY,
      tag: 'hall',
      label: 'Praça Central de Daggerford',
    },
  ];

  const interiors: { x: number; y: number; w: number; h: number }[] = [];

  buildings.forEach((b, idx) => {
    interiors.push({ x: b.x, y: b.y, w: b.w, h: b.h });
    for (let y = b.y; y < b.y + b.h; y++) {
      for (let x = b.x; x < b.x + b.w; x++) {
        const edge =
          x === b.x || x === b.x + b.w - 1 || y === b.y || y === b.y + b.h - 1;
        tiles[y][x] = edge ? b.tile : 0;
        elevation[y][x] = cityElev;
      }
    }
    tiles[b.doorY][b.doorX] = 4;
    openDoors[`${b.doorX},${b.doorY}`] = 0;
    rooms.push({
      id: idx + 1,
      x: b.x + 1,
      y: b.y + 1,
      w: b.w - 2,
      h: b.h - 2,
      cx: Math.floor(b.x + b.w / 2),
      cy: Math.floor(b.y + b.h / 2),
      tag: b.tag,
      label: b.label,
    });
    if (b.label === 'Templo de Stendarr') {
      for (let ty = b.y + 1; ty < b.y + b.h - 1; ty++) {
        for (let tx = b.x + 1; tx < b.x + b.w - 1; tx++) {
          biomes[ty][tx] = 'temple';
        }
      }
    }
  });

  // North Catacombs Gatehouse just outside/inside north road at (32, 17)
  const stairsDown = { x: CX, y: 17 };
  elevation[17][CX] = cityElev;
  elevation[17][CX - 1] = cityElev;
  elevation[17][CX + 1] = cityElev;
  tiles[17][CX - 1] = 2;
  tiles[17][CX + 1] = 2;
  tiles[16][CX] = 2;
  tiles[stairsDown.y][stairsDown.x] = 7;

  // City Temple Shrine inside Templo de Stendarr + plaza blessing basin
  const shrines: DungeonShrine[] = [
    {
      id: uid('city_shrine'),
      x: 28.5,
      y: 38.8,
      name: 'Altar Sagrado de Stendarr',
      blessing: 'heal',
      used: false,
      corrupted: false,
    },
  ];

  // Crafting Stations: Forge inside Gorin's Forge + Alchemy Table inside Apothecary & Plaza
  const craftingStations: CraftingStation[] = [
    {
      id: uid('station_forge'),
      x: 39.2,
      y: 24.5,
      name: 'Bigorna da Forja',
      kind: 'forge',
    },
    {
      id: uid('station_alchemy'),
      x: 39.2,
      y: 38.2,
      name: 'Mesa de Alquimia',
      kind: 'alchemy',
    },
    {
      id: uid('station_alchemy_plaza'),
      x: 29.2,
      y: 31.8,
      name: 'Banca de Poções da Praça',
      kind: 'alchemy',
    },
  ];

  // Chests: 1 in Guildhall + 1 sunken chest underwater at lake bottom!
  const chests: DungeonChest[] = [
    {
      id: uid('city_chest_1'),
      x: 23.5,
      y: 23.5,
      opened: false,
      locked: false,
      gold: 35,
      items: [
        {
          id: uid('city_pot'),
          name: 'Poção de Vitalidade',
          kind: 'potion_hp',
          description: 'Restaura 45 pontos de Vida.',
          value: 35,
          power: 45,
          qty: 1,
        },
        {
          id: uid('city_lp'),
          name: 'Gazua de Ferro',
          kind: 'lockpick',
          description: 'Ferramenta para abrir fechaduras.',
          value: 18,
          power: 1,
          qty: 2,
        },
      ],
    },
    {
      id: uid('sunken_chest'),
      x: 45.5,
      y: 50.5,
      opened: false,
      locked: false,
      gold: 110,
      items: [
        {
          id: uid('sunken_pearl'),
          name: 'Pérola Abissal',
          kind: 'reagent',
          description: 'Reagente aquático raro encontrado no fundo do lago.',
          value: 28,
          power: 1,
          qty: 2,
        },
        { ...LOOT_AMULETS[1], id: uid('sunken_amu'), qty: 1 },
      ],
    },
  ];

  // Street lanterns around plaza & gates
  const torches: DungeonTorch[] = [
    { x: 29.5, y: 28.5, phase: 0.2 },
    { x: 35.5, y: 28.5, phase: 1.4 },
    { x: 29.5, y: 36.5, phase: 2.5 },
    { x: 35.5, y: 36.5, phase: 3.8 },
    { x: 31.2, y: 20.5, phase: 0.9 },
    { x: 33.8, y: 20.5, phase: 4.1 },
    { x: 31.2, y: 18.2, phase: 1.7 },
    { x: 33.8, y: 18.2, phase: 3.1 },
    { x: 27.3, y: 37.3, phase: 1.1 },
    { x: 29.7, y: 37.3, phase: 2.3 },
  ];

  // 4. Procedural Forests (Trees), Tall Grass, Wildflowers, Stumps, Giant Mushrooms, Rocks, Fences & Wildlife
  const trees: TreeProp[] = [];
  const worldProps: WorldProp[] = [];
  const harvestNodes: HarvestNode[] = [];
  const animals: WorldAnimal[] = [];

  // City street lamp posts, wooden fences, and cozy tavern tables inside buildings (zero city vegetation)

  const streetLamps: [number, number][] = [
    [30.5, 29.5],
    [34.5, 29.5],
    [30.5, 35.5],
    [34.5, 35.5],
    [31.2, 22.2],
    [33.8, 22.2],
    [31.2, 42.5],
    [33.8, 42.5],
    [23.2, 31.2],
    [41.8, 31.2],
  ];
  for (const [lx, ly] of streetLamps) {
    worldProps.push({
      id: uid('lamp'),
      x: lx,
      y: ly,
      kind: 'lamp_post',
      scale: 1.25,
      variant: 0,
    });
  }

  // Tavern & house wooden tables inside buildings
  worldProps.push(
    { id: uid('tbl_tav1'), x: 22.8, y: 37.2, kind: 'tavern_table', scale: 0.65, variant: 0 },
    { id: uid('tbl_tav2'), x: 23.8, y: 38.2, kind: 'tavern_table', scale: 0.65, variant: 1 },
    { id: uid('tbl_guild'), x: 25.4, y: 23.8, kind: 'tavern_table', scale: 0.65, variant: 0 },
    { id: uid('tbl_home1'), x: 24.2, y: 29.5, kind: 'tavern_table', scale: 0.6, variant: 0 },
    { id: uid('tbl_home2'), x: 39.4, y: 29.5, kind: 'tavern_table', scale: 0.6, variant: 1 }
  );

  // Wooden roadside & corral fences near city outskirts
  const fenceCoords: [number, number][] = [
    [29.5, 45.6],
    [28.5, 45.6],
    [27.5, 45.6],
    [35.5, 45.6],
    [36.5, 45.6],
    [37.5, 45.6],
    [29.5, 19.3],
    [35.5, 19.3],
    [18.6, 29.5],
    [18.6, 35.5],
  ];
  for (const [fx, fy] of fenceCoords) {
    worldProps.push({
      id: uid('fence'),
      x: fx,
      y: fy,
      kind: 'fence',
      scale: 0.56,
      variant: 0,
    });
  }

  for (let y = 2; y < height - 2; y++) {
    for (let x = 2; x < width - 2; x++) {
      const biome = biomes[y][x];
      if (biome === 'city' || tiles[y][x] !== 0) continue;
      if (Math.abs(x - CX) <= 1 || Math.abs(y - CY) <= 1) continue;

      const h = elevation[y][x];
      const r = hash2d(x, y, seed + 777);
      const tVar = hash2d(x, y, seed + 411);

      // Rich Daggerfall tree diversity: tall_pine, snow_pine, pine, cypress, oak, autumn_oak, gnarled
      if (biome === 'forest' && r > 0.36) {
        let kind: TreeProp['kind'] = 'oak';
        if (h > 1.05) {
          kind = 'snow_pine';
        } else if (h > 0.74 || y < 26) {
          kind = tVar > 0.45 ? 'tall_pine' : 'pine';
        } else if (tVar > 0.78) {
          kind = 'autumn_oak';
        } else if (tVar > 0.6) {
          kind = 'cypress';
        } else if (tVar > 0.42) {
          kind = 'gnarled';
        } else if (tVar > 0.25) {
          kind = 'pine';
        }
        trees.push({
          id: uid('tree'),
          x: x + 0.25 + hash2d(x, y, 13) * 0.5,
          y: y + 0.25 + hash2d(x, y, 17) * 0.5,
          kind,
          scale: (kind === 'tall_pine' ? 1.25 : 1.0) + hash2d(x, y, 19) * 0.55,
        });
      } else if (biome === 'hills' && r > 0.68) {
        const kind: TreeProp['kind'] =
          h > 1.35 ? 'snow_pine' : tVar > 0.65 ? 'tall_pine' : tVar > 0.4 ? 'cypress' : tVar > 0.2 ? 'pine' : 'autumn_oak';
        trees.push({
          id: uid('tree_h'),
          x: x + 0.5,
          y: y + 0.5,
          kind,
          scale: 0.96 + hash2d(x, y, 23) * 0.45,
        });
      } else if (biome === 'plains' && r > 0.82) {
        const kind: TreeProp['kind'] =
          tVar > 0.74 ? 'cypress' : tVar > 0.52 ? 'gnarled' : tVar > 0.3 ? 'oak' : tVar > 0.14 ? 'autumn_oak' : 'pine';
        trees.push({
          id: uid('tree_p'),
          x: x + 0.3 + hash2d(x, y, 27) * 0.4,
          y: y + 0.3 + hash2d(x, y, 29) * 0.4,
          kind,
          scale: 0.98 + hash2d(x, y, 37) * 0.4,
        });
      }

      // Tall grass, wildflower meadows (purple & golden clusters), bushes, dead stumps, giant mushrooms
      const grassPatchN = fbm(x * 0.22 + 3.1, y * 0.22 - 1.9, seed + 313);
      const flowerPatchN = fbm(x * 0.2 - 4.7, y * 0.2 + 2.8, seed + 409);
      const propR = hash2d(x, y, seed + 515);
      if ((biome === 'plains' || biome === 'hills' || biome === 'forest') && h >= waterLevel + 0.05) {
        if (grassPatchN > 0.48 && propR > 0.22) {
          const clumpCount = grassPatchN > 0.61 ? 2 : 1;
          for (let c = 0; c < clumpCount; c++) {
            worldProps.push({
              id: uid('tg'),
              x: x + 0.15 + hash2d(x, y, 41 + c * 7) * 0.7,
              y: y + 0.15 + hash2d(x, y, 43 + c * 11) * 0.7,
              kind: 'tall_grass',
              scale: 0.46 + hash2d(x, y, 47 + c) * 0.34,
              variant: (x + y + c) % 2,
            });
          }
        }

        // Dense decorative Daggerfall purple heather & golden meadow flower carpets
        if ((biome === 'plains' || biome === 'hills') && flowerPatchN > 0.56 && propR > 0.38) {
          const isPurple = hash2d(x, y, seed + 881) > 0.46;
          worldProps.push({
            id: uid('flw_dec'),
            x: x + 0.2 + hash2d(x, y, 73) * 0.6,
            y: y + 0.2 + hash2d(x, y, 77) * 0.6,
            kind: isPurple ? 'purple_flowers' : 'yellow_flowers',
            scale: 0.44 + hash2d(x, y, 83) * 0.24,
            variant: (x + y) % 2,
          });
        }

        // Forest floor giant spotted mushrooms, dead tree stumps & berry bushes
        if (biome === 'forest') {
          if (propR > 0.915) {
            worldProps.push({
              id: uid('gmush'),
              x: x + 0.3 + hash2d(x, y, 89) * 0.4,
              y: y + 0.3 + hash2d(x, y, 91) * 0.4,
              kind: 'giant_mushroom',
              scale: 0.62 + hash2d(x, y, 97) * 0.35,
              variant: (x + y) % 2,
            });
          } else if (propR > 0.855) {
            worldProps.push({
              id: uid('stump'),
              x: x + 0.5,
              y: y + 0.5,
              kind: 'stump',
              scale: 0.48 + hash2d(x, y, 101) * 0.22,
              variant: 0,
            });
          } else if (propR > 0.78) {
            worldProps.push({
              id: uid('bush'),
              x: x + 0.5,
              y: y + 0.5,
              kind: 'bush',
              scale: 0.55 + hash2d(x, y, 53) * 0.28,
              variant: 0,
            });
          }
        } else if (biome === 'plains' && propR > 0.955) {
          worldProps.push({
            id: uid('stump_p'),
            x: x + 0.5,
            y: y + 0.5,
            kind: 'stump',
            scale: 0.45,
            variant: 0,
          });
        }
      }

      // Rocks, Boulders & Rare Jagged Mountain Spires ("rochas" & mountain crags)
      const rockR = hash2d(x, y, seed + 616);
      if (biome === 'mountain' && h > 2.05 && rockR > 0.955) {
        worldProps.push({
          id: uid('spire'),
          x: x + 0.5,
          y: y + 0.5,
          kind: 'spire_rock',
          scale: 1.25 + hash2d(x, y, 107) * 0.85,
          variant: (x + y) % 2,
        });
      } else if (
        (biome === 'mountain' && rockR > 0.7) ||
        (biome === 'hills' && rockR > 0.82) ||
        (biome === 'plains' && rockR > 0.962) ||
        (biome === 'forest' && rockR > 0.935)
      ) {
        worldProps.push({
          id: uid('rock'),
          x: x + 0.2 + hash2d(x, y, 59) * 0.6,
          y: y + 0.2 + hash2d(x, y, 61) * 0.6,
          kind: 'rock',
          scale:
            biome === 'mountain'
              ? 0.65 + hash2d(x, y, 67) * 0.55
              : 0.45 + hash2d(x, y, 67) * 0.38,
          variant: (x * 3 + y) % 2,
        });
      }

      // Gatherable Flowers & Reagents for Potion & Forge Crafting ("flores para craft de poções")
      const nodeR = hash2d(x, y, seed + 999);
      if (biome === 'plains' && nodeR > 0.895) {
        const isLily = hash2d(x, y, 71) > 0.48;
        harvestNodes.push({
          id: uid('herb'),
          x: x + 0.5,
          y: y + 0.5,
          name: isLily ? 'Lírio Dourado' : 'Erva Carmesim',
          reagentName: isLily ? 'Lírio Dourado' : 'Erva Carmesim',
          kind: 'herb',
          collected: false,
        });
      } else if (biome === 'forest' && nodeR > 0.885) {
        const subR = hash2d(x, y, 31);
        const label =
          subR > 0.58 ? 'Cogumelo Azul' : subR > 0.25 ? 'Flor de Luar' : 'Erva Carmesim';
        harvestNodes.push({
          id: uid('fl'),
          x: x + 0.5,
          y: y + 0.5,
          name: label,
          reagentName: label,
          kind: label === 'Cogumelo Azul' ? 'mushroom' : 'herb',
          collected: false,
        });
      } else if (biome === 'hills' && nodeR > 0.91) {
        const isLily = hash2d(x, y, 79) > 0.5;
        harvestNodes.push({
          id: uid('fl_h'),
          x: x + 0.5,
          y: y + 0.5,
          name: isLily ? 'Lírio Dourado' : 'Flor de Luar',
          reagentName: isLily ? 'Lírio Dourado' : 'Flor de Luar',
          kind: 'herb',
          collected: false,
        });
      } else if (biome === 'mountain' && h < 3.1 && nodeR > 0.89) {
        harvestNodes.push({
          id: uid('ore'),
          x: x + 0.5,
          y: y + 0.5,
          name: 'Veio de Minério de Ferro',
          reagentName: 'Minério de Ferro',
          kind: 'ore',
          collected: false,
        });
      } else if (biome === 'water' && h < waterLevel - 0.16 && nodeR > 0.88) {
        harvestNodes.push({
          id: uid('pearl'),
          x: x + 0.5,
          y: y + 0.5,
          name: 'Ostra com Pérola Abissal',
          reagentName: 'Pérola Abissal',
          kind: 'pearl',
          collected: false,
          underwater: true,
        });
      }
    }
  }

  // Accessible flowers and tall grass right outside city gates for immediate discovery
  harvestNodes.push(
    {
      id: uid('herb_near1'),
      x: 30.5,
      y: 46.5,
      name: 'Erva Carmesim',
      reagentName: 'Erva Carmesim',
      kind: 'herb',
      collected: false,
    },
    {
      id: uid('herb_near2'),
      x: 34.5,
      y: 47.2,
      name: 'Flor de Luar',
      reagentName: 'Flor de Luar',
      kind: 'herb',
      collected: false,
    },
    {
      id: uid('herb_near3'),
      x: 46.2,
      y: 30.8,
      name: 'Lírio Dourado',
      reagentName: 'Lírio Dourado',
      kind: 'herb',
      collected: false,
    },
    {
      id: uid('herb_near4'),
      x: 17.8,
      y: 34.4,
      name: 'Erva Carmesim',
      reagentName: 'Erva Carmesim',
      kind: 'herb',
      collected: false,
    }
  );

  // Spawn diverse wildlife ("animais") outside the city walls across plains, forests, and hills
  const animalTypes: { kind: AnimalKind; name: string; hp: number; aggressive: boolean }[] = [
    { kind: 'deer', name: 'Cervo das Planícies', hp: 36, aggressive: false },
    { kind: 'rabbit', name: 'Coelho Selvagem', hp: 14, aggressive: false },
    { kind: 'boar', name: 'Javali da Mata', hp: 48, aggressive: false },
    { kind: 'wolf', name: 'Lobo Cinzento', hp: 42, aggressive: true },
  ];
  for (let tries = 0; tries < 180 && animals.length < 22; tries++) {
    const ax = rngRange(6, width - 7);
    const ay = rngRange(6, height - 7);
    if (ax >= C0 - 1 && ax <= C1 + 1 && ay >= C0 - 1 && ay <= C1 + 1) continue;
    if (tiles[ay][ax] !== 0) continue;
    const biome = biomes[ay][ax];
    if (biome === 'water' || (biome === 'mountain' && elevation[ay][ax] > 2.4)) continue;
    const tpl =
      biome === 'plains'
        ? pick([animalTypes[0], animalTypes[0], animalTypes[1], animalTypes[1], animalTypes[2]])
        : biome === 'forest'
          ? pick([animalTypes[0], animalTypes[2], animalTypes[3], animalTypes[1]])
          : pick([animalTypes[2], animalTypes[3], animalTypes[0]]);
    animals.push({
      id: uid('animal'),
      name: tpl.name,
      kind: tpl.kind,
      x: ax + 0.5,
      y: ay + 0.5,
      hp: tpl.hp,
      maxHp: tpl.hp,
      aggressive: tpl.aggressive,
      dead: false,
      angle: Math.random() * Math.PI * 2,
      wanderTimer: 1 + Math.random() * 2.5,
      isMoving: Math.random() < 0.6,
      animTime: Math.random() * 4,
      attackCooldown: 0,
    });
  }

  // 5. Spawn 10 diverse City NPCs preserved in the City layout!
  const npcCoords: { x: number; y: number; wander: boolean }[] = [
    { x: 30.6, y: 33.4, wander: true }, // Marta, a Camponesa
    { x: 33.8, y: 34.2, wander: true }, // Alden, o Lavrador
    { x: 29.4, y: 30.2, wander: true }, // Lady Genevieve
    { x: 38.5, y: 24.5, wander: false }, // Mestre Gorin, o Ferreiro (Forja)
    { x: 23.5, y: 36.5, wander: false }, // Elena (Taverna)
    { x: 34.8, y: 29.8, wander: true }, // Tovin, o Batedor
    { x: 28.5, y: 37.6, wander: false }, // Sacerdotisa Clara (Templo de Stendarr)
    { x: 30.2, y: 34.8, wander: true }, // Velho Bardo Brom
    { x: 32.5, y: 21.4, wander: false }, // Capitão Vane (Portão Norte)
    { x: 35.8, y: 31.8, wander: false }, // Mestre Varis, o Encantador (Praça Leste)
  ];

  const newQuests: Quest[] = [];
  const npcs: ComplexNpc[] = CITY_NPC_TEMPLATES.map((tpl, idx) => {
    const pos = npcCoords[idx] || { x: 32.5, y: 31.5, wander: true };
    const npcId = uid('city_npc');
    let questId: string | undefined;

    if (
      idx === 0 &&
      !existingQuests.some((q) => q.title.includes('Terror Sob Daggerford'))
    ) {
      const qId = uid('quest_city_bounty');
      newQuests.push({
        id: qId,
        title: 'O Terror Sob Daggerford',
        description:
          'Marta pediu para você descer ao Nível 1 pelo Portão Norte e derrotar o Campeão da Cripta que ameaça a cidade.',
        giverNpcId: npcId,
        giverName: tpl.name,
        faction: tpl.faction,
        floorDepth: 1,
        kind: 'bounty',
        targetId: 'crypt_boss_1',
        targetName: 'Campeão da Cripta (Nível 1)',
        progress: 0,
        goal: 1,
        status: 'active',
        rewardGold: 180,
        rewardXp: 150,
        rewardItem: { ...LOOT_AMULETS[0], id: uid('city_q_amu'), qty: 1 },
      });
      questId = qId;
    }

    return {
      id: npcId,
      name: tpl.name,
      title: tpl.title,
      faction: tpl.faction,
      temperament: tpl.temperament,
      spriteKind: tpl.spriteKind,
      palette: tpl.palette,
      x: pos.x,
      y: pos.y,
      homeX: pos.x,
      homeY: pos.y,
      facingAngle: Math.PI * 0.5,
      wanderTimer: pos.wander ? 1 + Math.random() * 2.5 : 999,
      wanderAngle: Math.random() * Math.PI * 2,
      isMoving: false,
      hp: 120,
      maxHp: 120,
      disposition: tpl.temperament === 'nobre' ? 56 : 58,
      hostile: false,
      dead: false,
      anim: 'IDLE',
      animTimer: Math.random() * 2,
      greeting: tpl.greeting,
      rumor: pick(tpl.rumorPool),
      secretHint:
        'O Portão das Catacumbas fica ao norte além da muralha (32, 17), e o Lago Sul (45, 50) guarda pérolas submersas!',
      secretTarget: {
        x: stairsDown.x,
        y: stairsDown.y,
        label: 'Portão das Catacumbas (Norte)',
      },
      trainSkill: tpl.trainSkill,
      trainCost: 40,
      isPriest: idx === 6,
      isBlacksmith: Boolean(tpl.isBlacksmith || idx === 3),
      isEnchanter: Boolean(tpl.isEnchanter || idx === 9),
      appearance: tpl.appearance || {
        hairColor: ['#4a3222', '#1e1b18', '#c29b48', '#8e3b24', '#8b929a'][idx % 5],
        skinTone: ['#e8c3a5', '#c88c68', '#f0d8c8', '#7d5238'][idx % 4],
        scale: 0.88 + (idx % 4) * 0.03,
        role: tpl.title,
      },
      shopItems: buildNpcShop(0, idx === 2 || idx === 3 || idx === 4 || idx === 9),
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
    };
  });

  // Reveal central plaza on automap right away
  for (let y = 26; y <= 38; y++) {
    for (let x = 27; x <= 37; x++) {
      explored[y][x] = true;
    }
  }

  return {
    floor: {
      depth: 0,
      name: 'Daggerford e Terras de Iliac',
      theme: 'city',
      width,
      height,
      tiles,
      explored,
      openDoors,
      rooms,
      spawnX: CX + 0.5,
      spawnY: 36.2,
      spawnAngle: -Math.PI / 2,
      stairsDown,
      chests,
      shrines,
      torches,
      npcs,
      enemies: [],
      elevation,
      biomes,
      waterLevel,
      trees,
      worldProps,
      animals,
      harvestNodes,
      craftingStations,
      interiors,
    },
    newQuests,
  };
}

export function spawnNightCreatures(floor: DungeonFloor): DungeonEnemy[] {
  if (floor.depth !== 0 || !floor.biomes) return [];
  const existingNight = floor.enemies.filter((e) => e.isNightCreature && e.state !== 'DEAD');
  if (existingNight.length >= 6) return [];

  const originX = floor.originX ?? 0;
  const originY = floor.originY ?? 0;

  const defs: {
    name: string;
    archetype: EnemyArchetype;
    palette: PaletteVariant;
    hp: number;
    dmg: number;
  }[] = [
    {
      name: 'Fera Sombria da Noite',
      archetype: 'blood_guard',
      palette: 'crimson',
      hp: 58,
      dmg: 13,
    },
    {
      name: 'Espectro da Névoa',
      archetype: 'ash_warlock',
      palette: 'violet',
      hp: 46,
      dmg: 14,
    },
    {
      name: 'Cavaleiro Noturno',
      archetype: 'skeleton_knight',
      palette: 'bone',
      hp: 64,
      dmg: 12,
    },
  ];

  const spawned: DungeonEnemy[] = [];
  for (let tries = 0; tries < 60 && spawned.length < 7 - existingNight.length; tries++) {
    const lx = rngRange(6, floor.width - 7);
    const ly = rngRange(6, floor.height - 7);
    const biome = floor.biomes[ly]?.[lx];
    if (biome !== 'forest' && biome !== 'plains' && biome !== 'hills' && biome !== 'swamp' && biome !== 'desert' && biome !== 'tundra' && biome !== 'volcanic') continue;
    if (floor.tiles[ly]?.[lx] !== 0) continue;
    const wx = originX + lx;
    const wy = originY + ly;
    if (wx >= 18 && wx <= 46 && wy >= 18 && wy <= 46) continue; // Keep outside Daggerford walls!

    const def = pick(defs);
    spawned.push({
      id: uid('night'),
      name: def.name,
      archetype: def.archetype,
      palette: def.palette,
      x: wx + 0.5,
      y: wy + 0.5,
      vx: 0,
      vy: 0,
      hp: def.hp,
      maxHp: def.hp,
      damage: def.dmg,
      xpValue: 55,
      goldValue: rngRange(22, 48),
      state: 'PATROL',
      anim: 'IDLE',
      animTime: Math.random() * 2,
      stateTimer: 0,
      attackCooldown: 0,
      patrolAngle: Math.random() * Math.PI * 2,
      isNightCreature: true,
      faction: 'culto_cinzas',
    });
  }
  return spawned;
}

export function generateFloor(
  depth: number,
  existingQuests: Quest[] = [],
  options?: {
    portalName?: string;
    theme?: DungeonFloor['theme'];
    kingdomId?: KingdomId;
  }
): { floor: DungeonFloor; newQuests: Quest[] } {
  if (depth === 0) {
    return generateCity(existingQuests);
  }

  const width = 29;
  const height = 29;
  const tiles: TileKind[][] = Array.from({ length: height }, () =>
    Array<TileKind>(width).fill(1)
  );
  const explored: boolean[][] = Array.from({ length: height }, () =>
    Array<boolean>(width).fill(false)
  );

  const baseTheme = options?.theme;
  const theme: DungeonFloor['theme'] =
    depth === 1
      ? baseTheme || 'catacomb'
      : depth === 2
        ? baseTheme === 'obsidian_abyss'
          ? 'obsidian_abyss'
          : 'crimson_keep'
        : depth === 3
          ? 'bone_sanctum'
          : 'obsidian_abyss';

  const baseWall: TileKind =
    theme === 'catacomb'
      ? 1
      : theme === 'crimson_keep'
        ? 3
        : theme === 'bone_sanctum'
          ? 2
          : 9;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      tiles[y][x] = baseWall;
    }
  }

  const rooms: DungeonRoom[] = [];
  const targetRooms = 8 + Math.min(4, depth);

  const overlaps = (rx: number, ry: number, rw: number, rh: number) =>
    rooms.some(
      (r) =>
        rx <= r.x + r.w + 1 &&
        rx + rw + 1 >= r.x &&
        ry <= r.y + r.h + 1 &&
        ry + rh + 1 >= r.y
    );

  for (let attempt = 0; attempt < 90 && rooms.length < targetRooms; attempt++) {
    const rw = rngRange(3, 6);
    const rh = rngRange(3, 6);
    const rx = rngRange(2, width - rw - 3);
    const ry = rngRange(2, height - rh - 3);
    if (overlaps(rx, ry, rw, rh)) continue;

    for (let y = ry; y < ry + rh; y++) {
      for (let x = rx; x < rx + rw; x++) {
        tiles[y][x] = 0;
      }
    }

    const id = rooms.length;
    const tag: DungeonRoom['tag'] =
      id === 0
        ? 'entrance'
        : id === 1
          ? 'sanctum'
          : pick(['crypt', 'vault', 'shrine', 'barracks', 'hall']);

    rooms.push({
      id,
      x: rx,
      y: ry,
      w: rw,
      h: rh,
      cx: Math.floor(rx + rw / 2),
      cy: Math.floor(ry + rh / 2),
      tag,
      label: pick(ROOM_LABELS[tag]),
    });
  }

  const entrance = rooms[0];
  let sanctum = rooms[rooms.length - 1];
  let bestDist = -1;
  for (let i = 1; i < rooms.length; i++) {
    const d = Math.hypot(rooms[i].cx - entrance.cx, rooms[i].cy - entrance.cy);
    if (d > bestDist) {
      bestDist = d;
      sanctum = rooms[i];
    }
  }
  sanctum.tag = 'sanctum';
  sanctum.label = pick(ROOM_LABELS.sanctum);

  const carveCorridor = (x1: number, y1: number, x2: number, y2: number) => {
    let cx = x1;
    let cy = y1;
    const horizFirst = Math.random() < 0.5;
    if (horizFirst) {
      while (cx !== x2) {
        tiles[cy][cx] = 0;
        cx += cx < x2 ? 1 : -1;
      }
      while (cy !== y2) {
        tiles[cy][cx] = 0;
        cy += cy < y2 ? 1 : -1;
      }
    } else {
      while (cy !== y2) {
        tiles[cy][cx] = 0;
        cy += cy < y2 ? 1 : -1;
      }
      while (cx !== x2) {
        tiles[cy][cx] = 0;
        cx += cx < x2 ? 1 : -1;
      }
    }
    tiles[cy][cx] = 0;
  };

  for (let i = 1; i < rooms.length; i++) {
    carveCorridor(rooms[i - 1].cx, rooms[i - 1].cy, rooms[i].cx, rooms[i].cy);
  }
  if (rooms.length > 3) {
    carveCorridor(rooms[0].cx, rooms[0].cy, rooms[2].cx, rooms[2].cy);
    carveCorridor(
      rooms[1].cx,
      rooms[1].cy,
      rooms[rooms.length - 1].cx,
      rooms[rooms.length - 1].cy
    );
  }

  const openDoors: Record<string, number> = {};
  for (let y = 2; y < height - 2; y++) {
    for (let x = 2; x < width - 2; x++) {
      if (tiles[y][x] !== 0) continue;
      const insideRoom = rooms.some(
        (r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h
      );
      if (insideRoom) continue;

      const n = tiles[y - 1][x] !== 0;
      const s = tiles[y + 1][x] !== 0;
      const w = tiles[y][x - 1] !== 0;
      const e = tiles[y][x + 1] !== 0;

      const isVertPass = n && s && !w && !e;
      const isHorizPass = w && e && !n && !s;
      if ((isVertPass || isHorizPass) && Math.random() < 0.22) {
        const locked = Math.random() < 0.35;
        tiles[y][x] = locked ? 5 : 4;
        openDoors[`${x},${y}`] = 0;
      }
    }
  }

  let secretChamberCoord: { x: number; y: number; label: string } | undefined;
  for (const r of rooms) {
    if (r.id === entrance.id) continue;
    const sx = r.cx;
    const sy = r.y - 2;
    if (
      sy > 2 &&
      tiles[r.y - 1][sx] !== 0 &&
      tiles[sy][sx] !== 0 &&
      tiles[sy - 1][sx] !== 0 &&
      tiles[sy][sx - 1] !== 0 &&
      tiles[sy][sx + 1] !== 0
    ) {
      tiles[r.y - 1][sx] = 6;
      tiles[sy][sx] = 0;
      secretChamberCoord = {
        x: sx,
        y: sy,
        label: `Câmara Secreta atrás de ${r.label}`,
      };
      break;
    }
  }

  const stairsDown = { x: sanctum.cx, y: sanctum.cy };
  tiles[stairsDown.y][stairsDown.x] = 7;
  tiles[entrance.y][entrance.x] = 8;

  const chests: DungeonChest[] = [];
  if (secretChamberCoord) {
    chests.push({
      id: uid('chest_secret'),
      x: secretChamberCoord.x + 0.5,
      y: secretChamberCoord.y + 0.5,
      opened: false,
      locked: false,
      gold: 95 + depth * 45,
      items: [
        { ...pick(LOOT_WEAPONS), id: uid('wpn'), qty: 1 },
        {
          id: uid('pot'),
          name: 'Poção de Vitalidade',
          kind: 'potion_hp',
          description: 'Restaura 45 pontos de Vida.',
          value: 35,
          power: 45,
          qty: 2,
        },
      ],
    });
  }

  for (let i = 1; i < rooms.length; i++) {
    const r = rooms[i];
    if (r.id === sanctum.id || Math.random() < 0.6) {
      const cx = r.x + (r.w > 3 ? 1 : 0) + 0.5;
      const cy = r.y + (r.h > 3 ? 1 : 0) + 0.5;
      if (Math.floor(cx) === stairsDown.x && Math.floor(cy) === stairsDown.y) {
        continue;
      }
      const items: GameItem[] = [];
      if (Math.random() < 0.55) {
        items.push({
          id: uid('pot'),
          name: Math.random() < 0.65 ? 'Poção de Vitalidade' : 'Elixir de Magicka',
          kind: Math.random() < 0.65 ? 'potion_hp' : 'potion_mp',
          description: 'Restaura 45 pontos vitais.',
          value: 36,
          power: 45,
          qty: 1,
        });
      }
      if (Math.random() < 0.45) {
        items.push({
          id: uid('lp'),
          name: 'Gazua de Ferro',
          kind: 'lockpick',
          description: 'Ferramenta para abrir fechaduras.',
          value: 18,
          power: 1,
          qty: rngRange(1, 2),
        });
      }
      if (r.tag === 'vault' || r.id === sanctum.id || Math.random() < 0.28) {
        const gearRoll = Math.random();
        if (gearRoll < 0.35) {
          items.push({ ...pick(LOOT_WEAPONS), id: uid('wpn'), qty: 1 });
        } else if (gearRoll < 0.62) {
          items.push({ ...pick(LOOT_ARMORS), id: uid('arm'), qty: 1 });
        } else if (gearRoll < 0.85) {
          items.push({ ...pick(LOOT_HELMETS), id: uid('hlm'), qty: 1 });
        } else {
          items.push({ ...pick(LOOT_AMULETS), id: uid('amu'), qty: 1 });
        }
      }

      chests.push({
        id: uid('chest'),
        x: cx,
        y: cy,
        opened: false,
        locked: r.tag === 'vault' || Math.random() < 0.35,
        gold: rngRange(25, 65) + depth * 20,
        items,
      });
    }
  }

  const shrines: DungeonShrine[] = [];
  const shrineRoom =
    rooms.find((r) => r.tag === 'shrine') || rooms[Math.min(2, rooms.length - 1)];
  if (shrineRoom) {
    shrines.push({
      id: uid('shrine'),
      x: shrineRoom.cx + 0.5,
      y: shrineRoom.cy + 0.5,
      name:
        depth % 2 === 1
          ? 'Altar Antigo de Stendarr'
          : 'Fonte Rúnica de Julianos',
      blessing: depth % 2 === 1 ? 'heal' : 'mana',
      used: false,
      corrupted: Math.random() < 0.55,
    });
  }

  const torches: DungeonTorch[] = [];
  for (const r of rooms) {
    torches.push({
      x: r.x + 0.5,
      y: r.y + 0.5,
      phase: Math.random() * Math.PI * 2,
    });
    if (r.w >= 4 && r.h >= 4) {
      torches.push({
        x: r.x + r.w - 0.5,
        y: r.y + r.h - 0.5,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  const enemies: DungeonEnemy[] = [];
  const enemyDefs: {
    archetype: EnemyArchetype;
    name: string;
    palette: PaletteVariant;
    baseHp: number;
    baseDmg: number;
  }[] = [
    {
      archetype: 'skeleton_knight',
      name: 'Guardião Esqueleto',
      palette: 'bone',
      baseHp: 42,
      baseDmg: 9,
    },
    {
      archetype: 'blood_guard',
      name: 'Sentinela Renegado',
      palette: 'crimson',
      baseHp: 56,
      baseDmg: 12,
    },
    {
      archetype: 'ash_warlock',
      name: 'Bruxo das Cinzas',
      palette: 'violet',
      baseHp: 46,
      baseDmg: 13,
    },
  ];

  const cityBossQuest = existingQuests.find(
    (q) => q.status === 'active' && q.targetId === `crypt_boss_${depth}`
  );

  for (let i = 1; i < rooms.length; i++) {
    const r = rooms[i];
    if (r.id === sanctum.id) {
      enemies.push({
        id: uid('boss'),
        name: `Campeão da Cripta (Nível ${depth})`,
        archetype: 'crypt_champion',
        palette: 'crimson',
        x: sanctum.cx + 0.5 + (sanctum.w > 3 ? 0.8 : 0),
        y: sanctum.cy + 0.5,
        vx: 0,
        vy: 0,
        hp: 95 + depth * 35,
        maxHp: 95 + depth * 35,
        damage: 14 + depth * 4,
        xpValue: 90 + depth * 35,
        goldValue: 85 + depth * 35,
        state: 'PATROL',
        anim: 'IDLE',
        animTime: 0,
        stateTimer: 0,
        attackCooldown: 0,
        patrolAngle: Math.random() * Math.PI * 2,
        isBoss: true,
        faction: 'culto_cinzas',
        bountyQuestId: cityBossQuest?.id,
      });
      continue;
    }

    const count = r.w * r.h >= 20 ? 2 : 1;
    for (let k = 0; k < count; k++) {
      if (Math.random() < 0.2 && k > 0) continue;
      const def = pick(enemyDefs);
      const ex = r.cx + (k === 0 ? -0.4 : 0.6);
      const ey = r.cy + 0.5;
      enemies.push({
        id: uid('enemy'),
        name: def.name,
        archetype: def.archetype,
        palette: def.palette,
        x: ex,
        y: ey,
        vx: 0,
        vy: 0,
        hp: def.baseHp + (depth - 1) * 20,
        maxHp: def.baseHp + (depth - 1) * 20,
        damage: def.baseDmg + (depth - 1) * 3,
        xpValue: 38 + depth * 14,
        goldValue: rngRange(14, 34) + depth * 10,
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

  const shuffledNpcs = [...DUNGEON_NPC_TEMPLATES].sort(() => Math.random() - 0.5);
  const npcCount = Math.min(3, Math.max(2, rooms.length - 1));
  const npcs: ComplexNpc[] = [];
  const newQuests: Quest[] = [];

  for (let i = 0; i < npcCount; i++) {
    const tpl = shuffledNpcs[i];
    const hostRoom =
      i === 0
        ? entrance
        : rooms[Math.min(rooms.length - 1, i + 1)] || entrance;
    const nx = hostRoom.x + (i === 0 ? hostRoom.w - 0.6 : 1.2);
    const ny = hostRoom.y + (i === 0 ? 0.8 : 1.2);

    let questId: string | undefined;
    const canOffer =
      existingQuests.filter((q) => q.status === 'active').length + newQuests.length < 5;

    if (canOffer) {
      if (i === 0 && chests.length > 0) {
        const targetChest = chests[chests.length - 1];
        const qId = uid('quest');
        const relicName =
          depth === 1
            ? 'Cálice Juramentado de Daggerford'
            : `Tomo Selado do Nível ${depth}`;
        targetChest.items.push({
          id: uid('relic'),
          name: relicName,
          kind: 'relic',
          description: `Relíquia procurada por ${tpl.name}.`,
          value: 140,
          power: 1,
          qty: 1,
          questId: qId,
        });
        newQuests.push({
          id: qId,
          title: `Recuperar ${relicName}`,
          description: `${tpl.name} precisa que você recupere ${relicName} de um dos baús trancados deste andar.`,
          giverNpcId: '',
          giverName: tpl.name,
          faction: tpl.faction,
          floorDepth: depth,
          kind: 'relic',
          targetId: relicName,
          targetName: relicName,
          progress: 0,
          goal: 1,
          status: 'active',
          rewardGold: 130 + depth * 50,
          rewardXp: 110 + depth * 40,
          rewardItem: { ...pick(LOOT_AMULETS), id: uid('q_amu'), qty: 1 },
        });
        questId = qId;
      } else if (i === 2 && shrines.length > 0) {
        const shrine = shrines[0];
        shrine.corrupted = true;
        const qId = uid('quest');
        shrine.questId = qId;
        newQuests.push({
          id: qId,
          title: `Purificar ${shrine.name}`,
          description: `${tpl.name} pediu para você purificar ${shrine.name} tocando suas runas antigas.`,
          giverNpcId: '',
          giverName: tpl.name,
          faction: tpl.faction,
          floorDepth: depth,
          kind: 'shrine',
          targetId: shrine.id,
          targetName: shrine.name,
          progress: 0,
          goal: 1,
          status: 'active',
          rewardGold: 115 + depth * 45,
          rewardXp: 100 + depth * 35,
        });
        questId = qId;
      }
    }

    const npcId = uid('npc');
    if (questId) {
      const q = newQuests.find((item) => item.id === questId);
      if (q) q.giverNpcId = npcId;
    }

    npcs.push({
      id: npcId,
      name: tpl.name,
      title: tpl.title,
      faction: tpl.faction,
      temperament: tpl.temperament,
      spriteKind: tpl.spriteKind,
      palette: tpl.palette,
      x: Math.min(hostRoom.x + hostRoom.w - 0.4, Math.max(hostRoom.x + 0.4, nx)),
      y: Math.min(hostRoom.y + hostRoom.h - 0.4, Math.max(hostRoom.y + 0.4, ny)),
      homeX: nx,
      homeY: ny,
      facingAngle: Math.PI,
      wanderTimer: 2 + Math.random() * 2,
      wanderAngle: Math.random() * Math.PI * 2,
      isMoving: false,
      hp: 80 + depth * 20,
      maxHp: 80 + depth * 20,
      disposition:
        tpl.temperament === 'ladino'
          ? 45
          : tpl.temperament === 'nobre'
            ? 55
            : 52,
      hostile: false,
      dead: false,
      anim: 'IDLE',
      animTimer: Math.random() * 2,
      greeting: tpl.greeting,
      rumor: pick(tpl.rumorPool),
      secretHint: secretChamberCoord
        ? `Há uma parede rachada no setor (${secretChamberCoord.x}, ${secretChamberCoord.y}) que cede ao toque, revelando ${secretChamberCoord.label}.`
        : `As escadas para o próximo nível estão guardadas em (${stairsDown.x}, ${stairsDown.y}), em ${sanctum.label}.`,
      secretTarget: secretChamberCoord || {
        x: stairsDown.x,
        y: stairsDown.y,
        label: sanctum.label,
      },
      trainSkill: tpl.trainSkill,
      trainCost: 45 + depth * 15,
      shopItems: buildNpcShop(depth, i === 0 || tpl.faction === 'mercadores_iliac'),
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

  const kName = options?.kingdomId ? ` (${KINGDOM_DEFS[options.kingdomId].name})` : '';
  const floorTitle = options?.portalName
    ? `${options.portalName} · Nível ${depth}${kName}`
    : `${FLOOR_TITLES[(depth - 1) % FLOOR_TITLES.length]} · Nível ${depth}`;

  return {
    floor: {
      depth,
      name: floorTitle,
      theme,
      kingdomId: options?.kingdomId,
      width,
      height,
      tiles,
      explored,
      openDoors,
      rooms,
      spawnX: entrance.cx + 0.5,
      spawnY: entrance.cy + 0.5,
      spawnAngle: 0,
      stairsDown,
      chests,
      shrines,
      torches,
      npcs,
      enemies,
    },
    newQuests,
  };
}
