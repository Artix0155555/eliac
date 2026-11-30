// =========================================================================
// Crônicas de Iliac - Bestiário de Criaturas e Inimigos
// Armazena informações detalhadas sobre os inimigos catalogados:
// lore, pontos fracos, resistências e tabelas de recompensa.
// =========================================================================

import type { EnemyArchetype, NpcSpriteKind, PaletteVariant } from './types';

export interface BestiaryEntry {
  archetype: EnemyArchetype | string;
  name: string;
  title: string;
  category: 'Mortos-Vivos' | 'Cultistas das Cinzas' | 'Mercenários & Bandidos' | 'Campeões das Trevas';
  spriteKind: NpcSpriteKind;
  palette: PaletteVariant;
  danger: 'Comum' | 'Perigoso' | 'Elite' | 'Chefe';
  lore: string;
  weaknesses: { element: string; desc: string }[];
  resistances: { element: string; desc: string }[];
  rewards: { item: string; desc: string }[];
  baseXp: number;
  baseGold: number;
}

export const BESTIARY_DATA: BestiaryEntry[] = [
  {
    archetype: 'skeleton_knight',
    name: 'Guardião Esqueleto',
    title: 'Sentinela das Criptas Ancestrais',
    category: 'Mortos-Vivos',
    spriteKind: 'warrior',
    palette: 'bone',
    danger: 'Comum',
    lore: 'Antigos guerreiros sepultados nos salões subterrâneos de Iliac, reanimados por profanação arcana. Seus ossos secos mantêm a postura marcial da vida terrena, empunhando espadas de ferro corroídas.',
    weaknesses: [
      { element: 'Sagrado', desc: '+50% dano contra ossadas ímpias' },
      { element: 'Esmagamento (Machados)', desc: 'Golpes pesados fraturam o escudo e estilhaçam a armadura' },
      { element: 'Fogo', desc: 'Queima o miasma que mantém os ossos articulados' },
    ],
    resistances: [
      { element: 'Perfuração (Flechas)', desc: 'Flechas passam facilmente entre as costelas sem causar dano pleno' },
      { element: 'Sangramento / Veneno', desc: 'Totalmente imune por não possuir carne nem sangue' },
    ],
    rewards: [
      { item: 'Moedas de Ouro', desc: 'Moedas antigas do Império' },
      { item: 'Minério de Ferro', desc: 'Resíduos de aço temperado' },
      { item: 'Essência da Morte', desc: 'Utilizada em encantamentos arcanos' },
    ],
    baseXp: 35,
    baseGold: 22,
  },
  {
    archetype: 'blood_guard',
    name: 'Salteador das Cinzas',
    title: 'Guerreiro Fanático do Culto Rubro',
    category: 'Mercenários & Bandidos',
    spriteKind: 'warrior',
    palette: 'crimson',
    danger: 'Perigoso',
    lore: 'Mercenários desalmados que juraram lealdade às ordens sombrias das montanhas. Usam mantos escarlates e atacam em investidas brutais com lâminas forjadas em sangue.',
    weaknesses: [
      { element: 'Ataque Furtivo', desc: 'Vulneráveis a golpes pelas costas com adagas e arco longo' },
      { element: 'Gelo', desc: 'Reduz a velocidade de ataque e diminui o vigor dos seus golpes' },
      { element: 'Contra-golpe de Escudo', desc: 'Aparar no momento exato desequilibra suas investidas' },
    ],
    resistances: [
      { element: 'Fogo', desc: 'Mantos tratados resistem a queimaduras leves' },
    ],
    rewards: [
      { item: 'Cota de Malha / Placas', desc: 'Peças de armadura com boa proteção' },
      { item: 'Poções de Vitalidade', desc: 'Frascos mantidos nos cintos para combate' },
      { item: 'Ouro dos Saques', desc: 'Gemas e moedas roubadas dos viajantes' },
    ],
    baseXp: 45,
    baseGold: 38,
  },
  {
    archetype: 'ash_warlock',
    name: 'Acólito das Cinzas',
    title: 'Feiticeiro das Artes Ocultas',
    category: 'Cultistas das Cinzas',
    spriteKind: 'townsfolk_elder',
    palette: 'violet',
    danger: 'Perigoso',
    lore: 'Eruditos renegados que abandonaram os templos para pactuar com espíritos necromânticos. Lançam orbes de fogo e projéteis sombrios à distância enquanto evitam o combate corpo a corpo.',
    weaknesses: [
      { element: 'Combate Próximo', desc: 'Defesa física baixíssima quando encurralados por lâminas' },
      { element: 'Sagrado', desc: 'Dispersa as correntes necromânticas de seus feitiços' },
      { element: 'Arco e Flecha', desc: 'Pode ser abatido à distância antes de conjurar orbes' },
    ],
    resistances: [
      { element: 'Dano Sombrio / Magicka', desc: 'Absorve parte do dano mágico elemental' },
    ],
    rewards: [
      { item: 'Elixires de Magicka', desc: 'Restauram grandes reservas de mana' },
      { item: 'Essência Arcana', desc: 'Essência pura para encantar cajados e diademas' },
      { item: 'Gemas Polidas', desc: 'Gemas de safira e ametista de alto valor' },
    ],
    baseXp: 55,
    baseGold: 45,
  },
  {
    archetype: 'crypt_champion',
    name: 'Lorde da Cripta',
    title: 'Comandante Sepulcral dos Abismos',
    category: 'Campeões das Trevas',
    spriteKind: 'warrior',
    palette: 'gold',
    danger: 'Chefe',
    lore: 'Antigo general senhor da guerra que dominava o reino antes da queda da dinastia. Desperto em sua câmara mortuária, sua presença gelada congela o ar e seu machado pode partir escudos em dois.',
    weaknesses: [
      { element: 'Luz Sagrada & Fogo Concentrado', desc: 'Causa dano massivo contínuo e quebra sua aura' },
      { element: 'Esquiva e Distância', desc: 'Seus golpes têm longo alcance porém recuperação lenta' },
    ],
    resistances: [
      { element: 'Dano Físico Leve', desc: 'Armadura pesada de placas anula golpes fracos' },
      { element: 'Veneno e Gelo', desc: 'Totalmente imune a congelamento e toxinas' },
    ],
    rewards: [
      { item: 'Lâminas Raras de Iliac', desc: 'Armas únicas de alto poder ofensivo' },
      { item: 'Elmo Real Dourado', desc: 'Peça de vestimenta nobre com alta defesa' },
      { item: 'Baú do Tesouro do Lorde', desc: 'Grandes sacos de moedas e joias lendárias' },
    ],
    baseXp: 180,
    baseGold: 160,
  },
];
