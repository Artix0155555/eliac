import type { CharacterClassId, WorldVfxKind } from './types';

export type ClassSkillIcon =
  | 'shield_bash'
  | 'charge'
  | 'holy_vow'
  | 'aegis'
  | 'shadow_dagger'
  | 'shadow_step'
  | 'veil'
  | 'umbral_burst'
  | 'fire'
  | 'frost'
  | 'arcane_shield'
  | 'storm'
  | 'solar_bolt'
  | 'wind_dash'
  | 'traveler_prayer'
  | 'fortune_seal'
  | 'pierce_arrow'
  | 'arrow_volley'
  | 'forest_herbs'
  | 'thorn_trap'
  | 'solar_lance'
  | 'judgment'
  | 'divine_heal'
  | 'divine_wrath'
  | 'axe_cleave'
  | 'axe_throw'
  | 'war_cry'
  | 'seismic_slam';

export type ClassSkillBehavior =
  | 'dash_strike'
  | 'shield_bash'
  | 'heal_stamina'
  | 'aoe_wave'
  | 'projectile_shadow'
  | 'shadow_step'
  | 'sneak_heal'
  | 'aoe_shadow'
  | 'projectile_fire'
  | 'projectile_frost'
  | 'heal_mana'
  | 'aoe_arcane'
  | 'projectile_holy'
  | 'wind_dash'
  | 'traveler_heal'
  | 'aoe_holy'
  | 'projectile_arrow'
  | 'arrow_fan'
  | 'nature_heal'
  | 'thorn_burst'
  | 'heavy_cleave'
  | 'projectile_axe'
  | 'war_cry'
  | 'seismic_slam';

export interface ClassSkillDef {
  id: string;
  slotIndex: 0 | 1 | 2 | 3;
  slotKey: '4' | '6' | '7' | '8';
  name: string;
  shortName: string;
  description: string;
  resource: 'mp' | 'stamina';
  cost: number;
  icon: ClassSkillIcon;
  colorClass: string;
  vfxKind: WorldVfxKind;
  behavior: ClassSkillBehavior;
}

