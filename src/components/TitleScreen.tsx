import { useEffect, useState } from 'react';
import {
  Shield,
  Sword,
  Compass,
  BookOpen,
  Trash2,
  Plus,
  Play,
  ChevronLeft,
  Sparkles,
} from 'lucide-react';
import { CLASS_PRESETS } from '../game/playerPresets';
import {
  inferArmorStyle,
  inferWeaponKind,
  type PlayerViewDir,
} from '../game/playerSprite';
import type { SpriteAtlas } from '../game/spriteSheet';
import type {
  CharacterClassId,
  EyeColor,
  HairColor,
  HairStyle,
  PlayerAppearance,
  PlayerGender,
  PlayerRace,
  SavedHeroAccount,
  SkinTone,
  SpriteAnimName,
} from '../game/types';
import { SpritePreview } from './SpritePreview';
import { FacePortrait } from './FacePortrait';
import {
  PORTRAIT_CATEGORIES,
  PORTRAIT_BOXES,
  getDefaultPortraitForAppearance,
  getFilteredPortraitIds,
} from '../game/facePortraits';

interface TitleScreenProps {
  atlas: SpriteAtlas | null;
  onStart: (
    playerName: string,
    classId: CharacterClassId,
    appearance: PlayerAppearance
  ) => void;
}

const STORAGE_KEY = 'cronicas_iliac_accounts_v1';

const DEFAULT_ACCOUNTS: SavedHeroAccount[] = [
  {
    id: 'kaelen-default',
    name: 'Aventureiro',
    classId: 'knight',
    className: 'Cavaleiro da Ordem',
    level: 1,
    gold: 90,
    appearance: {
      gender: 'homem',
      race: 'humano',
      hairStyle: 'curto',
      hairColor: 'castanho',
      skinTone: 'claro',
      eyeColor: 'castanho',
      portraitId: 1,
    },
    createdAt: Date.now() - 3600000,
    lastPlayedAt: Date.now() - 1800000,
  },
  {
    id: 'lyra-default',
    name: 'Aventureiro',
    classId: 'nightblade',
    className: 'Cavaleiro da Ordem',
    level: 1,
    gold: 90,
    appearance: {
      gender: 'mulher',
      race: 'elfo',
      hairStyle: 'longo',
      hairColor: 'castanho',
      skinTone: 'claro',
      eyeColor: 'castanho',
      portraitId: 86,
    },
    createdAt: Date.now() - 7200000,
    lastPlayedAt: Date.now() - 3600000,
  },
];

const PREVIEW_ANIMS: { anim: SpriteAnimName; label: string }[] = [
  { anim: 'IDLE', label: 'Guarda' },
  { anim: 'WALK_FORWARD', label: 'Andar' },
  { anim: 'WALK', label: 'Lado' },
  { anim: 'ATTACK_SWORD', label: 'Espada' },
  { anim: 'DEFEND', label: 'Escudo' },
];

