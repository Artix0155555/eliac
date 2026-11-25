import { FACTION_NAMES } from './playerPresets';
import type {
  ComplexNpc,
  PersuasionTone,
  PlayerSkills,
  PlayerState,
  Quest,
} from './types';

export const SKILL_LABELS: Record<keyof PlayerSkills, string> = {
  longBlade: 'Lâmina Longa',
  heavyArms: 'Machados e Clavas',
  archery: 'Arqueirismo',
  blocking: 'Bloqueio',
  destruction: 'Destruição',
  restoration: 'Restauração',
  stealth: 'Furtividade',
  acrobatics: 'Acrobacia',
  etiquette: 'Etiqueta',
  streetwise: 'Gíria das Ruas',
  mercantile: 'Mercantil',
  lockpicking: 'Arrombamento',
};

export function getDispositionTier(disp: number): {
  label: string;
  colorClass: string;
} {
  if (disp < 20) return { label: 'Hostil', colorClass: 'text-[#d9534f]' };
  if (disp < 42) return { label: 'Desconfiado', colorClass: 'text-[#d98c4a]' };
  if (disp < 62) return { label: 'Neutro', colorClass: 'text-[#c9bfa8]' };
  if (disp < 82) return { label: 'Cordial', colorClass: 'text-[#73b87e]' };
  return { label: 'Aliado Devoto', colorClass: 'text-[#e8b968]' };
}

export function getEffectiveDisposition(
  npc: ComplexNpc,
  player: PlayerState
): number {
  const factionBonus = Math.round((player.factionRep[npc.faction] || 0) * 0.5);
  const charismaBonus = Math.round((player.attributes.personality - 45) * 0.25);
  return Math.max(
    0,
    Math.min(100, npc.disposition + factionBonus + charismaBonus)
  );
}

export interface PersuasionOutcome {
  success: boolean;
  delta: number;
  npcReply: string;
  anim: 'TALK' | 'CHEER' | 'SHOUT' | 'PAIN';
  detailLog: string;
  becameHostile: boolean;
}

export function attemptPersuasion(
  npc: ComplexNpc,
  player: PlayerState,
  tone: PersuasionTone
): PersuasionOutcome {
  if (npc.memory.persuadedCooldown > 0) {
    return {
      success: false,
      delta: -2,
      npcReply:
        'Já ouvi suas palavras agora há pouco. Não force a minha paciência repetindo o mesmo discurso.',
      anim: 'SHOUT',
      detailLog: 'NPC impaciente com tentativas repetidas.',
      becameHostile: false,
    };
  }

  let skillVal = player.skills.etiquette;
  let attrVal = player.attributes.personality;
  let toneMatch = 0;

  if (tone === 'etiquette') {
    skillVal = player.skills.etiquette;
    attrVal = player.attributes.personality;
    if (npc.temperament === 'nobre' || npc.temperament === 'erudito') toneMatch = 18;
    if (npc.temperament === 'ladino') toneMatch = -16;
  } else if (tone === 'streetwise') {
    skillVal = player.skills.streetwise;
    attrVal = player.attributes.personality;
    if (npc.temperament === 'ladino' || npc.temperament === 'mercenario') toneMatch = 18;
    if (npc.temperament === 'nobre') toneMatch = -15;
  } else {
    skillVal = player.skills.longBlade;
    attrVal = Math.round((player.attributes.strength + player.attributes.willpower) * 0.5);
    if (npc.temperament === 'mercenario') toneMatch = 6;
    if (npc.temperament === 'nobre' || npc.temperament === 'fanatico') toneMatch = -12;
  }

  const roll = Math.floor(Math.random() * 100) + 1;
  const threshold = Math.max(
    15,
    Math.min(92, Math.round(skillVal * 0.65 + attrVal * 0.35 + toneMatch))
  );
  const success = roll <= threshold;

  npc.memory.persuadedCooldown = 2;

  if (success) {
    const delta = tone === 'intimidate' ? 11 : 14;
    npc.disposition = Math.min(100, npc.disposition + delta);
    if (tone === 'intimidate') npc.memory.intimidated = true;

    const replies: Record<PersuasionTone, string> = {
      etiquette:
        'Suas maneiras demonstram educação rara nestas profundezas. Aceite meu respeito — o que deseja saber?',
      streetwise:
        'Hah! Você fala a língua de quem realmente conhece os becos da Baía. Gostei do seu estilo.',
      intimidate:
        'Certo, certo! Guarde essa lâmina. Não há motivo para derramarmos sangue à toa.',
    };

    return {
      success: true,
      delta,
      npcReply: replies[tone],
      anim: tone === 'intimidate' ? 'PAIN' : 'CHEER',
      detailLog: `Sucesso (${roll} ≤ ${threshold}) · Disposição +${delta}`,
      becameHostile: false,
    };
  }

  const penalty = tone === 'intimidate' ? -18 : -10;
  npc.disposition = Math.max(0, npc.disposition + penalty);
  npc.memory.insulted = true;

  const failReplies: Record<PersuasionTone, string> = {
    etiquette:
      'Cortesia vazia e pomposa... poupe-me dessa encenação aristocrática.',
    streetwise:
      'Que insolência é essa? Modere essa língua vulgar ao dirigir-se a mim!',
    intimidate:
      'Acha que pode me ameaçar no meu próprio território? Teste minha lâmina se tiver coragem!',
  };

  const becameHostile = npc.disposition <= 12;
  if (becameHostile) {
    npc.hostile = true;
  }

  return {
    success: false,
    delta: penalty,
    npcReply: failReplies[tone],
    anim: 'SHOUT',
    detailLog: `Falha (${roll} > ${threshold}) · Disposição ${penalty}`,
    becameHostile,
  };
}

