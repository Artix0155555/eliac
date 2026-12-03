import type {
  CharacterClassId,
  FactionId,
  GameItem,
  PlayerAppearance,
  PlayerAttributes,
  PlayerSkills,
  PlayerState,
} from './types';

export interface ClassPreset {
  id: CharacterClassId;
  name: string;
  subtitle: string;
  description: string;
  attributes: PlayerAttributes;
  skills: PlayerSkills;
  startingWeapon: GameItem;
  startingArmor: GameItem;
  startingHelmet: GameItem;
  startingGold: number;
  bonusItems: GameItem[];
}

export const FACTION_NAMES: Record<FactionId, string> = {
  ordem_vigilia: 'Ordem da Vigília',
  guilda_sombras: 'Guilda das Sombras',
  circulo_arcano: 'Círculo de Wayrest',
  mercadores_iliac: 'Consórcio da Baía de Iliac',
  culto_cinzas: 'Culto das Cinzas',
};

const STARTER_BOW: GameItem = {
  id: 'w_hunting_bow_init',
  name: 'Arco de Caça de Freixo',
  kind: 'weapon',
  weaponKind: 'bow',
  description: 'Arco leve de madeira flexível com aljava de flechas para disparos à distância.',
  value: 85,
  power: 13,
  qty: 1,
};