export function TitleScreen({ atlas, onStart }: TitleScreenProps) {
  // Accounts screen vs Character Creation screen
  const [screenMode, setScreenMode] = useState<'SELECT_ACCOUNT' | 'CREATE_CHARACTER'>('SELECT_ACCOUNT');
  const [accounts, setAccounts] = useState<SavedHeroAccount[]>([]);

  // Character Creation States
  const [playerName, setPlayerName] = useState('Aventureiro');
  const [selectedClass, setSelectedClass] = useState<CharacterClassId>('knight');
  const [gender, setGender] = useState<PlayerGender>('homem');
  const [race, setRace] = useState<PlayerRace>('humano');
  const [hairStyle, setHairStyle] = useState<HairStyle>('curto');
  const [hairColor, setHairColor] = useState<HairColor>('castanho');
  const [eyeColor, setEyeColor] = useState<EyeColor>('castanho');
  const [skinTone, setSkinTone] = useState<SkinTone>('claro');
  const [selectedPortraitId, setSelectedPortraitId] = useState<number>(1);
  const [portraitCategoryTab, setPortraitCategoryTab] = useState<string>('recommended');

  // Preview States
  const [previewAnim, setPreviewAnim] = useState<SpriteAnimName>('IDLE');
  const [previewView, setPreviewView] = useState<PlayerViewDir>('front');

  // Load saved accounts from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAccounts(parsed);
          return;
        }
      }
      // If no accounts exist yet, initialize default slots
      setAccounts(DEFAULT_ACCOUNTS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ACCOUNTS));
    } catch {
      setAccounts(DEFAULT_ACCOUNTS);
    }
  }, []);

  const saveAccountsToStorage = (updated: SavedHeroAccount[]) => {
    setAccounts(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.warn('Falha ao salvar contas:', err);
    }
  };

  const handleDeleteAccount = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = accounts.filter((a) => a.id !== id);
    saveAccountsToStorage(updated);
  };

  const handleSelectAccount = (account: SavedHeroAccount) => {
    // Update last played
    const updated = accounts.map((a) =>
      a.id === account.id ? { ...a, lastPlayedAt: Date.now() } : a
    );
    saveAccountsToStorage(updated);
    onStart(account.name, account.classId, account.appearance);
  };

  const handleFinishCreation = () => {
    const preset = CLASS_PRESETS.find((c) => c.id === selectedClass) || CLASS_PRESETS[0];
    const newAppearance: PlayerAppearance = {
      gender,
      race,
      hairStyle,
      hairColor,
      skinTone,
      eyeColor,
      portraitId: selectedPortraitId,
    };
    const newAccount: SavedHeroAccount = {
      id: `hero-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: playerName.trim() || 'Aventureiro',
      classId: selectedClass,
      className: preset.name,
      level: 1,
      gold: preset.startingGold,
      appearance: newAppearance,
      createdAt: Date.now(),
      lastPlayedAt: Date.now(),
    };

    const updated = [newAccount, ...accounts];
    saveAccountsToStorage(updated);
    onStart(newAccount.name, newAccount.classId, newAppearance);
  };

  const currentAppearance: PlayerAppearance = {
    gender,
    race,
    hairStyle,
    hairColor,
    skinTone,
    eyeColor,
    portraitId: selectedPortraitId,
  };

  const currentPreset =
    CLASS_PRESETS.find((c) => c.id === selectedClass) || CLASS_PRESETS[0];

  const previewLook = {
    classId: selectedClass,
    weaponKind: inferWeaponKind(currentPreset.startingWeapon),
    weaponDrawn: true,
    helmetStyle: null, // Initial starting equipment is light: unhelmeted!
    armorStyle: inferArmorStyle(currentPreset.startingArmor, selectedClass),
    blocking: previewAnim === 'DEFEND',
    sneaking: previewAnim === 'SNEAK',
    appearance: currentAppearance,
  };

  // Adjust skin, eye, and portrait defaults when selecting Dark Elf or Elf
  const handleRaceChange = (r: PlayerRace) => {
    setRace(r);
    if (r === 'dark_elf') {
      setSkinTone('dark_elf');
      setEyeColor('carmesim');
      setHairColor('prateado');
      setSelectedPortraitId(
        getDefaultPortraitForAppearance({
          gender,
          race: r,
          skinTone: 'dark_elf',
          hairColor: 'prateado',
          eyeColor: 'carmesim',
          hairStyle,
        })
      );
    } else if (r === 'elfo') {
      setSkinTone('elfico');
      setHairColor('loiro');
      setEyeColor('azul');
      setSelectedPortraitId(
        getDefaultPortraitForAppearance({
          gender,
          race: r,
          skinTone: 'elfico',
          hairColor: 'loiro',
          eyeColor: 'azul',
          hairStyle,
        })
      );
    } else {
      setSkinTone('claro');
      setHairColor('castanho');
      setEyeColor('castanho');
      setSelectedPortraitId(
        getDefaultPortraitForAppearance({
          gender,
          race: r,
          skinTone: 'claro',
          hairColor: 'castanho',
          eyeColor: 'castanho',
          hairStyle,
        })
      );
    }
  };

  const handleGenderChange = (g: PlayerGender) => {
    setGender(g);
    setSelectedPortraitId(
      getDefaultPortraitForAppearance({
        gender: g,
        race,
        skinTone,
        hairColor,
        eyeColor,
        hairStyle,
      })
    );
  };

  const filteredPortraitIds = getFilteredPortraitIds(gender, race);
  const visiblePortraitIds =
    portraitCategoryTab === 'recommended'
      ? filteredPortraitIds
      : portraitCategoryTab === 'all'
        ? PORTRAIT_BOXES.map((p) => p.id)
        : PORTRAIT_CATEGORIES.find((c) => c.id === portraitCategoryTab)?.portraitIds ||
          filteredPortraitIds;

  // =========================================================================
  // Screen 1: SELECIONAR CONTA (matching image_64c98b06.png)
  // =========================================================================
  if (screenMode === 'SELECT_ACCOUNT') {
    return (
      <div className="min-h-screen w-full bg-[#0d0a08] text-[#e6dccb] flex flex-col p-4 md:p-8 select-none">
        <div className="max-w-4xl w-full mx-auto flex-1 flex flex-col justify-between">
          {/* Header */}
          <div className="text-center pt-4 pb-8">
            <p className="text-xs tracking-widest text-[#a88a5b] uppercase mb-1">
              Selecione sua conta · Baía de Iliac
            </p>
            <h1 className="font-display text-2xl md:text-4xl font-bold tracking-wide text-[#f2e7d5] mb-2">
              CRÔNICAS DE ILIAC — SELECIONAR CONTA
            </h1>
            <p className="text-xs md:text-sm text-[#9e8f7a] max-w-lg mx-auto">
              Escolha um herói para continuar a expedição, ou crie um novo aventureiro.
            </p>
          </div>

          {/* Account Cards Grid */}
          <div className="flex-1 flex flex-col justify-center">
            {accounts.length === 0 ? (
              <div className="text-center py-12 text-[#8c7b68] text-sm">
                Nenhum herói salvo. Clique abaixo para forjar seu primeiro aventureiro!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl w-full mx-auto">
                {accounts.map((acc) => {
                  const genderLabel = acc.appearance.gender === 'mulher' ? 'Mulher' : 'Homem';
                  const raceLabel =
                    acc.appearance.race === 'dark_elf'
                      ? 'Dark Elfo'
                      : acc.appearance.race === 'elfo'
                        ? 'Elfo'
                        : 'Humano';
                  const traits = `${genderLabel} · ${raceLabel} · ${acc.appearance.hairColor} · olhos ${acc.appearance.eyeColor || 'castanho'}`;

                  return (
                    <div
                      key={acc.id}
                      onClick={() => handleSelectAccount(acc)}
                      className="group bg-[#16120e] hover:bg-[#1f1914] border border-[#3e3124] hover:border-[#c5954b] rounded-md p-3.5 flex items-center justify-between gap-3 shadow-[0_6px_18px_rgba(0,0,0,0.6)] cursor-pointer transition-all"
                    >
                      {/* Left: Square Portrait Frame */}
                      <div className="relative shrink-0 w-14 h-16 sm:w-16 sm:h-20 bg-[#0f0c09] border-2 border-[#755b3c] group-hover:border-[#c5954b] rounded-sm flex items-center justify-center overflow-hidden transition-colors">
                        <FacePortrait
                          classId={acc.classId}
                          appearance={acc.appearance}
                          helmetStyle={null}
                          size={52}
                        />
                        <span className="absolute bottom-0 right-0 bg-[#0f0c09]/90 border-t border-l border-[#c5954b] px-1 text-[9px] font-mono-tabular text-[#e8b968]">
                          Nv {acc.level}
                        </span>
                      </div>

                      {/* Middle: Info */}
                      <div className="flex-1 min-w-0 flex flex-col justify-center">
                        <div className="flex items-center justify-between">
                          <h3 className="font-display text-sm md:text-base font-bold text-[#f2e7d5] tracking-wide uppercase truncate">
                            {acc.name}
                          </h3>
                          <button
                            type="button"
                            onClick={(e) => handleDeleteAccount(acc.id, e)}
                            title="Excluir Herói"
                            className="p-1 text-[#8c7b68] hover:text-[#e85848] rounded hover:bg-[#281b17] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#d4a359] font-medium truncate mt-0.5">
                          {acc.className}
                        </p>
                        <p className="text-[11px] text-[#8e806b] truncate mt-0.5">
                          {traits}
                        </p>

                        <button
                          type="button"
                          onClick={() => handleSelectAccount(acc)}
                          className="mt-2.5 inline-flex items-center justify-center gap-1.5 py-1 px-3 bg-[#261d15] group-hover:bg-[#8c6228] text-[#e8b968] group-hover:text-[#fbf5ea] border border-[#523e2b] group-hover:border-[#c5954b] rounded-sm font-display text-xs font-semibold tracking-wider transition-colors cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>ENTRAR</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Actions: Create New Character */}
          <div className="pt-8 pb-4 text-center">
            <button
              type="button"
              onClick={() => setScreenMode('CREATE_CHARACTER')}
              className="inline-flex items-center justify-center gap-2 py-3 px-8 bg-[#18130e] hover:bg-[#2a2016] text-[#e8b968] hover:text-[#fff4dc] border border-[#6d5135] hover:border-[#d4a359] rounded-sm font-display text-sm font-semibold tracking-wider shadow-[0_4px_16px_rgba(0,0,0,0.5)] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>CRIAR NOVO PERSONAGEM</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // Screen 2: CRIAÇÃO DE PERSONAGEM (matching image_72ba3793.png)
  // =========================================================================
  return (
    <div className="min-h-screen w-full bg-[#0e0c0a] text-[#e6dccb] flex flex-col p-3 md:p-6 select-none overflow-y-auto">
      <div className="max-w-4xl w-full mx-auto flex-1 flex flex-col gap-4">
        {/* Header */}
        <header className="border-b border-[#34291f] pb-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] tracking-widest text-[#b59767] uppercase mb-0.5">
              Primeiro Acesso · Forje seu herói da Baía de Iliac
            </p>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-wide text-[#f2e7d5]">
              CRÔNICAS DE ILIAC — CRIAÇÃO DE PERSONAGEM
            </h1>
            <p className="text-xs text-[#a89a84] mt-1 leading-relaxed">
              Escolha homem ou mulher, estilo e cor do cabelo, cor dos olhos e sua vocação. A armadura inicial vem leve: sem capacete e sem capa.
            </p>
          </div>

          {accounts.length > 0 && (
            <button
              type="button"
              onClick={() => setScreenMode('SELECT_ACCOUNT')}
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#17130f] hover:bg-[#221a14] border border-[#3c3024] rounded text-xs text-[#b59767] hover:text-[#f2e7d5] transition-colors cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Contas</span>
            </button>
          )}
        </header>

        {/* Center Character Preview Portlet (matching image_72ba3793.png) */}
        <div className="w-full bg-[#14100c] border border-[#3e3124] rounded-md p-4 flex flex-col items-center justify-center relative shadow-[0_8px_24px_rgba(0,0,0,0.7)]">
          <div className="relative flex flex-col items-center">
            <SpritePreview
              atlas={atlas}
              anim={previewAnim}
              playerLook={previewLook}
              view={previewView}
              width={160}
              height={180}
            />
            <p className="font-display text-xs text-[#b59767] tracking-wider mt-1">
              Herói · {currentPreset.name}
            </p>
          </div>

          {/* Facing Direction Controls */}
          <div className="flex items-center gap-1.5 mt-2">
            {(['front', 'back', 'side'] as PlayerViewDir[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setPreviewView(v)}
                className={`px-2.5 py-0.5 text-xs rounded-sm cursor-pointer border ${
                  previewView === v
                    ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]'
                    : 'bg-[#17130f] text-[#b4a58d] border-[#32281e]'
                }`}
              >
                {v === 'front' ? 'Frente' : v === 'back' ? 'Costas' : 'Lado'}
              </button>
            ))}
          </div>

          {/* Animation Cycle Buttons */}
          <div className="flex items-center gap-1 mt-2 flex-wrap justify-center">
            {PREVIEW_ANIMS.map((item) => (
              <button
                key={item.anim}
                type="button"
                onClick={() => setPreviewAnim(item.anim)}
                className={`px-2 py-0.5 text-[11px] rounded-sm cursor-pointer border transition-colors ${
                  previewAnim === item.anim
                    ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]'
                    : 'bg-[#1b1611] text-[#b4a58d] border-[#32281e]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Hero Customization Form (Aparência do Herói) */}
        <section className="bg-[#14100c] border border-[#3e3124] rounded-md p-4 flex flex-col gap-4 shadow-[0_6px_20px_rgba(0,0,0,0.5)]">
          <div className="flex items-center justify-between border-b border-[#2d2218] pb-2">
            <h2 className="font-display text-sm md:text-base font-semibold text-[#f2e7d5] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#d4a359]" />
              Aparência do Herói
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#a89a84]">Retrato Final:</span>
              <div className="w-9 h-9 border border-[#c5954b] rounded overflow-hidden">
                <FacePortrait
                  classId={selectedClass}
                  appearance={currentAppearance}
                  helmetStyle={null}
                  size={36}
                />
              </div>
            </div>
          </div>

          {/* Gender (Sexo) */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-[#d4a359] font-medium">Sexo:</span>
            <div className="grid grid-cols-2 gap-2">
              {(['homem', 'mulher'] as PlayerGender[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleGenderChange(g)}
                  className={`py-2 text-xs md:text-sm font-display tracking-wider rounded-sm border cursor-pointer transition-all ${
                    gender === g
                      ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b] shadow'
                      : 'bg-[#1b1611] text-[#9e8f7a] border-[#32281e] hover:border-[#5a442e]'
                  }`}
                >
                  {g === 'homem' ? 'Homem' : 'Mulher'}
                </button>
              ))}
            </div>
          </div>

          {/* Race (Raça) */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-[#d4a359] font-medium">Raça:</span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'humano', label: 'Humano', desc: 'Resistente e adaptável' },
                  { id: 'elfo', label: 'Elfo', desc: 'Orelhas pontudas e agilidade' },
                  { id: 'dark_elf', label: 'Dark Elfo', desc: 'Pele cinzenta e olhos rubros' },
                ] as { id: PlayerRace; label: string; desc: string }[]
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleRaceChange(r.id)}
                  className={`py-1.5 px-2 rounded-sm border cursor-pointer text-left transition-all ${
                    race === r.id
                      ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b] shadow'
                      : 'bg-[#1b1611] text-[#9e8f7a] border-[#32281e] hover:border-[#5a442e]'
                  }`}
                >
                  <div className="font-display text-xs font-semibold">{r.label}</div>
                  <div className="text-[10px] text-[#b59767] truncate mt-0.5">{r.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Portrait Selection Gallery from Folha de sprites de rostos medievais */}
          <div className="flex flex-col gap-2 pt-2 border-t border-[#2d2218]">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-[#d4a359] font-medium flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#e8b968]" />
                  Rosto do Herói (Retratos Clássicos — 187 Opções):
                </span>
                <p className="text-[11px] text-[#8e806b]">
                  Escolha o rosto para o topo da tela e a ficha. Use os filtros por raça e gênero ou veja a galeria completa.
                </p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono-tabular text-[#a89a84] bg-[#0d0a08] px-1.5 py-0.5 border border-[#3e3124] rounded">
                  Retrato #{selectedPortraitId + 1}
                </span>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 flex-wrap text-xs">
              <button
                type="button"
                onClick={() => setPortraitCategoryTab('recommended')}
                className={`px-2.5 py-1 rounded-sm border cursor-pointer transition-colors ${
                  portraitCategoryTab === 'recommended'
                    ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]'
                    : 'bg-[#17130f] text-[#8e806b] border-[#2e241b] hover:border-[#4d3c2b]'
                }`}
              >
                Recomendados ({filteredPortraitIds.length})
              </button>
              {PORTRAIT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setPortraitCategoryTab(cat.id)}
                  className={`px-2.5 py-1 rounded-sm border cursor-pointer transition-colors ${
                    portraitCategoryTab === cat.id
                      ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]'
                      : 'bg-[#17130f] text-[#8e806b] border-[#2e241b] hover:border-[#4d3c2b]'
                  }`}
                >
                  {cat.label} ({cat.portraitIds.length})
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPortraitCategoryTab('all')}
                className={`px-2.5 py-1 rounded-sm border cursor-pointer transition-colors ${
                  portraitCategoryTab === 'all'
                    ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]'
                    : 'bg-[#17130f] text-[#8e806b] border-[#2e241b] hover:border-[#4d3c2b]'
                }`}
              >
                Todos (187)
              </button>
            </div>

            {/* Portrait Grid with scroll */}
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-2 p-2.5 bg-[#0d0a08] border border-[#2e241b] rounded-sm max-h-56 overflow-y-auto">
              {visiblePortraitIds.map((pid) => {
                const isSelected = selectedPortraitId === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => setSelectedPortraitId(pid)}
                    className={`relative p-1 rounded-sm border cursor-pointer flex flex-col items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-[#2e2014] border-[#d4a359] shadow-[0_0_12px_rgba(212,163,89,0.5)] scale-105 z-10'
                        : 'bg-[#15110d] border-[#382b1e] hover:border-[#755b3c] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <FacePortrait
                      portraitId={pid}
                      size={44}
                    />
                    <span className="text-[9px] font-mono-tabular text-[#a89a84] mt-0.5">
                      #{pid + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hair Style with Mini Portrait Thumbnails (matching image_72ba3793.png) */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-[#d4a359] font-medium">Estilo do Cabelo:</span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {(
                [
                  { id: 'rapado', label: 'Raspado' },
                  { id: 'curto', label: 'Curto' },
                  { id: 'moicano', label: 'Moicano' },
                  { id: 'longo', label: 'Longo' },
                  { id: 'tranca', label: 'Trança' },
                ] as { id: HairStyle; label: string }[]
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setHairStyle(st.id)}
                  className={`p-1.5 rounded-sm border cursor-pointer flex flex-col items-center gap-1 transition-all ${
                    hairStyle === st.id
                      ? 'bg-[#291f15] text-[#fbf5ea] border-[#c5954b] shadow'
                      : 'bg-[#17130f] text-[#8e806b] border-[#2e241b] hover:border-[#5a442e]'
                  }`}
                >
                  <div className="w-10 h-10 border border-[#483928] rounded overflow-hidden">
                    <FacePortrait
                      classId={selectedClass}
                      appearance={{ ...currentAppearance, hairStyle: st.id }}
                      helmetStyle={null}
                      size={40}
                    />
                  </div>
                  <span className="text-[11px] font-medium">{st.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Hair Color (Cor do Cabelo) */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-[#d4a359] font-medium">Cor do Cabelo:</span>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
              {(
                [
                  { id: 'castanho', label: 'Castanho', color: '#5c3822' },
                  { id: 'preto', label: 'Preto', color: '#1c1716' },
                  { id: 'loiro', label: 'Loiro', color: '#d8b056' },
                  { id: 'ruivo', label: 'Ruivo', color: '#a8421c' },
                  { id: 'grisalho', label: 'Grisalho', color: '#9ea6ad' },
                  { id: 'prateado', label: 'Prateado', color: '#e4ebf2' },
                  { id: 'azul', label: 'Azul', color: '#2b537d' },
                ] as { id: HairColor; label: string; color: string }[]
              ).map((hc) => (
                <button
                  key={hc.id}
                  type="button"
                  onClick={() => setHairColor(hc.id)}
                  className={`py-1.5 px-2 rounded-sm border cursor-pointer flex items-center justify-center gap-1.5 transition-all ${
                    hairColor === hc.id
                      ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]'
                      : 'bg-[#18130e] text-[#a39580] border-[#2e241b]'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/40"
                    style={{ backgroundColor: hc.color }}
                  />
                  <span className="text-[11px] truncate">{hc.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Eye Color (Cor dos Olhos) */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-[#d4a359] font-medium">Cor dos Olhos:</span>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
              {(
                [
                  { id: 'castanho', label: 'Castanho', color: '#3e2715' },
                  { id: 'azul', label: 'Azul', color: '#3b82f6' },
                  { id: 'verde', label: 'Verde', color: '#10b981' },
                  { id: 'dourado', label: 'Dourado', color: '#eab308' },
                  { id: 'carmesim', label: 'Carmesim', color: '#dc2626' },
                ] as { id: EyeColor; label: string; color: string }[]
              ).map((ec) => (
                <button
                  key={ec.id}
                  type="button"
                  onClick={() => setEyeColor(ec.id)}
                  className={`py-1.5 px-2 rounded-sm border cursor-pointer flex items-center justify-center gap-1.5 transition-all ${
                    eyeColor === ec.id
                      ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]'
                      : 'bg-[#18130e] text-[#a39580] border-[#2e241b]'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/40"
                    style={{ backgroundColor: ec.color }}
                  />
                  <span className="text-[11px] truncate">{ec.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Skin Tone (Tom de Pele) */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-[#d4a359] font-medium">Tom de Pele:</span>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {(
                [
                  { id: 'claro', label: 'Claro', color: '#ecc8a6' },
                  { id: 'bronzeado', label: 'Bronzeado', color: '#c99163' },
                  { id: 'palido', label: 'Pálido', color: '#f0ded4' },
                  { id: 'escuro', label: 'Escuro', color: '#6e4528' },
                  { id: 'elfico', label: 'Élfico', color: '#f2e0c2' },
                  { id: 'dark_elf', label: 'Dark Elf', color: '#565d6e' },
                ] as { id: SkinTone; label: string; color: string }[]
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSkinTone(st.id)}
                  className={`py-1.5 px-2 rounded-sm border cursor-pointer flex items-center justify-center gap-1.5 transition-all ${
                    skinTone === st.id
                      ? 'bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]'
                      : 'bg-[#18130e] text-[#a39580] border-[#2e241b]'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/40"
                    style={{ backgroundColor: st.color }}
                  />
                  <span className="text-[11px] truncate">{st.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Vocação / 7 Classes */}
          <div className="flex flex-col gap-1.5 pt-2 border-t border-[#2d2218]">
            <span className="text-xs text-[#d4a359] font-medium">Vocação (Classe Inicial):</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CLASS_PRESETS.map((cls) => {
                const active = cls.id === selectedClass;
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => setSelectedClass(cls.id)}
                    className={`p-2 rounded-sm border text-left cursor-pointer transition-all ${
                      active
                        ? 'bg-[#291f15] border-[#c5954b] shadow'
                        : 'bg-[#17130f] border-[#2e241b] hover:border-[#5a442e]'
                    }`}
                  >
                    <div className="font-display text-xs font-semibold text-[#f2e7d5] truncate">
                      {cls.name}
                    </div>
                    <div className="text-[10px] text-[#b59767] truncate mt-0.5">
                      {cls.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Name & Confirmation Footer */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-3 border-t border-[#2d2218]">
            <div className="w-full sm:flex-1">
              <label className="text-[11px] text-[#b59767] block mb-1">Nome do Herói:</label>
              <input
                type="text"
                maxLength={24}
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="w-full bg-[#0d0a08] border border-[#3e3124] rounded-sm px-3 py-2 text-sm text-[#f2e7d5] focus:outline-none focus:border-[#c5954b]"
                placeholder="Nome do seu herói..."
              />
            </div>

            <button
              type="button"
              onClick={handleFinishCreation}
              className="w-full sm:w-auto px-8 py-2.5 bg-[#8c6228] hover:bg-[#a67430] text-[#fbf5ea] border border-[#d4a359] rounded-sm font-display text-sm font-semibold tracking-wider shadow-[0_4px_16px_rgba(0,0,0,0.5)] cursor-pointer transition-all mt-auto sm:mt-5"
            >
              CRIAR E INICIAR EXPEDIÇÃO
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
