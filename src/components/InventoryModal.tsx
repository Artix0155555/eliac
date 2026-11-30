import { useState } from 'react';
import {
  Backpack,
  Compass,
  FlaskConical,
  Footprints,
  Gem,
  Hand,
  HardHat,
  KeyRound,
  Layers,
  Shield,
  Sparkles,
  Sword,
  X,
} from 'lucide-react';
import { buildPlayerSpriteConfig, type PlayerViewDir } from '../game/playerSprite';
import type { SpriteAtlas } from '../game/spriteSheet';
import type { GameItem, PlayerState } from '../game/types';
import { SpritePreview } from './SpritePreview';

interface InventoryModalProps {
  atlas: SpriteAtlas | null;
  player: PlayerState;
  onUseOrEquipItem: (item: GameItem) => void;
  onUnequipSlot: (slot: 'helmet' | 'amulet') => void;
  onToggleWeaponDrawn: () => void;
  onClose: () => void;
}

type BagFilter = 'all' | 'gear' | 'potions' | 'resources';

function ItemIcon({ item }: { item: GameItem }) {
  switch (item.kind) {
    case 'weapon':
      return <Sword className="w-4 h-4 text-[#e8b968]" />;
    case 'armor':
      return <Shield className="w-4 h-4 text-[#9cc2e3]" />;
    case 'helmet':
      return <HardHat className="w-4 h-4 text-[#d4a359]" />;
    case 'amulet':
      return <Gem className="w-4 h-4 text-[#b784f5]" />;
    case 'potion_hp':
      return <FlaskConical className="w-4 h-4 text-[#e06358]" />;
    case 'potion_mp':
      return <FlaskConical className="w-4 h-4 text-[#6ba8e5]" />;
    case 'potion_breath':
      return <FlaskConical className="w-4 h-4 text-[#64d2ff]" />;
    case 'lockpick':
      return <KeyRound className="w-4 h-4 text-[#b59767]" />;
    case 'relic':
      return <Sparkles className="w-4 h-4 text-[#f0cf6e]" />;
    default:
      return <Compass className="w-4 h-4 text-[#87c29b]" />;
  }
}

