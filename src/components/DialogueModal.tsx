import { useState } from 'react';
import { X, Coins, ScrollText, ShieldAlert, Sparkles } from 'lucide-react';
import {
  attemptPersuasion,
  describeQuestProgress,
  getBuyPrice,
  getDispositionTier,
  getEffectiveDisposition,
  getSellPrice,
  SKILL_LABELS,
} from '../game/npcEngine';
import { addItemToInventory, FACTION_NAMES } from '../game/playerPresets';
import { soundFx } from '../game/sound';
import type { SpriteAtlas } from '../game/spriteSheet';
import type {
  ComplexNpc,
  GameItem,
  PersuasionTone,
  PlayerState,
  Quest,
  SpriteAnimName,
} from '../game/types';
import { SpritePreview } from './SpritePreview';

interface DialogueModalProps {
  atlas: SpriteAtlas | null;
  npc: ComplexNpc;
  player: PlayerState;
  quests: Quest[];
  onClose: () => void;
  onUpdatePlayer: (updater: (prev: PlayerState) => PlayerState) => void;
  onUpdateQuests: (updater: (prev: Quest[]) => Quest[]) => void;
  onRevealSecretOnMap: (x: number, y: number, label: string) => void;
  onOpenCraftStation?: (station: 'alchemy' | 'forge' | 'repair' | 'enchant') => void;
  onLog: (text: string, tone?: 'info' | 'dialogue' | 'quest' | 'loot' | 'danger') => void;
}

type DialogueTab = 'talk' | 'trade' | 'train';

const TEMPERAMENT_LABELS: Record<ComplexNpc['temperament'], string> = {
  nobre: 'Nobre / Formal',
  ladino: 'Ladino / Pragmático',
  erudito: 'Erudito / Analítico',
  fanatico: 'Zelote / Dogmático',
  mercenario: 'Mercenário / Realista',
};

