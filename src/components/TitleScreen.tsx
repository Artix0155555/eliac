import { useState } from 'react';
import { Shield, Sword, Compass, BookOpen } from 'lucide-react';
import { CLASS_PRESETS } from '../game/playerPresets';
import {
  inferArmorStyle,
  inferHelmetStyle,
  inferWeaponKind,
  type PlayerViewDir,
} from '../game/playerSprite';
import type { SpriteAtlas } from '../game/spriteSheet';
import type { CharacterClassId, PlayerAppearance, SpriteAnimName } from '../game/types';
import { SpritePreview } from './SpritePreview';
import { FacePortrait } from './FacePortrait';

  interface TitleScreenProps {
  atlas: SpriteAtlas | null;
  onStart: (
    playerName: string,
    classId: CharacterClassId,
    appearance: PlayerAppearance
  ) => void;
}

const PREVIEW_ANIMS: { anim: SpriteAnimName; label: string }[] = [
  { anim: 'IDLE', label: 'Guarda' },
  { anim: 'WALK_FORWARD', label: 'Andar' },
  { anim: 'WALK', label: 'Lado' },
  { anim: 'ATTACK_SWORD', label: 'Espada' },
  { anim: 'ATTACK_BOW', label: 'Arco' },
  { anim: 'ATTACK_OVERHEAD', label: 'Golpe Alto' },
  { anim: 'DEFEND', label: 'Escudo' },
  { anim: 'CAST', label: 'Magia' },
  { anim: 'SNEAK', label: 'Furtivo' },
  { anim: 'TALK', label: 'Diálogo' },
];