export const CLASS_PRESETS: ClassPreset[] = [
  {
    id: 'knight',
    name: 'Cavaleiro da Ordem',
    subtitle: 'Vanguarda blindada · Espada e Escudo',
    description:
      'Veterano das fortalezas de Highrock. Resiste a golpes brutais, domina lâminas longas e impõe respeito pela Etiqueta nobre.',
    attributes: {
      strength: 62,
      intelligence: 34,
      willpower: 48,
      agility: 44,
      endurance: 64,
      personality: 52,
      speed: 42,
      luck: 40,
    },
    skills: {
      longBlade: 54,
      heavyArms: 36,
      archery: 24,
      blocking: 52,
      destruction: 18,
      restoration: 28,
      stealth: 18,
      acrobatics: 26,
      etiquette: 45,
      streetwise: 22,
      mercantile: 30,
      lockpicking: 20,
    },
    startingWeapon: {
      id: 'w_broadsword',
      name: 'Espada Larga da Vigília',
      kind: 'weapon',
      weaponKind: 'sword',
      description: 'Lâmina de aço temperado equilibrada para cortes rápidos.',
      value: 95,
      power: 16,
      qty: 1,
    },
    startingArmor: {
      id: 'a_brigandine',
      name: 'Cota de Malha Dourada',
      kind: 'armor',
      armorStyle: 'brigandine',
      description: 'Armadura tradicional dos guardas das criptas reais.',
      value: 110,
      power: 8,
      qty: 1,
    },
    startingHelmet: {
      id: 'h_knight_vigil',
      name: 'Elmo da Vigília',
      kind: 'helmet',
      helmetStyle: 'knight_helm',
      description: 'Elmo fechado com viseira reforçada e detalhes em latão.',
      value: 75,
      power: 4,
      qty: 1,
    },
    startingGold: 90,
    bonusItems: [
      { ...STARTER_BOW },
      {
        id: 'pot_hp_init',
        name: 'Poção de Vitalidade',
        kind: 'potion_hp',
        description: 'Restaura 45 pontos de Vida instantaneamente.',
        value: 35,
        power: 45,
        qty: 3,
      },
      {
        id: 'lockpick_init',
        name: 'Gazua de Ferro',
        kind: 'lockpick',
        description: 'Permite tentar destrancar portas e baús selados.',
        value: 18,
        power: 1,
        qty: 2,
      },
    ],
  },
  {
    id: 'nightblade',
    name: 'Lâmina Sombria',
    subtitle: 'Infiltrador ágil · Furtividade e Arco',
    description:
      'Especialista em corredores escuros, fechaduras antigas e emboscadas. Ataques furtivos causam dano crítico dobrado.',
    attributes: {
      strength: 46,
      intelligence: 48,
      willpower: 40,
      agility: 64,
      endurance: 42,
      personality: 48,
      speed: 62,
      luck: 54,
    },
    skills: {
      longBlade: 42,
      heavyArms: 20,
      archery: 46,
      blocking: 25,
      destruction: 34,
      restoration: 22,
      stealth: 58,
      acrobatics: 52,
      etiquette: 24,
      streetwise: 54,
      mercantile: 42,
      lockpicking: 56,
    },
    startingWeapon: {
      id: 'w_stiletto',
      name: 'Sabre de Ébano Curto',
      kind: 'weapon',
      weaponKind: 'dagger',
      description: 'Lâmina escura leve, mortal em emboscadas.',
      value: 90,
      power: 14,
      qty: 1,
    },
    startingArmor: {
      id: 'a_shadow_leather',
      name: 'Couro Batido dos Becos',
      kind: 'armor',
      armorStyle: 'leather',
      description: 'Proteção silenciosa para mover-se nas sombras.',
      value: 85,
      power: 5,
      qty: 1,
    },
    startingHelmet: {
      id: 'h_shadow_hood',
      name: 'Capuz das Sombras',
      kind: 'helmet',
      helmetStyle: 'hood',
      description: 'Capuz de tecido escuro que oculta o rosto na penumbra.',
      value: 65,
      power: 3,
      qty: 1,
    },
    startingGold: 120,
    bonusItems: [
      { ...STARTER_BOW },
      {
        id: 'pot_hp_init',
        name: 'Poção de Vitalidade',
        kind: 'potion_hp',
        description: 'Restaura 45 pontos de Vida instantaneamente.',
        value: 35,
        power: 45,
        qty: 2,
      },
      {
        id: 'lockpick_init',
        name: 'Gazua de Ferro',
        kind: 'lockpick',
        description: 'Permite tentar destrancar portas e baús selados.',
        value: 18,
        power: 1,
        qty: 5,
      },
    ],
  },
  {
    id: 'battlemage',
    name: 'Mago de Batalha',
    subtitle: 'Arcanista marcial · Chamas e Aço',
    description:
      'Treinado nos claustros de Wayrest. Lança projéteis de Chama Arcana à distância enquanto sustenta combates de perto.',
    attributes: {
      strength: 44,
      intelligence: 66,
      willpower: 58,
      agility: 42,
      endurance: 44,
      personality: 46,
      speed: 46,
      luck: 44,
    },
    skills: {
      longBlade: 36,
      heavyArms: 22,
      archery: 20,
      blocking: 30,
      destruction: 60,
      restoration: 38,
      stealth: 22,
      acrobatics: 28,
      etiquette: 40,
      streetwise: 26,
      mercantile: 34,
      lockpicking: 24,
    },
    startingWeapon: {
      id: 'w_sapphire_staff',
      name: 'Cajado Rúnico de Safira',
      kind: 'weapon',
      weaponKind: 'staff',
      description: 'Cajado arcano entalhado que amplifica magia e drena mana ao golpear.',
      value: 115,
      power: 14,
      qty: 1,
    },
    startingArmor: {
      id: 'a_battlerobe',
      name: 'Manto Reforçado Arcano',
      kind: 'armor',
      armorStyle: 'robe',
      description: 'Tecido encantado com placas leves nos ombros.',
      value: 95,
      power: 6,
      qty: 1,
    },
    startingHelmet: {
      id: 'h_wayrest_circlet',
      name: 'Diadema de Wayrest',
      kind: 'helmet',
      helmetStyle: 'arcane_circlet',
      description: 'Tiara de bronze com gema safira dos magos da Baía.',
      value: 80,
      power: 3,
      qty: 1,
    },
    startingGold: 85,
    bonusItems: [
      {
        id: 'w_runeblade',
        name: 'Espada Rúnica de Bronze',
        kind: 'weapon',
        weaponKind: 'sword',
        description: 'Entalhada com glifos que canalizam mana.',
        value: 105,
        power: 13,
        qty: 1,
      },
      { ...STARTER_BOW },
      {
        id: 'pot_hp_init',
        name: 'Poção de Vitalidade',
        kind: 'potion_hp',
        description: 'Restaura 45 pontos de Vida instantaneamente.',
        value: 35,
        power: 45,
        qty: 2,
      },
      {
        id: 'pot_mp_init',
        name: 'Elixir de Magicka',
        kind: 'potion_mp',
        description: 'Restaura 45 pontos de Mana arcana.',
        value: 38,
        power: 45,
        qty: 3,
      },
    ],
  },
  {
    id: 'pilgrim',
    name: 'Peregrino Errante',
    subtitle: 'Diplomata versátil · Persuasão e Sorte',
    description:
      'Viajante experiente das estradas da Baía de Iliac. Conquista aliados facilmente, obtém os melhores preços e descobre segredos ocultos.',
    attributes: {
      strength: 48,
      intelligence: 50,
      willpower: 52,
      agility: 50,
      endurance: 48,
      personality: 66,
      speed: 52,
      luck: 58,
    },
    skills: {
      longBlade: 40,
      heavyArms: 26,
      archery: 34,
      blocking: 34,
      destruction: 34,
      restoration: 42,
      stealth: 36,
      acrobatics: 36,
      etiquette: 54,
      streetwise: 50,
      mercantile: 58,
      lockpicking: 38,
    },
    startingWeapon: {
      id: 'w_traveler_blade',
      name: 'Espada Bastarda do Viajante',
      kind: 'weapon',
      weaponKind: 'sword',
      description: 'Arma confiável usada por escoltas de caravanas.',
      value: 90,
      power: 14,
      qty: 1,
    },
    startingArmor: {
      id: 'a_pilgrim_plate',
      name: 'Armadura de Escamas Polidas',
      kind: 'armor',
      armorStyle: 'brigandine',
      description: 'Equilíbrio nobre entre mobilidade e defesa.',
      value: 100,
      power: 7,
      qty: 1,
    },
    startingHelmet: {
      id: 'h_iron_cap',
      name: 'Elmo Leve de Ferro',
      kind: 'helmet',
      helmetStyle: 'iron_helm',
      description: 'Elmo aberto de aço leve com protetor nasal.',
      value: 60,
      power: 3,
      qty: 1,
    },
    startingGold: 145,
    bonusItems: [
      { ...STARTER_BOW },
      {
        id: 'pot_hp_init',
        name: 'Poção de Vitalidade',
        kind: 'potion_hp',
        description: 'Restaura 45 pontos de Vida instantaneamente.',
        value: 35,
        power: 45,
        qty: 2,
      },
      {
        id: 'pot_mp_init',
        name: 'Elixir de Magicka',
        kind: 'potion_mp',
        description: 'Restaura 45 pontos de Mana arcana.',
        value: 38,
        power: 45,
        qty: 2,
      },
      {
        id: 'lockpick_init',
        name: 'Gazua de Ferro',
        kind: 'lockpick',
        description: 'Permite tentar destrancar portas e baús selados.',
        value: 18,
        power: 1,
        qty: 3,
      },
    ],
  },
  {
    id: 'ranger',
    name: 'Patrulheiro de Iliac',
    subtitle: 'Arqueiro das Florestas · Arco e Furtividade',
    description:
      'Guardião das trilhas selvagens e bosques antigos. Dispara flechas letais à distância, escala penhascos com agilidade e vive da caça.',
    attributes: {
      strength: 46,
      intelligence: 42,
      willpower: 46,
      agility: 68,
      endurance: 48,
      personality: 44,
      speed: 62,
      luck: 50,
    },
    skills: {
      longBlade: 36,
      heavyArms: 22,
      archery: 64,
      blocking: 24,
      destruction: 20,
      restoration: 32,
      stealth: 54,
      acrobatics: 56,
      etiquette: 28,
      streetwise: 42,
      mercantile: 36,
      lockpicking: 44,
    },
    startingWeapon: {
      id: 'w_yew_recurve_bow',
      name: 'Arco Recurvo de Teixo',
      kind: 'weapon',
      weaponKind: 'bow',
      description: 'Arco longo entalhado pelos rastreadores da Baía, dispara flechas velozes.',
      value: 120,
      power: 17,
      qty: 1,
    },
    startingArmor: {
      id: 'a_ranger_leather',
      name: 'Gibão Verde de Patrulheiro',
      kind: 'armor',
      armorStyle: 'leather',
      description: 'Couro macio com manto florestal camuflado.',
      value: 95,
      power: 6,
      qty: 1,
    },
    startingHelmet: {
      id: 'h_ranger_hood',
      name: 'Capuz do Rastreador',
      kind: 'helmet',
      helmetStyle: 'hood',
      description: 'Capuz leve que protege da chuva e da neve nas trilhas.',
      value: 68,
      power: 3,
      qty: 1,
    },
    startingGold: 105,
    bonusItems: [
      {
        id: 'w_hunting_dagger_init',
        name: 'Adaga de Caça Élfica',
        kind: 'weapon',
        weaponKind: 'dagger',
        description: 'Lâmina curta para combate próximo quando os inimigos se aproximam.',
        value: 75,
        power: 13,
        qty: 1,
      },
      {
        id: 'pot_hp_init',
        name: 'Poção de Vitalidade',
        kind: 'potion_hp',
        description: 'Restaura 45 pontos de Vida instantaneamente.',
        value: 35,
        power: 45,
        qty: 3,
      },
      {
        id: 'lockpick_init',
        name: 'Gazua de Ferro',
        kind: 'lockpick',
        description: 'Permite tentar destrancar portas e baús selados.',
        value: 18,
        power: 1,
        qty: 2,
      },
    ],
  },
  {
    id: 'templar',
    name: 'Templário dos Divinos',
    subtitle: 'Cruzado Sagrado · Restauração e Aço',
    description:
      'Paladino jurado aos templos de Stendarr e Arkay. Combina armadura pesada de placas com bênçãos de cura e alta resistência mágica.',
    attributes: {
      strength: 56,
      intelligence: 48,
      willpower: 64,
      agility: 40,
      endurance: 60,
      personality: 56,
      speed: 42,
      luck: 42,
    },
    skills: {
      longBlade: 50,
      heavyArms: 38,
      archery: 20,
      blocking: 54,
      destruction: 28,
      restoration: 60,
      stealth: 16,
      acrobatics: 24,
      etiquette: 52,
      streetwise: 20,
      mercantile: 34,
      lockpicking: 18,
    },
    startingWeapon: {
      id: 'w_templar_sword',
      name: 'Espada Consagrada da Vigília',
      kind: 'weapon',
      weaponKind: 'sword',
      description: 'Lâmina abençoada nos altares de Daggerford com guarda dourada.',
      value: 115,
      power: 16,
      qty: 1,
    },
    startingArmor: {
      id: 'a_templar_plate',
      name: 'Couraça de Placas Sagradas',
      kind: 'armor',
      armorStyle: 'plate',
      description: 'Armadura de aço polido com tabardo cerimonial branco e ouro.',
      value: 140,
      power: 10,
      qty: 1,
    },
    startingHelmet: {
      id: 'h_templar_helm',
      name: 'Elmo Alado do Templo',
      kind: 'helmet',
      helmetStyle: 'knight_helm',
      description: 'Elmo pesado de aço gravado com runas de proteção divina.',
      value: 85,
      power: 5,
      qty: 1,
    },
    startingGold: 95,
    bonusItems: [
      {
        id: 'pot_hp_init',
        name: 'Poção de Vitalidade',
        kind: 'potion_hp',
        description: 'Restaura 45 pontos de Vida instantaneamente.',
        value: 35,
        power: 45,
        qty: 3,
      },
      {
        id: 'pot_mp_init',
        name: 'Elixir de Magicka',
        kind: 'potion_mp',
        description: 'Restaura 45 pontos de Mana arcana.',
        value: 38,
        power: 45,
        qty: 2,
      },
    ],
  },
  {
    id: 'barbarian',
    name: 'Berserker de Wrothgar',
    subtitle: 'Guerreiro Nórdico · Machados e Vigor',
    description:
      'Nascido nas montanhas geladas do norte. Empunha machados pesados devastadores, possui vigor incansável e salta com força brutal.',
    attributes: {
      strength: 70,
      intelligence: 28,
      willpower: 44,
      agility: 48,
      endurance: 68,
      personality: 38,
      speed: 54,
      luck: 44,
    },
    skills: {
      longBlade: 36,
      heavyArms: 64,
      archery: 30,
      blocking: 38,
      destruction: 14,
      restoration: 20,
      stealth: 20,
      acrobatics: 48,
      etiquette: 18,
      streetwise: 36,
      mercantile: 24,
      lockpicking: 20,
    },
    startingWeapon: {
      id: 'w_nordic_battleaxe',
      name: 'Machado de Guerra Nórdico',
      kind: 'weapon',
      weaponKind: 'axe',
      description: 'Lâmina larga forjada em Wrothgar para partir escudos e ossos.',
      value: 115,
      power: 19,
      qty: 1,
    },
    startingArmor: {
      id: 'a_fur_brigandine',
      name: 'Couraça de Peles e Ferro',
      kind: 'armor',
      armorStyle: 'brigandine',
      description: 'Ombros forrados com pele de urso das neves e placas rebitadas.',
      value: 105,
      power: 8,
      qty: 1,
    },
    startingHelmet: {
      id: 'h_wrothgar_helm',
      name: 'Elmo de Ferro do Norte',
      kind: 'helmet',
      helmetStyle: 'iron_helm',
      description: 'Elmo rústico de ferro batido usado pelos clãs das montanhas.',
      value: 70,
      power: 4,
      qty: 1,
    },
    startingGold: 80,
    bonusItems: [
      { ...STARTER_BOW },
      {
        id: 'pot_hp_init',
        name: 'Poção de Vitalidade',
        kind: 'potion_hp',
        description: 'Restaura 45 pontos de Vida instantaneamente.',
        value: 35,
        power: 45,
        qty: 3,
      },
    ],
  },
];