export function DialogueModal({
  atlas,
  npc,
  player,
  quests,
  onClose,
  onUpdatePlayer,
  onUpdateQuests,
  onRevealSecretOnMap,
  onOpenCraftStation,
  onLog,
}: DialogueModalProps) {
  const [tab, setTab] = useState<DialogueTab>('talk');
  const [tone, setTone] = useState<PersuasionTone>('etiquette');
  const [npcSpeech, setNpcSpeech] = useState<string>(
    npc.memory.metCount === 0
      ? npc.greeting
      : npc.disposition < 30
        ? 'Você de novo? Fale o que quer e mantenha distância da minha bolsa.'
        : 'Bom vê-lo inteiro nestas pedras. Em que posso ajudar desta vez?'
  );
  const [npcAnim, setNpcAnim] = useState<SpriteAnimName>('TALK');
  const [statusNote, setStatusNote] = useState<string>(npc.memory.lastReaction);
  const [, forceTick] = useState(0);

  const effDisp = getEffectiveDisposition(npc, player);
  const tier = getDispositionTier(effDisp);
  const linkedQuest = quests.find((q) => q.id === npc.questId);

  const isQuestReadyToTurnIn = (() => {
    if (!linkedQuest || linkedQuest.status !== 'active') return false;
    if (linkedQuest.kind === 'relic') {
      return player.inventory.some((i) => i.questId === linkedQuest.id);
    }
    return linkedQuest.progress >= linkedQuest.goal;
  })();

  const handlePersuade = () => {
    soundFx.playUiClick();
    const res = attemptPersuasion(npc, player, tone);
    setNpcSpeech(res.npcReply);
    setNpcAnim(res.anim);
    setStatusNote(res.detailLog);
    npc.memory.lastReaction = res.detailLog;
    onLog(`${npc.name}: ${res.detailLog}`, res.becameHostile ? 'danger' : 'dialogue');

    // Skill progression on persuasion attempt
    onUpdatePlayer((p) => {
      const nextSkills = { ...p.skills };
      if (tone === 'etiquette' && res.success) {
        nextSkills.etiquette = Math.min(99, nextSkills.etiquette + 1);
      } else if (tone === 'streetwise' && res.success) {
        nextSkills.streetwise = Math.min(99, nextSkills.streetwise + 1);
      }
      return { ...p, skills: nextSkills };
    });

    if (res.becameHostile) {
      soundFx.playHurt();
      setTimeout(onClose, 900);
    }
    forceTick((n) => n + 1);
  };

  const handleBribe = () => {
    const cost = 25;
    if (player.gold < cost) {
      setStatusNote('Ouro insuficiente para oferecer suborno (25 moedas).');
      return;
    }
    soundFx.playPickup();
    npc.disposition = Math.min(100, npc.disposition + 12);
    npc.memory.bribed = true;
    onUpdatePlayer((p) => ({ ...p, gold: p.gold - cost }));
    setNpcAnim('CHEER');
    setNpcSpeech(
      npc.temperament === 'nobre'
        ? 'Hmm... aceitarei esta "contribuição" para a vigília. Prossiga.'
        : 'Agora sim estamos falando a mesma língua, camarada! O que deseja?'
    );
    setStatusNote('Presente de 25 moedas · Disposição +12');
    onLog(`Você ofereceu 25 moedas a ${npc.name}.`, 'dialogue');
    forceTick((n) => n + 1);
  };

  const handleAskRumor = () => {
    soundFx.playUiClick();
    if (effDisp < 28) {
      setNpcAnim('SHOUT');
      setNpcSpeech('Não compartilho informações com quem não confio.');
      return;
    }
    setNpcAnim('TALK');
    setNpcSpeech(npc.rumor);
  };

  const handleAskSecret = () => {
    soundFx.playUiClick();
    if (effDisp < 62) {
      setNpcAnim('IDLE');
      setNpcSpeech(
        `Segredos reais não são entregues a estranhos. Conquiste minha confiança primeiro (Disposição atual: ${effDisp}/62 necessária).`
      );
      setStatusNote(`Requer Disposição 62+ (atual ${effDisp})`);
      return;
    }
    setNpcAnim('TALK');
    setNpcSpeech(npc.secretHint);
    if (npc.secretTarget && !npc.memory.secretShared) {
      npc.memory.secretShared = true;
      onRevealSecretOnMap(
        npc.secretTarget.x,
        npc.secretTarget.y,
        npc.secretTarget.label
      );
      soundFx.playChime();
      setStatusNote('Localização marcada em seu Mapa do Mundo.');
      onLog(
        `${npc.name} revelou a localização: ${npc.secretTarget.label}.`,
        'quest'
      );
    }
    forceTick((n) => n + 1);
  };

  const handleQuestAction = () => {
    if (!linkedQuest) return;
    if (!npc.memory.questOffered) {
      soundFx.playChime();
      npc.memory.questOffered = true;
      setNpcAnim('TALK');
      setNpcSpeech(
        `${linkedQuest.description} Se cumprir o acordo, pagarei ${linkedQuest.rewardGold} moedas de ouro e minha facção lembrará de você.`
      );
      onLog(`Novo contrato aceito: ${linkedQuest.title}`, 'quest');
      forceTick((n) => n + 1);
      return;
    }

    if (isQuestReadyToTurnIn) {
      soundFx.playChime();
      setNpcAnim('CHEER');
      npc.disposition = Math.min(100, npc.disposition + 18);

      onUpdateQuests((qs) =>
        qs.map((q) =>
          q.id === linkedQuest.id ? { ...q, status: 'completed' } : q
        )
      );

      onUpdatePlayer((p) => {
        let nextInv = p.inventory.filter(
          (i) => i.questId !== linkedQuest.id
        );
        if (linkedQuest.rewardItem) {
          nextInv = addItemToInventory(nextInv, linkedQuest.rewardItem);
        }
        const nextRep = {
          ...p.factionRep,
          [npc.faction]: (p.factionRep[npc.faction] || 0) + 12,
        };
        let xp = p.xp + linkedQuest.rewardXp;
        let level = p.level;
        let xpNext = p.xpNext;
        let maxHp = p.maxHp;
        let maxMp = p.maxMp;
        while (xp >= xpNext) {
          xp -= xpNext;
          level += 1;
          xpNext = Math.round(xpNext * 1.35);
          maxHp += 15;
          maxMp += 10;
        }
        return {
          ...p,
          gold: p.gold + linkedQuest.rewardGold,
          xp,
          level,
          xpNext,
          maxHp,
          hp: Math.min(maxHp, p.hp + 15),
          maxMp,
          mp: Math.min(maxMp, p.mp + 10),
          factionRep: nextRep,
          inventory: nextInv,
        };
      });

      setNpcSpeech(
        `Trabalho impecável! Tome suas ${linkedQuest.rewardGold} moedas de ouro${linkedQuest.rewardItem ? ` e ${linkedQuest.rewardItem.name}` : ''}. A ${FACTION_NAMES[npc.faction]} honra seus aliados.`
      );
      setStatusNote(
        `Missão concluída · +${linkedQuest.rewardGold} ouro · +${linkedQuest.rewardXp} XP`
      );
      onLog(
        `Missão "${linkedQuest.title}" concluída! +${linkedQuest.rewardGold} ouro.`,
        'quest'
      );
      forceTick((n) => n + 1);
      return;
    }

    setNpcAnim('TALK');
    setNpcSpeech(
      `Ainda aguardando: ${describeQuestProgress(linkedQuest, player)}.`
    );
  };

  const handleBuyItem = (item: GameItem) => {
    const price = getBuyPrice(item.value, player, npc);
    if (player.gold < price) {
      setStatusNote('Ouro insuficiente para esta compra.');
      return;
    }
    soundFx.playPickup();
    const bought: GameItem = { ...item, qty: 1 };
    if (item.qty > 1) {
      item.qty -= 1;
    } else {
      npc.shopItems = npc.shopItems.filter((s) => s.id !== item.id);
    }
    onUpdatePlayer((p) => ({
      ...p,
      gold: p.gold - price,
      skills: {
        ...p.skills,
        mercantile: Math.min(99, p.skills.mercantile + (Math.random() < 0.35 ? 1 : 0)),
      },
      inventory: addItemToInventory(p.inventory, bought),
    }));
    setNpcAnim('CHEER');
    setNpcSpeech(`Negócio fechado! Cuide bem de ${item.name}.`);
    setStatusNote(`Comprou ${item.name} por ${price} moedas.`);
    onLog(`Comprou ${item.name} por ${price} moedas.`, 'loot');
    forceTick((n) => n + 1);
  };

  const handleSellItem = (item: GameItem) => {
    if (item.kind === 'relic') {
      setStatusNote('Relíquias de missão não podem ser vendidas.');
      return;
    }
    const price = getSellPrice(item.value, player, npc);
    soundFx.playPickup();
    onUpdatePlayer((p) => {
      const nextInv: GameItem[] = [];
      for (const invItem of p.inventory) {
        if (invItem.id === item.id) {
          if (invItem.qty > 1) {
            nextInv.push({ ...invItem, qty: invItem.qty - 1 });
          }
        } else {
          nextInv.push(invItem);
        }
      }
      return {
        ...p,
        gold: p.gold + price,
        inventory: nextInv,
      };
    });
    setNpcAnim('TALK');
    setStatusNote(`Vendeu ${item.name} por ${price} moedas.`);
    forceTick((n) => n + 1);
  };

  const handleTrain = () => {
    if (effDisp < 38) {
      setNpcAnim('SHOUT');
      setNpcSpeech('Não ensino técnicas a quem me trata com hostilidade.');
      return;
    }
    if (player.gold < npc.trainCost) {
      setStatusNote(`Treino custa ${npc.trainCost} moedas de ouro.`);
      return;
    }
    soundFx.playChime();
    const skillKey = npc.trainSkill;
    onUpdatePlayer((p) => ({
      ...p,
      gold: p.gold - npc.trainCost,
      skills: {
        ...p.skills,
        [skillKey]: Math.min(99, p.skills[skillKey] + 4),
      },
    }));
    npc.trainCost += 25;
    setNpcAnim('CHEER');
    setNpcSpeech(
      `Excelente postura! Seu domínio em ${SKILL_LABELS[skillKey]} evoluiu visivelmente.`
    );
    setStatusNote(`${SKILL_LABELS[skillKey]} +4`);
    onLog(`Treinou ${SKILL_LABELS[skillKey]} (+4) com ${npc.name}.`, 'quest');
    forceTick((n) => n + 1);
  };

  const handleTempleBlessing = () => {
    const cost = effDisp >= 75 ? 0 : 15;
    if (player.gold < cost) {
      setStatusNote(`A bênção do templo requer ${cost} moedas de doação.`);
      return;
    }
    soundFx.playChime();
    onUpdatePlayer((p) => ({
      ...p,
      gold: p.gold - cost,
      hp: p.maxHp,
      mp: p.maxMp,
      stamina: p.maxStamina,
      skills: {
        ...p.skills,
        restoration: Math.min(99, p.skills.restoration + 1),
      },
    }));
    setNpcAnim('CHEER');
    setNpcSpeech(
      'Que a luz dos Oito Divinos restaure seu corpo, mente e vigor. Siga em paz.'
    );
    setStatusNote(
      cost === 0
        ? 'Bênção gratuita! Vida, Magicka e Vigor restaurados (+1 Restauração).'
        : `Doação de ${cost} moedas · Vida, Magicka e Vigor restaurados (+1 Restauração).`
    );
    onLog(`${npc.name} concedeu a Bênção & Cura do Templo.`, 'quest');
    forceTick((n) => n + 1);
  };

  const handleProvoke = () => {
    soundFx.playSwing(true);
    npc.hostile = true;
    npc.disposition = 0;
    onUpdatePlayer((p) => ({
      ...p,
      factionRep: {
        ...p.factionRep,
        [npc.faction]: (p.factionRep[npc.faction] || 0) - 20,
      },
    }));
    onLog(`Você desafiou ${npc.name} para combate mortal!`, 'danger');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-40 bg-black/75 flex items-center justify-center p-4">
      <div className="rpg-panel rounded-md max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#34291f] bg-[#14100d]">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#f2e7d5]">
              {npc.name}
            </h2>
            <div className="text-xs text-[#a5967f] flex flex-wrap items-center gap-2">
              <span>{npc.title}</span>
              <span aria-hidden="true">·</span>
              <span>{FACTION_NAMES[npc.faction]}</span>
              <span aria-hidden="true">·</span>
              <span>{TEMPERAMENT_LABELS[npc.temperament]}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rpg-btn p-2 rounded-sm cursor-pointer"
            aria-label="Encerrar diálogo"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-y-auto">
          {/* Left Portrait + Disposition + Tone */}
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#2d231a] p-4 flex flex-col gap-4 bg-[#120f0c]">
            <div className="rpg-subpanel rounded-sm py-3 flex flex-col items-center">
              <SpritePreview
                atlas={atlas}
                anim={npcAnim}
                spriteKind={npc.spriteKind}
                palette={npc.palette}
                width={136}
                height={152}
              />
              <div className="mt-2 text-xs font-mono-tabular flex items-center gap-2">
                <span className="text-[#8f806b]">Disposição:</span>
                <span className={`font-semibold ${tier.colorClass}`}>
                  {tier.label} ({effDisp}/100)
                </span>
              </div>
              <div className="w-40 h-1.5 bg-[#1c1611] rounded-xs mt-1.5 overflow-hidden">
                <div
                  className="h-full bg-[#d4a359] transition-all duration-200"
                  style={{ width: `${effDisp}%` }}
                />
              </div>
            </div>

            {/* Daggerfall Persuasion Tone Selector */}
            <div className="flex flex-col gap-2">
              <div className="text-xs font-display text-[#b59767]">
                Abordagem de Persuasão
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setTone('etiquette')}
                  className={`py-1.5 px-2 text-xs rounded-sm border cursor-pointer ${
                    tone === 'etiquette'
                      ? 'bg-[#8c6228] border-[#c5954b] text-[#fbf5ea]'
                      : 'bg-[#1a1510] border-[#32271d] text-[#b4a58d]'
                  }`}
                >
                  Cortesia
                </button>
                <button
                  type="button"
                  onClick={() => setTone('streetwise')}
                  className={`py-1.5 px-2 text-xs rounded-sm border cursor-pointer ${
                    tone === 'streetwise'
                      ? 'bg-[#8c6228] border-[#c5954b] text-[#fbf5ea]'
                      : 'bg-[#1a1510] border-[#32271d] text-[#b4a58d]'
                  }`}
                >
                  Gíria
                </button>
                <button
                  type="button"
                  onClick={() => setTone('intimidate')}
                  className={`py-1.5 px-2 text-xs rounded-sm border cursor-pointer ${
                    tone === 'intimidate'
                      ? 'bg-[#7d2e27] border-[#c7564a] text-[#fbf5ea]'
                      : 'bg-[#1a1510] border-[#32271d] text-[#b4a58d]'
                  }`}
                >
                  Intimidar
                </button>
              </div>
              <div className="flex gap-2 mt-1">
                <button
                  type="button"
                  onClick={handlePersuade}
                  className="rpg-btn-primary flex-1 py-2 px-3 text-xs rounded-sm cursor-pointer"
                >
                  Persuadir
                </button>
                <button
                  type="button"
                  onClick={handleBribe}
                  className="rpg-btn py-2 px-3 text-xs rounded-sm flex items-center gap-1.5 cursor-pointer"
                  title="Oferecer 25 moedas"
                >
                  <Coins className="w-3.5 h-3.5 text-[#e8b968]" />
                  <span>25</span>
                </button>
              </div>
              <div className="text-[11px] text-[#8f806b] font-mono-tabular">
                Etiqueta {player.skills.etiquette} · Gíria {player.skills.streetwise} · Mercantil {player.skills.mercantile}
              </div>
            </div>

            <button
              type="button"
              onClick={handleProvoke}
              className="mt-auto rpg-btn py-2 px-3 text-xs rounded-sm text-[#e07b72] border-[#592b27] hover:border-[#a8433a] flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Desafiar para Combate</span>
            </button>
          </div>

          {/* Right Speech + Tabs */}
          <div className="md:col-span-8 p-5 flex flex-col gap-4">
            {/* Speech Box */}
            <div className="rpg-subpanel rounded-sm p-4 min-h-[104px] flex flex-col justify-between gap-2">
              <p className="text-sm md:text-base text-[#f2e7d5] leading-relaxed italic">
                “{npcSpeech}”
              </p>
              {statusNote && (
                <div className="text-xs font-mono-tabular text-[#d4a359] pt-2 border-t border-[#261d15]">
                  {statusNote}
                </div>
              )}
            </div>

            {/* Segmented Mode Tabs */}
            <div className="flex items-center justify-between border-b border-[#2e241b] pb-2">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setTab('talk')}
                  className={`px-3 py-1.5 text-xs rounded-sm whitespace-nowrap cursor-pointer ${
                    tab === 'talk'
                      ? 'bg-[#8c6228] text-[#fbf5ea]'
                      : 'bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]'
                  }`}
                >
                  Tópicos e Contrato
                </button>
                <button
                  type="button"
                  onClick={() => setTab('trade')}
                  className={`px-3 py-1.5 text-xs rounded-sm whitespace-nowrap cursor-pointer ${
                    tab === 'trade'
                      ? 'bg-[#8c6228] text-[#fbf5ea]'
                      : 'bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]'
                  }`}
                >
                  Comércio ({npc.shopItems.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab('train')}
                  className={`px-3 py-1.5 text-xs rounded-sm whitespace-nowrap cursor-pointer ${
                    tab === 'train'
                      ? 'bg-[#8c6228] text-[#fbf5ea]'
                      : 'bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]'
                  }`}
                >
                  Treinamento
                </button>
              </div>
              <div className="text-xs font-mono-tabular text-[#e8b968]">
                Seu Ouro: {player.gold}
              </div>
            </div>

            {/* Tab Content */}
            {tab === 'talk' && (
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleAskRumor}
                  className="rpg-btn text-left px-4 py-2.5 rounded-sm text-sm cursor-pointer"
                >
                  Perguntar sobre rumores e perigos deste andar
                </button>

                <button
                  type="button"
                  onClick={handleAskSecret}
                  className="rpg-btn text-left px-4 py-2.5 rounded-sm text-sm flex items-center justify-between cursor-pointer"
                >
                  <span>Pedir segredos e passagens ocultas</span>
                  <span className="text-xs font-mono-tabular text-[#b59767]">
                    {npc.memory.secretShared ? 'Revelado' : 'Req. Disp. 62+'}
                  </span>
                </button>

                {npc.isPriest && (
                  <button
                    type="button"
                    onClick={handleTempleBlessing}
                    className="rpg-btn text-left px-4 py-2.5 rounded-sm text-sm flex items-center justify-between border-[#4f7a5a] hover:border-[#73b87e] cursor-pointer"
                  >
                    <span className="text-[#9de0a8]">Bênção &amp; Cura do Templo</span>
                    <span className="text-xs font-mono-tabular text-[#e8b968]">
                      {effDisp >= 75 ? 'Grátis' : '15 moedas'}
                    </span>
                  </button>
                )}

                {(npc.isBlacksmith || npc.name.toLowerCase().includes('ferreiro')) && onOpenCraftStation && (
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playUiClick();
                      onOpenCraftStation('repair');
                    }}
                    className="rpg-btn text-left px-4 py-2.5 rounded-sm text-sm flex items-center justify-between border-[#8c6228] hover:border-[#d4a359] cursor-pointer"
                  >
                    <span className="text-[#f0cf6e]">Ferraria: Reparar &amp; Temperar Equipamentos</span>
                    <span className="text-xs font-mono-tabular text-[#b59767]">Ouro / Kits</span>
                  </button>
                )}

                {(npc.isEnchanter || npc.name.toLowerCase().includes('encantador')) && onOpenCraftStation && (
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playUiClick();
                      onOpenCraftStation('enchant');
                    }}
                    className="rpg-btn text-left px-4 py-2.5 rounded-sm text-sm flex items-center justify-between border-[#3b5e8c] hover:border-[#73a8e8] cursor-pointer"
                  >
                    <span className="text-[#9cc2e3]">Altar Arcano: Encantar Artefatos</span>
                    <span className="text-xs font-mono-tabular text-[#8ab5d9]">Essências</span>
                  </button>
                )}

                {linkedQuest && linkedQuest.status !== 'completed' && (
                  <button
                    type="button"
                    onClick={handleQuestAction}
                    className={`text-left px-4 py-3 rounded-sm border cursor-pointer transition-colors ${
                      isQuestReadyToTurnIn
                        ? 'bg-[#2b2213] border-[#d4a359] text-[#fbf5ea]'
                        : 'bg-[#1a1510] border-[#3d3024] hover:border-[#8f6b39]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold flex items-center gap-2">
                        <ScrollText className="w-4 h-4 text-[#d4a359]" />
                        {!npc.memory.questOffered
                          ? `Contrato: ${linkedQuest.title}`
                          : isQuestReadyToTurnIn
                            ? `Entregar Contrato: ${linkedQuest.title}`
                            : `Progresso: ${linkedQuest.title}`}
                      </span>
                      <span className="text-xs font-mono-tabular text-[#e8b968]">
                        +{linkedQuest.rewardGold} ouro
                      </span>
                    </div>
                    <p className="text-xs text-[#a89a84] mt-1">
                      {!npc.memory.questOffered
                        ? linkedQuest.description
                        : describeQuestProgress(linkedQuest, player)}
                    </p>
                  </button>
                )}

                {(!linkedQuest || linkedQuest.status === 'completed') && (
                  <div className="text-xs text-[#8f806b] px-2 py-2">
                    Nenhum contrato pendente com {npc.name}.
                  </div>
                )}
              </div>
            )}

            {tab === 'trade' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs font-display text-[#b59767] mb-2">
                    Mercadorias à Venda
                  </div>
                  <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto pr-1">
                    {npc.shopItems.length === 0 && (
                      <div className="text-xs text-[#8f806b]">Estoque esgotado.</div>
                    )}
                    {npc.shopItems.map((item) => {
                      const price = getBuyPrice(item.value, player, npc);
                      return (
                        <div
                          key={item.id}
                          className="rpg-subpanel p-2.5 rounded-sm flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-[#f2e7d5] truncate">
                              {item.name} {item.qty > 1 ? `(x${item.qty})` : ''}
                            </div>
                            <div className="text-[11px] text-[#8f806b] truncate">
                              {item.description}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleBuyItem(item)}
                            disabled={player.gold < price}
                            className="rpg-btn px-2.5 py-1 text-xs font-mono-tabular shrink-0 cursor-pointer disabled:opacity-40"
                          >
                            {price}o
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-display text-[#b59767] mb-2">
                    Vender da Mochila
                  </div>
                  <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto pr-1">
                    {player.inventory.length === 0 && (
                      <div className="text-xs text-[#8f806b]">Mochila vazia.</div>
                    )}
                    {player.inventory.map((item) => {
                      const sellPrice = getSellPrice(item.value, player, npc);
                      return (
                        <div
                          key={item.id}
                          className="rpg-subpanel p-2.5 rounded-sm flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-[#e6dccb] truncate">
                              {item.name} {item.qty > 1 ? `(x${item.qty})` : ''}
                            </div>
                            <div className="text-[11px] text-[#8f806b]">
                              Poder {item.power}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSellItem(item)}
                            disabled={item.kind === 'relic'}
                            className="rpg-btn px-2.5 py-1 text-xs font-mono-tabular shrink-0 cursor-pointer disabled:opacity-40"
                          >
                            +{sellPrice}o
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {tab === 'train' && (
              <div className="rpg-subpanel p-4 rounded-sm flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-display text-sm text-[#f2e7d5]">
                      Treinar {SKILL_LABELS[npc.trainSkill]}
                    </div>
                    <p className="text-xs text-[#a5967f] mt-1">
                      {npc.name} pode instruí-lo pessoalmente (+4 pontos permanentes).
                    </p>
                  </div>
                  <Sparkles className="w-5 h-5 text-[#d4a359] shrink-0" />
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#281f17]">
                  <span className="text-xs font-mono-tabular text-[#b59767]">
                    Atual: {player.skills[npc.trainSkill]} · Custo: {npc.trainCost} moedas
                  </span>
                  <button
                    type="button"
                    onClick={handleTrain}
                    disabled={player.gold < npc.trainCost}
                    className="rpg-btn-primary px-4 py-2 text-xs rounded-sm cursor-pointer disabled:opacity-40"
                  >
                    Treinar Agora
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