export function getBuyPrice(
  baseValue: number,
  player: PlayerState,
  npc: ComplexNpc
): number {
  const effDisp = getEffectiveDisposition(npc, player);
  const mercDiscount = player.skills.mercantile * 0.004;
  const dispMod = (50 - effDisp) * 0.005;
  const mult = Math.max(0.55, Math.min(1.5, 1.15 - mercDiscount + dispMod));
  return Math.max(5, Math.round(baseValue * mult));
}

export function getSellPrice(
  baseValue: number,
  player: PlayerState,
  npc: ComplexNpc
): number {
  const effDisp = getEffectiveDisposition(npc, player);
  const mercBonus = player.skills.mercantile * 0.004;
  const dispBonus = (effDisp - 50) * 0.003;
  const mult = Math.max(0.25, Math.min(0.85, 0.45 + mercBonus + dispBonus));
  return Math.max(2, Math.round(baseValue * mult));
}

export function describeQuestProgress(
  quest: Quest,
  player: PlayerState
): string {
  if (quest.status === 'completed') return 'Concluída';
  if (quest.kind === 'relic') {
    const hasRelic = player.inventory.some((i) => i.questId === quest.id);
    return hasRelic
      ? 'Relíquia em sua mochila — entregue ao contratante'
      : `Procure ${quest.targetName} nos baús do Nível ${quest.floorDepth}`;
  }
  if (quest.kind === 'bounty') {
    return quest.progress >= quest.goal
      ? `${quest.targetName} derrotado — retorne para receber`
      : `Derrote ${quest.targetName} no Nível ${quest.floorDepth}`;
  }
  if (quest.kind === 'shrine') {
    return quest.progress >= quest.goal
      ? `${quest.targetName} purificado — retorne ao contratante`
      : `Purifique ${quest.targetName} no Nível ${quest.floorDepth}`;
  }
  return `${quest.progress}/${quest.goal}`;
}

export function getFactionSummary(faction: Quest['faction'], rep: number): string {
  const name = FACTION_NAMES[faction];
  if (rep >= 20) return `${name} (Honrado: +${rep})`;
  if (rep >= 5) return `${name} (Favorável: +${rep})`;
  if (rep <= -10) return `${name} (Inimigo: ${rep})`;
  return `${name} (Neutro: ${rep})`;
}