export function createInitialPlayer(
  name: string,
  classId: CharacterClassId,
  appearance?: PlayerAppearance
): PlayerState {
  const preset =
    CLASS_PRESETS.find((c) => c.id === classId) || CLASS_PRESETS[0];
  const maxHp = 75 + preset.attributes.endurance;
  const maxMp = 40 + preset.attributes.intelligence;
  const maxStamina = 70 + Math.round((preset.attributes.endurance + preset.attributes.agility) * 0.5);

  const defaultAppearance: PlayerAppearance = appearance
    ? {
        ...appearance,
        portraitId:
          appearance.portraitId ??
          (appearance.race === 'dark_elf'
            ? appearance.gender === 'mulher'
              ? 104
              : 102
            : appearance.race === 'elfo'
              ? appearance.gender === 'mulher'
                ? 86
                : 69
              : appearance.gender === 'mulher'
                ? 35
                : 1),
      }
    : {
        gender: 'homem',
        race: 'humano',
        hairStyle: 'curto',
        hairColor: 'castanho',
        skinTone: 'claro',
        eyeColor: 'castanho',
        portraitId: 1,
      };

  const initEquip = (item: GameItem | null): GameItem | null => {
    if (!item) return null;
    return {
      ...item,
      durability: item.durability ?? 100,
      maxDurability: item.maxDurability ?? 100,
    };
  };

  return {
    name: name.trim() || 'Sir Kaelen',
    classId: preset.id,
    className: preset.name,
    level: 1,
    xp: 0,
    xpNext: 120,
    hp: maxHp,
    maxHp,
    mp: maxMp,
    maxMp,
    stamina: maxStamina,
    maxStamina,
    gold: preset.startingGold,
    torchFuel: 100,
    breath: 100,
    maxBreath: 100,
    diving: false,
    inWater: false,
    waterBuffTimer: 0,
    x: 2.5,
    y: 2.5,
    z: 0,
    angle: 0,
    pitch: 0,
    bobPhase: 0,
    jumpZ: 0,
    jumpVel: 0,
    sneaking: false,
    blocking: false,
    cameraMode: 'third',
    kingdomId: 'daggerford',
    moveStrafe: 0,
    weaponDrawn: true,
    lastFacingView: 'front',
    lastFlipX: false,
    attackSide: 'right',
    defeatedEnemies: {},
    appearance: defaultAppearance,
    anim: 'IDLE',
    animTimer: 0,
    actionLock: 0,
    hurtFlash: 0,
    attributes: { ...preset.attributes },
    skills: { ...preset.skills },
    factionRep: {
      ordem_vigilia:
        preset.id === 'knight' || preset.id === 'templar' ? 14 : 4,
      guilda_sombras:
        preset.id === 'nightblade' || preset.id === 'ranger' ? 10 : 0,
      circulo_arcano: preset.id === 'battlemage' ? 14 : 2,
      mercadores_iliac:
        preset.id === 'pilgrim' || preset.id === 'ranger' ? 10 : 4,
      culto_cinzas: preset.id === 'barbarian' ? -8 : -15,
    },
    equippedWeapon: initEquip(preset.startingWeapon)!,
    equippedArmor: initEquip(preset.startingArmor)!,
    equippedHelmet: null,
    equippedAmulet: null,
    inventory: [
      ...(preset.startingHelmet ? [initEquip(preset.startingHelmet)!] : []),
      ...preset.bonusItems.map((i) => ({
        ...i,
        durability: (i.kind === 'weapon' || i.kind === 'armor' || i.kind === 'helmet') ? (i.durability ?? 100) : undefined,
        maxDurability: (i.kind === 'weapon' || i.kind === 'armor' || i.kind === 'helmet') ? (i.maxDurability ?? 100) : undefined,
      })),
    ],
  };
}

export function addItemToInventory(
  inventory: GameItem[],
  item: GameItem
): GameItem[] {
  const stackable =
    item.kind === 'potion_hp' ||
    item.kind === 'potion_mp' ||
    item.kind === 'potion_breath' ||
    item.kind === 'reagent' ||
    item.kind === 'lockpick' ||
    item.kind === 'torch';
  const next = inventory.map((i) => ({ ...i }));
  if (stackable) {
    const existing = next.find(
      (i) => i.kind === item.kind && i.name === item.name
    );
    if (existing) {
      existing.qty += item.qty;
      return next;
    }
  }
  next.push({ ...item });
  return next;
}
