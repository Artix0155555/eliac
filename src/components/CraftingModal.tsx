import { useState } from 'react';
import { Anvil, FlaskConical, Hammer, Sparkles, Shield, Wrench, X } from 'lucide-react';
import {
  calculateRepairCost,
  canCraftRecipe,
  countReagent,
  CRAFTING_RECIPES,
  ENCHANTMENT_DEFINITIONS,
  type CraftingRecipe,
  type EnchantmentDefinition,
} from '../game/crafting';
import type { GameItem, PlayerState } from '../game/types';

interface CraftingModalProps {
  player: PlayerState;
  initialStation?: 'alchemy' | 'forge' | 'repair' | 'enchant';
  onCraft: (recipe: CraftingRecipe) => void;
  onRepairItem?: (slot: 'weapon' | 'armor' | 'helmet' | string, useKit?: boolean) => void;
  onEnchantItem?: (slot: 'weapon' | 'armor', enchantment: EnchantmentDefinition) => void;
  onClose: () => void;
}

export function CraftingModal({
  player,
  initialStation = 'alchemy',
  onCraft,
  onRepairItem,
  onEnchantItem,
  onClose,
}: CraftingModalProps) {
  const [station, setStation] = useState<'alchemy' | 'forge' | 'repair' | 'enchant'>(initialStation);
  const [selectedEnchantSlot, setSelectedEnchantSlot] = useState<'weapon' | 'armor'>('weapon');

  const recipes = CRAFTING_RECIPES.filter((r) => r.station === station);
  const reagents = [
    'Erva Carmesim',
    'Flor de Luar',
    'Lírio Dourado',
    'Cogumelo Azul',
    'Minério de Ferro',
    'Pérola Abissal',
  ];

  const repairKitCount = player.inventory
    .filter((i) => i.name.includes('Kit de Reparo'))
    .reduce((s, i) => s + i.qty, 0);

  const repairableEquip: { slot: string; label: string; item: GameItem | null }[] = [
    { slot: 'weapon', label: 'Arma Equipada', item: player.equippedWeapon },
    { slot: 'armor', label: 'Armadura Equipada', item: player.equippedArmor },
    { slot: 'helmet', label: 'Elmo Equipado', item: player.equippedHelmet || null },
    ...player.inventory
      .filter((i) => i.kind === 'weapon' || i.kind === 'armor' || i.kind === 'helmet')
      .map((i) => ({
        slot: i.id,
        label: 'Na Mochila',
        item: i,
      })),
  ];

  return (
    <div className="fixed inset-0 z-40 bg-black/80 flex items-center justify-center p-4">
      <div className="rpg-panel rounded-md max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#34291f] bg-[#14100d]">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#f2e7d5]">
              {station === 'repair'
                ? 'Oficina do Mestre Ferreiro · Reparos & Manutenção'
                : station === 'enchant'
                  ? 'Altar do Encantador de Artefatos · Bônus Arcanos'
                  : 'Oficina de Alquimia e Forja'}
            </h2>
            <p className="text-xs text-[#8f806b]">
              {station === 'repair'
                ? 'Restaure a durabilidade de suas armas e armaduras gastando ouro ou usando Kits de Reparo.'
                : station === 'enchant'
                  ? 'Gaste ouro e essências raras colhidas em Iliac para imbuir bônus passivos permanentes em seu equipamento.'
                  : 'Combine ervas das florestas, minérios das montanhas e pérolas do lago submerso.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rpg-btn p-2 rounded-sm cursor-pointer"
            aria-label="Fechar oficina"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-2.5 border-b border-[#2b2219] bg-[#120f0c]">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setStation('alchemy')}
              className={`px-3 py-1.5 text-xs rounded-sm flex items-center gap-1.5 cursor-pointer ${
                station === 'alchemy'
                  ? 'bg-[#8c6228] text-[#fbf5ea]'
                  : 'bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Alquimia</span>
            </button>
            <button
              type="button"
              onClick={() => setStation('forge')}
              className={`px-3 py-1.5 text-xs rounded-sm flex items-center gap-1.5 cursor-pointer ${
                station === 'forge'
                  ? 'bg-[#8c6228] text-[#fbf5ea]'
                  : 'bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]'
              }`}
            >
              <Hammer className="w-3.5 h-3.5" />
              <span>Forja</span>
            </button>
            <button
              type="button"
              onClick={() => setStation('repair')}
              className={`px-3 py-1.5 text-xs rounded-sm flex items-center gap-1.5 cursor-pointer ${
                station === 'repair'
                  ? 'bg-[#8c6228] text-[#fbf5ea]'
                  : 'bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]'
              }`}
            >
              <Wrench className="w-3.5 h-3.5 text-[#e8b968]" />
              <span>Ferraria (Reparos)</span>
            </button>
            <button
              type="button"
              onClick={() => setStation('enchant')}
              className={`px-3 py-1.5 text-xs rounded-sm flex items-center gap-1.5 cursor-pointer ${
                station === 'enchant'
                  ? 'bg-[#8c6228] text-[#fbf5ea]'
                  : 'bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#73a8e8]" />
              <span>Encantar Artefatos</span>
            </button>
          </div>
          <div className="text-xs font-mono-tabular text-[#e8b968]">
            Ouro: {player.gold} moedas
          </div>
        </div>

        {/* Reagents Bar */}
        <div className="px-5 py-2.5 border-b border-[#241c15] bg-[#100d0b] flex flex-wrap items-center justify-between gap-3 text-xs font-mono-tabular">
          <div className="flex flex-wrap gap-3">
            {reagents.map((name) => (
              <div key={name} className="text-[#c7baa4]">
                <span className="text-[#8f806b]">{name}:</span>{' '}
                <span className="text-[#f2e7d5] font-semibold">
                  {countReagent(player, name)}
                </span>
              </div>
            ))}
          </div>
          {repairKitCount > 0 && (
            <div className="text-[#73b87e] font-semibold">
              Kits de Reparo: {repairKitCount}
            </div>
          )}
        </div>

        {/* Tab 1 & 2: Crafting Recipes (Alchemy / Forge) */}
        {(station === 'alchemy' || station === 'forge') && (
          <div className="p-5 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
            {recipes.map((recipe) => {
              const ready = canCraftRecipe(player, recipe);
              return (
                <div
                  key={recipe.id}
                  className="rpg-subpanel p-4 rounded-sm flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="font-display text-sm font-semibold text-[#f2e7d5]">
                      {recipe.result.name}
                      {recipe.result.qty > 1 ? ` (x${recipe.result.qty})` : ''}
                    </div>
                    <p className="text-xs text-[#a5967f] mt-1">
                      {recipe.result.description}
                    </p>
                    <div className="mt-2.5 space-y-1 text-xs font-mono-tabular">
                      {recipe.ingredients.map((ing) => {
                        const owned = countReagent(player, ing.name);
                        const ok = owned >= ing.qty;
                        return (
                          <div
                            key={ing.name}
                            className={ok ? 'text-[#87c29b]' : 'text-[#c98b82]'}
                          >
                            • {ing.name}: {owned}/{ing.qty}
                          </div>
                        );
                      })}
                      {recipe.goldCost > 0 && (
                        <div
                          className={
                            player.gold >= recipe.goldCost
                              ? 'text-[#e8b968]'
                              : 'text-[#c98b82]'
                          }
                        >
                          • Taxa de preparo: {recipe.goldCost} moedas
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!ready}
                    onClick={() => onCraft(recipe)}
                    className={`w-full py-2 text-xs font-semibold rounded-sm cursor-pointer ${
                      ready
                        ? 'rpg-btn-primary'
                        : 'bg-[#191512] text-[#665b4c] border border-[#2a2219] cursor-not-allowed'
                    }`}
                  >
                    {station === 'alchemy' ? 'Preparar Poção' : 'Forjar Item'}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 3: Ferreiro & Sistema de Durabilidade */}
        {station === 'repair' && (
          <div className="p-5 overflow-y-auto flex-1 flex flex-col gap-4">
            <div className="bg-[#14100c] border border-[#34271c] p-3.5 rounded-sm flex items-center justify-between text-xs">
              <div className="text-[#dcd2be]">
                O Ferreiro da vila repara equipamentos gastos e danificados em combate.
                Armas e armaduras perdem durabilidade com o uso intenso e precisam de afiação e reforço nas juntas.
              </div>
              <div className="shrink-0 ml-3 text-right font-mono-tabular">
                <span className="text-[#a5967f]">Kits de Reparo: </span>
                <span className="text-[#f2e7d5] font-bold">{repairKitCount}</span>
              </div>
            </div>

            <div className="space-y-3">
              {repairableEquip.map((slotData) => {
                const item = slotData.item;
                if (!item) {
                  return (
                    <div
                      key={slotData.slot}
                      className="rpg-subpanel p-3.5 rounded-sm opacity-50 text-xs text-[#8f806b] italic"
                    >
                      {slotData.label}: Nenhum item equipado neste espaço.
                    </div>
                  );
                }

                const curDur = item.durability ?? 100;
                const maxDur = item.maxDurability ?? 100;
                const durPct = Math.max(0, Math.min(100, (curDur / maxDur) * 100));
                const repairCost = calculateRepairCost(item);
                const needsRepair = curDur < maxDur;

                return (
                  <div
                    key={slotData.slot}
                    className="rpg-subpanel p-4 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-semibold text-[#f2e7d5]">
                          {item.name}
                        </span>
                        <span className="text-[10px] text-[#b59767] uppercase font-mono-tabular">
                          ({slotData.label})
                        </span>
                      </div>
                      <p className="text-xs text-[#a5967f] mt-0.5">{item.description}</p>

                      {/* Durability Bar */}
                      <div className="mt-3">
                        <div className="flex justify-between text-xs font-mono-tabular mb-1">
                          <span className="text-[#a5967f]">Durabilidade:</span>
                          <span
                            className={
                              durPct > 50
                                ? 'text-[#73b87e]'
                                : durPct > 20
                                  ? 'text-[#e8b968]'
                                  : 'text-[#e07b72] font-bold'
                            }
                          >
                            {Math.round(curDur)} / {maxDur} ({Math.round(durPct)}%)
                          </span>
                        </div>
                        <div className="h-2 bg-[#0c0907] rounded-xs border border-[#33261a] overflow-hidden">
                          <div
                            className={`h-full transition-all duration-200 ${
                              durPct > 50
                                ? 'bg-[#5c8a6f]'
                                : durPct > 20
                                  ? 'bg-[#b58133]'
                                  : 'bg-[#b9382c]'
                            }`}
                            style={{ width: `${durPct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex sm:flex-col gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={!needsRepair || player.gold < repairCost}
                        onClick={() => onRepairItem?.(slotData.slot, false)}
                        className={`px-3 py-2 text-xs rounded-sm font-semibold cursor-pointer ${
                          needsRepair && player.gold >= repairCost
                            ? 'rpg-btn-primary'
                            : 'bg-[#191512] text-[#665b4c] border border-[#2a2219] cursor-not-allowed'
                        }`}
                      >
                        {needsRepair ? `Consertar (${repairCost} ouro)` : 'Íntegro (100%)'}
                      </button>

                      {repairKitCount > 0 && needsRepair && (
                        <button
                          type="button"
                          onClick={() => onRepairItem?.(slotData.slot, true)}
                          className="px-3 py-1.5 text-[11px] rounded-sm bg-[#1e2a1f] border border-[#456b50] text-[#9de0a8] hover:bg-[#283d2a] cursor-pointer"
                        >
                          Usar Kit (+45 durab.)
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 4: Encantador de Artefatos */}
        {station === 'enchant' && (
          <div className="p-5 overflow-y-auto flex-1 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[#2b2219] pb-3">
              <div className="text-xs text-[#a5967f]">
                Selecione o equipamento a ser aprimorado com bênçãos mágicas:
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedEnchantSlot('weapon')}
                  className={`px-3 py-1 text-xs rounded-sm cursor-pointer ${
                    selectedEnchantSlot === 'weapon'
                      ? 'bg-[#8c6228] text-[#fbf5ea]'
                      : 'bg-[#1a1510] text-[#b4a58d]'
                  }`}
                >
                  Arma ({player.equippedWeapon.name})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedEnchantSlot('armor')}
                  className={`px-3 py-1 text-xs rounded-sm cursor-pointer ${
                    selectedEnchantSlot === 'armor'
                      ? 'bg-[#8c6228] text-[#fbf5ea]'
                      : 'bg-[#1a1510] text-[#b4a58d]'
                  }`}
                >
                  Armadura ({player.equippedArmor.name})
                </button>
              </div>
            </div>

            {/* List of Enchantments */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ENCHANTMENT_DEFINITIONS.map((enc) => {
                const targetItem =
                  selectedEnchantSlot === 'weapon'
                    ? player.equippedWeapon
                    : player.equippedArmor;
                const hasEssence = countReagent(player, enc.essenceName) >= 1;
                const hasGold = player.gold >= enc.goldCost;
                const canEnchant = hasEssence && hasGold;
                const alreadyEnchanted = targetItem.enchantments?.some(
                  (e) => e.id === enc.id
                );

                return (
                  <div
                    key={enc.id}
                    className="rpg-subpanel p-4 rounded-sm flex flex-col justify-between gap-3 border-[#3b2b1d]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-semibold text-[#f2e7d5]">
                          {enc.name}
                        </span>
                        <span className="text-xs font-mono-tabular font-bold text-[#e8b968]">
                          {enc.statBonus}
                        </span>
                      </div>
                      <p className="text-xs text-[#a5967f] mt-1">{enc.description}</p>

                      <div className="mt-3 space-y-1 text-xs font-mono-tabular">
                        <div className={hasEssence ? 'text-[#87c29b]' : 'text-[#c98b82]'}>
                          • Essência: 1x {enc.essenceName} ({countReagent(player, enc.essenceName)} disponível)
                        </div>
                        <div className={hasGold ? 'text-[#e8b968]' : 'text-[#c98b82]'}>
                          • Custo: {enc.goldCost} moedas de ouro
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!canEnchant || alreadyEnchanted}
                      onClick={() => onEnchantItem?.(selectedEnchantSlot, enc)}
                      className={`w-full py-2 text-xs font-semibold rounded-sm cursor-pointer ${
                        alreadyEnchanted
                          ? 'bg-[#141d16] text-[#73b87e] border border-[#2b422e] cursor-default'
                          : canEnchant
                            ? 'rpg-btn-primary'
                            : 'bg-[#191512] text-[#665b4c] border border-[#2a2219] cursor-not-allowed'
                      }`}
                    >
                      {alreadyEnchanted
                        ? '✓ Já Imbuído'
                        : canEnchant
                          ? `Encantar ${selectedEnchantSlot === 'weapon' ? 'Arma' : 'Armadura'}`
                          : 'Reagentes ou Ouro Insuficientes'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
