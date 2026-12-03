import { useState } from 'react';
import { BookOpen, ScrollText, ShieldAlert, User, X } from 'lucide-react';
import { BESTIARY_DATA } from '../game/bestiary';
import { getClassSkills } from '../game/classSkills';
import { describeQuestProgress, getFactionSummary, SKILL_LABELS } from '../game/npcEngine';
import { buildPlayerSpriteConfig, type PlayerViewDir } from '../game/playerSprite';
import type { SpriteAtlas } from '../game/spriteSheet';
import type { EnemyArchetype, FactionId, PlayerSkills, PlayerState, Quest } from '../game/types';
import { SkillIcon } from './SkillIcon';
import { SpritePreview } from './SpritePreview';
import { FacePortrait } from './FacePortrait';

interface CharacterSheetModalProps {
  atlas: SpriteAtlas | null;
  player: PlayerState;
  quests: Quest[];
  initialTab?: 'stats' | 'quests' | 'bestiary';
  onUnequipSlot: (slot: 'helmet' | 'amulet') => void;
  onToggleWeaponDrawn: () => void;
  onClose: () => void;
}

export function CharacterSheetModal({
  atlas,
  player,
  quests,
  initialTab = 'stats',
  onUnequipSlot,
  onToggleWeaponDrawn,
  onClose,
}: CharacterSheetModalProps) {
  const [tab, setTab] = useState<'stats' | 'quests' | 'bestiary'>(initialTab);
  const [selectedBestiaryIndex, setSelectedBestiaryIndex] = useState<number>(0);
  const [previewView, setPreviewView] = useState<PlayerViewDir>('front');
  const playerLook = buildPlayerSpriteConfig(player);
  const classSkills = getClassSkills(player.classId);

  const totalSlain = Object.values(player.defeatedEnemies || {}).reduce((acc, n) => acc + n, 0);

  return (
    <div className="fixed inset-0 z-40 bg-black/75 flex items-center justify-center p-4">
      <div className="rpg-panel rounded-md max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#34291f] bg-[#14100d]">
          <div className="flex items-center gap-3">
            {tab === 'quests' ? (
              <ScrollText className="w-5 h-5 text-[#e8b968]" />
            ) : tab === 'bestiary' ? (
              <BookOpen className="w-5 h-5 text-[#c43e33]" />
            ) : (
              <User className="w-5 h-5 text-[#d4a359]" />
            )}
            <h2 className="font-display text-lg font-semibold text-[#f2e7d5]">
              {tab === 'quests'
                ? `Diário de Missões · ${player.name}`
                : tab === 'bestiary'
                  ? `Bestiário de Iliac · Criaturas & Pontos Fracos`
                  : `${player.name} · ${player.className} (Nível ${player.level})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rpg-btn p-2 rounded-sm cursor-pointer"
            aria-label="Fechar janela"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs (Ficha, Missões, Bestiário) */}
        <div className="flex items-center justify-between px-5 py-2.5 border-b border-[#2b2219] bg-[#120f0c]">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab('stats')}
              className={`px-3 py-1.5 text-xs rounded-sm cursor-pointer ${
                tab === 'stats'
                  ? 'bg-[#8c6228] text-[#fbf5ea]'
                  : 'bg-[#1a1510] text-[#b4a58d]'
              }`}
            >
              Atributos e Perícias
            </button>
            <button
              type="button"
              onClick={() => setTab('quests')}
              className={`px-3 py-1.5 text-xs rounded-sm cursor-pointer ${
                tab === 'quests'
                  ? 'bg-[#8c6228] text-[#fbf5ea]'
                  : 'bg-[#1a1510] text-[#b4a58d]'
              }`}
            >
              Diário de Missões ({quests.filter((q) => q.status === 'active').length})
            </button>
            <button
              type="button"
              onClick={() => setTab('bestiary')}
              className={`px-3 py-1.5 text-xs rounded-sm cursor-pointer ${
                tab === 'bestiary'
                  ? 'bg-[#8c6228] text-[#fbf5ea]'
                  : 'bg-[#1a1510] text-[#b4a58d]'
              }`}
            >
              Bestiário ({totalSlain} abatidos)
            </button>
          </div>
          <div className="text-xs font-mono-tabular text-[#e8b968]">
            XP {player.xp}/{player.xpNext} · {player.gold} moedas
          </div>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1">
          {tab === 'stats' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-4 rpg-subpanel rounded-sm p-4 flex flex-col items-center gap-2.5">
                <div className="flex items-center gap-3 w-full justify-center pb-2 border-b border-[#2d2218]">
                  <FacePortrait
                    classId={player.classId}
                    appearance={player.appearance}
                    size={48}
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-semibold text-[#f2e7d5] truncate">
                      {player.name}
                    </h3>
                    <p className="text-[11px] text-[#b59767] truncate">
                      {player.className} · Nv {player.level}
                    </p>
                  </div>
                </div>

                <SpritePreview
                  atlas={atlas}
                  anim={player.anim}
                  playerLook={playerLook}
                  view={previewView}
                  width={132}
                  height={146}
                />
                <div className="flex items-center gap-1.5">
                  {(['front', 'back', 'side'] as PlayerViewDir[]).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setPreviewView(v)}
                      className={`px-2 py-0.5 text-[11px] rounded-sm border cursor-pointer ${
                        previewView === v
                          ? 'bg-[#8c6228] border-[#c5954b] text-[#fbf5ea]'
                          : 'bg-[#17130f] border-[#32281e] text-[#b4a58d]'
                      }`}
                    >
                      {v === 'front' ? 'Frente' : v === 'back' ? 'Costas' : 'Lado'}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={onToggleWeaponDrawn}
                  className="rpg-btn w-full py-1.5 px-3 text-xs rounded-sm cursor-pointer"
                >
                  {player.weaponDrawn ? 'Guardar Arma [X]' : 'Sacar Arma [X]'}
                </button>
                <div className="w-full text-xs space-y-2 border-t border-[#292017] pt-3">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#8f806b]">Arma:</span>
                    <span className="text-[#e8b968] text-right">{player.equippedWeapon.name}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#8f806b]">Armadura:</span>
                    <span className="text-right">{player.equippedArmor.name}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#8f806b]">Capacete:</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-right truncate max-w-[115px]">
                        {player.equippedHelmet?.name || 'Sem Capacete'}
                      </span>
                      {player.equippedHelmet && (
                        <button
                          type="button"
                          onClick={() => onUnequipSlot('helmet')}
                          className="rpg-btn px-1.5 py-0.5 text-[10px] rounded-sm text-[#e07b72] cursor-pointer"
                        >
                          Remover
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#8f806b]">Amuleto:</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-right truncate max-w-[115px]">
                        {player.equippedAmulet?.name || 'Nenhum'}
                      </span>
                      {player.equippedAmulet && (
                        <button
                          type="button"
                          onClick={() => onUnequipSlot('amulet')}
                          className="rpg-btn px-1.5 py-0.5 text-[10px] rounded-sm text-[#e07b72] cursor-pointer"
                        >
                          Remover
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-8 flex flex-col gap-4">
                <div>
                  <h3 className="font-display text-xs text-[#b59767] mb-2">
                    Habilidades Exclusivas da Classe ({player.className})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {classSkills.map((sk) => (
                      <div
                        key={sk.id}
                        className="rpg-subpanel p-2.5 rounded-sm flex items-start gap-2.5"
                      >
                        <div className="w-8 h-8 rounded-sm bg-[#16120e] border border-[#3c3024] flex items-center justify-center shrink-0">
                          <SkillIcon icon={sk.icon} className={`w-4 h-4 ${sk.colorClass}`} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#f2e7d5] truncate">
                              [{sk.slotKey}] {sk.name}
                            </span>
                            <span
                              className={`text-[10px] font-mono-tabular shrink-0 ${
                                sk.resource === 'mp' ? 'text-[#8ab5d9]' : 'text-[#87c29b]'
                              }`}
                            >
                              {sk.cost} {sk.resource === 'mp' ? 'MP' : 'Vig'}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#a5967f] mt-0.5 leading-snug">
                            {sk.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xs text-[#b59767] mb-2">
                    Atributos Principais
                  </h3>
                  <div className="grid grid-cols-4 gap-2 text-xs font-mono-tabular">
                    {[
                      ['FOR', player.attributes.strength],
                      ['INT', player.attributes.intelligence],
                      ['VON', player.attributes.willpower],
                      ['AGI', player.attributes.agility],
                      ['RES', player.attributes.endurance],
                      ['PER', player.attributes.personality],
                      ['VEL', player.attributes.speed],
                      ['SOR', player.attributes.luck],
                    ].map(([lbl, val]) => (
                      <div key={String(lbl)} className="rpg-subpanel p-2 rounded-sm flex justify-between">
                        <span className="text-[#8f806b]">{lbl}</span>
                        <span className="text-[#f2e7d5] font-semibold">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xs text-[#b59767] mb-2">
                    Perícias de Combate, Magia e Diplomacia
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs font-mono-tabular">
                    {(Object.keys(player.skills) as (keyof PlayerSkills)[]).map((k) => (
                      <div key={k} className="rpg-subpanel p-2 rounded-sm flex justify-between gap-2">
                        <span className="text-[#c7baa4] truncate">{SKILL_LABELS[k]}</span>
                        <span className="text-[#e8b968] font-semibold">{player.skills[k]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xs text-[#b59767] mb-2">
                    Reputação com Facções
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {(Object.keys(player.factionRep) as FactionId[]).map((f) => (
                      <div key={f} className="rpg-subpanel p-2 rounded-sm text-[#d6cab6]">
                        {getFactionSummary(f, player.factionRep[f])}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'quests' && (
            <div className="flex flex-col gap-3">
              {quests.length === 0 && (
                <div className="text-sm text-[#8f806b]">
                  Nenhuma missão registrada ainda. Converse com NPCs nas cidades ou masmorras para obter contratos.
                </div>
              )}
              {quests.map((q) => (
                <div
                  key={q.id}
                  className="rpg-subpanel p-4 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-display text-sm font-semibold text-[#f2e7d5]">
                      {q.title}
                    </div>
                    <p className="text-xs text-[#a5967f] mt-1">{q.description}</p>
                    <div className="text-xs font-mono-tabular text-[#d4a359] mt-1.5">
                      {describeQuestProgress(q, player)}
                    </div>
                  </div>
                  <div className="text-xs font-mono-tabular text-right shrink-0">
                    <div
                      className={
                        q.status === 'completed'
                          ? 'text-[#73b87e]'
                          : 'text-[#e8b968]'
                      }
                    >
                      {q.status === 'completed' ? 'Concluída' : 'Em Andamento'}
                    </div>
                    <div className="text-[#8f806b] mt-1">
                      +{q.rewardGold}o · +{q.rewardXp} XP
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'bestiary' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Enemy Selector List */}
              <div className="md:col-span-5 flex flex-col gap-2">
                <div className="text-xs font-mono-tabular text-[#a5967f] uppercase tracking-wider mb-1">
                  Catálogo de Ameaças ({BESTIARY_DATA.length})
                </div>
                {BESTIARY_DATA.map((entry, idx) => {
                  const kills = player.defeatedEnemies?.[entry.archetype] || 0;
                  const isSelected = selectedBestiaryIndex === idx;
                  return (
                    <button
                      key={entry.archetype}
                      type="button"
                      onClick={() => setSelectedBestiaryIndex(idx)}
                      className={`p-3 rounded-sm border text-left transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-[#2a1c12] border-[#d4a359] shadow-[0_0_12px_rgba(212,163,89,0.18)]'
                          : kills > 0
                            ? 'bg-[#15110e] border-[#3a2c20] hover:border-[#6a533f]'
                            : 'bg-[#100c0a] border-[#221a14] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            entry.danger === 'Chefe'
                              ? 'bg-[#c43e33]'
                              : entry.danger === 'Perigoso'
                                ? 'bg-[#d4a359]'
                                : 'bg-[#5c8a6f]'
                          }`}
                        />
                        <div>
                          <div className="font-display text-xs font-semibold text-[#f2e7d5]">
                            {entry.name}
                          </div>
                          <div className="text-[10px] text-[#8f806b]">{entry.category}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div
                          className={`text-xs font-mono-tabular font-bold ${
                            kills > 0 ? 'text-[#73b87e]' : 'text-[#6d5b4a]'
                          }`}
                        >
                          {kills > 0 ? `${kills} abatidos` : 'Não avistado'}
                        </div>
                        <div className="text-[9px] text-[#9c8b74]">{entry.danger}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Enemy Details Pane */}
              {(() => {
                const current = BESTIARY_DATA[selectedBestiaryIndex] || BESTIARY_DATA[0];
                const kills = player.defeatedEnemies?.[current.archetype] || 0;
                return (
                  <div className="md:col-span-7 rpg-subpanel p-5 rounded-sm flex flex-col gap-4">
                    <div className="border-b border-[#36291e] pb-3 flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="bg-[#0e0b08] border border-[#3d2e20] rounded-xs p-1 shrink-0">
                          <SpritePreview
                            atlas={atlas}
                            anim="IDLE"
                            enemyArchetype={current.archetype as EnemyArchetype}
                            spriteKind={current.spriteKind}
                            palette={current.palette}
                            width={68}
                            height={78}
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-display text-base font-bold text-[#f2e7d5]">
                              {current.name}
                            </h3>
                            <span
                              className={`text-[10px] font-mono-tabular px-1.5 py-0.5 rounded-xs border font-semibold ${
                                current.danger === 'Chefe'
                                  ? 'border-[#b9382c] bg-[#2a100d] text-[#ff7b6b]'
                                  : current.danger === 'Perigoso'
                                    ? 'border-[#b58133] bg-[#251808] text-[#f0cf78]'
                                    : 'border-[#456b50] bg-[#0c1c11] text-[#9de0a8]'
                              }`}
                            >
                              {current.danger}
                            </span>
                          </div>
                          <div className="text-xs text-[#a5967f] italic mt-0.5">{current.title}</div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-mono-tabular font-bold text-[#e8b968]">
                          {kills} derrotados
                        </span>
                        <div className="text-[10px] text-[#7d6c59]">
                          XP base: +{current.baseXp} · Ouro: ~{current.baseGold}
                        </div>
                      </div>
                    </div>

                    {/* Lore description */}
                    <div className="bg-[#120e0b] border border-[#2b2118] p-3 rounded-xs text-xs text-[#dcd2be] leading-relaxed">
                      {current.lore}
                    </div>

                    {/* Weaknesses */}
                    <div>
                      <div className="text-xs font-display font-semibold text-[#e8b968] flex items-center gap-1.5 mb-2">
                        <span className="text-[#e25345]">⚔</span> Pontos Fracos &amp; Vulnerabilidades
                      </div>
                      <div className="space-y-1.5">
                        {current.weaknesses.map((w, i) => (
                          <div
                            key={i}
                            className="bg-[#1c120e] border border-[#4a261a] p-2 rounded-xs flex items-baseline justify-between gap-2 text-xs"
                          >
                            <span className="font-semibold text-[#f58476]">{w.element}</span>
                            <span className="text-[#c7baa4] text-[11px] text-right">{w.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Resistances */}
                    <div>
                      <div className="text-xs font-display font-semibold text-[#9fb8cf] flex items-center gap-1.5 mb-2">
                        <span>🛡</span> Resistências &amp; Imunidades
                      </div>
                      <div className="space-y-1.5">
                        {current.resistances.map((r, i) => (
                          <div
                            key={i}
                            className="bg-[#0f151c] border border-[#233547] p-2 rounded-xs flex items-baseline justify-between gap-2 text-xs"
                          >
                            <span className="font-semibold text-[#78aed9]">{r.element}</span>
                            <span className="text-[#a5b9cb] text-[11px] text-right">{r.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Rewards / Loot Table */}
                    <div>
                      <div className="text-xs font-display font-semibold text-[#d4a359] flex items-center gap-1.5 mb-2">
                        <span>💰</span> Recompensas &amp; Despojos Típicos
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {current.rewards.map((rw, i) => (
                          <div
                            key={i}
                            className="bg-[#14100c] border border-[#33261a] p-2 rounded-xs text-xs"
                          >
                            <div className="font-semibold text-[#f2e7d5]">{rw.item}</div>
                            <div className="text-[10px] text-[#8f806b] mt-0.5">{rw.desc}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
