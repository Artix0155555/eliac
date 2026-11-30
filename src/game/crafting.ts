import { addItemToInventory } from './playerPresets';
import type { GameItem, PlayerState } from './types';

export interface CraftingRecipe {
  id: string;
  station: 'alchemy' | 'forge';
  result: Omit<GameItem, 'id'>;
  ingredients: { name: string; qty: number }[];
  goldCost: number;
}

export const CRAFTING_RECIPES: CraftingRecipe[] = [
  {
    id: 'craft_potion_hp',
    station: 'alchemy',
    result: {
      name: 'Poção de Vitalidade',
      kind: 'potion_hp',
      description: 'Restaura 45 pontos de Vida instantaneamente.',
      value: 35,
      power: 45,
      qty: 1,
    },
    ingredients: [{ name: 'Erva Carmesim', qty: 2 }],
    goldCost: 0,
  },
  {
    id: 'craft_potion_mp',
    station: 'alchemy',
    result: {
      name: 'Elixir de Magicka',
      kind: 'potion_mp',
      description: 'Restaura 45 pontos de Mana arcana.',
      value: 38,
      power: 45,
      qty: 1,
    },
    ingredients: [{ name: 'Flor de Luar', qty: 2 }],
    goldCost: 0,
  },
  {
    id: 'craft_potion_greater_hp',
    station: 'alchemy',
    result: {
      name: 'Elixir Maior de Restauração',
      kind: 'potion_hp',
      description: 'Poção alquímica concentrada (+90 Vida).',
      value: 78,
      power: 90,
      qty: 1,
    },
    ingredients: [
      { name: 'Erva Carmesim', qty: 2 },
      { name: 'Cogumelo Azul', qty: 1 },
    ],
    goldCost: 10,
  },
  {
    id: 'craft_potion_lily',
    station: 'alchemy',
    result: {
      name: 'Elixir Solar de Lírio',
      kind: 'potion_hp',
      description: 'Infusão dourada de flores silvestres (+65 Vida).',
      value: 54,
      power: 65,
      qty: 1,
    },
    ingredients: [
      { name: 'Lírio Dourado', qty: 2 },
      { name: 'Erva Carmesim', qty: 1 },
    ],
    goldCost: 5,
  },
  {
    id: 'craft_potion_breath',
    station: 'alchemy',
    result: {
      name: 'Poção de Fôlego Aquático',
      kind: 'potion_breath',
      description: 'Permite mergulhar profundamente sem perder fôlego por 60s.',
      value: 60,
      power: 60,
      qty: 1,
    },
    ingredients: [
      { name: 'Flor de Luar', qty: 1 },
      { name: 'Pérola Abissal', qty: 1 },
    ],
    goldCost: 5,
  },
  {
    id: 'craft_torch_oil',
    station: 'alchemy',
    result: {
      name: 'Óleo de Tocha',
      kind: 'torch',
      description: 'Recarrega 60% da chama da sua tocha.',
      value: 20,
      power: 60,
      qty: 1,
    },
    ingredients: [{ name: 'Cogumelo Azul', qty: 1 }],
    goldCost: 5,
  },
  {
    id: 'craft_forged_blade',
    station: 'forge',
    result: {
      name: 'Espada Temperada de Daggerford',
      kind: 'weapon',
      weaponKind: 'sword',
      description: 'Forjada com minério das montanhas e têmpera dupla.',
      value: 210,
      power: 24,
      qty: 1,
    },
    ingredients: [{ name: 'Minério de Ferro', qty: 3 }],
    goldCost: 35,
  },
  {
    id: 'craft_forged_axe',
    station: 'forge',
    result: {
      name: 'Machado de Batalha Forjado',
      kind: 'weapon',
      weaponKind: 'axe',
      description: 'Machado duplo de aço nórdico capaz de rachar escudos e armaduras.',
      value: 225,
      power: 26,
      qty: 1,
    },
    ingredients: [{ name: 'Minério de Ferro', qty: 3 }],
    goldCost: 38,
  },
  {
    id: 'craft_forged_bow',
    station: 'forge',
    result: {
      name: 'Arco Composto de Caçador',
      kind: 'weapon',
      weaponKind: 'bow',
      description: 'Arco laminado com hastes de ferro e madeira envergada para disparos letais.',
      value: 205,
      power: 22,
      qty: 1,
    },
    ingredients: [
      { name: 'Minério de Ferro', qty: 2 },
      { name: 'Lírio Dourado', qty: 1 },
    ],
    goldCost: 30,
  },
  {
    id: 'craft_iron_helmet',
    station: 'forge',
    result: {
      name: 'Elmo de Aço Forjado',
      kind: 'helmet',
      helmetStyle: 'knight_helm',
      description: 'Elmo de batalha com viseira reforçada contra golpes.',
      value: 160,
      power: 6,
      qty: 1,
    },
    ingredients: [{ name: 'Minério de Ferro', qty: 2 }],
    goldCost: 25,
  },
  {
    id: 'craft_royal_helmet',
    station: 'forge',
    result: {
      name: 'Elmo Real da Ordem',
      kind: 'helmet',
      helmetStyle: 'royal_helm',
      description: 'Elmo cerimonial dourado com penacho escarlate e alta proteção.',
      value: 265,
      power: 9,
      qty: 1,
    },
    ingredients: [
      { name: 'Minério de Ferro', qty: 3 },
      { name: 'Pérola Abissal', qty: 1 },
    ],
    goldCost: 50,
  },
  {
    id: 'craft_lockpick_bundle',
    station: 'forge',
    result: {
      name: 'Gazua de Ferro',
      kind: 'lockpick',
      description: 'Par de gazuas forjadas à mão.',
      value: 18,
      power: 1,
      qty: 2,
    },
    ingredients: [{ name: 'Minério de Ferro', qty: 1 }],
    goldCost: 8,
  },
  {
    id: 'craft_repair_kit',
    station: 'forge',
    result: {
      name: 'Kit de Reparo do Ferreiro',
      kind: 'consumable',
      description: 'Conjunto de pedras de amolar, rebites de aço e óleo de têmpera. Restaura 45 pontos de durabilidade de uma peça de equipamento.',
      value: 65,
      power: 45,
      qty: 1,
    },
    ingredients: [{ name: 'Minério de Ferro', qty: 2 }],
    goldCost: 15,
  },
];

