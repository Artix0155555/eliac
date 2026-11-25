import { useState } from 'react';
import { FlaskConical, Hammer, X } from 'lucide-react';
import {
  canCraftRecipe,
  countReagent,
  CRAFTING_RECIPES,
  type CraftingRecipe,
} from '../game/crafting';
import type { PlayerState } from '../game/types';

interface CraftingModalProps {
  player: PlayerState;
  initialStation?: 'alchemy' | 'forge';
  onCraft: (recipe: CraftingRecipe) => void;
  onClose: () => void;
}

export function CraftingModal({
  player,
  initialStation = 'alchemy',
  onCraft,
  onClose,
}: CraftingModalProps) {
  const [station, setStation] = useState<'alchemy' | 'forge'>(initialStation);

  const recipes = CRAFTING_RECIPES.filter((r) => r.station === station);
  const reagents = [
    'Erva Carmesim',
    'Flor de Luar',
    'Lírio Dourado',
    'Cogumelo Azul',
    'Minério de Ferro',
    'Pérola Abissal',
  ];

  return (
    <div className="fixed inset-0 z-40 bg-black/80 flex items-center justify-center p-4">
      <div className="rpg-panel rounded-md max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#34291f] bg-[#14100d]">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#f2e7d5]">
              Oficina de Alquimia e Forja
            </h2>
            <p className="text-xs text-[#8f806b]">
              Combine ervas das florestas, minérios das montanhas e pérolas do lago submerso.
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

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-2.5 border-b border-[#2b2219] bg-[#120f0c]">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStation('alchemy')}
              className={`px-3 py-1.5 text-xs rounded-sm flex items-center gap-1.5 cursor-pointer ${
                station === 'alchemy'
                  ? 'bg-[#8c6228] text-[#fbf5ea]'
                  : 'bg-[#1a1510] text-[#b4a58d]'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Mesa de Alquimia (Poções)</span>
            </button>
            <button
              type="button"
              onClick={() => setStation('forge')}
              className={`px-3 py-1.5 text-xs rounded-sm flex items-center gap-1.5 cursor-pointer ${
                station === 'forge'
                  ? 'bg-[#8c6228] text-[#fbf5ea]'
                  : 'bg-[#1a1510] text-[#b4a58d]'
              }`}
            >
              <Hammer className="w-3.5 h-3.5" />
              <span>Bigorna da Forja</span>
            </button>
          </div>
          <div className="text-xs font-mono-tabular text-[#e8b968]">
            Ouro: {player.gold} moedas
          </div>
        </div>

        <div className="px-5 py-2.5 border-b border-[#241c15] bg-[#100d0b] flex flex-wrap gap-3 text-xs font-mono-tabular">
          {reagents.map((name) => (
            <div key={name} className="text-[#c7baa4]">
              <span className="text-[#8f806b]">{name}:</span>{' '}
              <span className="text-[#f2e7d5] font-semibold">
                {countReagent(player, name)}
              </span>
            </div>
          ))}
        </div>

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
      </div>
    </div>
  );
}