export function InventoryModal({
  atlas,
  player,
  onUseOrEquipItem,
  onUnequipSlot,
  onToggleWeaponDrawn,
  onClose,
}: InventoryModalProps) {
  const [previewView, setPreviewView] = useState<PlayerViewDir>('front');
  const [filter, setFilter] = useState<BagFilter>('all');
  const [selectedSlotInfo, setSelectedSlotInfo] = useState<{
    title: string;
    detail: string;
  } | null>(null);

  const playerLook = buildPlayerSpriteConfig(player);
  const totalDefense =
    player.equippedArmor.power + (player.equippedHelmet?.power ?? 0);

  const filteredItems = player.inventory.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'gear') {
      return (
        item.kind === 'weapon' ||
        item.kind === 'armor' ||
        item.kind === 'helmet' ||
        item.kind === 'amulet'
      );
    }
    if (filter === 'potions') {
      return (
        item.kind === 'potion_hp' ||
        item.kind === 'potion_mp' ||
        item.kind === 'potion_breath' ||
        item.kind === 'torch' ||
        item.kind === 'repair_kit' ||
        item.kind === 'consumable'
      );
    }
    return (
      item.kind === 'reagent' ||
      item.kind === 'lockpick' ||
      item.kind === 'relic'
    );
  });

  return (
    <div className="fixed inset-0 z-40 bg-black/80 flex items-center justify-center p-3 sm:p-4">
      <div className="rpg-panel rounded-md max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#34291f] bg-[#14100d]">
          <div className="flex items-center gap-2.5 min-w-0">
            <Backpack className="w-5 h-5 text-[#d4a359] shrink-0" />
            <h2 className="font-display text-base sm:text-lg font-semibold text-[#f2e7d5] truncate">
              Mochila e Equipamentos · {player.name}
            </h2>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-mono-tabular font-semibold text-[#f0cf6e]">
              Ouro: {player.gold}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rpg-btn p-1.5 rounded-sm cursor-pointer"
              aria-label="Fechar mochila"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Split: Equipped Gear Paperdoll (Left) + Backpack Items (Right) */}
        <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 overflow-y-auto flex-1">
          {/* LEFT: Equipped Items Window */}
          <div className="lg:col-span-5 rpg-subpanel rounded-sm p-3.5 flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-[#292017] pb-2">
              <span className="font-display text-xs text-[#b59767]">
                Equipamento em Uso
              </span>
              <span className="text-[11px] font-mono-tabular text-[#c7baa4]">
                Ataque {player.equippedWeapon.power} · Defesa {totalDefense}
              </span>
            </div>

            {/* Paperdoll 3-Column Equipped Layout */}
            <div className="grid grid-cols-12 gap-2 items-stretch">
              {/* Left Gear Slots */}
              <div className="col-span-4 flex flex-col gap-1.5">
                {/* Elmo */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setSelectedSlotInfo({
                      title: player.equippedHelmet?.name || 'Sem Capacete',
                      detail:
                        player.equippedHelmet?.description ||
                        'Nenhum elmo equipado no momento.',
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setSelectedSlotInfo({
                        title: player.equippedHelmet?.name || 'Sem Capacete',
                        detail:
                          player.equippedHelmet?.description ||
                          'Nenhum elmo equipado no momento.',
                      });
                    }
                  }}
                  className="bg-[#16120e] border border-[#4d3d2c] hover:border-[#8f6b39] rounded-sm p-1.5 flex flex-col gap-1 cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[9px] font-mono-tabular text-[#8f806b] flex items-center gap-1">
                      <HardHat className="w-3 h-3 text-[#d4a359]" />
                      Elmo
                    </span>
                    {player.equippedHelmet && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onUnequipSlot('helmet');
                        }}
                        className="text-[9px] text-[#e07b72] hover:underline cursor-pointer"
                      >
                        Tirar
                      </button>
                    )}
                  </div>
                  <div className="text-[11px] text-[#f2e7d5] truncate font-medium">
                    {player.equippedHelmet?.name || 'Vazio'}
                  </div>
                  {player.equippedHelmet && (
                    <div className="text-[9px] font-mono-tabular text-[#9ec7a7]">
                      Durab. {Math.round(player.equippedHelmet.durability ?? 100)}%
                    </div>
                  )}
                </div>

                {/* Armadura */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setSelectedSlotInfo({
                      title: player.equippedArmor.name,
                      detail: `${player.equippedArmor.description} (Defesa +${player.equippedArmor.power} · Durabilidade ${Math.round(player.equippedArmor.durability ?? 100)}%)`,
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setSelectedSlotInfo({
                        title: player.equippedArmor.name,
                        detail: `${player.equippedArmor.description} (Defesa +${player.equippedArmor.power} · Durabilidade ${Math.round(player.equippedArmor.durability ?? 100)}%)`,
                      });
                    }
                  }}
                  className="bg-[#16120e] border border-[#4d3d2c] hover:border-[#8f6b39] rounded-sm p-1.5 flex flex-col gap-1 cursor-pointer transition-colors"
                >
                  <span className="text-[9px] font-mono-tabular text-[#8f806b] flex items-center gap-1">
                    <Shield className="w-3 h-3 text-[#9cc2e3]" />
                    Armadura
                  </span>
                  <div className="text-[11px] text-[#f2e7d5] truncate font-medium">
                    {player.equippedArmor.name}
                  </div>
                  <div className="text-[9px] font-mono-tabular text-[#9ec7a7]">
                    Durab. {Math.round(player.equippedArmor.durability ?? 100)}%
                  </div>
                </div>

                {/* Luvas (Future slot) */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setSelectedSlotInfo({
                      title: 'Manoplas / Luvas',
                      detail: 'Espaço reservado para equipamentos de mãos em futuras atualizações.',
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setSelectedSlotInfo({
                        title: 'Manoplas / Luvas',
                        detail: 'Espaço reservado para equipamentos de mãos em futuras atualizações.',
                      });
                    }
                  }}
                  className="bg-[#110e0b] border border-dashed border-[#34291f] hover:border-[#5c4832] rounded-sm p-1.5 flex flex-col gap-0.5 cursor-pointer transition-colors"
                >
                  <span className="text-[9px] font-mono-tabular text-[#706250] flex items-center gap-1">
                    <Hand className="w-3 h-3" />
                    Luvas
                  </span>
                  <div className="text-[10px] text-[#6d5f4e] truncate">Espaço livre</div>
                </div>

                {/* Botas (Future slot) */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setSelectedSlotInfo({
                      title: 'Botas',
                      detail: 'Espaço reservado para calçados e grevas em futuras atualizações.',
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setSelectedSlotInfo({
                        title: 'Botas',
                        detail: 'Espaço reservado para calçados e grevas em futuras atualizações.',
                      });
                    }
                  }}
                  className="bg-[#110e0b] border border-dashed border-[#34291f] hover:border-[#5c4832] rounded-sm p-1.5 flex flex-col gap-0.5 cursor-pointer transition-colors"
                >
                  <span className="text-[9px] font-mono-tabular text-[#706250] flex items-center gap-1">
                    <Footprints className="w-3 h-3" />
                    Botas
                  </span>
                  <div className="text-[10px] text-[#6d5f4e] truncate">Espaço livre</div>
                </div>
              </div>

              {/* Center Character Paperdoll Preview */}
              <div className="col-span-4 bg-[#0d0a08] border border-[#34291f] rounded-sm p-2 flex flex-col items-center justify-between gap-2">
                <div className="text-[10px] font-display text-[#b59767] text-center truncate w-full">
                  {player.className}
                </div>
                <SpritePreview
                  atlas={atlas}
                  anim={player.anim}
                  playerLook={playerLook}
                  view={previewView}
                  width={102}
                  height={122}
                />
                <div className="flex items-center gap-1">
                  {(['front', 'back', 'side'] as PlayerViewDir[]).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setPreviewView(v)}
                      className={`px-1.5 py-0.5 text-[10px] rounded-xs border cursor-pointer ${
                        previewView === v
                          ? 'bg-[#8c6228] border-[#c5954b] text-[#fbf5ea]'
                          : 'bg-[#17130f] border-[#32281e] text-[#b4a58d]'
                      }`}
                    >
                      {v === 'front' ? 'F' : v === 'back' ? 'C' : 'L'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Gear Slots */}
              <div className="col-span-4 flex flex-col gap-1.5">
                {/* Arma Principal */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setSelectedSlotInfo({
                      title: player.equippedWeapon.name,
                      detail: `${player.equippedWeapon.description} (Poder +${player.equippedWeapon.power})`,
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setSelectedSlotInfo({
                        title: player.equippedWeapon.name,
                        detail: `${player.equippedWeapon.description} (Poder +${player.equippedWeapon.power})`,
                      });
                    }
                  }}
                  className="bg-[#16120e] border border-[#c5954b]/70 hover:border-[#f0cf6e] rounded-sm p-1.5 flex flex-col gap-1 cursor-pointer transition-colors"
                >
                  <span className="text-[9px] font-mono-tabular text-[#d4a359] flex items-center gap-1">
                    <Sword className="w-3 h-3" />
                    Arma
                  </span>
                  <div className="text-[11px] text-[#f2e7d5] truncate font-medium">
                    {player.equippedWeapon.name}
                  </div>
                  <div className="text-[9px] font-mono-tabular text-[#9ec7a7]">
                    Durab. {Math.round(player.equippedWeapon.durability ?? 100)}%
                  </div>
                </div>

                {/* Amuleto */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setSelectedSlotInfo({
                      title: player.equippedAmulet?.name || 'Sem Amuleto',
                      detail:
                        player.equippedAmulet?.description ||
                        'Nenhum amuleto equipado no momento.',
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setSelectedSlotInfo({
                        title: player.equippedAmulet?.name || 'Sem Amuleto',
                        detail:
                          player.equippedAmulet?.description ||
                          'Nenhum amuleto equipado no momento.',
                      });
                    }
                  }}
                  className="bg-[#16120e] border border-[#4d3d2c] hover:border-[#8f6b39] rounded-sm p-1.5 flex flex-col gap-1 cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[9px] font-mono-tabular text-[#8f806b] flex items-center gap-1">
                      <Gem className="w-3 h-3 text-[#b784f5]" />
                      Amuleto
                    </span>
                    {player.equippedAmulet && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onUnequipSlot('amulet');
                        }}
                        className="text-[9px] text-[#e07b72] hover:underline cursor-pointer"
                      >
                        Tirar
                      </button>
                    )}
                  </div>
                  <div className="text-[11px] text-[#f2e7d5] truncate font-medium">
                    {player.equippedAmulet?.name || 'Vazio'}
                  </div>
                </div>

                {/* Secundária / Escudo (Future slot) */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setSelectedSlotInfo({
                      title: 'Mão Secundária / Escudo',
                      detail: 'Espaço reservado para escudos e grimórios em futuras atualizações.',
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setSelectedSlotInfo({
                        title: 'Mão Secundária / Escudo',
                        detail: 'Espaço reservado para escudos e grimórios em futuras atualizações.',
                      });
                    }
                  }}
                  className="bg-[#110e0b] border border-dashed border-[#34291f] hover:border-[#5c4832] rounded-sm p-1.5 flex flex-col gap-0.5 cursor-pointer transition-colors"
                >
                  <span className="text-[9px] font-mono-tabular text-[#706250] flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Secundária
                  </span>
                  <div className="text-[10px] text-[#6d5f4e] truncate">Espaço livre</div>
                </div>

                {/* Capa / Manto (Future slot) */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setSelectedSlotInfo({
                      title: 'Manto / Capa',
                      detail: 'Espaço reservado para capas de facção e mantos em futuras atualizações.',
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setSelectedSlotInfo({
                        title: 'Manto / Capa',
                        detail: 'Espaço reservado para capas de facção e mantos em futuras atualizações.',
                      });
                    }
                  }}
                  className="bg-[#110e0b] border border-dashed border-[#34291f] hover:border-[#5c4832] rounded-sm p-1.5 flex flex-col gap-0.5 cursor-pointer transition-colors"
                >
                  <span className="text-[9px] font-mono-tabular text-[#706250] flex items-center gap-1">
                    <Layers className="w-3 h-3" />
                    Manto
                  </span>
                  <div className="text-[10px] text-[#6d5f4e] truncate">Espaço livre</div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleWeaponDrawn}
              className="rpg-btn w-full py-1.5 px-3 text-xs rounded-sm cursor-pointer"
            >
              {player.weaponDrawn ? 'Guardar Arma nas Costas [X]' : 'Empunhar Arma [X]'}
            </button>

            {/* Selected Slot Inspector */}
            <div className="bg-[#0e0b09] border border-[#292017] rounded-sm p-2.5 text-xs min-h-[54px]">
              <div className="font-semibold text-[#e8b968]">
                {selectedSlotInfo ? selectedSlotInfo.title : player.equippedWeapon.name}
              </div>
              <div className="text-[#a5967f] text-[11px] mt-0.5">
                {selectedSlotInfo
                  ? selectedSlotInfo.detail
                  : 'Clique em qualquer espaço equipado acima para inspecionar seus detalhes.'}
              </div>
            </div>
          </div>

          {/* RIGHT: Backpack Item List */}
          <div className="lg:col-span-7 flex flex-col gap-3 min-h-0">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#292017] pb-2">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['all', `Todos (${player.inventory.length})`],
                    ['gear', 'Equipamentos'],
                    ['potions', 'Poções e Tochas'],
                    ['resources', 'Recursos e Chaves'],
                  ] as [BagFilter, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`px-2.5 py-1 text-xs rounded-sm cursor-pointer transition-colors ${
                      filter === key
                        ? 'bg-[#8c6228] text-[#fbf5ea]'
                        : 'bg-[#1a1510] text-[#b4a58d] hover:text-[#f2e7d5]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto pr-1 max-h-[54vh]">
              {filteredItems.length === 0 && (
                <div className="sm:col-span-2 text-sm text-[#8f806b] py-6 text-center rpg-subpanel rounded-sm">
                  Nenhum item encontrado nesta categoria.
                </div>
              )}

              {filteredItems.map((item) => {
                const canUse =
                  item.kind === 'potion_hp' ||
                  item.kind === 'potion_mp' ||
                  item.kind === 'potion_breath' ||
                  item.kind === 'torch' ||
                  item.kind === 'repair_kit' ||
                  item.kind === 'consumable' ||
                  item.kind === 'weapon' ||
                  item.kind === 'armor' ||
                  item.kind === 'helmet' ||
                  item.kind === 'amulet';
                const isGear =
                  item.kind === 'weapon' ||
                  item.kind === 'armor' ||
                  item.kind === 'helmet' ||
                  item.kind === 'amulet';
                const hasDur =
                  item.kind === 'weapon' ||
                  item.kind === 'armor' ||
                  item.kind === 'helmet';

                return (
                  <div
                    key={item.id}
                    className="rpg-subpanel p-3 rounded-sm flex items-center justify-between gap-2.5 hover:border-[#4d3d2c] transition-colors"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-sm bg-[#16120e] border border-[#34291f] flex items-center justify-center shrink-0 mt-0.5">
                        <ItemIcon item={item} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#f2e7d5] truncate">
                          {item.name} {item.qty > 1 ? `x${item.qty}` : ''}
                        </div>
                        <div className="text-[11px] text-[#a5967f] line-clamp-2 mt-0.5">
                          {item.description}
                        </div>
                        <div className="text-[10px] font-mono-tabular text-[#b59767] mt-1">
                          Poder {item.power} · {item.value}o
                          {hasDur ? ` · Durab. ${Math.round(item.durability ?? 100)}%` : ''}
                        </div>
                      </div>
                    </div>

                    {canUse && (
                      <button
                        type="button"
                        onClick={() => onUseOrEquipItem(item)}
                        className="rpg-btn px-2.5 py-1.5 text-[11px] rounded-sm shrink-0 cursor-pointer"
                      >
                        {isGear ? 'Equipar' : 'Usar'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