export function countReagent(player: PlayerState, reagentName: string): number {
  return player.inventory
    .filter((i) => i.name === reagentName)
    .reduce((sum, i) => sum + i.qty, 0);
}

export function canCraftRecipe(
  player: PlayerState,
  recipe: CraftingRecipe
): boolean {
  if (player.gold < recipe.goldCost) return false;
  return recipe.ingredients.every(
    (ing) => countReagent(player, ing.name) >= ing.qty
  );
}

export function executeCraftRecipe(
  player: PlayerState,
  recipe: CraftingRecipe
): PlayerState | null {
  if (!canCraftRecipe(player, recipe)) return null;

  let nextInv = player.inventory.map((i) => ({ ...i }));
  for (const ing of recipe.ingredients) {
    let remaining = ing.qty;
    for (const item of nextInv) {
      if (item.name === ing.name && remaining > 0) {
        const take = Math.min(item.qty, remaining);
        item.qty -= take;
        remaining -= take;
      }
    }
    nextInv = nextInv.filter((i) => i.qty > 0);
  }

  const created: GameItem = {
    ...recipe.result,
    id: `crafted_${recipe.id}_${Date.now()}`,
  };
  nextInv = addItemToInventory(nextInv, created);

  return {
    ...player,
    gold: player.gold - recipe.goldCost,
    inventory: nextInv,
  };
}

export function calculateRepairCost(item: GameItem): number {
  const cur = item.durability ?? 100;
  const max = item.maxDurability ?? 100;
  if (cur >= max) return 0;
  const missing = max - cur;
  return Math.max(1, Math.ceil(missing * 0.45));
}

export interface EnchantmentDefinition {
  id: string;
  name: string;
  statBonus: string;
  description: string;
  essenceName: string;
  goldCost: number;
  bonusDamage?: number;
  bonusArmor?: number;
  bonusMaxHp?: number;
  bonusMaxMp?: number;
  bonusRegen?: number;
}

export const ENCHANTMENT_DEFINITIONS: EnchantmentDefinition[] = [
  {
    id: 'enc_fire',
    name: 'Encanto Ígneo das Cinzas',
    statBonus: '+6 Dano de Fogo',
    description: 'Imbui a lâmina com fogo elemental que queima carne e ossos profanos.',
    essenceName: 'Cogumelo Azul',
    goldCost: 65,
    bonusDamage: 6,
  },
  {
    id: 'enc_frost',
    name: 'Encanto Glacial das Montanhas',
    statBonus: '+5 Dano de Gelo',
    description: 'Envolve o aço em geada eterna que reduz o vigor e retalha os inimigos.',
    essenceName: 'Flor de Luar',
    goldCost: 60,
    bonusDamage: 5,
  },
  {
    id: 'enc_holy',
    name: 'Bênção Sagrada da Vigília',
    statBonus: '+8 Dano Sagrado',
    description: 'Consagra a arma nos templos dos Divinos; causa dano letal a mortos-vivos.',
    essenceName: 'Pérola Abissal',
    goldCost: 75,
    bonusDamage: 8,
  },
  {
    id: 'enc_defense',
    name: 'Têmpera de Aço Rúnico',
    statBonus: '+5 Armadura & +15 Vida',
    description: 'Fortalece placas e cotas de malha com encantamento de absorção rúnica.',
    essenceName: 'Minério de Ferro',
    goldCost: 70,
    bonusArmor: 5,
    bonusMaxHp: 15,
  },
  {
    id: 'enc_mana',
    name: 'Selo Arcano dos Magos de Iliac',
    statBonus: '+25 Magicka & +2 Regen/s',
    description: 'Sintoniza vestimentas e diademas com o fluxo etéreo dos céus.',
    essenceName: 'Lírio Dourado',
    goldCost: 80,
    bonusMaxMp: 25,
    bonusRegen: 2,
  },
];