export function TitleScreen({ atlas, onStart }: TitleScreenProps) {
  const [selectedClass, setSelectedClass] = useState<CharacterClassId>('knight');
  const [playerName, setPlayerName] = useState('Sir Kaelen');
  const [previewAnim, setPreviewAnim] = useState<SpriteAnimName>('IDLE');
  const [previewView, setPreviewView] = useState<PlayerViewDir>('front');
  const [showHelmet, setShowHelmet] = useState(true);
  const [weaponDrawn, setWeaponDrawn] = useState(true);

  // Character Appearance Customization
  const [hairStyle, setHairStyle] = useState<PlayerAppearance['hairStyle']>('curto');
  const [hairColor, setHairColor] = useState<PlayerAppearance['hairColor']>('castanho');
  const [skinTone, setSkinTone] = useState<PlayerAppearance['skinTone']>('claro');

  const preset =
    CLASS_PRESETS.find((c) => c.id === selectedClass) || CLASS_PRESETS[0];

  const previewLook = {
    classId: selectedClass,
    weaponKind: inferWeaponKind(preset.startingWeapon),
    weaponDrawn,
    helmetStyle: showHelmet ? inferHelmetStyle(preset.startingHelmet) : null,
    armorStyle: inferArmorStyle(preset.startingArmor, selectedClass),
    blocking: previewAnim === 'DEFEND',
    sneaking: previewAnim === 'SNEAK',
  };

  const currentAppearance: PlayerAppearance = {
    hairStyle,
    hairColor,
    skinTone,
  };

  return (
    <div className="min-h-screen lg:h-screen w-full bg-[#0e0c0a] text-[#e6dccb] overflow-y-auto lg:overflow-hidden p-3 md:p-5 flex flex-col">
      <div className="max-w-7xl w-full mx-auto flex-1 min-h-0 flex flex-col gap-3">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-2 border-b border-[#34291f] pb-2.5 shrink-0">
          <div>
            <p className="text-xs tracking-widest text-[#b59767] mb-0.5">
              Baía de Iliac · Reinos Infinitos, Templos, Ruínas e Masmorras
            </p>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-wide text-[#f2e7d5]">
              Crônicas de Iliac
            </h1>
          </div>
          <p className="text-xs text-[#a89a84] max-w-md leading-relaxed">
            Explore reinos procedurais, templos sagrados e ruínas antigas, domine novas armas e negocie com facções ao estilo Daggerfall.
          </p>
        </header>

        {/* Main 2-column setup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-0">
          {/* Left: Animated Per-Class Sprite Preview + Inspector + Name */}
          <section className="lg:col-span-4 rpg-panel rounded-md p-3.5 flex flex-col justify-between gap-2.5">
            <div className="flex flex-col items-center gap-2">
              <div className="w-full rpg-subpanel rounded-md py-2 flex flex-col items-center justify-center relative">
                <SpritePreview
                  atlas={atlas}
                  anim={previewAnim}
                  playerLook={previewLook}
                  view={previewView}
                  width={132}
                  height={142}
                />
                <div className="flex items-center gap-1.5 mt-1.5">
                  {(['front', 'back', 'side'] as PlayerViewDir[]).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setPreviewView(v)}
                      className={`px-2 py-0.5 text-[11px] rounded-sm cursor-pointer border ${
                        previewView === v
                          ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]'
                          : 'bg-[#17130f] text-[#b4a58d] border-[#32281e]'
                      }`}
                    >
                      {v === 'front' ? 'Frente' : v === 'back' ? 'Costas' : 'Lado'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Equipment visibility toggles */}
              <div className="flex w-full gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowHelmet((h) => !h)}
                  className={`flex-1 py-1 px-2 text-xs rounded-sm border cursor-pointer ${
                    showHelmet
                      ? 'bg-[#251d14] text-[#e8b968] border-[#c5954b]'
                      : 'bg-[#17130f] text-[#8e806b] border-[#32281e]'
                  }`}
                >
                  {showHelmet ? 'Com Elmo' : 'Sem Elmo'}
                </button>
                <button
                  type="button"
                  onClick={() => setWeaponDrawn((w) => !w)}
                  className={`flex-1 py-1 px-2 text-xs rounded-sm border cursor-pointer ${
                    weaponDrawn
                      ? 'bg-[#251d14] text-[#e8b968] border-[#c5954b]'
                      : 'bg-[#17130f] text-[#8e806b] border-[#32281e]'
                  }`}
                >
                  {weaponDrawn ? 'Arma Sacada' : 'Arma Guardada'}
                </button>
              </div>

              {/* Interactive Sprite Animation Inspector */}
              <div className="flex flex-wrap justify-center gap-1">
                {PREVIEW_ANIMS.map((item) => (
                  <button
                    key={item.anim}
                    type="button"
                    onClick={() => setPreviewAnim(item.anim)}
                    className={`px-2 py-0.5 text-[11px] rounded-sm whitespace-nowrap transition-colors cursor-pointer ${
                      previewAnim === item.anim
                        ? 'bg-[#8c6228] text-[#fbf5ea] border border-[#c5954b]'
                        : 'bg-[#1b1611] text-[#b4a58d] border border-[#32281e] hover:text-[#e6dccb]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              {/* Appearance Customization (Cabelo, Cor e Tom de Pele) */}
              <div className="w-full rpg-subpanel rounded-md p-2 flex flex-col gap-2 border border-[#34291f]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-wider text-[#d4a359]">
                    Personalização do Personagem
                  </span>
                  <FacePortrait
                    classId={selectedClass}
                    appearance={currentAppearance}
                    helmetStyle={showHelmet ? inferHelmetStyle(preset.startingHelmet) : null}
                    size={36}
                  />
                </div>

                {/* Hair Style */}
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-[#a89a84]">Estilo do Cabelo:</span>
                  <div className="grid grid-cols-4 gap-1">
                    {(['curto', 'longo', 'tranca', 'rapado'] as PlayerAppearance['hairStyle'][]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setHairStyle(st)}
                        className={`py-0.5 text-[10px] rounded-xs border cursor-pointer ${
                          hairStyle === st
                            ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]'
                            : 'bg-[#14100c] text-[#8e806b] border-[#2b2219]'
                        }`}
                      >
                        {st === 'curto' ? 'Curto' : st === 'longo' ? 'Longo' : st === 'tranca' ? 'Trança' : 'Rapado'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hair Color */}
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-[#a89a84]">Cor do Cabelo:</span>
                  <div className="grid grid-cols-5 gap-1">
                    {(['castanho', 'preto', 'loiro', 'ruivo', 'grisalho'] as PlayerAppearance['hairColor'][]).map((hc) => (
                      <button
                        key={hc}
                        type="button"
                        onClick={() => setHairColor(hc)}
                        className={`py-0.5 text-[9px] rounded-xs border cursor-pointer truncate ${
                          hairColor === hc
                            ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]'
                            : 'bg-[#14100c] text-[#8e806b] border-[#2b2219]'
                        }`}
                      >
                        {hc === 'castanho' ? 'Castanho' : hc === 'preto' ? 'Preto' : hc === 'loiro' ? 'Loiro' : hc === 'ruivo' ? 'Ruivo' : 'Grisalho'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Skin Tone */}
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-[#a89a84]">Tom de Pele:</span>
                  <div className="grid grid-cols-4 gap-1">
                    {(['claro', 'bronzeado', 'palido', 'escuro'] as PlayerAppearance['skinTone'][]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setSkinTone(st)}
                        className={`py-0.5 text-[10px] rounded-xs border cursor-pointer ${
                          skinTone === st
                            ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]'
                            : 'bg-[#14100c] text-[#8e806b] border-[#2b2219]'
                        }`}
                      >
                        {st === 'claro' ? 'Claro' : st === 'bronzeado' ? 'Bronzeado' : st === 'palido' ? 'Pálido' : 'Escuro'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2 border-t border-[#2b2219]">
              <label className="flex flex-col gap-1">
                <span className="text-xs text-[#b59767]">Nome do Aventureiro</span>
                <input
                  type="text"
                  maxLength={24}
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full bg-[#0d0b09] border border-[#3c3024] rounded-sm px-3 py-1.5 text-sm text-[#f2e7d5] focus:outline-none focus:border-[#c5954b]"
                />
              </label>

              <button
                type="button"
                onClick={() => onStart(playerName, selectedClass, currentAppearance)}
                className="rpg-btn-primary w-full py-2.5 px-4 rounded-sm font-display text-sm font-semibold tracking-wider cursor-pointer"
              >
                Iniciar Expedição
              </button>
            </div>
          </section>

          {/* Right: 7-Class Selection & Attributes */}
          <section className="lg:col-span-8 rpg-panel rounded-md p-4 flex flex-col justify-between gap-3 min-h-0">
            <div className="min-h-0 flex flex-col">
              <h2 className="font-display text-base font-semibold text-[#e6dccb] mb-2">
                Escolha sua Linhagem e Vocação (7 Classes)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
                {CLASS_PRESETS.map((cls) => {
                  const active = cls.id === selectedClass;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => setSelectedClass(cls.id)}
                      className={`text-left p-2.5 rounded-sm border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#251d14] border-[#c5954b]'
                          : 'bg-[#120f0c] border-[#2e241b] hover:border-[#5b4733]'
                      }`}
                    >
                      <div className="font-display text-xs font-semibold text-[#f2e7d5]">
                        {cls.name}
                      </div>
                      <div className="text-[11px] text-[#b59767] mt-0.5 truncate">
                        {cls.subtitle}
                      </div>
                      <p className="text-[11px] text-[#a39580] mt-1 leading-snug line-clamp-2">
                        {cls.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Class Stats Breakdown */}
            <div className="rpg-subpanel rounded-sm p-3 grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-[#b59767] mb-1.5 font-display">
                  Atributos Iniciais
                </div>
                <div className="grid grid-cols-4 gap-1.5 text-xs font-mono-tabular">
                  <div className="bg-[#17130f] p-1.5 rounded-sm border border-[#2a2118] flex justify-between">
                    <span className="text-[#8e806b]">FOR</span>
                    <span className="text-[#f2e7d5] font-semibold">{preset.attributes.strength}</span>
                  </div>
                  <div className="bg-[#17130f] p-1.5 rounded-sm border border-[#2a2118] flex justify-between">
                    <span className="text-[#8e806b]">INT</span>
                    <span className="text-[#f2e7d5] font-semibold">{preset.attributes.intelligence}</span>
                  </div>
                  <div className="bg-[#17130f] p-1.5 rounded-sm border border-[#2a2118] flex justify-between">
                    <span className="text-[#8e806b]">AGI</span>
                    <span className="text-[#f2e7d5] font-semibold">{preset.attributes.agility}</span>
                  </div>
                  <div className="bg-[#17130f] p-1.5 rounded-sm border border-[#2a2118] flex justify-between">
                    <span className="text-[#8e806b]">RES</span>
                    <span className="text-[#f2e7d5] font-semibold">{preset.attributes.endurance}</span>
                  </div>
                  <div className="bg-[#17130f] p-1.5 rounded-sm border border-[#2a2118] flex justify-between">
                    <span className="text-[#8e806b]">VON</span>
                    <span className="text-[#f2e7d5] font-semibold">{preset.attributes.willpower}</span>
                  </div>
                  <div className="bg-[#17130f] p-1.5 rounded-sm border border-[#2a2118] flex justify-between">
                    <span className="text-[#8e806b]">PER</span>
                    <span className="text-[#f2e7d5] font-semibold">{preset.attributes.personality}</span>
                  </div>
                  <div className="bg-[#17130f] p-1.5 rounded-sm border border-[#2a2118] flex justify-between">
                    <span className="text-[#8e806b]">VEL</span>
                    <span className="text-[#f2e7d5] font-semibold">{preset.attributes.speed}</span>
                  </div>
                  <div className="bg-[#17130f] p-1.5 rounded-sm border border-[#2a2118] flex justify-between">
                    <span className="text-[#8e806b]">SOR</span>
                    <span className="text-[#f2e7d5] font-semibold">{preset.attributes.luck}</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs text-[#b59767] mb-1.5 font-display">
                  Perícias e Equipamento
                </div>
                <div className="text-xs text-[#c7baa4] space-y-1">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#8e806b]">Arma:</span>
                    <span className="text-[#e8b968] truncate">{preset.startingWeapon.name}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#8e806b]">Armadura / Elmo:</span>
                    <span className="truncate">
                      {preset.startingArmor.name} · {preset.startingHelmet.name}
                    </span>
                  </div>
                  <div className="flex justify-between font-mono-tabular">
                    <span className="text-[#8e806b]">Ouro Inicial:</span>
                    <span className="text-[#e8b968]">{preset.startingGold} moedas</span>
                  </div>
                  <div className="pt-1 border-t border-[#261d15] text-[11px] text-[#9b8d77] font-mono-tabular truncate">
                    Lâmina {preset.skills.longBlade} · Pesadas {preset.skills.heavyArms} · Arco {preset.skills.archery} · Destruição {preset.skills.destruction} · Restauração {preset.skills.restoration}
                  </div>
                </div>
              </div>
            </div>

            {/* Concise Controls Footer */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-[#a5967f] pt-2 border-t border-[#2b2219]">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#d4a359] shrink-0" />
                <span>WASD anda · [X] Guarda arma</span>
              </div>
              <div className="flex items-center gap-2">
                <Sword className="w-4 h-4 text-[#d4a359] shrink-0" />
                <span>Clique / F Ataca · 2 Pesado</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#d4a359] shrink-0" />
                <span>Shift Defende · Z Descansa</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#d4a359] shrink-0" />
                <span>E Interage · M Mapa · I Ficha</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