export const CLASS_SKILLS: Record<CharacterClassId, ClassSkillDef[]> = {
  knight: [
    {
      id: 'knight_charge',
      slotIndex: 0,
      slotKey: '4',
      name: 'Investida Real',
      shortName: 'Investida',
      description: 'Avança rapidamente contra o alvo e desfere um golpe pesado de vanguarda.',
      resource: 'stamina',
      cost: 20,
      icon: 'charge',
      colorClass: 'text-[#e8b968]',
      vfxKind: 'heavy_slash',
      behavior: 'dash_strike',
    },
    {
      id: 'knight_bash',
      slotIndex: 1,
      slotKey: '6',
      name: 'Golpe de Escudo',
      shortName: 'Escudada',
      description: 'Impacto frontal com o escudo que empurra e desorienta inimigos próximos.',
      resource: 'stamina',
      cost: 16,
      icon: 'shield_bash',
      colorClass: 'text-[#d4a359]',
      vfxKind: 'shockwave',
      behavior: 'shield_bash',
    },
    {
      id: 'knight_vow',
      slotIndex: 2,
      slotKey: '7',
      name: 'Voto da Vigília',
      shortName: 'Voto',
      description: 'Restaura Vida e revigora o Vigor com a disciplina dos cavaleiros.',
      resource: 'mp',
      cost: 18,
      icon: 'holy_vow',
      colorClass: 'text-[#f0cf6e]',
      vfxKind: 'holy',
      behavior: 'heal_stamina',
    },
    {
      id: 'knight_aegis',
      slotIndex: 3,
      slotKey: '8',
      name: 'Égide Radiante',
      shortName: 'Égide',
      description: 'Onda defensiva em área que repele inimigos ao redor e fortalece sua guarda.',
      resource: 'stamina',
      cost: 24,
      icon: 'aegis',
      colorClass: 'text-[#78dcff]',
      vfxKind: 'shockwave',
      behavior: 'aoe_wave',
    },
  ],

  nightblade: [
    {
      id: 'nb_dagger',
      slotIndex: 0,
      slotKey: '4',
      name: 'Adaga Sombria',
      shortName: 'Adaga',
      description: 'Arremessa uma lâmina etérea sombria com bônus crítico quando furtivo.',
      resource: 'mp',
      cost: 16,
      icon: 'shadow_dagger',
      colorClass: 'text-[#b784f5]',
      vfxKind: 'shadow_burst',
      behavior: 'projectile_shadow',
    },
    {
      id: 'nb_step',
      slotIndex: 1,
      slotKey: '6',
      name: 'Passo das Sombras',
      shortName: 'Passo',
      description: 'Avança nas sombras e aplica um corte traiçoeiro imediato.',
      resource: 'stamina',
      cost: 18,
      icon: 'shadow_step',
      colorClass: 'text-[#9d7ae8]',
      vfxKind: 'shadow_burst',
      behavior: 'shadow_step',
    },
    {
      id: 'nb_veil',
      slotIndex: 2,
      slotKey: '7',
      name: 'Véu da Noite',
      shortName: 'Véu',
      description: 'Ativa modo furtivo imediatamente e recupera parte da sua Vida.',
      resource: 'mp',
      cost: 20,
      icon: 'veil',
      colorClass: 'text-[#73b87e]',
      vfxKind: 'shadow_burst',
      behavior: 'sneak_heal',
    },
    {
      id: 'nb_umbral',
      slotIndex: 3,
      slotKey: '8',
      name: 'Explosão Umbral',
      shortName: 'Umbral',
      description: 'Libera lâminas de sombra em círculo ferindo todos os inimigos próximos.',
      resource: 'mp',
      cost: 24,
      icon: 'umbral_burst',
      colorClass: 'text-[#d07aff]',
      vfxKind: 'shadow_burst',
      behavior: 'aoe_shadow',
    },
  ],

  battlemage: [
    {
      id: 'bm_fire',
      slotIndex: 0,
      slotKey: '4',
      name: 'Chama Arcana',
      shortName: 'Chama',
      description: 'Lança um projétil flamejante de Destruição de alto impacto.',
      resource: 'mp',
      cost: 18,
      icon: 'fire',
      colorClass: 'text-[#f28b30]',
      vfxKind: 'fire_burst',
      behavior: 'projectile_fire',
    },
    {
      id: 'bm_frost',
      slotIndex: 1,
      slotKey: '6',
      name: 'Lança Gélida',
      shortName: 'Gelo',
      description: 'Dispara estilhaço glacial veloz que retarda o contra-ataque inimigo.',
      resource: 'mp',
      cost: 20,
      icon: 'frost',
      colorClass: 'text-[#78dcff]',
      vfxKind: 'frost_burst',
      behavior: 'projectile_frost',
    },
    {
      id: 'bm_runic',
      slotIndex: 2,
      slotKey: '7',
      name: 'Égide Rúnica',
      shortName: 'Runa',
      description: 'Canaliza runas de Wayrest para curar Vida e restaurar Vigor.',
      resource: 'mp',
      cost: 22,
      icon: 'arcane_shield',
      colorClass: 'text-[#f0cf6e]',
      vfxKind: 'holy',
      behavior: 'heal_mana',
    },
    {
      id: 'bm_storm',
      slotIndex: 3,
      slotKey: '8',
      name: 'Tempestade Arcana',
      shortName: 'Tormenta',
      description: 'Detona energia elemental em grande área ao redor do conjurador.',
      resource: 'mp',
      cost: 28,
      icon: 'storm',
      colorClass: 'text-[#ff9c42]',
      vfxKind: 'fire_burst',
      behavior: 'aoe_arcane',
    },
  ],

  pilgrim: [
    {
      id: 'pil_solar',
      slotIndex: 0,
      slotKey: '4',
      name: 'Dardo Solar',
      shortName: 'Solar',
      description: 'Projétil dourado de baixo custo e recarga veloz.',
      resource: 'mp',
      cost: 14,
      icon: 'solar_bolt',
      colorClass: 'text-[#f0cf6e]',
      vfxKind: 'holy',
      behavior: 'projectile_holy',
    },
    {
      id: 'pil_wind',
      slotIndex: 1,
      slotKey: '6',
      name: 'Vento da Estrada',
      shortName: 'Vento',
      description: 'Impulso ágil para avançar ou esquivar enquanto regenera Magicka.',
      resource: 'stamina',
      cost: 15,
      icon: 'wind_dash',
      colorClass: 'text-[#87c29b]',
      vfxKind: 'holy',
      behavior: 'wind_dash',
    },
    {
      id: 'pil_prayer',
      slotIndex: 2,
      slotKey: '7',
      name: 'Prece do Viajante',
      shortName: 'Prece',
      description: 'Restaura Vida, Vigor e reaviva a chama da sua tocha.',
      resource: 'mp',
      cost: 18,
      icon: 'traveler_prayer',
      colorClass: 'text-[#f0cf6e]',
      vfxKind: 'holy',
      behavior: 'traveler_heal',
    },
    {
      id: 'pil_fortune',
      slotIndex: 3,
      slotKey: '8',
      name: 'Selo da Fortuna',
      shortName: 'Fortuna',
      description: 'Onda radiante em área que repele inimigos e rende moedas extras nos acertos.',
      resource: 'mp',
      cost: 22,
      icon: 'fortune_seal',
      colorClass: 'text-[#e8b968]',
      vfxKind: 'shockwave',
      behavior: 'aoe_holy',
    },
  ],

  ranger: [
    {
      id: 'rng_pierce',
      slotIndex: 0,
      slotKey: '4',
      name: 'Flecha Perfurante',
      shortName: 'Perfurante',
      description: 'Dispara uma flecha de alta velocidade com dano aumentado de Arqueirismo.',
      resource: 'stamina',
      cost: 16,
      icon: 'pierce_arrow',
      colorClass: 'text-[#87c29b]',
      vfxKind: 'slash',
      behavior: 'projectile_arrow',
    },
    {
      id: 'rng_volley',
      slotIndex: 1,
      slotKey: '6',
      name: 'Rajada de Flechas',
      shortName: 'Rajada',
      description: 'Dispara três flechas em leque para cobrir corredores e grupos.',
      resource: 'stamina',
      cost: 24,
      icon: 'arrow_volley',
      colorClass: 'text-[#a8e079]',
      vfxKind: 'slash',
      behavior: 'arrow_fan',
    },
    {
      id: 'rng_herbs',
      slotIndex: 2,
      slotKey: '7',
      name: 'Ervas da Floresta',
      shortName: 'Ervas',
      description: 'Infusão natural que cura ferimentos e recupera fôlego nas trilhas.',
      resource: 'mp',
      cost: 16,
      icon: 'forest_herbs',
      colorClass: 'text-[#6ec27c]',
      vfxKind: 'holy',
      behavior: 'nature_heal',
    },
    {
      id: 'rng_trap',
      slotIndex: 3,
      slotKey: '8',
      name: 'Armadilha de Espinhos',
      shortName: 'Espinhos',
      description: 'Detona estrepes e espinhos ao redor, ferindo e empurrando perseguidores.',
      resource: 'stamina',
      cost: 22,
      icon: 'thorn_trap',
      colorClass: 'text-[#e8a33a]',
      vfxKind: 'shockwave',
      behavior: 'thorn_burst',
    },
  ],

  templar: [
    {
      id: 'tmp_lance',
      slotIndex: 0,
      slotKey: '4',
      name: 'Lança Solar',
      shortName: 'Lança',
      description: 'Disparo consagrado de luz que causa dano extra a mortos-vivos.',
      resource: 'mp',
      cost: 18,
      icon: 'solar_lance',
      colorClass: 'text-[#f0cf6e]',
      vfxKind: 'holy',
      behavior: 'projectile_holy',
    },
    {
      id: 'tmp_judgment',
      slotIndex: 1,
      slotKey: '6',
      name: 'Julgamento de Stendarr',
      shortName: 'Julgamento',
      description: 'Golpe vertical consagrado de alcance médio com onda de luz.',
      resource: 'stamina',
      cost: 22,
      icon: 'judgment',
      colorClass: 'text-[#e8b968]',
      vfxKind: 'heavy_slash',
      behavior: 'dash_strike',
    },
    {
      id: 'tmp_heal',
      slotIndex: 2,
      slotKey: '7',
      name: 'Cura Divina',
      shortName: 'Cura',
      description: 'Bênção poderosa de Restauração que recupera alta quantidade de Vida.',
      resource: 'mp',
      cost: 20,
      icon: 'divine_heal',
      colorClass: 'text-[#ffe082]',
      vfxKind: 'holy',
      behavior: 'heal_stamina',
    },
    {
      id: 'tmp_wrath',
      slotIndex: 3,
      slotKey: '8',
      name: 'Ira dos Divinos',
      shortName: 'Ira',
      description: 'Pulso sagrado em área que purifica inimigos ao redor e cura levemente.',
      resource: 'mp',
      cost: 28,
      icon: 'divine_wrath',
      colorClass: 'text-[#f0cf6e]',
      vfxKind: 'holy',
      behavior: 'aoe_holy',
    },
  ],

  barbarian: [
    {
      id: 'brb_cleave',
      slotIndex: 0,
      slotKey: '4',
      name: 'Fúria do Machado',
      shortName: 'Fúria',
      description: 'Corte brutal de Armas Pesadas que devasta inimigos à frente.',
      resource: 'stamina',
      cost: 20,
      icon: 'axe_cleave',
      colorClass: 'text-[#e06358]',
      vfxKind: 'heavy_slash',
      behavior: 'heavy_cleave',
    },
    {
      id: 'brb_throw',
      slotIndex: 1,
      slotKey: '6',
      name: 'Machadinha Nórdica',
      shortName: 'Arremesso',
      description: 'Lança um machado de arremesso veloz contra alvos distantes.',
      resource: 'stamina',
      cost: 18,
      icon: 'axe_throw',
      colorClass: 'text-[#e8a33a]',
      vfxKind: 'heavy_slash',
      behavior: 'projectile_axe',
    },
    {
      id: 'brb_cry',
      slotIndex: 2,
      slotKey: '7',
      name: 'Grito de Guerra',
      shortName: 'Grito',
      description: 'Rugido de Wrothgar que intimida inimigos próximos e recupera fôlego e Vida.',
      resource: 'stamina',
      cost: 18,
      icon: 'war_cry',
      colorClass: 'text-[#f28b30]',
      vfxKind: 'shockwave',
      behavior: 'war_cry',
    },
    {
      id: 'brb_seismic',
      slotIndex: 3,
      slotKey: '8',
      name: 'Onda Sísmica',
      shortName: 'Sísmica',
      description: 'Golpeia o solo com força titânica derrubando todos os inimigos ao redor.',
      resource: 'stamina',
      cost: 26,
      icon: 'seismic_slam',
      colorClass: 'text-[#e06358]',
      vfxKind: 'shockwave',
      behavior: 'seismic_slam',
    },
  ],
};

export function getClassSkills(classId: CharacterClassId): ClassSkillDef[] {
  return CLASS_SKILLS[classId] || CLASS_SKILLS.knight;
}
