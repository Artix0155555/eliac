import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Backpack,
  Compass,
  Eye,
  EyeOff,
  FlaskConical,
  Hand,
  Map as MapIcon,
  Maximize2,
  Moon,
  RotateCcw,
  ScrollText,
  Shield,
  Smartphone,
  Sword,
  User,
  Volume2,
  VolumeX,
  Waves,
  X,
} from 'lucide-react';
import { AutomapModal } from './components/AutomapModal';
import { CharacterSheetModal } from './components/CharacterSheetModal';
import { CraftingModal } from './components/CraftingModal';
import { DialogueModal } from './components/DialogueModal';
import { FacePortrait } from './components/FacePortrait';
import { InventoryModal } from './components/InventoryModal';
import { MobileControls } from './components/MobileControls';
import { SkillIcon } from './components/SkillIcon';
import { SpritePreview } from './components/SpritePreview';
import { TitleScreen } from './components/TitleScreen';
import { getClassSkills } from './game/classSkills';
import {
  calculateRepairCost,
  countReagent,
  executeCraftRecipe,
  type CraftingRecipe,
  type EnchantmentDefinition,
} from './game/crafting';
import { generateFloor, spawnNightCreatures } from './game/dungeonGen';
import {
  getFloorBiome,
  getFloorBiomeAt,
  getFloorExplored,
  getFloorTile,
  InfiniteWorldManager,
  sampleFloorElevation,
  setFloorExplored,
  setFloorTile,
} from './game/infiniteWorld';
import { getKingdomAtWorld, KINGDOM_DEFS } from './game/kingdoms';
import { addItemToInventory, createInitialPlayer } from './game/playerPresets';
import { buildPlayerSpriteConfig, inferHelmetStyle, inferWeaponKind } from './game/playerSprite';
import {
  RaycastRenderer,
  RENDER_H,
  RENDER_W,
} from './game/raycaster';
import { soundFx } from './game/sound';
import { loadSpriteAtlas, type SpriteAtlas } from './game/spriteSheet';
import type {
  BiomeKind,
  CharacterClassId,
  ComplexNpc,
  DiscoveredLocation,
  DungeonEnemy,
  DungeonFloor,
  GameItem,
  GameState,
  KingdomId,
  LogEntry,
  PlayerAppearance,
  PlayerState,
  Projectile,
  Quest,
  SpriteAnimName,
  WeatherKind,
  WorldAnimal,
  WorldVfx,
  WorldVfxKind,
} from './game/types';

function getCompassLabel(angle: number): string {
  const dirs = ['L', 'SE', 'S', 'SO', 'O', 'NO', 'N', 'NE'];
  const norm = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const idx = Math.round((norm / (Math.PI * 2)) * 8) % 8;
  return dirs[idx];
}

function isTileSolidForMove(floor: DungeonFloor, gx: number, gy: number): boolean {
  const ox = floor.originX ?? 0;
  const oy = floor.originY ?? 0;
  if (!floor.isInfinite && (gx < ox || gy < oy || gx >= ox + floor.width || gy >= oy + floor.height)) {
    return true;
  }
  const tile = getFloorTile(floor, gx, gy);
  if (tile === 0 || tile === 7 || tile === 8) return false;
  if (tile === 4 || tile === 5) {
    return (floor.openDoors[`${gx},${gy}`] ?? 0) < 0.8;
  }
  return true;
}

const WEATHER_LABELS: Record<WeatherKind, string> = {
  clear: 'Céu Limpo',
  mist: 'Neblina',
  rain: 'Chuva',
  storm: 'Tempestade',
  snow: 'Neve',
};

const BIOME_LABELS: Record<BiomeKind, string> = {
  city: 'Cidade',
  plains: 'Planícies',
  forest: 'Floresta',
  hills: 'Morros',
  mountain: 'Montanhas',
  water: 'Lago',
  desert: 'Deserto',
  swamp: 'Pântano',
  tundra: 'Tundra Nevada',
  volcanic: 'Terras Vulcânicas',
  ruins: 'Ruínas Antigas',
  temple: 'Templo',
};

function formatTimeOfDay(hour: number): string {
  const h = Math.floor(((hour % 24) + 24) % 24);
  const m = Math.floor((hour - Math.floor(hour)) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export default function App() {
  const [atlas, setAtlas] = useState<SpriteAtlas | null>(null);
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [muted, setMuted] = useState(false);

  // React UI mirrors synced from mutable simulation refs
  const [hudPlayer, setHudPlayer] = useState<PlayerState>(() =>
    createInitialPlayer('Sir Kaelen', 'knight')
  );
  const [hudFloor, setHudFloor] = useState<DungeonFloor>(() => generateFloor(0).floor);
  const [hudTimeOfDay, setHudTimeOfDay] = useState<number>(10.5);
  const [hudWeather, setHudWeather] = useState<WeatherKind>('clear');
  const [craftTab, setCraftTab] = useState<'alchemy' | 'forge' | 'repair' | 'enchant'>('alchemy');
  const [quests, setQuests] = useState<Quest[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [activeNpc, setActiveNpc] = useState<ComplexNpc | null>(null);
  const [contextPrompt, setContextPrompt] = useState<string>('');
  const [sheetTab, setSheetTab] = useState<'stats' | 'quests' | 'bestiary'>('stats');
  const [revealedSecrets, setRevealedSecrets] = useState<
    { x: number; y: number; label: string }[]
  >([]);
  const [statsSummary, setStatsSummary] = useState({
    deepestFloor: 0,
    enemiesSlain: 0,
    questsCompleted: 0,
  });
  const [mobileControls, setMobileControls] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024;
  });
  const [showChronicles, setShowChronicles] = useState(false);

  // Simulation Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const minimapRef = useRef<HTMLCanvasElement | null>(null);
  const rendererRef = useRef<RaycastRenderer | null>(null);
  const playerRef = useRef<PlayerState>(hudPlayer);
  const worldRef = useRef<InfiniteWorldManager | null>(null);
  const dungeonFloorsRef = useRef<Map<string, DungeonFloor>>(new Map());
  const activePortalRef = useRef<{
    portalId: string;
    portalName: string;
    theme: DungeonFloor['theme'];
    kingdomId: KingdomId;
    entryX: number;
    entryY: number;
    entryAngle: number;
  } | null>(null);
  const lastChunkKeyRef = useRef<string>('1,1');
  const lastKingdomRef = useRef<KingdomId>('daggerford');
  const floorsRef = useRef<Record<number, DungeonFloor>>({});
  const currentDepthRef = useRef<number>(0);
  const timeOfDayRef = useRef<number>(10.5);
  const weatherRef = useRef<WeatherKind>('clear');
  const weatherTimerRef = useRef<number>(52);
  const nightNotifiedRef = useRef<boolean>(false);
  const drownTickRef = useRef<number>(0);
  const questsRef = useRef<Quest[]>([]);
  const projectilesRef = useRef<Projectile[]>([]);
  const vfxRef = useRef<WorldVfx[]>([]);
  const keysRef = useRef<Record<string, boolean>>({});
  const touchMoveRef = useRef<{ forward: number; strafe: number }>({ forward: 0, strafe: 0 });
  const touchBlockRef = useRef<boolean>(false);
  const swingRef = useRef<{ active: boolean; heavy: boolean; progress: number }>({
    active: false,
    heavy: false,
    progress: 0,
  });
  const castGlowRef = useRef<number>(0);
  const stepAccumRef = useRef<number>(0);
  const logIdRef = useRef<number>(1);
  const gameStateRef = useRef<GameState>(gameState);
  const draggingRef = useRef<{
    active: boolean;
    pointerId: number | null;
    lastX: number;
    lastY: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    lastX: 0,
    lastY: 0,
    moved: false,
  });
  const enemiesSlainRef = useRef<number>(0);

  useEffect(() => {
    gameStateRef.current = gameState;
    if (gameState !== 'PLAYING') {
      keysRef.current = {};
      touchMoveRef.current = { forward: 0, strafe: 0 };
      touchBlockRef.current = false;
      draggingRef.current.active = false;
      draggingRef.current.pointerId = null;
    }
  }, [gameState]);

  useEffect(() => {
    questsRef.current = quests;
  }, [quests]);

  useEffect(() => {
    loadSpriteAtlas()
      .then((loaded) => setAtlas(loaded))
      .catch((err) => console.error('Falha ao carregar spritesheet:', err));
  }, []);

  const pushLog = useCallback(
    (text: string, tone: LogEntry['tone'] = 'info') => {
      logIdRef.current += 1;
      const entry: LogEntry = { id: logIdRef.current, text, tone };
      setLogs((prev) => [entry, ...prev].slice(0, 7));
    },
    []
  );

  const spawnVfx = useCallback(
    (
      kind: WorldVfxKind,
      x: number,
      y: number,
      options?: { zOffset?: number; scale?: number; duration?: number; flipX?: boolean }
    ) => {
      vfxRef.current.push({
        id: `vfx_${Date.now()}_${Math.random()}`,
        kind,
        x,
        y,
        zOffset: options?.zOffset ?? 0.42,
        scale: options?.scale ?? 0.72,
        age: 0,
        duration: options?.duration ?? 0.36,
        flipX: options?.flipX,
      });
    },
    []
  );

  const revealAroundPlayer = useCallback((floor: DungeonFloor, px: number, py: number) => {
    const cx = Math.floor(px);
    const cy = Math.floor(py);
    const world = floor.depth === 0 ? worldRef.current : null;
    for (let dy = -3; dy <= 3; dy++) {
      for (let dx = -3; dx <= 3; dx++) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (dx * dx + dy * dy <= 11) {
          setFloorExplored(floor, nx, ny, true, world);
        }
      }
    }
  }, []);

  const startNewExpedition = useCallback(
    (name: string, classId: CharacterClassId, appearance?: PlayerAppearance) => {
      soundFx.playChime();
      const initialPlayer = createInitialPlayer(name, classId, appearance);
      const world = new InfiniteWorldManager([]);
      worldRef.current = world;
      dungeonFloorsRef.current = new Map();
      activePortalRef.current = null;

      const synced = world.syncActiveWindow(32.5, 36.2);
      const floor = synced.floor;
      const starterQuests = world.getStarterQuests();
      lastChunkKeyRef.current = synced.currentChunk.key;
      lastKingdomRef.current = synced.currentChunk.kingdomId;

      initialPlayer.x = floor.spawnX;
      initialPlayer.y = floor.spawnY;
      initialPlayer.z = sampleFloorElevation(floor, initialPlayer.x, initialPlayer.y);
      initialPlayer.angle = floor.spawnAngle;
      initialPlayer.kingdomId = synced.currentChunk.kingdomId;
      revealAroundPlayer(floor, initialPlayer.x, initialPlayer.y);

      floorsRef.current = { 0: floor };
      currentDepthRef.current = 0;
      timeOfDayRef.current = 10.5;
      weatherRef.current = 'clear';
      weatherTimerRef.current = 52;
      nightNotifiedRef.current = false;
      playerRef.current = initialPlayer;
      projectilesRef.current = [];
      vfxRef.current = [];
      enemiesSlainRef.current = 0;

      setQuests(starterQuests);
      questsRef.current = starterQuests;
      setHudTimeOfDay(10.5);
      setHudWeather('clear');
      setHudPlayer({ ...initialPlayer });
      setHudFloor(floor);
      setRevealedSecrets([]);
      setStatsSummary({ deepestFloor: 0, enemiesSlain: 0, questsCompleted: 0 });
      setLogs([
        {
          id: 1,
          text: `Bem-vindo a ${floor.name} (câmera em 3ª Pessoa — [P] alterna). Explore reinos infinitos, ruínas antigas, masmorras, cidades e oficinas.`,
          tone: 'info',
        },
      ]);
      setGameState('PLAYING');
    },
    [revealAroundPlayer]
  );

  const descendOrAscend = useCallback(
    (targetDepth: number, portalHint?: { tx: number; ty: number }) => {
      if (targetDepth < 0) return;
      soundFx.playDoor();
      const p = playerRef.current;

      if (targetDepth === 0) {
        const world = worldRef.current;
        const ret = activePortalRef.current;
        const rx = ret ? ret.entryX : 32.5;
        const ry = ret ? ret.entryY : 20.5;
        const rAngle = ret ? ret.entryAngle : Math.PI / 2;
        if (world) {
          const synced = world.syncActiveWindow(rx, ry);
          floorsRef.current[0] = synced.floor;
          lastChunkKeyRef.current = synced.currentChunk.key;
          lastKingdomRef.current = synced.currentChunk.kingdomId;
          p.kingdomId = synced.currentChunk.kingdomId;
        }
        const overworld = floorsRef.current[0];
        currentDepthRef.current = 0;
        activePortalRef.current = null;
        p.x = rx;
        p.y = ry;
        p.angle = rAngle;
        p.z = sampleFloorElevation(overworld, rx, ry);
        p.diving = false;
        p.inWater = false;
        projectilesRef.current = [];
        vfxRef.current = [];
        revealAroundPlayer(overworld, p.x, p.y);
        setHudFloor({ ...overworld });
        pushLog(`Você retornou à superfície de ${overworld.name}.`, 'quest');
        return;
      }

      if (currentDepthRef.current === 0) {
        const curFloor = floorsRef.current[0];
        const px = portalHint ? portalHint.tx + 0.5 : p.x;
        const py = portalHint ? portalHint.ty + 0.5 : p.y;
        const foundPortal = curFloor.portals?.find(
          (pt) => Math.hypot(pt.x + 0.5 - px, pt.y + 0.5 - py) < 2.6
        );
        const kId = foundPortal?.kingdomId ?? curFloor.kingdomId ?? 'daggerford';
        activePortalRef.current = {
          portalId: foundPortal?.id ?? 'daggerford_catacombs',
          portalName: foundPortal?.name ?? 'Catacumbas de Daggerford',
          theme: foundPortal?.theme ?? KINGDOM_DEFS[kId].dungeonTheme,
          kingdomId: kId,
          entryX: p.x,
          entryY: p.y,
          entryAngle: p.angle,
        };
      }

      const portalMeta = activePortalRef.current;
      const floorKey = `${portalMeta?.portalId ?? 'daggerford_catacombs'}_d${targetDepth}`;
      let targetFloor = dungeonFloorsRef.current.get(floorKey);
      if (!targetFloor) {
        const gen = generateFloor(targetDepth, questsRef.current, {
          portalName: portalMeta?.portalName,
          theme: portalMeta?.theme,
          kingdomId: portalMeta?.kingdomId,
        });
        targetFloor = gen.floor;
        dungeonFloorsRef.current.set(floorKey, targetFloor);
        if (gen.newQuests.length > 0) {
          setQuests((prev) => [...prev, ...gen.newQuests]);
        }
      }

      floorsRef.current[targetDepth] = targetFloor;
      currentDepthRef.current = targetDepth;
      p.x = targetFloor.spawnX;
      p.y = targetFloor.spawnY;
      p.z = 0;
      p.diving = false;
      p.inWater = false;
      p.angle = targetFloor.spawnAngle;
      projectilesRef.current = [];
      vfxRef.current = [];
      revealAroundPlayer(targetFloor, p.x, p.y);
      setHudFloor({ ...targetFloor });
      setStatsSummary((s) => ({
        ...s,
        deepestFloor: Math.max(s.deepestFloor, targetDepth),
      }));
      pushLog(`Você chegou a ${targetFloor.name}.`, 'quest');
    },
    [pushLog, revealAroundPlayer]
  );

  const awardXp = useCallback(
    (amount: number) => {
      const p = playerRef.current;
      p.xp += amount;
      while (p.xp >= p.xpNext) {
        p.xp -= p.xpNext;
        p.level += 1;
        p.xpNext = Math.round(p.xpNext * 1.35);
        p.maxHp += 15;
        p.hp = p.maxHp;
        p.maxMp += 10;
        p.mp = p.maxMp;
        p.maxStamina += 10;
        p.stamina = p.maxStamina;
        p.attributes.strength += 2;
        p.attributes.agility += 2;
        p.attributes.intelligence += 2;
        soundFx.playChime();
        pushLog(`Nível ${p.level} alcançado! Atributos e reservas aumentaram.`, 'quest');
      }
    },
    [pushLog]
  );

  const performMeleeAttack = useCallback(
    (heavy: boolean) => {
      const p = playerRef.current;
      if (p.actionLock > 0 || p.hp <= 0) return;
      const stamCost = heavy ? 22 : 11;
      if (p.stamina < stamCost) {
        pushLog('Vigor insuficiente para atacar!', 'danger');
        return;
      }

      // Alternate combo strike between left and right side
      p.attackSide = p.attackSide === 'left' ? 'right' : 'left';

      const isUnarmed = !p.weaponDrawn;
      const wKind = isUnarmed ? 'dagger' : inferWeaponKind(p.equippedWeapon);
      p.stamina -= stamCost;
      p.blocking = false;
      p.animTimer = 0;

      if (!isUnarmed && wKind === 'bow') {
        p.actionLock = heavy ? 0.42 : 0.3;
        p.anim = 'ATTACK_BOW';
        swingRef.current = { active: true, heavy, progress: 0 };
        soundFx.playSwing(heavy);

        const sneakMult = p.sneaking ? 1.75 : 1.0;
        const heavyMult = heavy ? 1.45 : 1.0;
        const enchDmg = (p.equippedWeapon.enchantments ?? [])
          .filter((e) => e.stat === 'damage')
          .reduce((sum, e) => sum + e.bonus, 0);
        const durMult = p.equippedWeapon.durability === 0 ? 0.7 : 1.0;
        const dmg = Math.max(
          6,
          Math.round(
            (p.equippedWeapon.power +
              enchDmg +
              p.attributes.agility * 0.25 +
              p.skills.archery * 0.35) *
              heavyMult *
              sneakMult *
              durMult *
              (0.92 + Math.random() * 0.2)
          )
        );
        if (p.equippedWeapon.durability !== undefined) {
          const wearChance = p.equippedWeapon.tempered ? 0.5 : 1.0;
          if (Math.random() < wearChance) {
            p.equippedWeapon.durability = Math.max(0, p.equippedWeapon.durability - 1);
          }
        }

        projectilesRef.current.push({
          id: `arrow_${Date.now()}_${Math.random()}`,
          x: p.x + Math.cos(p.angle) * 0.4,
          y: p.y + Math.sin(p.angle) * 0.4,
          vx: Math.cos(p.angle) * 14,
          vy: Math.sin(p.angle) * 14,
          damage: dmg,
          fromPlayer: true,
          color: '#d4a359',
          life: 2.2,
          kind: 'arrow',
        });
        p.skills.archery = Math.min(99, p.skills.archery + (Math.random() < 0.28 ? 1 : 0));
        return;
      }

      p.actionLock = heavy ? 0.46 : 0.32;
      p.anim = heavy ? 'ATTACK_OVERHEAD' : 'ATTACK_SWORD';
      swingRef.current = { active: true, heavy, progress: 0 };
      soundFx.playSwing(heavy);

      const floor = floorsRef.current[currentDepthRef.current];
      const reach = wKind === 'dagger' ? (heavy ? 1.65 : 1.45) : heavy ? 1.85 : 1.65;
      const dirX = Math.cos(p.angle);
      const dirY = Math.sin(p.angle);
      spawnVfx(heavy ? 'heavy_slash' : 'slash', p.x + dirX * 0.72, p.y + dirY * 0.72, {
        zOffset: 0.48,
        scale: heavy ? 0.92 : 0.74,
        duration: heavy ? 0.32 : 0.24,
        flipX: p.attackSide === 'left',
      });

      let hitTarget: DungeonEnemy | ComplexNpc | WorldAnimal | null = null;
      let hitKind: 'enemy' | 'npc' | 'animal' = 'enemy';
      let bestDist = reach;

      for (const e of floor.enemies) {
        if (e.state === 'DEAD') continue;
        const dx = e.x - p.x;
        const dy = e.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist > bestDist) continue;
        const dot = (dx / Math.max(0.01, dist)) * dirX + (dy / Math.max(0.01, dist)) * dirY;
        if (dot > 0.62) {
          bestDist = dist;
          hitTarget = e;
          hitKind = 'enemy';
        }
      }

      if (!hitTarget && floor.animals) {
        for (const a of floor.animals) {
          if (a.dead) continue;
          const dx = a.x - p.x;
          const dy = a.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist > bestDist) continue;
          const dot = (dx / Math.max(0.01, dist)) * dirX + (dy / Math.max(0.01, dist)) * dirY;
          if (dot > 0.62) {
            bestDist = dist;
            hitTarget = a;
            hitKind = 'animal';
          }
        }
      }

      if (!hitTarget) {
        for (const npc of floor.npcs) {
          if (npc.dead) continue;
          const dx = npc.x - p.x;
          const dy = npc.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist > bestDist) continue;
          const dot = (dx / Math.max(0.01, dist)) * dirX + (dy / Math.max(0.01, dist)) * dirY;
          if (dot > 0.68) {
            bestDist = dist;
            hitTarget = npc;
            hitKind = 'npc';
          }
        }
      }

      if (hitTarget) {
        const sneakMult = p.sneaking ? 2.0 : 1.0;
        const heavyMult = heavy ? 1.55 : 1.0;
        const skillVal =
          wKind === 'axe'
            ? p.skills.heavyArms
            : wKind === 'staff'
              ? Math.max(p.skills.destruction, p.skills.longBlade)
              : p.skills.longBlade;
        const enchDmg = !isUnarmed
          ? (p.equippedWeapon.enchantments ?? [])
              .filter((e) => e.stat === 'damage')
              .reduce((sum, e) => sum + e.bonus, 0)
          : 0;
        const durMult = !isUnarmed && p.equippedWeapon.durability === 0 ? 0.7 : 1.0;
        const baseDmg = isUnarmed
          ? 6 + Math.floor(p.attributes.strength * 0.28)
          : p.equippedWeapon.power +
            enchDmg +
            Math.floor(p.attributes.strength * 0.22) +
            Math.floor(skillVal * 0.25);
        const dmg = Math.max(
          4,
          Math.round(baseDmg * heavyMult * sneakMult * durMult * (0.9 + Math.random() * 0.25))
        );

        soundFx.playHit();
        if (p.weaponDrawn && p.equippedWeapon && p.equippedWeapon.durability !== undefined) {
          const wearChance = p.equippedWeapon.tempered ? 0.5 : 1.0;
          if (Math.random() < wearChance) {
            p.equippedWeapon.durability = Math.max(0, p.equippedWeapon.durability - 1);
            if (p.equippedWeapon.durability === 0 && Math.random() < 0.35) {
              pushLog(`Aviso: ${p.equippedWeapon.name} está desgastada! Procure um Ferreiro.`, 'danger');
            }
          }
        }

        if (wKind === 'axe') {
          p.skills.heavyArms = Math.min(99, p.skills.heavyArms + (Math.random() < 0.24 ? 1 : 0));
        } else if (wKind === 'staff') {
          p.mp = Math.min(p.maxMp, p.mp + 4);
          p.skills.destruction = Math.min(99, p.skills.destruction + (Math.random() < 0.2 ? 1 : 0));
        } else {
          p.skills.longBlade = Math.min(99, p.skills.longBlade + (Math.random() < 0.2 ? 1 : 0));
        }

        if (hitKind === 'enemy') {
          const enemy = hitTarget as DungeonEnemy;
          enemy.hp -= dmg;
          enemy.state = 'HURT';
          enemy.anim = 'HURT';
          enemy.animTime = 0;
          enemy.stateTimer = 0.35;
          pushLog(
            `${p.sneaking ? 'Ataque Furtivo! ' : ''}Você feriu ${enemy.name} (${dmg} dano).`,
            'combat'
          );
          if (enemy.hp <= 0) {
            enemy.hp = 0;
            enemy.state = 'DEAD';
            enemy.anim = 'DIE';
            enemy.animTime = 0;
            p.gold += enemy.goldValue;
            enemiesSlainRef.current += 1;
            setStatsSummary((s) => ({ ...s, enemiesSlain: enemiesSlainRef.current }));

            // Bestiary tracking
            p.defeatedEnemies = p.defeatedEnemies || {};
            p.defeatedEnemies[enemy.archetype] = (p.defeatedEnemies[enemy.archetype] || 0) + 1;

            awardXp(enemy.xpValue);
            pushLog(
              `${enemy.name} tombou! +${enemy.goldValue} ouro · +${enemy.xpValue} XP. (Catalogado no Bestiário)`,
              'loot'
            );

            if (enemy.bountyQuestId) {
              setQuests((prev) =>
                prev.map((q) =>
                  q.id === enemy.bountyQuestId
                    ? { ...q, progress: q.goal }
                    : q
                )
              );
              pushLog('Contrato de caça atualizado — retorne ao contratante.', 'quest');
            }
          }
        } else if (hitKind === 'animal') {
          const animal = hitTarget as WorldAnimal;
          animal.hp -= dmg;
          if (animal.kind === 'boar' || animal.kind === 'wolf') {
            animal.aggressive = true;
          } else {
            animal.angle = Math.atan2(animal.y - p.y, animal.x - p.x);
            animal.isMoving = true;
            animal.wanderTimer = 2.5;
          }
          pushLog(`Você atingiu ${animal.name} (${dmg} dano).`, 'combat');
          if (animal.hp <= 0) {
            animal.hp = 0;
            animal.dead = true;
            const xpGain = animal.kind === 'rabbit' ? 12 : animal.kind === 'deer' ? 22 : 34;
            const goldGain = animal.kind === 'rabbit' ? 6 : animal.kind === 'deer' ? 14 : 20;
            p.gold += goldGain;
            awardXp(xpGain);
            pushLog(`${animal.name} abatido! +${goldGain} ouro · +${xpGain} XP.`, 'loot');
          }
        } else {
          const npc = hitTarget as ComplexNpc;
          npc.hp -= dmg;
          npc.hostile = true;
          npc.disposition = 0;
          npc.anim = 'HURT';
          npc.animTimer = 0;
          p.factionRep[npc.faction] = (p.factionRep[npc.faction] || 0) - 25;
          pushLog(`Você atacou ${npc.name} (${dmg} dano)! A facção reagiu.`, 'danger');
          if (npc.hp <= 0) {
            npc.hp = 0;
            npc.dead = true;
            npc.anim = 'DIE';
            npc.animTimer = 0;
            p.gold += 35;
            pushLog(`${npc.name} foi morto.`, 'danger');
          }
        }
      } else {
        // Check if bashing a locked door right in front
        const tx = Math.floor(p.x + dirX * 1.15);
        const ty = Math.floor(p.y + dirY * 1.15);
        if (getFloorTile(floor, tx, ty) === 5 && heavy) {
          setFloorTile(floor, tx, ty, 4, floor.depth === 0 ? worldRef.current : null);
          floor.openDoors[`${tx},${ty}`] = 1;
          soundFx.playDoor();
          pushLog('Você arrombou a porta trancada com um golpe pesado!', 'combat');
        }
      }
    },
    [awardXp, pushLog, spawnVfx]
  );

  const executeClassSkill = useCallback(
    (slotIndex: 0 | 1 | 2 | 3) => {
      const p = playerRef.current;
      if (p.actionLock > 0 || p.hp <= 0) return;
      const skill = getClassSkills(p.classId)[slotIndex];
      if (!skill) return;

      if (skill.resource === 'mp' && p.mp < skill.cost) {
        pushLog(`Magicka insuficiente para usar ${skill.name}.`, 'danger');
        return;
      }
      if (skill.resource === 'stamina' && p.stamina < skill.cost) {
        pushLog(`Vigor insuficiente para usar ${skill.name}!`, 'danger');
        return;
      }

      if (skill.resource === 'mp') p.mp -= skill.cost;
      else p.stamina -= skill.cost;
      p.blocking = false;

      const floor = floorsRef.current[currentDepthRef.current];
      const amuletPower =
        p.equippedAmulet?.name.includes('Sábio') ? p.equippedAmulet.power : 0;

      const damageEnemy = (
        enemy: DungeonEnemy,
        dmg: number,
        knockback = 0,
        stunTime = 0.42
      ) => {
        enemy.hp -= dmg;
        enemy.state = 'HURT';
        enemy.anim = 'HURT';
        enemy.animTime = 0;
        enemy.stateTimer = stunTime;
        if (knockback > 0 && floor) {
          const dist = Math.max(0.15, Math.hypot(enemy.x - p.x, enemy.y - p.y));
          const kx = enemy.x + ((enemy.x - p.x) / dist) * knockback;
          const ky = enemy.y + ((enemy.y - p.y) / dist) * knockback;
          if (!isTileSolidForMove(floor, Math.floor(kx), Math.floor(ky))) {
            enemy.x = kx;
            enemy.y = ky;
          }
        }
        if (enemy.hp <= 0) {
          enemy.hp = 0;
          enemy.state = 'DEAD';
          enemy.anim = 'DIE';
          enemy.animTime = 0;
          p.gold += enemy.goldValue;
          enemiesSlainRef.current += 1;
          setStatsSummary((s) => ({ ...s, enemiesSlain: enemiesSlainRef.current }));
          p.defeatedEnemies = p.defeatedEnemies || {};
          p.defeatedEnemies[enemy.archetype] = (p.defeatedEnemies[enemy.archetype] || 0) + 1;
          awardXp(enemy.xpValue);
          if (enemy.bountyQuestId) {
            const pq = worldRef.current?.pendingQuests.get(enemy.bountyQuestId);
            if (pq) pq.progress = pq.goal;
            setQuests((prev) =>
              prev.map((q) => (q.id === enemy.bountyQuestId ? { ...q, progress: q.goal } : q))
            );
          }
        }
      };

      const stepForward = (distance: number) => {
        if (!floor) return;
        const steps = 4;
        for (let s = 0; s < steps; s++) {
          const nx = p.x + Math.cos(p.angle) * (distance / steps);
          const ny = p.y + Math.sin(p.angle) * (distance / steps);
          if (!isTileSolidForMove(floor, Math.floor(nx), Math.floor(ny))) {
            p.x = nx;
            p.y = ny;
          } else {
            break;
          }
        }
      };

      switch (skill.behavior) {
        case 'projectile_fire':
        case 'projectile_frost':
        case 'projectile_shadow':
        case 'projectile_holy':
        case 'projectile_arrow':
        case 'projectile_axe': {
          p.actionLock = 0.34;
          p.anim =
            skill.behavior === 'projectile_arrow'
              ? 'ATTACK_BOW'
              : skill.behavior === 'projectile_axe'
                ? 'ATTACK_OVERHEAD'
                : 'CAST';
          p.animTimer = 0;
          if (skill.behavior !== 'projectile_arrow' && skill.behavior !== 'projectile_axe') {
            castGlowRef.current = 1;
            soundFx.playCast();
          } else {
            swingRef.current = { active: true, heavy: false, progress: 0 };
            soundFx.playSwing(skill.behavior === 'projectile_axe');
          }

          const projKind: Projectile['kind'] =
            skill.behavior === 'projectile_frost'
              ? 'frostbolt'
              : skill.behavior === 'projectile_shadow'
                ? 'shadow_bolt'
                : skill.behavior === 'projectile_holy'
                  ? 'holy_bolt'
                  : skill.behavior === 'projectile_arrow'
                    ? 'arrow'
                    : skill.behavior === 'projectile_axe'
                      ? 'axe_throw'
                      : 'firebolt';
          const speed =
            skill.behavior === 'projectile_frost' || skill.behavior === 'projectile_arrow'
              ? 11.4
              : skill.behavior === 'projectile_shadow'
                ? 10.6
                : 9.2;
          const color =
            skill.behavior === 'projectile_frost'
              ? '#78dcff'
              : skill.behavior === 'projectile_shadow'
                ? '#b784f5'
                : skill.behavior === 'projectile_holy'
                  ? '#f0cf6e'
                  : skill.behavior === 'projectile_arrow'
                    ? '#e6dccb'
                    : skill.behavior === 'projectile_axe'
                      ? '#d4dde6'
                      : '#f28b30';

          const dmg =
            skill.behavior === 'projectile_arrow'
              ? Math.round(16 + p.equippedWeapon.power * 0.7 + p.skills.archery * 0.38)
              : skill.behavior === 'projectile_axe'
                ? Math.round(18 + p.attributes.strength * 0.25 + p.skills.heavyArms * 0.34)
                : skill.behavior === 'projectile_shadow'
                  ? Math.round(
                      (16 + p.attributes.agility * 0.22 + p.skills.stealth * 0.28 + amuletPower) *
                        (p.sneaking ? 1.45 : 1)
                    )
                  : Math.round(
                      18 +
                        p.attributes.intelligence * 0.26 +
                        (skill.behavior === 'projectile_holy'
                          ? p.skills.restoration * 0.34
                          : p.skills.destruction * 0.36) +
                        amuletPower
                    );

          projectilesRef.current.push({
            id: `sk_${skill.id}_${Date.now()}_${Math.random()}`,
            x: p.x + Math.cos(p.angle) * 0.42,
            y: p.y + Math.sin(p.angle) * 0.42,
            vx: Math.cos(p.angle) * speed,
            vy: Math.sin(p.angle) * speed,
            damage: dmg,
            fromPlayer: true,
            color,
            life: 2.2,
            kind: projKind,
            label: skill.name,
            angle: p.angle,
          });
          if (skill.behavior === 'projectile_arrow') {
            p.skills.archery = Math.min(99, p.skills.archery + (Math.random() < 0.28 ? 1 : 0));
          } else if (skill.behavior === 'projectile_axe') {
            p.skills.heavyArms = Math.min(99, p.skills.heavyArms + (Math.random() < 0.28 ? 1 : 0));
          } else {
            p.skills.destruction = Math.min(99, p.skills.destruction + (Math.random() < 0.25 ? 1 : 0));
          }
          break;
        }

        case 'arrow_fan': {
          p.actionLock = 0.4;
          p.anim = 'ATTACK_BOW';
          p.animTimer = 0;
          swingRef.current = { active: true, heavy: false, progress: 0 };
          soundFx.playSwing(false);
          const dmg = Math.round(11 + p.equippedWeapon.power * 0.52 + p.skills.archery * 0.26);
          for (const offset of [-0.14, 0, 0.14]) {
            const ang = p.angle + offset;
            projectilesRef.current.push({
              id: `fan_${Date.now()}_${offset}_${Math.random()}`,
              x: p.x + Math.cos(ang) * 0.42,
              y: p.y + Math.sin(ang) * 0.42,
              vx: Math.cos(ang) * 11.2,
              vy: Math.sin(ang) * 11.2,
              damage: dmg,
              fromPlayer: true,
              color: '#e6dccb',
              life: 1.8,
              kind: 'arrow',
              label: skill.name,
              angle: ang,
            });
          }
          p.skills.archery = Math.min(99, p.skills.archery + (Math.random() < 0.35 ? 1 : 0));
          pushLog(`${skill.name} disparou 3 flechas!`, 'combat');
          break;
        }

        case 'dash_strike':
        case 'shadow_step':
        case 'heavy_cleave':
        case 'shield_bash': {
          if (!p.weaponDrawn && skill.behavior !== 'shield_bash') p.weaponDrawn = true;
          p.actionLock = 0.42;
          p.anim = skill.behavior === 'shield_bash' ? 'DEFEND' : 'ATTACK_OVERHEAD';
          p.animTimer = 0;
          swingRef.current = { active: true, heavy: true, progress: 0 };
          soundFx.playSwing(true);

          if (skill.behavior === 'dash_strike' || skill.behavior === 'shadow_step') {
            stepForward(1.35);
          }
          if (skill.behavior === 'shadow_step') {
            p.sneaking = true;
          }

          const martial = Math.max(p.skills.longBlade, p.skills.heavyArms, p.skills.blocking);
          const mult =
            skill.behavior === 'heavy_cleave'
              ? 1.45
              : skill.behavior === 'shadow_step'
                ? 1.35
                : skill.behavior === 'shield_bash'
                  ? 0.95
                  : 1.25;
          const dmg = Math.max(
            12,
            Math.round((p.equippedWeapon.power + p.attributes.strength * 0.25 + martial * 0.3) * mult)
          );

          const fxX = p.x + Math.cos(p.angle) * 0.85;
          const fxY = p.y + Math.sin(p.angle) * 0.85;
          spawnVfx(skill.vfxKind, fxX, fxY, { zOffset: 0.44, scale: 0.98, duration: 0.36 });

          let hits = 0;
          if (floor) {
            for (const enemy of floor.enemies) {
              if (enemy.state === 'DEAD') continue;
              const dist = Math.hypot(enemy.x - p.x, enemy.y - p.y);
              const ang = Math.atan2(enemy.y - p.y, enemy.x - p.x);
              const diff = Math.abs(Math.atan2(Math.sin(ang - p.angle), Math.cos(ang - p.angle)));
              if (dist <= 2.35 && (diff <= 0.95 || dist <= 1.25)) {
                hits += 1;
                damageEnemy(
                  enemy,
                  dmg,
                  skill.behavior === 'shield_bash' ? 0.8 : 0.35,
                  skill.behavior === 'shield_bash' ? 0.95 : 0.45
                );
                spawnVfx(skill.vfxKind, enemy.x, enemy.y, {
                  zOffset: 0.46,
                  scale: 0.85,
                  duration: 0.3,
                });
              }
            }
          }
          if (hits > 0) {
            soundFx.playHit();
            pushLog(`${skill.name} atingiu ${hits} alvo(s) (${dmg} dano)!`, 'combat');
          } else {
            pushLog(`Você executou ${skill.name}.`, 'info');
          }
          break;
        }

        case 'wind_dash': {
          p.actionLock = 0.28;
          p.anim = 'JUMP';
          p.animTimer = 0;
          stepForward(1.8);
          p.mp = Math.min(p.maxMp, p.mp + 14);
          soundFx.playChime();
          spawnVfx('holy', p.x, p.y, { zOffset: 0.35, scale: 0.85, duration: 0.35 });
          pushLog(`${skill.name}: avanço rápido e +14 Magicka.`, 'loot');
          break;
        }

        case 'heal_stamina':
        case 'heal_mana':
        case 'traveler_heal':
        case 'nature_heal':
        case 'sneak_heal':
        case 'war_cry': {
          p.actionLock = 0.36;
          p.anim = skill.behavior === 'war_cry' ? 'SHOUT' : 'CAST';
          p.animTimer = 0;
          castGlowRef.current = 0.9;
          soundFx.playChime();

          const baseHeal =
            skill.behavior === 'sneak_heal'
              ? 20
              : skill.behavior === 'war_cry'
                ? 18
                : 26;
          const heal = Math.round(
            baseHeal + p.skills.restoration * 0.6 + p.attributes.willpower * 0.25
          );
          p.hp = Math.min(p.maxHp, p.hp + heal);

          if (skill.behavior === 'heal_stamina' || skill.behavior === 'nature_heal') {
            p.stamina = Math.min(p.maxStamina, p.stamina + 26);
          } else if (skill.behavior === 'traveler_heal') {
            p.stamina = Math.min(p.maxStamina, p.stamina + 20);
            p.torchFuel = Math.min(100, p.torchFuel + 15);
          } else if (skill.behavior === 'heal_mana') {
            p.stamina = Math.min(p.maxStamina, p.stamina + 22);
          } else if (skill.behavior === 'sneak_heal') {
            p.sneaking = true;
          } else if (skill.behavior === 'war_cry' && floor) {
            p.mp = Math.min(p.maxMp, p.mp + 12);
            for (const enemy of floor.enemies) {
              if (enemy.state === 'DEAD') continue;
              if (Math.hypot(enemy.x - p.x, enemy.y - p.y) <= 2.6) {
                enemy.state = 'HURT';
                enemy.stateTimer = 0.9;
                enemy.attackCooldown = Math.max(enemy.attackCooldown, 1.2);
              }
            }
          }

          p.skills.restoration = Math.min(99, p.skills.restoration + (Math.random() < 0.45 ? 1 : 0));
          spawnVfx(skill.vfxKind, p.x + Math.cos(p.angle) * 0.25, p.y + Math.sin(p.angle) * 0.25, {
            zOffset: 0.45,
            scale: 1.05,
            duration: 0.55,
          });
          pushLog(`${skill.name} restaurou +${heal} Vida!`, 'loot');
          break;
        }

        case 'aoe_wave':
        case 'aoe_shadow':
        case 'aoe_arcane':
        case 'aoe_holy':
        case 'thorn_burst':
        case 'seismic_slam': {
          if (!p.weaponDrawn && skill.behavior === 'seismic_slam') p.weaponDrawn = true;
          p.actionLock = 0.46;
          p.anim = skill.resource === 'mp' ? 'CAST' : 'ATTACK_OVERHEAD';
          p.animTimer = 0;
          if (skill.resource === 'mp') {
            castGlowRef.current = 1;
            soundFx.playCast();
          } else {
            swingRef.current = { active: true, heavy: true, progress: 0 };
            soundFx.playSwing(true);
          }

          spawnVfx(skill.vfxKind, p.x + Math.cos(p.angle) * 0.55, p.y + Math.sin(p.angle) * 0.55, {
            zOffset: 0.35,
            scale: 1.25,
            duration: 0.48,
          });

          const statScale =
            skill.resource === 'mp'
              ? p.attributes.intelligence * 0.26 + p.skills.destruction * 0.32 + amuletPower
              : p.attributes.strength * 0.26 +
                Math.max(p.skills.longBlade, p.skills.heavyArms, p.skills.archery) * 0.32;
          const dmg = Math.max(14, Math.round(14 + p.equippedWeapon.power * 0.6 + statScale));

          let hits = 0;
          if (floor) {
            for (const enemy of floor.enemies) {
              if (enemy.state === 'DEAD') continue;
              if (Math.hypot(enemy.x - p.x, enemy.y - p.y) <= 2.75) {
                hits += 1;
                damageEnemy(enemy, dmg, 0.55, 0.58);
                spawnVfx(skill.vfxKind, enemy.x, enemy.y, {
                  zOffset: 0.46,
                  scale: 0.85,
                  duration: 0.34,
                });
              }
            }
          }

          if (skill.behavior === 'aoe_holy') {
            p.hp = Math.min(p.maxHp, p.hp + 14);
            if (hits > 0 && p.classId === 'pilgrim') p.gold += hits * 6;
          } else if (skill.behavior === 'aoe_wave') {
            p.breath = p.maxBreath;
          }

          if (hits > 0) {
            soundFx.playHit();
            pushLog(`${skill.name} atingiu ${hits} inimigo(s) por ${dmg} dano!`, 'combat');
          } else {
            pushLog(`Você desencadeou ${skill.name}!`, 'info');
          }
          break;
        }
      }

      setHudPlayer({ ...p });
    },
    [awardXp, pushLog, spawnVfx]
  );

  const useQuickPotion = useCallback(() => {
    const p = playerRef.current;
    const pot = p.inventory.find((i) => i.kind === 'potion_hp');
    if (!pot) {
      pushLog('Sem Poções de Vitalidade na mochila.', 'info');
      return;
    }
    soundFx.playPickup();
    p.hp = Math.min(p.maxHp, p.hp + pot.power);
    p.anim = 'ITEM_USE';
    p.animTimer = 0;
    p.actionLock = 0.35;
    if (pot.qty > 1) pot.qty -= 1;
    else p.inventory = p.inventory.filter((i) => i.id !== pot.id);
    pushLog(`Bebeu ${pot.name} (+${pot.power} Vida).`, 'loot');
    setHudPlayer({ ...p });
  }, [pushLog]);

  const handleUseOrEquipItem = useCallback(
    (item: GameItem) => {
      const p = playerRef.current;
      soundFx.playUiClick();
      if (item.kind === 'potion_hp') {
        p.hp = Math.min(p.maxHp, p.hp + item.power);
        if (item.qty > 1) item.qty -= 1;
        else p.inventory = p.inventory.filter((i) => i.id !== item.id);
        pushLog(`Restaurou +${item.power} Vida.`, 'loot');
      } else if (item.kind === 'potion_mp') {
        p.mp = Math.min(p.maxMp, p.mp + item.power);
        if (item.qty > 1) item.qty -= 1;
        else p.inventory = p.inventory.filter((i) => i.id !== item.id);
        pushLog(`Restaurou +${item.power} Magicka.`, 'loot');
      } else if (item.kind === 'potion_breath') {
        p.breath = p.maxBreath;
        p.waterBuffTimer = item.power;
        if (item.qty > 1) item.qty -= 1;
        else p.inventory = p.inventory.filter((i) => i.id !== item.id);
        pushLog(`Fôlego Aquático ativado por ${item.power}s!`, 'loot');
      } else if (item.kind === 'torch') {
        p.torchFuel = Math.min(100, p.torchFuel + item.power);
        if (item.qty > 1) item.qty -= 1;
        else p.inventory = p.inventory.filter((i) => i.id !== item.id);
        pushLog('Tocha reabastecida com óleo.', 'info');
      } else if (item.kind === 'repair_kit' || item.kind === 'consumable') {
        const candidates: GameItem[] = [
          p.equippedWeapon,
          p.equippedArmor,
          ...(p.equippedHelmet ? [p.equippedHelmet] : []),
        ].filter((eq) => (eq.durability ?? 100) < (eq.maxDurability ?? 100));
        if (candidates.length === 0) {
          pushLog('Todos os equipamentos em uso já estão com 100% de durabilidade.', 'info');
          return;
        }
        candidates.sort((a, b) => (a.durability ?? 100) - (b.durability ?? 100));
        const target = candidates[0];
        const maxD = target.maxDurability ?? 100;
        target.durability = Math.min(maxD, (target.durability ?? 100) + (item.power || 45));
        if (item.qty > 1) item.qty -= 1;
        else p.inventory = p.inventory.filter((i) => i.id !== item.id);
        soundFx.playChime();
        pushLog(
          `${target.name} reparado para ${Math.round(target.durability)}% com ${item.name}.`,
          'loot'
        );
      } else if (item.kind === 'weapon') {
        const old = p.equippedWeapon;
        p.equippedWeapon = {
          ...item,
          qty: 1,
          durability: item.durability ?? 100,
          maxDurability: item.maxDurability ?? 100,
        };
        p.weaponDrawn = true;
        p.inventory = p.inventory.filter((i) => i.id !== item.id);
        p.inventory = addItemToInventory(p.inventory, old);
        pushLog(`Equipou ${item.name}.`, 'info');
      } else if (item.kind === 'armor') {
        const old = p.equippedArmor;
        p.equippedArmor = {
          ...item,
          qty: 1,
          durability: item.durability ?? 100,
          maxDurability: item.maxDurability ?? 100,
        };
        p.inventory = p.inventory.filter((i) => i.id !== item.id);
        p.inventory = addItemToInventory(p.inventory, old);
        pushLog(`Vestiu ${item.name}.`, 'info');
      } else if (item.kind === 'helmet') {
        const old = p.equippedHelmet;
        p.equippedHelmet = {
          ...item,
          qty: 1,
          durability: item.durability ?? 100,
          maxDurability: item.maxDurability ?? 100,
        };
        p.inventory = p.inventory.filter((i) => i.id !== item.id);
        if (old) p.inventory = addItemToInventory(p.inventory, old);
        pushLog(`Equipou ${item.name}.`, 'info');
      } else if (item.kind === 'amulet') {
        const old = p.equippedAmulet;
        p.equippedAmulet = { ...item, qty: 1 };
        p.inventory = p.inventory.filter((i) => i.id !== item.id);
        if (old) p.inventory = addItemToInventory(p.inventory, old);
        pushLog(`Equipou ${item.name}.`, 'info');
      }
      setHudPlayer({ ...p });
    },
    [pushLog]
  );

  const handleUnequipSlot = useCallback(
    (slot: 'helmet' | 'amulet') => {
      const p = playerRef.current;
      if (slot === 'helmet' && p.equippedHelmet) {
        const removed = p.equippedHelmet;
        p.inventory = addItemToInventory(p.inventory, removed);
        p.equippedHelmet = null;
        soundFx.playUiClick();
        pushLog(`Removeu ${removed.name}.`, 'info');
      } else if (slot === 'amulet' && p.equippedAmulet) {
        const removed = p.equippedAmulet;
        p.inventory = addItemToInventory(p.inventory, removed);
        p.equippedAmulet = null;
        soundFx.playUiClick();
        pushLog(`Removeu ${removed.name}.`, 'info');
      }
      setHudPlayer({ ...p });
    },
    [pushLog]
  );

  const toggleWeaponDrawn = useCallback(() => {
    const p = playerRef.current;
    p.weaponDrawn = !p.weaponDrawn;
    if (!p.weaponDrawn) p.blocking = false;
    soundFx.playUiClick();
    pushLog(p.weaponDrawn ? 'Você sacou sua arma.' : 'Você guardou sua arma.', 'info');
    setHudPlayer({ ...p });
  }, [pushLog]);

  const handleRest = useCallback(() => {
    const p = playerRef.current;
    const floor = floorsRef.current[currentDepthRef.current];
    if (!floor || p.hp <= 0) return;
    if (currentDepthRef.current > 0) {
      pushLog('É arriscado demais acampar dentro de uma masmorra!', 'danger');
      return;
    }
    if (p.inWater || p.diving) {
      pushLog('Saia da água antes de descansar.', 'danger');
      return;
    }
    const hostileNear = floor.enemies.some(
      (e) => e.state !== 'DEAD' && Math.hypot(e.x - p.x, e.y - p.y) < 7.5
    );
    if (hostileNear) {
      pushLog('Há inimigos próximos! Afaste-se ou derrote-os antes de descansar.', 'danger');
      return;
    }
    const biome = getFloorBiomeAt(floor, p.x, p.y);
    const isSafeHaven = biome === 'city' || biome === 'temple';
    const recoverFrac = isSafeHaven ? 0.95 : 0.6;
    p.hp = Math.min(p.maxHp, Math.round(p.hp + p.maxHp * recoverFrac));
    p.mp = Math.min(p.maxMp, Math.round(p.mp + p.maxMp * recoverFrac));
    p.stamina = p.maxStamina;
    p.breath = p.maxBreath;
    timeOfDayRef.current = (timeOfDayRef.current + 4) % 24;
    soundFx.playChime();
    if (
      !isSafeHaven &&
      (timeOfDayRef.current >= 19 || timeOfDayRef.current < 5.5) &&
      Math.random() < 0.35
    ) {
      const ambush = spawnNightCreatures(floor);
      if (ambush.length > 0) {
        floor.enemies.push(ambush[0]);
        pushLog(
          'Você descansou por 4 horas, mas uma criatura noturna rondou o acampamento!',
          'danger'
        );
      } else {
        pushLog('Você acampou por 4 horas e recuperou suas forças.', 'quest');
      }
    } else {
      pushLog(
        isSafeHaven
          ? 'Você descansou em abrigo seguro por 4 horas. Saúde e Magicka restauradas!'
          : 'Você acampou por 4 horas e recuperou parte de suas forças.',
        'quest'
      );
    }
    setHudTimeOfDay(timeOfDayRef.current);
    setHudPlayer({ ...p });
  }, [pushLog]);

  const handleFastTravel = useCallback(
    (loc: DiscoveredLocation) => {
      if (currentDepthRef.current > 0 || !worldRef.current) {
        pushLog('Saia da masmorra para a superfície antes de usar Viagem Rápida.', 'danger');
        return;
      }
      const p = playerRef.current;
      const world = worldRef.current;
      const synced = world.syncActiveWindow(loc.x, loc.y);
      floorsRef.current[0] = synced.floor;
      lastChunkKeyRef.current = synced.currentChunk.key;
      lastKingdomRef.current = synced.currentChunk.kingdomId;

      p.x = loc.x;
      p.y = loc.y;
      p.z = sampleFloorElevation(synced.floor, loc.x, loc.y);
      p.diving = false;
      p.inWater = false;
      p.kingdomId = synced.currentChunk.kingdomId;
      projectilesRef.current = [];
      timeOfDayRef.current = (timeOfDayRef.current + 3) % 24;
      revealAroundPlayer(synced.floor, p.x, p.y);
      soundFx.playChime();
      setHudFloor({ ...synced.floor });
      setHudTimeOfDay(timeOfDayRef.current);
      setHudPlayer({ ...p });
      setGameState('PLAYING');
      pushLog(`Viagem rápida concluída até ${loc.name}.`, 'quest');
    },
    [pushLog, revealAroundPlayer]
  );

  const handleCraftRecipe = useCallback(
    (recipe: CraftingRecipe) => {
      const updated = executeCraftRecipe(playerRef.current, recipe);
      if (!updated) {
        pushLog('Ingredientes ou ouro insuficientes.', 'danger');
        return;
      }
      playerRef.current = updated;
      soundFx.playChime();
      setHudPlayer({ ...updated });
      pushLog(`Produzido na oficina: ${recipe.result.name}!`, 'loot');
    },
    [pushLog]
  );

  const handleRepairItem = useCallback(
    (target: string, useKit = false) => {
      const p = playerRef.current;
      let item: GameItem | null = null;
      if (target === 'weapon') item = p.equippedWeapon;
      else if (target === 'armor') item = p.equippedArmor;
      else if (target === 'helmet') item = p.equippedHelmet;
      else item = p.inventory.find((i) => i.id === target) || null;

      if (!item) return;
      const curDur = item.durability ?? 100;
      const maxDur = item.maxDurability ?? 100;
      if (curDur >= maxDur) {
        pushLog(`${item.name} já está com 100% de durabilidade.`, 'info');
        return;
      }

      if (useKit) {
        const kit = p.inventory.find(
          (i) => i.kind === 'repair_kit' || i.name.includes('Kit de Reparo')
        );
        if (!kit) {
          pushLog('Nenhum Kit de Reparo disponível na mochila.', 'danger');
          return;
        }
        if (kit.qty > 1) kit.qty -= 1;
        else p.inventory = p.inventory.filter((i) => i.id !== kit.id);
        item.durability = Math.min(maxDur, curDur + 45);
        soundFx.playChime();
        setHudPlayer({ ...p });
        pushLog(
          `${item.name} reparado para ${Math.round(item.durability)}% com Kit de Reparo.`,
          'loot'
        );
        return;
      }

      const cost = calculateRepairCost(item);
      if (p.gold < cost) {
        pushLog(`Ouro insuficiente para consertar (${cost} moedas necessárias).`, 'danger');
        return;
      }
      p.gold -= cost;
      item.durability = maxDur;
      item.tempered = true;
      soundFx.playChime();
      setHudPlayer({ ...p });
      pushLog(
        `Ferreiro consertou e temperou ${item.name} por ${cost} ouro (desgaste reduzido pela metade!).`,
        'loot'
      );
    },
    [pushLog]
  );

  const handleEnchantItem = useCallback(
    (slot: 'weapon' | 'armor', enc: EnchantmentDefinition) => {
      const p = playerRef.current;
      const targetItem = slot === 'weapon' ? p.equippedWeapon : p.equippedArmor;
      if (!targetItem) return;
      if (targetItem.enchantments?.some((e) => e.id === enc.id)) {
        pushLog(`${targetItem.name} já possui este encantamento.`, 'info');
        return;
      }
      if (p.gold < enc.goldCost || countReagent(p, enc.essenceName) < 1) {
        pushLog('Ouro ou essência insuficiente para encantar este item.', 'danger');
        return;
      }

      p.gold -= enc.goldCost;
      let rem = 1;
      for (const invItem of p.inventory) {
        if (invItem.name === enc.essenceName && rem > 0) {
          invItem.qty -= 1;
          rem -= 1;
        }
      }
      p.inventory = p.inventory.filter((i) => i.qty > 0);

      const added = targetItem.enchantments ? [...targetItem.enchantments] : [];
      if (enc.bonusDamage) {
        added.push({
          id: enc.id,
          name: enc.name,
          bonusDesc: enc.statBonus,
          stat: 'damage',
          bonus: enc.bonusDamage,
        });
      } else if (enc.bonusArmor) {
        added.push({
          id: enc.id,
          name: enc.name,
          bonusDesc: enc.statBonus,
          stat: 'armor',
          bonus: enc.bonusArmor,
        });
      } else if (enc.bonusMaxMp) {
        added.push({
          id: enc.id,
          name: enc.name,
          bonusDesc: enc.statBonus,
          stat: 'maxMp',
          bonus: enc.bonusMaxMp,
        });
      }
      if (enc.bonusMaxHp) {
        p.maxHp += enc.bonusMaxHp;
        p.hp = Math.min(p.maxHp, p.hp + enc.bonusMaxHp);
        added.push({
          id: `${enc.id}_hp`,
          name: enc.name,
          bonusDesc: `+${enc.bonusMaxHp} Vida Máx.`,
          stat: 'maxHp',
          bonus: enc.bonusMaxHp,
        });
      }
      if (enc.bonusMaxMp) {
        p.maxMp += enc.bonusMaxMp;
        p.mp = Math.min(p.maxMp, p.mp + enc.bonusMaxMp);
      }
      if (enc.bonusRegen) {
        added.push({
          id: `${enc.id}_regen`,
          name: enc.name,
          bonusDesc: `+${enc.bonusRegen} Regen MP/s`,
          stat: 'regenMp',
          bonus: enc.bonusRegen,
        });
      }
      targetItem.enchantments = added;
      soundFx.playChime();
      setHudPlayer({ ...p });
      pushLog(`${targetItem.name} foi imbuído com ${enc.name} (${enc.statBonus})!`, 'quest');
    },
    [pushLog]
  );

  const handleInteract = useCallback(() => {
    const p = playerRef.current;
    const floor = floorsRef.current[currentDepthRef.current];
    if (!floor || p.hp <= 0) return;

    // 1. Check nearby peaceful NPC
    let closestNpc: ComplexNpc | null = null;
    let bestNpcDist = 2.0;
    for (const npc of floor.npcs) {
      if (npc.dead || npc.hostile) continue;
      const d = Math.hypot(npc.x - p.x, npc.y - p.y);
      if (d < bestNpcDist) {
        bestNpcDist = d;
        closestNpc = npc;
      }
    }
    if (closestNpc) {
      soundFx.playUiClick();
      if (document.pointerLockElement) document.exitPointerLock();
      // Promote any pending Kingdom NPC quest into the player's quest list for DialogueModal
      if (closestNpc.questId && !questsRef.current.some((q) => q.id === closestNpc.questId)) {
        const pendingQ = worldRef.current?.pendingQuests.get(closestNpc.questId);
        if (pendingQ) {
          const nextQuests = [...questsRef.current, pendingQ];
          questsRef.current = nextQuests;
          setQuests(nextQuests);
        }
      }
      p.anim = 'TALK';
      closestNpc.memory.metCount += 1;
      setActiveNpc(closestNpc);
      setGameState('DIALOGUE');
      return;
    }

    // 1.5 Check Crafting Stations (Alchemy Table / Forge)
    if (floor.craftingStations) {
      const station = floor.craftingStations.find(
        (st) => Math.hypot(st.x - p.x, st.y - p.y) < 1.85
      );
      if (station) {
        soundFx.playUiClick();
        if (document.pointerLockElement) document.exitPointerLock();
        setCraftTab(station.kind);
        setGameState('CRAFTING');
        return;
      }
    }

    // 1.8 Check Gatherable Herbs / Mushrooms / Ore / Underwater Pearls
    if (floor.harvestNodes) {
      const node = floor.harvestNodes.find(
        (n) => !n.collected && Math.hypot(n.x - p.x, n.y - p.y) < 1.75
      );
      if (node) {
        if (node.underwater && !p.diving && !p.inWater) {
          pushLog('Entre e mergulhe no lago para coletar esta pérola!', 'info');
          return;
        }
        node.collected = true;
        p.anim = 'PICK_UP';
        p.animTimer = 0;
        p.actionLock = 0.3;
        p.inventory = addItemToInventory(p.inventory, {
          id: `reagent_${node.reagentName}`,
          name: node.reagentName,
          kind: 'reagent',
          description:
            node.kind === 'ore'
              ? 'Minério bruto para forjar armas e gazuas.'
              : 'Ingrediente natural usado na Mesa de Alquimia para poções.',
          value: node.kind === 'pearl' ? 28 : 14,
          power: 1,
          qty: 1,
        });
        soundFx.playPickup();
        awardXp(8);
        pushLog(`Coletou ${node.reagentName} (+8 XP).`, 'loot');
        setHudPlayer({ ...p });
        return;
      }
    }

    // 2. Check chest
    for (const chest of floor.chests) {
      if (!chest.opened && Math.hypot(chest.x - p.x, chest.y - p.y) < 1.65) {
        if (chest.locked) {
          const lockpick = p.inventory.find((i) => i.kind === 'lockpick');
          if (!lockpick) {
            pushLog('Baú trancado! Você precisa de uma Gazua de Ferro.', 'danger');
            return;
          }
          const chance = Math.min(92, 35 + p.skills.lockpicking + Math.floor(p.attributes.agility * 0.4));
          const roll = Math.random() * 100;
          if (roll > chance) {
            if (lockpick.qty > 1) lockpick.qty -= 1;
            else p.inventory = p.inventory.filter((i) => i.id !== lockpick.id);
            soundFx.playHit();
            pushLog('A gazua quebrou na fechadura! Tente novamente.', 'danger');
            setHudPlayer({ ...p });
            return;
          }
          chest.locked = false;
          p.skills.lockpicking = Math.min(99, p.skills.lockpicking + 2);
          pushLog('Fechadura destrancada com perícia!', 'loot');
        }
        chest.opened = true;
        p.anim = 'PICK_UP';
        p.animTimer = 0;
        p.actionLock = 0.35;
        p.gold += chest.gold;
        for (const it of chest.items) {
          p.inventory = addItemToInventory(p.inventory, it);
        }
        soundFx.playPickup();
        const itemNames = chest.items.map((i) => i.name).join(', ');
        pushLog(
          `Baú saqueado: +${chest.gold} ouro${itemNames ? ` e ${itemNames}` : ''}.`,
          'loot'
        );
        setHudPlayer({ ...p });
        return;
      }
    }

    // 3. Check shrine
    for (const shrine of floor.shrines) {
      if (!shrine.used && Math.hypot(shrine.x - p.x, shrine.y - p.y) < 1.7) {
        shrine.used = true;
        if (shrine.corrupted) {
          shrine.corrupted = false;
          soundFx.playChime();
          p.hp = Math.min(p.maxHp, p.hp + 35);
          p.mp = Math.min(p.maxMp, p.mp + 35);
          pushLog(`Você purificou ${shrine.name}! Bênção restaurada.`, 'quest');
          if (shrine.questId) {
            const pq = worldRef.current?.pendingQuests.get(shrine.questId);
            if (pq) pq.progress = pq.goal;
            setQuests((prev) =>
              prev.map((q) => (q.id === shrine.questId ? { ...q, progress: q.goal } : q))
            );
          }
        } else {
          soundFx.playChime();
          p.hp = p.maxHp;
          p.mp = p.maxMp;
          p.stamina = p.maxStamina;
          pushLog(`${shrine.name} restaurou toda sua Vida e Magicka.`, 'quest');
        }
        setHudPlayer({ ...p });
        return;
      }
    }

    // 4. Check tile directly in front (Door, Locked Door, Secret Wall, Stairs/Portals)
    const dirX = Math.cos(p.angle);
    const dirY = Math.sin(p.angle);
    const world = floor.depth === 0 ? worldRef.current : null;
    for (const dist of [0.95, 1.35]) {
      const tx = Math.floor(p.x + dirX * dist);
      const ty = Math.floor(p.y + dirY * dist);
      const tile = getFloorTile(floor, tx, ty);
      if (!tile) continue;

      if (tile === 4) {
        const key = `${tx},${ty}`;
        const cur = floor.openDoors[key] ?? 0;
        floor.openDoors[key] = cur > 0.5 ? 0 : 1;
        soundFx.playDoor();
        pushLog(cur > 0.5 ? 'Porta fechada.' : 'Porta aberta.', 'info');
        return;
      }
      if (tile === 5) {
        const lockpick = p.inventory.find((i) => i.kind === 'lockpick');
        if (!lockpick) {
          pushLog(
            'Porta trancada! Use uma Gazua ou golpeie com Ataque Pesado (tecla 2).',
            'danger'
          );
          return;
        }
        const chance = Math.min(92, 35 + p.skills.lockpicking + Math.floor(p.attributes.agility * 0.4));
        if (Math.random() * 100 <= chance) {
          setFloorTile(floor, tx, ty, 4, world);
          floor.openDoors[`${tx},${ty}`] = 1;
          p.skills.lockpicking = Math.min(99, p.skills.lockpicking + 2);
          soundFx.playDoor();
          pushLog('Porta destrancada com a gazua!', 'loot');
        } else {
          if (lockpick.qty > 1) lockpick.qty -= 1;
          else p.inventory = p.inventory.filter((i) => i.id !== lockpick.id);
          soundFx.playHit();
          pushLog('A gazua quebrou na fechadura.', 'danger');
        }
        setHudPlayer({ ...p });
        return;
      }
      if (tile === 6) {
        setFloorTile(floor, tx, ty, 0, world);
        soundFx.playSecret();
        awardXp(35);
        pushLog('Passagem secreta revelada na alvenaria!', 'quest');
        return;
      }
      if (tile === 7) {
        descendOrAscend(currentDepthRef.current + 1, { tx, ty });
        return;
      }
      if (tile === 8 && currentDepthRef.current > 0) {
        descendOrAscend(currentDepthRef.current - 1);
        return;
      }
    }
  }, [awardXp, descendOrAscend, pushLog]);

  // Keyboard Listeners
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      const code = e.code;
      keysRef.current[code] = true;

      if (code === 'Escape') {
        if (gameStateRef.current !== 'PLAYING' && gameStateRef.current !== 'TITLE_MENU' && gameStateRef.current !== 'GAME_OVER') {
          setGameState('PLAYING');
          setActiveNpc(null);
        }
        return;
      }

      if (code === 'KeyM' && (gameStateRef.current === 'PLAYING' || gameStateRef.current === 'AUTOMAP')) {
        e.preventDefault();
        setGameState((s) => (s === 'AUTOMAP' ? 'PLAYING' : 'AUTOMAP'));
        return;
      }

      if (code === 'KeyB' && (gameStateRef.current === 'PLAYING' || gameStateRef.current === 'INVENTORY')) {
        e.preventDefault();
        setGameState((s) => (s === 'INVENTORY' ? 'PLAYING' : 'INVENTORY'));
        return;
      }

      if (code === 'KeyJ' && (gameStateRef.current === 'PLAYING' || gameStateRef.current === 'CHARACTER_SHEET')) {
        e.preventDefault();
        setSheetTab('quests');
        setGameState((s) => (s === 'CHARACTER_SHEET' ? 'PLAYING' : 'CHARACTER_SHEET'));
        return;
      }

      if ((code === 'KeyI' || code === 'Tab') && (gameStateRef.current === 'PLAYING' || gameStateRef.current === 'CHARACTER_SHEET')) {
        e.preventDefault();
        setSheetTab('stats');
        setGameState((s) => (s === 'CHARACTER_SHEET' ? 'PLAYING' : 'CHARACTER_SHEET'));
        return;
      }

      if (code === 'KeyK' && (gameStateRef.current === 'PLAYING' || gameStateRef.current === 'CRAFTING')) {
        e.preventDefault();
        setCraftTab('alchemy');
        setGameState((s) => (s === 'CRAFTING' ? 'PLAYING' : 'CRAFTING'));
        return;
      }

      if (gameStateRef.current !== 'PLAYING') return;

      if (code === 'KeyP' || code === 'F5') {
        e.preventDefault();
        const p = playerRef.current;
        p.cameraMode = p.cameraMode === 'third' ? 'first' : 'third';
        soundFx.playUiClick();
        pushLog(
          p.cameraMode === 'third'
            ? 'Câmera alterada para 3ª Pessoa.'
            : 'Câmera alterada para 1ª Pessoa.',
          'info'
        );
        setHudPlayer({ ...p });
      } else if (code === 'KeyE') {
        e.preventDefault();
        handleInteract();
      } else if (code === 'KeyF' || code === 'Digit1') {
        performMeleeAttack(false);
      } else if (code === 'Digit2') {
        performMeleeAttack(true);
      } else if (code === 'Digit4' || code === 'KeyR') {
        executeClassSkill(0);
      } else if (code === 'Digit5' || code === 'KeyH') {
        useQuickPotion();
      } else if (code === 'Digit6') {
        executeClassSkill(1);
      } else if (code === 'Digit7') {
        executeClassSkill(2);
      } else if (code === 'Digit8') {
        executeClassSkill(3);
      } else if (code === 'KeyC') {
        const p = playerRef.current;
        if (p.inWater) {
          p.diving = !p.diving;
          pushLog(p.diving ? 'Você mergulhou sob as águas.' : 'Você subiu à superfície.', 'info');
        } else {
          p.sneaking = !p.sneaking;
        }
        soundFx.playUiClick();
      } else if (code === 'KeyX') {
        e.preventDefault();
        toggleWeaponDrawn();
      } else if (code === 'KeyZ') {
        e.preventDefault();
        handleRest();
      } else if (code === 'KeyV' || code === 'Home') {
        playerRef.current.pitch = 0;
      } else if (code === 'Space') {
        e.preventDefault();
        const p = playerRef.current;
        if (p.jumpZ === 0 && !p.diving) {
          p.jumpVel = 2.55 + Math.min(0.65, p.skills.acrobatics * 0.008);
          p.anim = 'JUMP';
          p.animTimer = 0;
          if (Math.random() < 0.25) {
            p.skills.acrobatics = Math.min(99, p.skills.acrobatics + 1);
          }
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (gameStateRef.current !== 'PLAYING') return;
      if (document.pointerLockElement === canvasRef.current) {
        playerRef.current.angle += e.movementX * 0.0026;
        playerRef.current.pitch = Math.max(
          -110,
          Math.min(110, playerRef.current.pitch - e.movementY * 0.42)
        );
      }
    };

    const clearInputs = () => {
      keysRef.current = {};
      touchMoveRef.current = { forward: 0, strafe: 0 };
      touchBlockRef.current = false;
      draggingRef.current.active = false;
      draggingRef.current.pointerId = null;
    };

    const onVisibilityChange = () => {
      if (document.hidden) clearInputs();
    };

    const onWindowMouseUp = () => {
      draggingRef.current.active = false;
      draggingRef.current.pointerId = null;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('blur', clearInputs);
    window.addEventListener('mouseup', onWindowMouseUp);
    document.addEventListener('visibilitychange', onVisibilityChange);
    document.addEventListener('pointerlockchange', clearInputs);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('blur', clearInputs);
      window.removeEventListener('mouseup', onWindowMouseUp);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      document.removeEventListener('pointerlockchange', clearInputs);
    };
  }, [
    executeClassSkill,
    handleInteract,
    handleRest,
    performMeleeAttack,
    pushLog,
    toggleWeaponDrawn,
    useQuickPotion,
  ]);

  // Main 60fps Game Loop
  useEffect(() => {
    if (!rendererRef.current) {
      rendererRef.current = new RaycastRenderer();
    }

    let rafId = 0;
    let lastTime = performance.now();
    let hudSyncAccum = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const timeSec = now / 1000;

      if (gameStateRef.current === 'PLAYING') {
        const p = playerRef.current;
        const floor = floorsRef.current[currentDepthRef.current];

        if (floor && p.hp > 0) {
          const keys = keysRef.current;

          // Regen & timers (including armor/weapon passive enchantments)
          const enchList = [
            ...(p.equippedWeapon.enchantments ?? []),
            ...(p.equippedArmor.enchantments ?? []),
          ];
          const regenMpBonus = enchList
            .filter((e) => e.stat === 'regenMp')
            .reduce((s, e) => s + e.bonus, 0);
          const regenHpBonus = enchList
            .filter((e) => e.stat === 'regenHp')
            .reduce((s, e) => s + e.bonus, 0);
          p.mp = Math.min(
            p.maxMp,
            p.mp + dt * (1.8 + p.attributes.intelligence * 0.03 + regenMpBonus)
          );
          if (regenHpBonus > 0) {
            p.hp = Math.min(p.maxHp, p.hp + dt * regenHpBonus);
          }
          p.stamina = Math.min(
            p.maxStamina,
            p.stamina + dt * (p.blocking ? 4.5 : !p.weaponDrawn ? 20 : 14)
          );
          p.torchFuel =
            floor.depth === 0
              ? Math.min(100, p.torchFuel + dt * 1.5)
              : Math.max(25, p.torchFuel - dt * 0.25);
          p.hurtFlash = Math.max(0, p.hurtFlash - dt * 2.2);
          p.actionLock = Math.max(0, p.actionLock - dt);
          p.animTimer += dt;
          castGlowRef.current = Math.max(0, castGlowRef.current - dt * 2.8);

          if (swingRef.current.active) {
            swingRef.current.progress += dt * (swingRef.current.heavy ? 2.5 : 3.6);
            if (swingRef.current.progress >= 1) {
              swingRef.current.active = false;
              swingRef.current.progress = 0;
            }
          }

          // Block state
          p.blocking = Boolean(
            keys['ShiftLeft'] || keys['ShiftRight'] || keys['Digit3'] || touchBlockRef.current
          );

          // Overworld Day/Night cycle, Weather & Night Creatures
          if (floor.depth === 0) {
            timeOfDayRef.current = (timeOfDayRef.current + dt / 12) % 24;
            weatherTimerRef.current -= dt;
            if (weatherTimerRef.current <= 0) {
              weatherTimerRef.current = 38 + Math.random() * 28;
              const curBiome = getFloorBiomeAt(floor, p.x, p.y);
              const kDef = KINGDOM_DEFS[p.kingdomId ?? 'daggerford'];
              const pool: WeatherKind[] =
                curBiome === 'mountain' || curBiome === 'tundra' || curBiome === 'hills'
                  ? ['clear', 'mist', 'snow', 'snow', 'rain']
                  : kDef.weatherPool;
              const nextW = pool[Math.floor(Math.random() * pool.length)];
              if (nextW !== weatherRef.current) {
                weatherRef.current = nextW;
                pushLog(`O clima mudou para ${WEATHER_LABELS[nextW]}.`, 'info');
              }
            }

            const hour = timeOfDayRef.current;
            const isNight = hour >= 19 || hour < 5.5;
            if (isNight) {
              if (!nightNotifiedRef.current) {
                nightNotifiedRef.current = true;
                pushLog(
                  'A noite caiu sobre Iliac! Criaturas noturnas surgiram fora das muralhas.',
                  'danger'
                );
              }
              const activeNight = floor.enemies.filter(
                (e) => e.isNightCreature && e.state !== 'DEAD'
              ).length;
              if (activeNight < 4) {
                const spawned = spawnNightCreatures(floor);
                if (spawned.length > 0) floor.enemies.push(...spawned);
              }
            } else if (nightNotifiedRef.current) {
              nightNotifiedRef.current = false;
              floor.enemies = floor.enemies.filter(
                (e) => !e.isNightCreature || e.state === 'DEAD'
              );
              pushLog('O amanhecer dissipou as criaturas da noite.', 'info');
            }
          }

          // Vertical pitch via keyboard (T/PageUp up, G/PageDown down)
          if (keys['KeyT'] || keys['PageUp']) {
            p.pitch = Math.min(110, p.pitch + 125 * dt);
          }
          if (keys['KeyG'] || keys['PageDown']) {
            p.pitch = Math.max(-110, p.pitch - 125 * dt);
          }

          // Turning
          const turnSpeed = 2.4;
          let turningLeft = false;
          let turningRight = false;
          if (keys['ArrowLeft'] || keys['KeyQ']) {
            p.angle -= turnSpeed * dt;
            turningLeft = true;
          }
          if (keys['ArrowRight']) {
            p.angle += turnSpeed * dt;
            turningRight = true;
          }

          // Movement vector (keyboard + mobile analog joystick)
          let moveForward = touchMoveRef.current.forward;
          let moveStrafe = touchMoveRef.current.strafe;
          if (keys['KeyW'] || keys['ArrowUp']) moveForward += 1;
          if (keys['KeyS'] || keys['ArrowDown']) moveForward -= 1;
          if (keys['KeyA']) moveStrafe -= 1;
          if (keys['KeyD']) moveStrafe += 1;
          moveForward = Math.max(-1, Math.min(1, moveForward));
          moveStrafe = Math.max(-1, Math.min(1, moveStrafe));
          p.moveStrafe = moveStrafe;

          const baseSpeed = p.inWater
            ? 2.15
            : p.sneaking
              ? 1.85
              : p.blocking
                ? 1.7
                : 2.95 + p.attributes.speed * 0.014;
          const dirX = Math.cos(p.angle);
          const dirY = Math.sin(p.angle);
          const strafeX = -dirY;
          const strafeY = dirX;

          let vx = dirX * moveForward + strafeX * moveStrafe;
          let vy = dirY * moveForward + strafeY * moveStrafe;
          const mag = Math.hypot(vx, vy);
          if (mag > 0.01) {
            vx = (vx / mag) * baseSpeed;
            vy = (vy / mag) * baseSpeed;
            p.bobPhase += dt * (p.inWater ? 4.5 : p.sneaking ? 6 : 10);
            stepAccumRef.current += dt * (p.sneaking ? 1.8 : 3.0);
            if (stepAccumRef.current >= 1 && !p.inWater) {
              stepAccumRef.current = 0;
              soundFx.playStep(p.sneaking);
            }
          }

          // Collision slide + infinite-safe overworld slope guard
          const margin = 0.24;
          const nx = p.x + vx * dt;
          const ny = p.y + vy * dt;
          const curGround = floor.elevation ? sampleFloorElevation(floor, p.x, p.y) : 0;
          const canClimb = (tx: number, ty: number) => {
            if (!floor.elevation) return true;
            if (
              !floor.isInfinite &&
              (tx < 1.5 || ty < 1.5 || tx > floor.width - 1.5 || ty > floor.height - 1.5)
            ) {
              return false;
            }
            const nh = sampleFloorElevation(floor, tx, ty);
            return nh <= curGround + 0.42 || nh < 3.65;
          };

          if (
            !isTileSolidForMove(floor, Math.floor(nx - margin), Math.floor(p.y - margin)) &&
            !isTileSolidForMove(floor, Math.floor(nx + margin), Math.floor(p.y - margin)) &&
            !isTileSolidForMove(floor, Math.floor(nx - margin), Math.floor(p.y + margin)) &&
            !isTileSolidForMove(floor, Math.floor(nx + margin), Math.floor(p.y + margin)) &&
            canClimb(nx, p.y)
          ) {
            p.x = nx;
          }
          if (
            !isTileSolidForMove(floor, Math.floor(p.x - margin), Math.floor(ny - margin)) &&
            !isTileSolidForMove(floor, Math.floor(p.x + margin), Math.floor(ny - margin)) &&
            !isTileSolidForMove(floor, Math.floor(p.x - margin), Math.floor(ny + margin)) &&
            !isTileSolidForMove(floor, Math.floor(p.x + margin), Math.floor(ny + margin)) &&
            canClimb(p.x, ny)
          ) {
            p.y = ny;
          }

          // Infinite World Chunk Window Sync & Kingdom/POI Discovery
          let activeFloor = floor;
          if (floor.depth === 0 && worldRef.current) {
            p.kingdomId = getKingdomAtWorld(worldRef.current.seed, p.x, p.y);
            const synced = worldRef.current.syncActiveWindow(p.x, p.y);
            if (synced.changed) {
              activeFloor = synced.floor;
              floorsRef.current[0] = activeFloor;
              if (synced.currentChunk.kingdomId !== lastKingdomRef.current) {
                lastKingdomRef.current = synced.currentChunk.kingdomId;
                const kd = KINGDOM_DEFS[synced.currentChunk.kingdomId];
                pushLog(`Você cruzou a fronteira para ${kd.name} (${kd.subtitle}).`, 'quest');
              } else if (
                synced.currentChunk.poiName &&
                synced.currentChunk.key !== lastChunkKeyRef.current
              ) {
                const poiLabel =
                  synced.currentChunk.poiType === 'city'
                    ? `Cidade de ${synced.currentChunk.poiName}`
                    : synced.currentChunk.poiName;
                pushLog(`Região descoberta: ${poiLabel}.`, 'quest');
              }
              lastChunkKeyRef.current = synced.currentChunk.key;
            }
          }

          // Elevation tracking & Swimming / Underwater Diving breath mechanics
          if (activeFloor.elevation) {
            const groundH = sampleFloorElevation(activeFloor, p.x, p.y);
            const waterLvl = activeFloor.waterLevel ?? 0.28;
            p.inWater = groundH < waterLvl;
            p.waterBuffTimer = Math.max(0, p.waterBuffTimer - dt);

            if (!p.inWater) {
              p.diving = false;
              p.breath = Math.min(p.maxBreath, p.breath + dt * 36);
              p.z += (groundH - p.z) * Math.min(1, dt * 12);
            } else if (p.diving) {
              const diveZ = groundH + 0.08;
              p.z += (diveZ - p.z) * Math.min(1, dt * 8);
              if (p.waterBuffTimer > 0) {
                p.breath = p.maxBreath;
              } else {
                p.breath = Math.max(0, p.breath - dt * 6.5);
                if (p.breath <= 0) {
                  drownTickRef.current += dt;
                  if (drownTickRef.current >= 1.2) {
                    drownTickRef.current = 0;
                    p.hp -= 6;
                    p.hurtFlash = 0.7;
                    soundFx.playHurt();
                    pushLog('Sem fôlego! Suba à superfície [C]!', 'danger');
                  }
                }
              }
            } else {
              const swimZ = waterLvl - 0.14;
              p.z += (swimZ - p.z) * Math.min(1, dt * 8);
              p.breath = Math.min(p.maxBreath, p.breath + dt * 28);
            }
          } else {
            p.inWater = false;
            p.diving = false;
            p.z = 0;
          }

          // Jump physics
          if (p.jumpZ > 0 || p.jumpVel !== 0) {
            p.jumpZ += p.jumpVel * dt;
            p.jumpVel -= 9.5 * dt;
            if (p.jumpZ <= 0) {
              p.jumpZ = 0;
              p.jumpVel = 0;
            }
          }

          // Choose Paperdoll Sprite Animation & retain last movement facing direction
          if (p.actionLock <= 0) {
            let desiredAnim: SpriteAnimName = 'IDLE';
            if (p.jumpZ > 0.02) desiredAnim = 'JUMP';
            else if (p.blocking) desiredAnim = 'DEFEND';
            else if (p.sneaking) desiredAnim = 'SNEAK';
            else if (mag > 0.1) {
              if (Math.abs(moveForward) >= Math.abs(moveStrafe) * 0.65) {
                desiredAnim = moveForward >= 0 ? 'WALK_FORWARD' : 'WALK_BACK';
                p.lastFacingView = moveForward >= 0 ? 'back' : 'front';
                p.lastFlipX = false;
              } else {
                desiredAnim = 'WALK';
                p.lastFacingView = 'side';
                p.lastFlipX = moveStrafe < 0;
              }
            } else if (turningLeft) {
              desiredAnim = 'TURN_LEFT';
              p.lastFacingView = 'side';
              p.lastFlipX = true;
            } else if (turningRight) {
              desiredAnim = 'TURN_RIGHT';
              p.lastFacingView = 'side';
              p.lastFlipX = false;
            }
            if (p.anim !== desiredAnim) {
              p.anim = desiredAnim;
              p.animTimer = 0;
            }
          }

          revealAroundPlayer(activeFloor, p.x, p.y);

          // Update Projectiles
          const aliveProjs: Projectile[] = [];
          for (const proj of projectilesRef.current) {
            proj.life -= dt;
            if (proj.life <= 0) continue;
            proj.x += proj.vx * dt;
            proj.y += proj.vy * dt;
            if (isTileSolidForMove(floor, Math.floor(proj.x), Math.floor(proj.y))) {
              if (proj.kind !== 'arrow' && proj.kind !== 'axe_throw') {
                spawnVfx(
                  proj.kind === 'frostbolt'
                    ? 'frost_burst'
                    : proj.kind === 'holy_bolt'
                      ? 'holy'
                      : proj.kind === 'shadow_bolt' || !proj.fromPlayer
                        ? 'shadow_burst'
                        : 'fire_burst',
                  proj.x - proj.vx * dt * 0.5,
                  proj.y - proj.vy * dt * 0.5,
                  { zOffset: 0.45, scale: 0.65, duration: 0.34 }
                );
              }
              continue;
            }
            let consumed = false;
            if (proj.fromPlayer) {
              const isArrow = proj.kind === 'arrow';
              const isFrost = proj.kind === 'frostbolt';
              const isShadow = proj.kind === 'shadow_bolt';
              const isHoly = proj.kind === 'holy_bolt';
              const isAxe = proj.kind === 'axe_throw';
              const impactVfx: WorldVfxKind = isFrost
                ? 'frost_burst'
                : isShadow
                  ? 'shadow_burst'
                  : isHoly
                    ? 'holy'
                    : isAxe
                      ? 'heavy_slash'
                      : isArrow
                        ? 'slash'
                        : 'fire_burst';
              const projName =
                proj.label ||
                (isArrow ? 'Sua flecha' : isFrost ? 'Lança Gélida' : 'Chama Arcana');
              for (const enemy of floor.enemies) {
                if (enemy.state === 'DEAD') continue;
                if (Math.hypot(enemy.x - proj.x, enemy.y - proj.y) < 0.55) {
                  enemy.hp -= proj.damage;
                  enemy.state = 'HURT';
                  enemy.anim = 'HURT';
                  enemy.animTime = 0;
                  enemy.stateTimer = isFrost ? 0.72 : 0.35;
                  if (isFrost) enemy.attackCooldown = Math.max(enemy.attackCooldown, 1.1);
                  soundFx.playHit();
                  spawnVfx(impactVfx, enemy.x, enemy.y, {
                    zOffset: 0.46,
                    scale: isArrow ? 0.55 : 0.88,
                    duration: 0.36,
                  });
                  pushLog(`${projName} atingiu ${enemy.name} (${proj.damage} dano).`, 'combat');
                  if (enemy.hp <= 0) {
                    enemy.hp = 0;
                    enemy.state = 'DEAD';
                    enemy.anim = 'DIE';
                    enemy.animTime = 0;
                    p.gold += enemy.goldValue;
                    enemiesSlainRef.current += 1;
                    setStatsSummary((s) => ({ ...s, enemiesSlain: enemiesSlainRef.current }));
                    p.defeatedEnemies = p.defeatedEnemies || {};
                    p.defeatedEnemies[enemy.archetype] =
                      (p.defeatedEnemies[enemy.archetype] || 0) + 1;
                    awardXp(enemy.xpValue);
                    pushLog(
                      `${enemy.name} tombou sob ${projName}! +${enemy.goldValue} ouro.`,
                      'loot'
                    );
                    if (enemy.bountyQuestId) {
                      const pq = worldRef.current?.pendingQuests.get(enemy.bountyQuestId);
                      if (pq) pq.progress = pq.goal;
                      setQuests((prev) =>
                        prev.map((q) =>
                          q.id === enemy.bountyQuestId ? { ...q, progress: q.goal } : q
                        )
                      );
                    }
                  }
                  consumed = true;
                  break;
                }
              }
              if (!consumed && floor.animals) {
                for (const animal of floor.animals) {
                  if (animal.dead) continue;
                  if (Math.hypot(animal.x - proj.x, animal.y - proj.y) < 0.55) {
                    animal.hp -= proj.damage;
                    if (animal.kind === 'boar' || animal.kind === 'wolf') animal.aggressive = true;
                    soundFx.playHit();
                    spawnVfx(impactVfx, animal.x, animal.y, {
                      zOffset: 0.35,
                      scale: 0.7,
                      duration: 0.32,
                    });
                    pushLog(
                      `${projName} atingiu ${animal.name} (${proj.damage} dano).`,
                      'combat'
                    );
                    if (animal.hp <= 0) {
                      animal.hp = 0;
                      animal.dead = true;
                      const xpGain = animal.kind === 'rabbit' ? 12 : animal.kind === 'deer' ? 22 : 34;
                      const goldGain = animal.kind === 'rabbit' ? 6 : animal.kind === 'deer' ? 14 : 20;
                      p.gold += goldGain;
                      awardXp(xpGain);
                      pushLog(`${animal.name} abatido! +${goldGain} ouro · +${xpGain} XP.`, 'loot');
                    }
                    consumed = true;
                    break;
                  }
                }
              }
            } else {
              if (Math.hypot(p.x - proj.x, p.y - proj.y) < 0.45) {
                const blocked = p.blocking ? 0.3 : 1.0;
                const dmg = Math.max(2, Math.round(proj.damage * blocked));
                p.hp -= dmg;
                p.hurtFlash = 1;
                spawnVfx('shadow_burst', proj.x, proj.y, { zOffset: 0.45, scale: 0.78, duration: 0.34 });
                if (p.blocking) soundFx.playBlock();
                else soundFx.playHurt();
                pushLog(`Projétil sombrio atingiu você (${dmg} dano).`, 'danger');
                consumed = true;
              }
            }
            if (!consumed) aliveProjs.push(proj);
          }
          projectilesRef.current = aliveProjs;

          // Update World VFX lifetimes
          if (vfxRef.current.length > 0) {
            const aliveVfx: WorldVfx[] = [];
            for (const v of vfxRef.current) {
              v.age += dt;
              if (v.age < v.duration) aliveVfx.push(v);
            }
            vfxRef.current = aliveVfx;
          }

          // Update Enemies AI
          const detectRange = p.sneaking ? 3.2 : 6.4;
          for (const enemy of floor.enemies) {
            enemy.animTime += dt;
            if (enemy.state === 'DEAD') continue;

            enemy.attackCooldown = Math.max(0, enemy.attackCooldown - dt);
            const dx = p.x - enemy.x;
            const dy = p.y - enemy.y;
            const dist = Math.hypot(dx, dy);

            if (enemy.state === 'HURT') {
              enemy.stateTimer -= dt;
              if (enemy.stateTimer <= 0) {
                enemy.state = 'ALERT';
              }
              continue;
            }

            if (enemy.state === 'WINDUP') {
              enemy.stateTimer -= dt;
              if (enemy.stateTimer <= 0) {
                if (dist < 1.55) {
                  const armorEnchBonus = (p.equippedArmor.enchantments ?? [])
                    .filter((e) => e.stat === 'armor')
                    .reduce((s, e) => s + e.bonus, 0);
                  const armorEff =
                    p.equippedArmor.durability === 0
                      ? p.equippedArmor.power * 0.5
                      : p.equippedArmor.power;
                  const helmetEff =
                    p.equippedHelmet?.durability === 0
                      ? (p.equippedHelmet?.power ?? 0) * 0.5
                      : p.equippedHelmet?.power ?? 0;
                  const armorMit = Math.floor((armorEff + helmetEff + armorEnchBonus) * 0.45);
                  const rawDmg = Math.max(3, enemy.damage - armorMit);
                  if (p.equippedArmor && p.equippedArmor.durability !== undefined) {
                    const wearChance = p.equippedArmor.tempered ? 0.5 : 1.0;
                    if (Math.random() < wearChance) {
                      p.equippedArmor.durability = Math.max(0, p.equippedArmor.durability - 1);
                      if (p.equippedArmor.durability === 0 && Math.random() < 0.25) {
                        pushLog(
                          `Aviso: ${p.equippedArmor.name} perdeu proteção! Conserte no Ferreiro.`,
                          'danger'
                        );
                      }
                    }
                  }
                  if (p.equippedHelmet && p.equippedHelmet.durability !== undefined) {
                    const wearChance = p.equippedHelmet.tempered ? 0.5 : 1.0;
                    if (Math.random() < wearChance) {
                      p.equippedHelmet.durability = Math.max(0, p.equippedHelmet.durability - 1);
                    }
                  }

                  if (p.blocking) {
                    const dmg = Math.max(1, Math.round(rawDmg * 0.25));
                    p.hp -= dmg;
                    p.skills.blocking = Math.min(99, p.skills.blocking + (Math.random() < 0.3 ? 1 : 0));
                    soundFx.playBlock();
                    pushLog(`Escudo absorveu o golpe de ${enemy.name} (${dmg} dano).`, 'combat');
                  } else {
                    p.hp -= rawDmg;
                    p.hurtFlash = 1;
                    p.anim = 'HURT';
                    p.animTimer = 0;
                    p.actionLock = 0.22;
                    soundFx.playHurt();
                    pushLog(`${enemy.name} golpeou você (${rawDmg} dano)!`, 'danger');
                  }
                }
                enemy.attackCooldown = 1.15;
                enemy.state = 'ALERT';
              }
              continue;
            }

            if (dist < detectRange) {
              enemy.state = 'ALERT';
              // Warlock ranged cast
              if (
                enemy.archetype === 'ash_warlock' &&
                dist > 2.4 &&
                dist < 5.6 &&
                enemy.attackCooldown <= 0
              ) {
                enemy.anim = 'CAST';
                enemy.animTime = 0;
                enemy.attackCooldown = 2.4;
                projectilesRef.current.push({
                  id: `eproj_${Date.now()}_${Math.random()}`,
                  x: enemy.x,
                  y: enemy.y,
                  vx: (dx / dist) * 5.2,
                  vy: (dy / dist) * 5.2,
                  damage: enemy.damage,
                  fromPlayer: false,
                  color: '#9e54d9',
                  life: 1.8,
                });
                continue;
              }

              if (dist < 1.25 && enemy.attackCooldown <= 0) {
                enemy.state = 'WINDUP';
                enemy.stateTimer = 0.38;
                enemy.anim = Math.random() < 0.5 ? 'ATTACK_SWORD' : 'ATTACK_OVERHEAD';
                enemy.animTime = 0;
                continue;
              }

              if (dist > 0.9) {
                const spd = enemy.isBoss ? 1.65 : 1.45;
                const stepX = (dx / dist) * spd * dt;
                const stepY = (dy / dist) * spd * dt;
                if (!isTileSolidForMove(floor, Math.floor(enemy.x + stepX), Math.floor(enemy.y))) {
                  enemy.x += stepX;
                }
                if (!isTileSolidForMove(floor, Math.floor(enemy.x), Math.floor(enemy.y + stepY))) {
                  enemy.y += stepY;
                }
                enemy.anim = 'WALK';
              } else {
                enemy.anim = 'IDLE';
              }
            } else {
              enemy.state = 'PATROL';
              enemy.anim = 'IDLE';
            }
          }

          // Update NPCs (City & Dungeon wandering + Hostile duelists)
          for (const npc of floor.npcs) {
            npc.animTimer += dt;
            if (npc.dead) continue;
            const dx = p.x - npc.x;
            const dy = p.y - npc.y;
            const dist = Math.hypot(dx, dy);

            if (npc.hostile) {
              npc.facingAngle = Math.atan2(dy, dx);
              if (dist > 0.9 && dist < 6.5) {
                const stepX = (dx / dist) * 1.75 * dt;
                const stepY = (dy / dist) * 1.75 * dt;
                if (!isTileSolidForMove(floor, Math.floor(npc.x + stepX), Math.floor(npc.y))) {
                  npc.x += stepX;
                }
                if (!isTileSolidForMove(floor, Math.floor(npc.x), Math.floor(npc.y + stepY))) {
                  npc.y += stepY;
                }
                npc.anim = 'RUN';
              } else if (dist <= 1.2 && Math.floor(timeSec * 1.3) !== Math.floor((timeSec - dt) * 1.3)) {
                npc.anim = 'ATTACK_SWORD';
                const dmg = p.blocking ? 4 : 11;
                p.hp -= dmg;
                p.hurtFlash = 0.8;
                soundFx.playHurt();
                pushLog(`${npc.name} atacou você (${dmg} dano)!`, 'danger');
              }
            } else if (dist < 2.2) {
              // Pause and face the player when nearby so talking feels natural
              npc.isMoving = false;
              npc.facingAngle = Math.atan2(dy, dx);
              npc.anim = 'IDLE';
            } else {
              // Gentle wandering around home neighborhood (for City townsfolk & peasants)
              npc.wanderTimer -= dt;
              if (npc.wanderTimer <= 0) {
                if (npc.wanderTimer > -20) {
                  npc.isMoving = !npc.isMoving;
                  npc.wanderTimer = npc.isMoving ? 1.8 + Math.random() * 2.2 : 2.0 + Math.random() * 3.0;
                  if (npc.isMoving) {
                    const toHome = Math.atan2(npc.homeY - npc.y, npc.homeX - npc.x);
                    const homeDist = Math.hypot(npc.homeX - npc.x, npc.homeY - npc.y);
                    npc.wanderAngle =
                      homeDist > 2.4 ? toHome : Math.random() * Math.PI * 2;
                    npc.facingAngle = npc.wanderAngle;
                  }
                }
              }

              if (npc.isMoving) {
                const spd = 0.65;
                const stepX = Math.cos(npc.wanderAngle) * spd * dt;
                const stepY = Math.sin(npc.wanderAngle) * spd * dt;
                const nx = npc.x + stepX;
                const ny = npc.y + stepY;
                if (
                  !isTileSolidForMove(floor, Math.floor(nx + Math.sign(stepX) * 0.25), Math.floor(npc.y)) &&
                  !isTileSolidForMove(floor, Math.floor(npc.x), Math.floor(ny + Math.sign(stepY) * 0.25))
                ) {
                  npc.x = nx;
                  npc.y = ny;
                  npc.anim = 'WALK';
                } else {
                  npc.isMoving = false;
                  npc.anim = 'IDLE';
                  npc.wanderTimer = 1.5;
                }
              } else {
                npc.anim = 'IDLE';
              }
            }
          }

          // Update Overworld Wildlife (Deer, Rabbits, Boars, Grey Wolves)
          if (floor.animals) {
            const waterLvl = floor.waterLevel ?? 0.28;
            for (const animal of floor.animals) {
              animal.animTime += dt;
              if (animal.dead) continue;
              animal.attackCooldown = Math.max(0, animal.attackCooldown - dt);
              const dx = p.x - animal.x;
              const dy = p.y - animal.y;
              const dist = Math.hypot(dx, dy);

              let moveSpeed = 0;
              if (animal.aggressive && dist < 5.2) {
                animal.angle = Math.atan2(dy, dx);
                if (dist > 0.95) {
                  moveSpeed = animal.kind === 'wolf' ? 2.15 : 1.75;
                } else if (animal.attackCooldown <= 0) {
                  animal.attackCooldown = 1.45;
                  const armorMit = Math.floor(
                    (p.equippedArmor.power + (p.equippedHelmet?.power ?? 0)) * 0.45
                  );
                  const raw = Math.max(2, (animal.kind === 'wolf' ? 9 : 11) - armorMit);
                  const dmg = p.blocking ? Math.max(1, Math.round(raw * 0.28)) : raw;
                  p.hp -= dmg;
                  p.hurtFlash = 0.7;
                  if (p.blocking) soundFx.playBlock();
                  else soundFx.playHurt();
                  pushLog(`${animal.name} avançou contra você (${dmg} dano)!`, 'danger');
                }
              } else if (!animal.aggressive && dist < 4.2) {
                // Deer & rabbits flee swiftly away from player
                animal.angle = Math.atan2(-dy, -dx);
                moveSpeed = animal.kind === 'deer' ? 2.55 : 2.15;
              } else {
                animal.wanderTimer -= dt;
                if (animal.wanderTimer <= 0) {
                  animal.isMoving = !animal.isMoving;
                  animal.wanderTimer = animal.isMoving ? 1.5 + Math.random() * 2.5 : 1.6 + Math.random() * 3.0;
                  if (animal.isMoving) {
                    animal.angle += (Math.random() - 0.5) * 2.4;
                  }
                }
                if (animal.isMoving) {
                  moveSpeed = animal.kind === 'rabbit' ? 1.05 : 0.78;
                }
              }

              animal.isMoving = moveSpeed > 0.05;
              if (animal.isMoving) {
                const nx = animal.x + Math.cos(animal.angle) * moveSpeed * dt;
                const ny = animal.y + Math.sin(animal.angle) * moveSpeed * dt;
                const nextBiome = getFloorBiomeAt(activeFloor, nx, ny);
                const dryLand =
                  !activeFloor.elevation ||
                  sampleFloorElevation(activeFloor, nx, ny) >= waterLvl + 0.04;
                if (
                  nextBiome !== 'city' &&
                  dryLand &&
                  !isTileSolidForMove(activeFloor, Math.floor(nx), Math.floor(ny))
                ) {
                  animal.x = nx;
                  animal.y = ny;
                } else {
                  animal.angle += Math.PI * 0.75;
                }
              }
            }
          }

          // Check player death
          if (p.hp <= 0) {
            p.hp = 0;
            p.anim = 'DIE';
            setHudPlayer({ ...p });
            setGameState('GAME_OVER');
          }

          // Update context interact prompt
          let prompt = '';
          const nearNpc = floor.npcs.find(
            (n) => !n.dead && !n.hostile && Math.hypot(n.x - p.x, n.y - p.y) < 2.0
          );
          if (nearNpc) {
            prompt = `[E] Conversar com ${nearNpc.name}`;
          } else {
            const nearStation = floor.craftingStations?.find(
              (st) => Math.hypot(st.x - p.x, st.y - p.y) < 1.85
            );
            if (nearStation) {
              prompt = `[E] Usar ${nearStation.name}`;
            } else {
              const nearNode = floor.harvestNodes?.find(
                (n) => !n.collected && Math.hypot(n.x - p.x, n.y - p.y) < 1.75
              );
              if (nearNode) {
                prompt = `[E] Coletar ${nearNode.name}`;
              } else {
                const nearChest = floor.chests.find(
                  (c) => !c.opened && Math.hypot(c.x - p.x, c.y - p.y) < 1.65
                );
                if (nearChest) {
                  prompt = nearChest.locked
                    ? '[E] Destrancar Baú (Gazua)'
                    : '[E] Abrir Baú';
                } else {
                  const nearShrine = floor.shrines.find(
                    (s) => !s.used && Math.hypot(s.x - p.x, s.y - p.y) < 1.7
                  );
                  if (nearShrine) {
                    prompt = `[E] Tocar ${nearShrine.name}`;
                  } else {
                    const tx = Math.floor(p.x + dirX * 1.15);
                    const ty = Math.floor(p.y + dirY * 1.15);
                    const t = getFloorTile(activeFloor, tx, ty);
                    if (t === 4) prompt = '[E] Abrir / Fechar Porta';
                    else if (t === 5) prompt = '[E] Destrancar Porta (ou [2] Arrombar)';
                    else if (t === 6) prompt = '[E] Examinar Parede Rachada';
                    else if (t === 7) {
                      const portal = activeFloor.portals?.find(
                        (pt) => Math.hypot(pt.x - tx, pt.y - ty) < 2.2
                      );
                      prompt =
                        currentDepthRef.current === 0
                          ? `[E] Entrar em ${portal?.name ?? 'Masmorra'} (Nível 1)`
                          : `[E] Descer para o Nível ${currentDepthRef.current + 1}`;
                    } else if (t === 8 && currentDepthRef.current > 0) {
                      prompt =
                        currentDepthRef.current === 1
                          ? `[E] Sair para ${KINGDOM_DEFS[activePortalRef.current?.kingdomId ?? 'daggerford'].name}`
                          : `[E] Subir para o Nível ${currentDepthRef.current - 1}`;
                    }
                  }
                }
              }
            }
          }

          // Render 2.5D Viewport
          const canvas = canvasRef.current;
          if (canvas && rendererRef.current) {
            const ctx = canvas.getContext('2d');
            if (ctx) {
              rendererRef.current.render(
                ctx,
                canvas.width,
                canvas.height,
                activeFloor,
                p,
                atlas,
                projectilesRef.current,
                timeSec,
                swingRef.current,
                castGlowRef.current,
                timeOfDayRef.current,
                weatherRef.current,
                vfxRef.current
              );
            }
          }

          // Render Mini Automap (O(1) centered viewport for infinite world & dungeons)
          const mini = minimapRef.current;
          if (mini) {
            const mctx = mini.getContext('2d');
            if (mctx) {
              const mw = mini.width;
              const mh = mini.height;
              const cell = activeFloor.width > 35 ? 4 : 6;
              mctx.fillStyle = '#0d0b09';
              mctx.fillRect(0, 0, mw, mh);

              const minGx = Math.floor(p.x) - 26;
              const maxGx = Math.floor(p.x) + 26;
              const minGy = Math.floor(p.y) - 16;
              const maxGy = Math.floor(p.y) + 16;

              for (let gy = minGy; gy <= maxGy; gy++) {
                for (let gx = minGx; gx <= maxGx; gx++) {
                  if (!getFloorExplored(activeFloor, gx, gy)) continue;
                  const t = getFloorTile(activeFloor, gx, gy);
                  const biome = getFloorBiome(activeFloor, gx, gy);
                  if (t === 0) {
                    if (biome === 'water') mctx.fillStyle = '#1f4e69';
                    else if (biome === 'forest') mctx.fillStyle = '#203821';
                    else if (biome === 'hills') mctx.fillStyle = '#3b3d2b';
                    else if (biome === 'mountain') mctx.fillStyle = '#4e4b47';
                    else if (biome === 'plains') mctx.fillStyle = '#2d3b22';
                    else if (biome === 'desert') mctx.fillStyle = '#8a6b3e';
                    else if (biome === 'swamp') mctx.fillStyle = '#23382c';
                    else if (biome === 'tundra') mctx.fillStyle = '#727e8a';
                    else if (biome === 'volcanic') mctx.fillStyle = '#362422';
                    else if (biome === 'ruins') mctx.fillStyle = '#4d4842';
                    else if (biome === 'temple') mctx.fillStyle = '#d8d2c5';
                    else mctx.fillStyle = '#241e18';
                  } else if (t === 4) mctx.fillStyle = '#825c32';
                  else if (t === 5) mctx.fillStyle = '#c4913f';
                  else if (t === 7) mctx.fillStyle = '#e8b968';
                  else if (t === 8) mctx.fillStyle = '#5ca3d6';
                  else if (t === 10 || t === 11) mctx.fillStyle = '#6e4c30';
                  else mctx.fillStyle = '#473c31';
                  const dx = mw / 2 + (gx - p.x) * cell;
                  const dy = mh / 2 + (gy - p.y) * cell;
                  mctx.fillRect(dx, dy, cell - 0.3, cell - 0.3);
                }
              }

              for (const n of activeFloor.npcs) {
                if (n.dead) continue;
                if (!getFloorExplored(activeFloor, Math.floor(n.x), Math.floor(n.y))) continue;
                mctx.fillStyle = n.hostile ? '#d9534f' : '#6ec27c';
                mctx.fillRect(
                  mw / 2 + (n.x - p.x) * cell - 2,
                  mh / 2 + (n.y - p.y) * cell - 2,
                  4,
                  4
                );
              }

              for (const e of activeFloor.enemies) {
                if (e.state === 'DEAD') continue;
                if (!getFloorExplored(activeFloor, Math.floor(e.x), Math.floor(e.y))) continue;
                mctx.fillStyle = '#c43e33';
                mctx.fillRect(
                  mw / 2 + (e.x - p.x) * cell - 2,
                  mh / 2 + (e.y - p.y) * cell - 2,
                  4,
                  4
                );
              }

              // Player indicator
              mctx.save();
              mctx.translate(mw / 2, mh / 2);
              mctx.rotate(p.angle);
              mctx.fillStyle = '#fbf5ea';
              mctx.beginPath();
              mctx.moveTo(5, 0);
              mctx.lineTo(-3, -3);
              mctx.lineTo(-3, 3);
              mctx.closePath();
              mctx.fill();
              mctx.restore();
            }
          }

          // Sync React HUD at ~10Hz
          hudSyncAccum += dt;
          if (hudSyncAccum >= 0.1) {
            hudSyncAccum = 0;
            setHudPlayer({ ...p });
            setHudTimeOfDay(timeOfDayRef.current);
            setHudWeather(weatherRef.current);
            setContextPrompt(prompt);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [atlas, awardXp, pushLog, revealAroundPlayer, spawnVfx]);

  if (gameState === 'TITLE_MENU') {
    return <TitleScreen atlas={atlas} onStart={startNewExpedition} />;
  }

  const floor = floorsRef.current[currentDepthRef.current] || hudFloor;

  const hpPct = Math.max(0, Math.min(100, (hudPlayer.hp / hudPlayer.maxHp) * 100));
  const mpPct = Math.max(0, Math.min(100, (hudPlayer.mp / hudPlayer.maxMp) * 100));
  const stamPct = Math.max(0, Math.min(100, (hudPlayer.stamina / hudPlayer.maxStamina) * 100));
  const breathPct = Math.max(0, Math.min(100, (hudPlayer.breath / hudPlayer.maxBreath) * 100));
  const xpPct = Math.max(0, Math.min(100, (hudPlayer.xp / Math.max(1, hudPlayer.xpNext)) * 100));
  const activeQuestsCount = quests.filter((q) => q.status === 'active').length;
  const latestLog = logs[0];
  const classSkills = getClassSkills(hudPlayer.classId);

  return (
    <div className="h-screen w-full bg-[#090705] text-[#e6dccb] flex flex-col overflow-hidden select-none">
      {/* Full-Screen 2.5D Viewport with Separated Floating HUD Corners */}
      <main className="relative flex-1 min-h-0 w-full bg-black overflow-hidden touch-none select-none">
        <canvas
          ref={canvasRef}
          width={RENDER_W * 2}
          height={RENDER_H * 2}
          onPointerDown={(e) => {
            if (e.pointerType === 'mouse') {
              if (e.button === 0) {
                draggingRef.current = {
                  active: true,
                  pointerId: e.pointerId,
                  lastX: e.clientX,
                  lastY: e.clientY,
                  moved: false,
                };
              } else if (e.button === 2) {
                keysRef.current['Digit3'] = true;
              }
            } else if (draggingRef.current.pointerId === null) {
              try {
                e.currentTarget.setPointerCapture?.(e.pointerId);
              } catch {
                // Ignore InvalidStateError when pointer is synthetic or already inactive
              }
              draggingRef.current = {
                active: true,
                pointerId: e.pointerId,
                lastX: e.clientX,
                lastY: e.clientY,
                moved: false,
              };
            }
          }}
          onPointerMove={(e) => {
            if (
              draggingRef.current.active &&
              draggingRef.current.pointerId === e.pointerId &&
              document.pointerLockElement !== canvasRef.current
            ) {
              const dx = e.clientX - draggingRef.current.lastX;
              const dy = e.clientY - draggingRef.current.lastY;
              if (Math.abs(dx) > 3 || Math.abs(dy) > 3) draggingRef.current.moved = true;
              draggingRef.current.lastX = e.clientX;
              draggingRef.current.lastY = e.clientY;
              const sensX = e.pointerType === 'touch' ? 0.0085 : 0.0065;
              const sensY = e.pointerType === 'touch' ? 0.78 : 0.65;
              playerRef.current.angle += dx * sensX;
              playerRef.current.pitch = Math.max(
                -110,
                Math.min(110, playerRef.current.pitch - dy * sensY)
              );
            }
          }}
          onPointerUp={(e) => {
            if (e.pointerType === 'mouse' && e.button === 2) {
              keysRef.current['Digit3'] = false;
              return;
            }
            if (draggingRef.current.pointerId === e.pointerId) {
              const wasDrag = draggingRef.current.moved;
              draggingRef.current.active = false;
              draggingRef.current.pointerId = null;
              try {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
              } catch {
                // Ignore pointer capture release errors
              }
              if (!wasDrag) {
                performMeleeAttack(false);
              }
            }
          }}
          onPointerCancel={(e) => {
            if (draggingRef.current.pointerId === e.pointerId) {
              draggingRef.current.active = false;
              draggingRef.current.pointerId = null;
            }
          }}
          onDoubleClick={() => {
            if (!mobileControls) {
              canvasRef.current?.requestPointerLock?.();
            }
          }}
          onContextMenu={(e) => e.preventDefault()}
          className="w-full h-full object-contain md:object-cover pixelated cursor-crosshair touch-none"
        />

        {/* Subtle Crosshair */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-2.5 h-2.5 border border-[#e8b968]/60 rounded-full" />
        </div>

        {/* TOP-LEFT: Floating Character Unit Frame (Portrait + Level + HP/MP/Vigor + Gold) */}
        <div
          className="pointer-events-auto absolute top-2.5 left-2.5 z-30 flex flex-col items-start"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Circular/Framed Portrait + Overlapping Level Crest */}
            <button
              type="button"
              onClick={() => {
                soundFx.playUiClick();
                setSheetTab('stats');
                setGameState('CHARACTER_SHEET');
              }}
              className="relative w-12 h-14 sm:w-15 sm:h-[68px] rounded-md bg-[#120e0b]/92 border-2 border-[#755b3c] shadow-[0_4px_14px_rgba(0,0,0,0.75)] flex items-center justify-center shrink-0 cursor-pointer hover:border-[#c5954b] transition-colors"
              title="Abrir Ficha do Personagem"
            >
              <FacePortrait
                classId={hudPlayer.classId}
                appearance={hudPlayer.appearance}
                helmetStyle={inferHelmetStyle(hudPlayer.equippedHelmet)}
                size={48}
              />
              <span className="absolute -bottom-1.5 -right-1.5 min-w-[22px] h-[18px] px-1 rounded-full bg-[#17120d] border border-[#c5954b] text-[10px] font-mono-tabular font-bold text-[#f2e7d5] flex items-center justify-center shadow">
                {hudPlayer.level}
              </span>
            </button>

            {/* Name + Class + Compact Numeric Bars */}
            <div className="bg-[#130f0c]/88 border border-[#4d3d2c] rounded-sm px-2 sm:px-2.5 py-1.5 w-[138px] sm:w-[186px] shadow-[0_4px_14px_rgba(0,0,0,0.7)] backdrop-blur-[2px]">
              <div className="flex items-baseline justify-between gap-1.5 mb-1">
                <span className="font-display text-[11px] sm:text-xs font-semibold text-[#f2e7d5] truncate">
                  {hudPlayer.name}
                </span>
                <span className="hidden sm:inline text-[10px] text-[#b59767] truncate shrink-0">
                  {hudPlayer.className}
                </span>
              </div>

              <div className="space-y-1">
                {/* Vida */}
                <div className="relative h-3 bg-[#0c0907] rounded-xs overflow-hidden border border-[#2c2219]">
                  <div
                    className="h-full bg-[#b9382c] transition-all duration-150"
                    style={{ width: `${hpPct}%` }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono-tabular font-semibold text-[#fbf5ea] drop-shadow-[0_1px_1px_rgba(0,0,0,0.95)]">
                    {Math.max(0, Math.round(hudPlayer.hp))}/{hudPlayer.maxHp}
                  </span>
                </div>

                {/* Magicka */}
                <div className="relative h-2.5 sm:h-3 bg-[#0c0907] rounded-xs overflow-hidden border border-[#2c2219]">
                  <div
                    className="h-full bg-[#3a6ea5] transition-all duration-150"
                    style={{ width: `${mpPct}%` }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono-tabular font-semibold text-[#eaf4ff] drop-shadow-[0_1px_1px_rgba(0,0,0,0.95)]">
                    {Math.round(hudPlayer.mp)}/{hudPlayer.maxMp}
                  </span>
                </div>

                {/* Vigor */}
                <div className="relative h-2 bg-[#0c0907] rounded-xs overflow-hidden border border-[#2c2219]">
                  <div
                    className="h-full bg-[#3b8256] transition-all duration-150"
                    style={{ width: `${stamPct}%` }}
                  />
                </div>

                {/* Fôlego when in water */}
                {hudPlayer.inWater && (
                  <div className="relative h-2 bg-[#0c0907] rounded-xs overflow-hidden border border-[#2c2219]">
                    <div
                      className="h-full bg-[#3a8db5] transition-all duration-150"
                      style={{ width: `${breathPct}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Gold & Torch Readout below Unit Frame */}
          <div className="mt-1 pl-1 flex items-center gap-2 text-[11px] font-mono-tabular font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,0.98)]">
            <span className="text-[#f0cf6e]">Ouro: {hudPlayer.gold}</span>
            <span className="text-[#b59767]" aria-hidden="true">·</span>
            <span className="text-[#d9c7ac]">Tocha: {Math.round(hudPlayer.torchFuel)}%</span>
          </div>
        </div>

        {/* TOP-CENTER: Compact World Telemetry (Desktop / Tablet) */}
        <div className="pointer-events-none hidden md:flex absolute top-2.5 left-1/2 -translate-x-1/2 z-20 bg-[#120e0b]/78 border border-[#3c3024]/85 rounded-sm px-3 py-1 items-center gap-2.5 text-[11px] text-[#d9c7ac] font-mono-tabular shadow-md backdrop-blur-[2px] whitespace-nowrap">
          <span className="flex items-center gap-1 text-[#f2e7d5]">
            <Compass className="w-3.5 h-3.5 text-[#d4a359]" />
            {getCompassLabel(hudPlayer.angle)}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[#f2e7d5] truncate max-w-[230px]">
            {floor.depth === 0
              ? `${KINGDOM_DEFS[hudPlayer.kingdomId ?? 'daggerford'].name} · ${BIOME_LABELS[getFloorBiomeAt(floor, hudPlayer.x, hudPlayer.y)]}`
              : floor.name}
          </span>
          {floor.depth === 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{formatTimeOfDay(hudTimeOfDay)}</span>
              <span aria-hidden="true">·</span>
              <span>{WEATHER_LABELS[hudWeather]}</span>
            </>
          )}
        </div>

        {/* TOP-RIGHT: Floating Mini-Map + Quick System Toggles */}
        <div
          className="pointer-events-auto absolute top-2.5 right-2.5 z-30 flex flex-col items-end gap-1.5"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <div className="bg-[#130f0c]/90 border-2 border-[#5c4832] rounded-sm p-1 shadow-[0_6px_18px_rgba(0,0,0,0.75)]">
            <div className="flex items-center justify-between gap-2 px-1 pb-0.5 text-[10px] font-mono-tabular">
              <span className="text-[#b59767] flex items-center gap-1">
                <Compass className="w-3 h-3 text-[#d4a359]" />
                <span>{getCompassLabel(hudPlayer.angle)}</span>
                <span className="hidden sm:inline text-[#8f806b]">
                  {floor.depth === 0 ? `· ${formatTimeOfDay(hudTimeOfDay)}` : `· Piso ${floor.depth}`}
                </span>
              </span>
              <button
                type="button"
                onClick={() => {
                  soundFx.playUiClick();
                  setGameState('AUTOMAP');
                }}
                className="text-[#d4a359] hover:text-[#f0cf6e] flex items-center gap-0.5 cursor-pointer"
                title="Abrir Mapa do Mundo [M]"
              >
                <Maximize2 className="w-2.5 h-2.5" />
                <span className="hidden sm:inline">[M]</span>
              </button>
            </div>
            <canvas
              ref={minimapRef}
              width={184}
              height={106}
              onClick={() => {
                soundFx.playUiClick();
                setGameState('AUTOMAP');
              }}
              className="w-[126px] h-[72px] sm:w-[176px] sm:h-[100px] rounded-xs border border-[#2e241b] bg-[#0d0b09] cursor-pointer block"
              title="Clique para abrir Mapa do Mundo [M]"
            />
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                const p = playerRef.current;
                p.cameraMode = p.cameraMode === 'third' ? 'first' : 'third';
                soundFx.playUiClick();
                setHudPlayer({ ...p });
              }}
              className={`rpg-btn px-2 py-1 text-[11px] rounded-sm bg-[#130f0c]/90 flex items-center gap-1 cursor-pointer ${
                hudPlayer.cameraMode === 'third' ? 'border-[#d4a359] text-[#f2e7d5]' : ''
              }`}
              title="Alternar Câmera 1ª / 3ª Pessoa [P]"
            >
              <Eye className="w-3 h-3 text-[#d4a359]" />
              <span>{hudPlayer.cameraMode === 'third' ? '3ª' : '1ª'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playUiClick();
                setMobileControls((prev) => !prev);
              }}
              className={`rpg-btn px-2 py-1 text-[11px] rounded-sm bg-[#130f0c]/90 flex items-center gap-1 cursor-pointer ${
                mobileControls ? 'border-[#d4a359] text-[#f2e7d5]' : ''
              }`}
              title="Ativar / Desativar Controles Touch"
            >
              <Smartphone className="w-3 h-3 text-[#d4a359]" />
              <span className="hidden sm:inline">Touch</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.muted = !muted;
                setMuted(!muted);
              }}
              className="rpg-btn p-1.5 rounded-sm bg-[#130f0c]/90 cursor-pointer"
              aria-label={muted ? 'Ativar som' : 'Silenciar som'}
              title={muted ? 'Ativar som' : 'Silenciar som'}
            >
              {muted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
            </button>
            <button
              type="button"
              onClick={() => {
                if (document.pointerLockElement) document.exitPointerLock();
                setGameState('TITLE_MENU');
              }}
              className="rpg-btn p-1.5 rounded-sm bg-[#130f0c]/90 cursor-pointer"
              title="Voltar ao Menu Inicial"
              aria-label="Menu Inicial"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Context Interaction Prompt */}
        {contextPrompt && (
          <div
            className={`pointer-events-none absolute left-1/2 -translate-x-1/2 z-20 bg-[#130f0c]/90 border border-[#c5954b] px-3 sm:px-4 py-1 sm:py-1.5 rounded-sm text-[11px] sm:text-xs font-display text-[#fbf5ea] text-center max-w-[78%] truncate shadow-lg ${
              mobileControls ? 'top-[106px] sm:top-14' : 'bottom-4'
            }`}
          >
            {contextPrompt}
          </div>
        )}

        {/* Expandable Chronicles & Quests Floating Drawer */}
        {showChronicles && (
          <div
            className="pointer-events-auto absolute bottom-2 left-2.5 z-35 w-[min(370px,calc(100vw-20px))] max-h-[240px] rpg-panel rounded-sm p-2.5 flex flex-col gap-1.5 shadow-2xl"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#292017] pb-1.5">
              <span className="font-display text-xs text-[#b59767] flex items-center gap-1.5">
                <ScrollText className="w-3.5 h-3.5 text-[#d4a359]" />
                Crônicas e Missões
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playUiClick();
                    setSheetTab('quests');
                    setGameState('CHARACTER_SHEET');
                  }}
                  className="text-[11px] text-[#d4a359] hover:underline cursor-pointer"
                >
                  Diário ({activeQuestsCount})
                </button>
                <button
                  type="button"
                  onClick={() => setShowChronicles(false)}
                  className="text-[#8f806b] hover:text-[#f2e7d5] cursor-pointer"
                  aria-label="Fechar Crônicas"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto space-y-1.5 pr-1 text-xs leading-relaxed">
              {logs.map((entry) => {
                const toneColor =
                  entry.tone === 'danger'
                    ? 'text-[#e07b72]'
                    : entry.tone === 'quest'
                      ? 'text-[#e8b968]'
                      : entry.tone === 'loot'
                        ? 'text-[#87c29b]'
                        : entry.tone === 'dialogue'
                          ? 'text-[#9cc2e3]'
                          : 'text-[#c7baa4]';
                return (
                  <div key={entry.id} className={`border-b border-[#211a13] pb-1 ${toneColor}`}>
                    {entry.text}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Mobile Virtual Analog Stick + Combat/Skill Touch Controls */}
        {mobileControls && (
          <MobileControls
            touchMoveRef={touchMoveRef}
            touchBlockRef={touchBlockRef}
            hudPlayer={hudPlayer}
            contextPrompt={contextPrompt || null}
            onQuickAttack={() => performMeleeAttack(false)}
            onHeavyAttack={() => performMeleeAttack(true)}
            onUseClassSkill={executeClassSkill}
            onUsePotion={useQuickPotion}
            onJump={() => {
              const p = playerRef.current;
              if (p.jumpZ === 0 && !p.diving) {
                p.jumpVel = 2.55 + Math.min(0.65, p.skills.acrobatics * 0.008);
                p.anim = 'JUMP';
                p.animTimer = 0;
                if (Math.random() < 0.25) {
                  p.skills.acrobatics = Math.min(99, p.skills.acrobatics + 1);
                }
              }
            }}
            onToggleSneakOrDive={() => {
              const p = playerRef.current;
              if (p.inWater) {
                p.diving = !p.diving;
                pushLog(p.diving ? 'Você mergulhou sob as águas.' : 'Você subiu à superfície.', 'info');
              } else {
                p.sneaking = !p.sneaking;
              }
              soundFx.playUiClick();
              setHudPlayer({ ...p });
            }}
            onToggleWeapon={toggleWeaponDrawn}
            onRest={handleRest}
            onInteract={handleInteract}
          />
        )}
      </main>

      {/* BOTTOM DOCK: Separated Chronicles Strip + Center Beveled Skill Icons + Right Menu Icons + Full-Width XP Bar */}
      <footer className="shrink-0 bg-[#120e0b] border-t border-[#423324] flex flex-col">
        <div className="px-2 sm:px-3 py-1.5 flex items-center justify-between gap-2">
          {/* Left: Compact Chronicles Log Strip */}
          <div className="flex items-center gap-1.5 min-w-0 flex-1 max-w-[300px] xl:max-w-[360px]">
            <button
              type="button"
              onClick={() => {
                soundFx.playUiClick();
                setShowChronicles((prev) => !prev);
              }}
              className={`rpg-btn px-2 py-1.5 rounded-sm text-[11px] flex items-center gap-1 shrink-0 cursor-pointer ${
                showChronicles ? 'border-[#d4a359] text-[#f2e7d5]' : ''
              }`}
              title="Abrir / Fechar Histórico de Crônicas"
            >
              <ScrollText className="w-3.5 h-3.5 text-[#d4a359]" />
              <span className="hidden sm:inline">Crônicas</span>
            </button>
            <button
              type="button"
              onClick={() => setShowChronicles((prev) => !prev)}
              className="flex-1 min-w-0 bg-[#0b0907] border border-[#2e241b] hover:border-[#4d3d2c] rounded-sm px-2.5 py-1.5 text-left text-[11px] text-[#c7baa4] truncate cursor-pointer transition-colors"
              title={latestLog ? latestLog.text : 'Crônicas de Iliac'}
            >
              {latestLog ? latestLog.text : 'Sua jornada por Iliac começa aqui.'}
            </button>
          </div>

          {/* Center: Iconic Beveled Skill & Combat Slots (Desktop / Non-Touch) */}
          <div
            className={`${
              mobileControls ? 'hidden lg:flex' : 'flex'
            } items-center gap-1 sm:gap-1.5 shrink-0`}
          >
            <button
              type="button"
              onClick={() => performMeleeAttack(false)}
              className="rpg-btn relative w-9 h-9 sm:w-10 sm:h-10 rounded-sm flex items-center justify-center cursor-pointer"
              title="[1] Golpe Rápido"
            >
              <Sword className="w-4 h-4 text-[#d4a359]" />
              <span className="absolute top-0.5 left-1 text-[8px] font-mono-tabular text-[#b59767]">1</span>
            </button>

            <button
              type="button"
              onClick={() => performMeleeAttack(true)}
              className="rpg-btn relative w-9 h-9 sm:w-10 sm:h-10 rounded-sm flex items-center justify-center cursor-pointer"
              title="[2] Golpe Pesado"
            >
              <Sword className="w-4 h-4 text-[#d9534f]" />
              <span className="absolute top-0.5 left-1 text-[8px] font-mono-tabular text-[#b59767]">2</span>
            </button>

            <button
              type="button"
              onPointerDown={() => {
                keysRef.current['Digit3'] = true;
              }}
              onPointerUp={() => {
                keysRef.current['Digit3'] = false;
              }}
              onPointerCancel={() => {
                keysRef.current['Digit3'] = false;
              }}
              onPointerLeave={() => {
                keysRef.current['Digit3'] = false;
              }}
              className={`rpg-btn relative w-9 h-9 sm:w-10 sm:h-10 rounded-sm flex items-center justify-center cursor-pointer touch-none ${
                hudPlayer.blocking ? 'border-[#d4a359] bg-[#2e2317]' : ''
              }`}
              title="[Shift] Segurar para Defender"
            >
              <Shield className="w-4 h-4 text-[#d4a359]" />
              <span className="absolute top-0.5 left-1 text-[8px] font-mono-tabular text-[#b59767]">S</span>
            </button>

            {classSkills.map((sk) => (
              <button
                key={sk.id}
                type="button"
                onClick={() => executeClassSkill(sk.slotIndex)}
                className="rpg-btn relative w-9 h-9 sm:w-10 sm:h-10 rounded-sm flex items-center justify-center cursor-pointer"
                title={`[${sk.slotKey}] ${sk.name} (${sk.cost} ${sk.resource === 'mp' ? 'MP' : 'Vig'}) — ${sk.description}`}
              >
                <SkillIcon icon={sk.icon} className={`w-4 h-4 ${sk.colorClass}`} />
                <span className="absolute top-0.5 left-1 text-[8px] font-mono-tabular text-[#b59767]">
                  {sk.slotKey}
                </span>
                <span
                  className={`absolute bottom-0.5 right-0.5 text-[8px] font-mono-tabular leading-none ${
                    sk.resource === 'mp' ? 'text-[#8ab5d9]' : 'text-[#87c29b]'
                  }`}
                >
                  {sk.cost}
                </span>
              </button>
            ))}

            <button
              type="button"
              onClick={useQuickPotion}
              className="rpg-btn relative w-9 h-9 sm:w-10 sm:h-10 rounded-sm border-[#6e3a32] flex items-center justify-center cursor-pointer"
              title="[5] Poção de Vida"
            >
              <FlaskConical className="w-4 h-4 text-[#e27268]" />
              <span className="absolute top-0.5 left-1 text-[8px] font-mono-tabular text-[#b59767]">5</span>
            </button>
          </div>

          {/* Right: Compact Utility Actions + Core RPG Menu Icons */}
          <div className="flex items-center gap-1 shrink-0">
            {/* Desktop Quick World Actions (already in MobileControls on touch) */}
            <div className={`${mobileControls ? 'hidden lg:flex' : 'hidden sm:flex'} items-center gap-1`}>
              <button
                type="button"
                onClick={() => {
                  const p = playerRef.current;
                  if (p.inWater) {
                    p.diving = !p.diving;
                  } else {
                    p.sneaking = !p.sneaking;
                  }
                  setHudPlayer({ ...p });
                }}
                className={`rpg-btn w-8 h-8 rounded-sm flex items-center justify-center cursor-pointer ${
                  hudPlayer.inWater
                    ? hudPlayer.diving
                      ? 'border-[#5ca3d6] text-[#9ecff2]'
                      : 'border-[#4a85ad]'
                    : hudPlayer.sneaking
                      ? 'border-[#73b87e] text-[#9de0a8]'
                      : ''
                }`}
                title={
                  hudPlayer.inWater
                    ? hudPlayer.diving
                      ? '[C] Subir'
                      : '[C] Mergulhar'
                    : '[C] Furtivo'
                }
              >
                {hudPlayer.inWater ? (
                  <Waves className="w-3.5 h-3.5 text-[#5ca3d6]" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5 text-[#b59767]" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleWeaponDrawn}
                className={`rpg-btn w-8 h-8 rounded-sm flex items-center justify-center cursor-pointer ${
                  !hudPlayer.weaponDrawn ? 'border-[#d4a359] text-[#e8b968]' : ''
                }`}
                title={hudPlayer.weaponDrawn ? '[X] Guardar Arma' : '[X] Sacar Arma'}
              >
                <Sword className="w-3.5 h-3.5 text-[#d4a359]" />
              </button>

              <button
                type="button"
                onClick={handleRest}
                className="rpg-btn w-8 h-8 rounded-sm flex items-center justify-center cursor-pointer"
                title="[Z] Descansar / Acampar 4h"
              >
                <Moon className="w-3.5 h-3.5 text-[#9cc2e3]" />
              </button>

              <button
                type="button"
                onClick={handleInteract}
                className={`w-8 h-8 rounded-sm flex items-center justify-center cursor-pointer ${
                  contextPrompt ? 'rpg-btn-primary border-[#f0cf6e]' : 'rpg-btn'
                }`}
                title="[E] Interagir"
              >
                <Hand className="w-3.5 h-3.5" />
              </button>

              <div className="h-5 w-px bg-[#34291f] mx-0.5" />
            </div>

            {/* Menu Shortcuts (Always Visible) */}
            <button
              type="button"
              onClick={() => {
                soundFx.playUiClick();
                setCraftTab('alchemy');
                setGameState('CRAFTING');
              }}
              className="rpg-btn px-2 py-1.5 rounded-sm text-xs flex items-center gap-1 cursor-pointer"
              title="Poções & Forja [K]"
            >
              <FlaskConical className="w-3.5 h-3.5 text-[#d4a359]" />
              <span className="hidden xl:inline">Poções</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFx.playUiClick();
                setGameState('AUTOMAP');
              }}
              className="rpg-btn px-2 py-1.5 rounded-sm text-xs flex items-center gap-1 cursor-pointer"
              title="Mapa do Mundo [M]"
            >
              <MapIcon className="w-3.5 h-3.5 text-[#d4a359]" />
              <span className="hidden xl:inline">Mapa</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFx.playUiClick();
                setSheetTab('quests');
                setGameState('CHARACTER_SHEET');
              }}
              className="rpg-btn relative px-2 py-1.5 rounded-sm text-xs flex items-center gap-1 cursor-pointer"
              title="Diário de Missões [J]"
            >
              <ScrollText className="w-3.5 h-3.5 text-[#e8b968]" />
              <span className="hidden xl:inline">Missões</span>
              {activeQuestsCount > 0 && (
                <span className="text-[10px] font-mono-tabular font-bold text-[#f0cf6e]">
                  {activeQuestsCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                soundFx.playUiClick();
                setGameState('INVENTORY');
              }}
              className="rpg-btn relative px-2 py-1.5 rounded-sm text-xs flex items-center gap-1 cursor-pointer"
              title="Mochila e Equipamentos [B]"
            >
              <Backpack className="w-3.5 h-3.5 text-[#d4a359]" />
              <span className="hidden xl:inline">Mochila</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFx.playUiClick();
                setSheetTab('stats');
                setGameState('CHARACTER_SHEET');
              }}
              className="rpg-btn px-2 py-1.5 rounded-sm text-xs flex items-center gap-1 cursor-pointer"
              title="Ficha & Atributos [I]"
            >
              <User className="w-3.5 h-3.5 text-[#d4a359]" />
              <span className="hidden xl:inline">Ficha</span>
            </button>
          </div>
        </div>

        {/* Full-Width Segmented XP Bar */}
        <div
          className="relative h-2.5 w-full bg-[#080604] border-t border-[#261d15] overflow-hidden"
          title={`Experiência: ${hudPlayer.xp} / ${hudPlayer.xpNext}`}
        >
          <div
            className="h-full bg-gradient-to-r from-[#2e6b44] via-[#479c63] to-[#63bd7b] transition-all duration-200"
            style={{ width: `${xpPct}%` }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, transparent 0, transparent calc(10% - 1px), rgba(8,6,4,0.8) calc(10% - 1px), rgba(8,6,4,0.8) 10%)',
            }}
          />
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[8px] font-mono-tabular text-[#e6dccb]/85 tracking-wider drop-shadow-[0_1px_1px_rgba(0,0,0,1)]">
            XP {hudPlayer.xp}/{hudPlayer.xpNext}
          </span>
        </div>
      </footer>

      {/* Modals */}
      {gameState === 'DIALOGUE' && activeNpc && (
        <DialogueModal
          atlas={atlas}
          npc={activeNpc}
          player={hudPlayer}
          quests={quests}
          onClose={() => {
            setActiveNpc(null);
            setGameState('PLAYING');
          }}
          onUpdatePlayer={(updater) => {
            playerRef.current = updater(playerRef.current);
            setHudPlayer({ ...playerRef.current });
          }}
          onUpdateQuests={(updater) => {
            setQuests((prev) => {
              const next = updater(prev);
              const completed = next.filter((q) => q.status === 'completed').length;
              setStatsSummary((s) => ({ ...s, questsCompleted: completed }));
              return next;
            });
          }}
          onRevealSecretOnMap={(x, y, label) => {
            setRevealedSecrets((prev) => [...prev, { x, y, label }]);
          }}
          onOpenCraftStation={(station) => {
            setCraftTab(station);
            setActiveNpc(null);
            setGameState('CRAFTING');
          }}
          onLog={pushLog}
        />
      )}

      {gameState === 'CHARACTER_SHEET' && (
        <CharacterSheetModal
          atlas={atlas}
          player={hudPlayer}
          quests={quests}
          initialTab={sheetTab}
          onUnequipSlot={handleUnequipSlot}
          onToggleWeaponDrawn={toggleWeaponDrawn}
          onClose={() => setGameState('PLAYING')}
        />
      )}

      {gameState === 'INVENTORY' && (
        <InventoryModal
          atlas={atlas}
          player={hudPlayer}
          onUseOrEquipItem={handleUseOrEquipItem}
          onUnequipSlot={handleUnequipSlot}
          onToggleWeaponDrawn={toggleWeaponDrawn}
          onClose={() => setGameState('PLAYING')}
        />
      )}

      {gameState === 'AUTOMAP' && (
        <AutomapModal
          floor={floor}
          player={hudPlayer}
          revealedSecrets={revealedSecrets}
          discoveredLocations={
            worldRef.current ? Array.from(worldRef.current.discoveredLocations.values()) : []
          }
          quests={quests}
          worldSeed={worldRef.current?.seed}
          onFastTravel={handleFastTravel}
          onClose={() => setGameState('PLAYING')}
        />
      )}

      {gameState === 'CRAFTING' && (
        <CraftingModal
          player={hudPlayer}
          initialStation={craftTab}
          onCraft={handleCraftRecipe}
          onRepairItem={handleRepairItem}
          onEnchantItem={handleEnchantItem}
          onClose={() => setGameState('PLAYING')}
        />
      )}

      {gameState === 'GAME_OVER' && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
          <div className="rpg-panel rounded-md max-w-md w-full p-6 text-center flex flex-col items-center gap-4">
            <SpritePreview
              atlas={atlas}
              anim="DIE"
              palette="gold"
              playerLook={buildPlayerSpriteConfig(hudPlayer)}
              width={140}
              height={110}
            />
            <h2 className="font-display text-2xl font-bold text-[#e07b72]">
              Sua Jornada Chegou ao Fim
            </h2>
            <p className="text-sm text-[#a89a84]">
              {hudPlayer.name} tombou nas profundezas de {floor.name}.
            </p>
            <div className="w-full rpg-subpanel rounded-sm p-3 text-xs font-mono-tabular space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#8f806b]">Profundidade Máxima:</span>
                <span>
                  {statsSummary.deepestFloor === 0
                    ? 'Cidade'
                    : `Nível ${statsSummary.deepestFloor}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8f806b]">Inimigos Derrotados:</span>
                <span>{statsSummary.enemiesSlain}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8f806b]">Missões Concluídas:</span>
                <span>{statsSummary.questsCompleted}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8f806b]">Ouro Acumulado:</span>
                <span className="text-[#e8b968]">{hudPlayer.gold} moedas</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setGameState('TITLE_MENU')}
              className="rpg-btn-primary w-full py-2.5 text-sm font-display font-semibold rounded-sm cursor-pointer"
            >
              Nova Expedição
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
