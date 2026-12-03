import {
  getFloorBiome,
  getFloorBiomeAt,
  getFloorElev,
  getFloorTile,
  sampleFloorElevation,
} from './infiniteWorld';
import {
  buildPlayerSpriteConfig,
  getNpcBackSpriteSource,
  getPlayerSpriteDrawSource,
  inferWeaponKind,
  type PlayerViewDir,
} from './playerSprite';
import {
  getSpriteDrawSource,
  REF_SPRITE_H,
  type SpriteAtlas,
} from './spriteSheet';
import { getVfxDrawSource } from './vfxSprites';
import { getDarkFantasyAtlas, getDarkFantasyTextureUint32 } from './darkFantasyAtlas';
import { getEnemySpriteDrawSource, getPixelAnimalSprites } from './darkFantasyUnits';
import type {
  AnimalKind,
  BiomeKind,
  CraftingStation,
  DungeonFloor,
  EnemyArchetype,
  HarvestNode,
  NpcSpriteKind,
  PaletteVariant,
  PlayerState,
  Projectile,
  SpriteAnimName,
  TileKind,
  TreeProp,
  WeatherKind,
  WorldAnimal,
  WorldProp,
  WorldVfx,
} from './types';

export { sampleFloorElevation as sampleElevation, getFloorBiomeAt as getBiomeAt };

export const RENDER_W = 480;
export const RENDER_H = 270;
const TEX_SIZE = 64;

interface TextureSet {
  walls: Record<number, Uint32Array>;
  floor: Uint32Array;
  ceiling: Uint32Array;
  cityCobble: Uint32Array;
  plainsGrass: Uint32Array;
  forestFloor: Uint32Array;
  hillRock: Uint32Array;
  mountainGranite: Uint32Array;
  snowPeak: Uint32Array;
  sandShore: Uint32Array;
  seabed: Uint32Array;
  desertSand: Uint32Array;
  swampMoss: Uint32Array;
  volcanicBasalt: Uint32Array;
  ruinsStone: Uint32Array;
  templeMarble: Uint32Array;
  dirtTrail: Uint32Array;
  woodFloor: Uint32Array;
  roofTile: Uint32Array;
  snowRoof: Uint32Array;
}

interface PropSprites {
  pine: HTMLCanvasElement;
  tallPine: HTMLCanvasElement;
  snowPine: HTMLCanvasElement;
  cypress: HTMLCanvasElement;
  oak: HTMLCanvasElement;
  autumnOak: HTMLCanvasElement;
  gnarledTree: HTMLCanvasElement;
  palm: HTMLCanvasElement;
  tallGrass0: HTMLCanvasElement;
  tallGrass1: HTMLCanvasElement;
  rock0: HTMLCanvasElement;
  rock1: HTMLCanvasElement;
  spireRock: HTMLCanvasElement;
  bush: HTMLCanvasElement;
  stump: HTMLCanvasElement;
  giantMushroom: HTMLCanvasElement;
  purpleFlowers: HTMLCanvasElement;
  yellowFlowers: HTMLCanvasElement;
  fence: HTMLCanvasElement;
  lampPost: HTMLCanvasElement;
  tavernTable: HTMLCanvasElement;
  herb: HTMLCanvasElement;
  herbMoon: HTMLCanvasElement;
  herbLily: HTMLCanvasElement;
  mushroom: HTMLCanvasElement;
  ore: HTMLCanvasElement;
  pearl: HTMLCanvasElement;
  alchemy: HTMLCanvasElement;
  forge: HTMLCanvasElement;
  animals: Record<
    AnimalKind,
    { f0: HTMLCanvasElement; f1: HTMLCanvasElement; fAttack?: HTMLCanvasElement; dead: HTMLCanvasElement }
  >;
}

let cachedTextures: TextureSet | null = null;
let cachedProps: PropSprites | null = null;

function packRGBA(r: number, g: number, b: number): number {
  return (255 << 24) | ((b & 255) << 16) | ((g & 255) << 8) | (r & 255);
}

function hash2d(x: number, y: number, seed = 1): number {
  let h = Math.imul((x | 0) ^ (seed | 0), 0x27d4eb2d);
  h = Math.imul(h ^ (h >>> 15) ^ (y | 0), 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function buildStoneBrickTex(
  baseR: number,
  baseG: number,
  baseB: number,
  seed: number,
  moss = false,
  cracked = false,
  runeAccent = false
): Uint32Array {
  const buf = new Uint32Array(TEX_SIZE * TEX_SIZE);
  for (let y = 0; y < TEX_SIZE; y++) {
    const row = Math.floor(y / 16);
    const mortarY = y % 16 === 0;
    const offset = (row % 2) * 16;
    for (let x = 0; x < TEX_SIZE; x++) {
      const bx = (x + offset) % TEX_SIZE;
      const mortarX = bx % 32 === 0;
      const noise = (hash2d(x, y, seed) - 0.5) * 18;
      const brickSeed = Math.floor(bx / 32) + row * 7;
      const brickTint = (hash2d(brickSeed, row, seed + 3) - 0.5) * 16;

      let r = baseR + noise + brickTint;
      let g = baseG + noise + brickTint;
      let b = baseB + noise + brickTint;

      if (mortarY || mortarX) {
        r *= 0.48;
        g *= 0.48;
        b *= 0.48;
      }

      if (moss && (y > 46 || hash2d(Math.floor(x / 4), Math.floor(y / 4), 9) > 0.78)) {
        g += 14;
        r -= 4;
      }

      if (cracked && Math.abs(x - y) <= 1 && x > 14 && x < 50) {
        r *= 0.32;
        g *= 0.32;
        b *= 0.32;
      }

      if (
        runeAccent &&
        y >= 20 &&
        y <= 44 &&
        (Math.abs(x - 32) <= 1 || Math.abs(y - 32) <= 1) &&
        Math.abs(x - 32) + Math.abs(y - 32) < 14
      ) {
        r = 165;
        g = 122;
        b = 58;
      }

      buf[y * TEX_SIZE + x] = packRGBA(
        Math.max(0, Math.min(255, r)),
        Math.max(0, Math.min(255, g)),
        Math.max(0, Math.min(255, b))
      );
    }
  }
  return buf;
}

function buildDoorTex(locked: boolean): Uint32Array {
  const buf = new Uint32Array(TEX_SIZE * TEX_SIZE);
  for (let y = 0; y < TEX_SIZE; y++) {
    for (let x = 0; x < TEX_SIZE; x++) {
      const plankEdge = x % 12 === 0 || x < 4 || x > 59 || y < 3;
      const ironBand = y === 16 || y === 17 || y === 46 || y === 47;
      const grain = Math.sin(y * 0.35 + (x % 12) * 0.8) * 6;
      const n = (hash2d(x, y, 44) - 0.5) * 10;

      let r = 92 + grain + n;
      let g = 60 + grain * 0.7 + n;
      let b = 34 + grain * 0.5 + n;

      if (plankEdge) {
        r *= 0.55;
        g *= 0.55;
        b *= 0.55;
      }
      if (ironBand || (locked && x > 24 && x < 40 && y > 24 && y < 40)) {
        r = locked ? 115 + n : 78 + n;
        g = locked ? 88 + n : 80 + n;
        b = locked ? 46 + n : 86 + n;
      }
      if (x >= 30 && x <= 33 && y >= 28 && y <= 36) {
        r = 14;
        g = 12;
        b = 10;
      }

      buf[y * TEX_SIZE + x] = packRGBA(
        Math.max(0, Math.min(255, r)),
        Math.max(0, Math.min(255, g)),
        Math.max(0, Math.min(255, b))
      );
    }
  }
  return buf;
}

function buildStairsTex(down: boolean): Uint32Array {
  const buf = new Uint32Array(TEX_SIZE * TEX_SIZE);
  for (let y = 0; y < TEX_SIZE; y++) {
    for (let x = 0; x < TEX_SIZE; x++) {
      const step = Math.floor(y / 8);
      const isEdge = y % 8 === 0;
      const arch = x < 8 || x > 55 || y < 8;
      let r = arch ? 74 : down ? 44 + step * 5 : 96 - step * 4;
      let g = arch ? 64 : down ? 38 + step * 4 : 84 - step * 4;
      let b = arch ? 52 : down ? 34 + step * 3 : 70 - step * 3;
      if (isEdge && !arch) {
        r *= 0.65;
        g *= 0.65;
        b *= 0.65;
      }
      if (down && x > 24 && x < 40 && y > 22 && y < 46) {
        r = 145;
        g = 106;
        b = 45;
      }
      buf[y * TEX_SIZE + x] = packRGBA(r, g, b);
    }
  }
  return buf;
}

function buildHalfTimberTex(): Uint32Array {
  const buf = new Uint32Array(TEX_SIZE * TEX_SIZE);
  for (let y = 0; y < TEX_SIZE; y++) {
    for (let x = 0; x < TEX_SIZE; x++) {
      const n = (hash2d(x, y, 61) - 0.5) * 10;
      const isFoundation = y >= 48;
      const isBeam =
        y < 5 ||
        (y >= 26 && y <= 29) ||
        (y >= 44 && y < 48) ||
        x < 4 ||
        x > 59 ||
        Math.abs(x - 32) <= 2 ||
        (y < 26 && Math.abs(x - 16) <= 1 && Math.abs(y - 14) <= 10) ||
        (y < 26 && Math.abs(x - 48) <= 1 && Math.abs(y - 14) <= 10);
      const isWindow =
        !isFoundation &&
        !isBeam &&
        y >= 10 &&
        y <= 24 &&
        ((x >= 10 && x <= 24) || (x >= 40 && x <= 54));

      let r = 172 + n;
      let g = 154 + n;
      let b = 124 + n;

      if (isFoundation) {
        const brickM = y % 8 === 0 || (x + (Math.floor(y / 8) % 2) * 8) % 16 === 0;
        r = brickM ? 54 : 92 + n;
        g = brickM ? 50 : 86 + n;
        b = brickM ? 46 : 78 + n;
      } else if (isBeam) {
        r = 68 + n * 0.6;
        g = 44 + n * 0.5;
        b = 26 + n * 0.4;
      } else if (isWindow) {
        const mullion = x === 17 || x === 47 || y === 17;
        const diamondLead = (x + y) % 5 === 0 || (x - y + 64) % 5 === 0;
        const flowerBox = y >= 23;
        if (flowerBox) {
          r = 74;
          g = 48;
          b = 28;
        } else if (mullion || diamondLead) {
          r = 52;
          g = 36;
          b = 22;
        } else {
          r = 225 + n;
          g = 172 + n;
          b = 84 + n;
        }
      }

      buf[y * TEX_SIZE + x] = packRGBA(
        Math.max(0, Math.min(255, r)),
        Math.max(0, Math.min(255, g)),
        Math.max(0, Math.min(255, b))
      );
    }
  }
  return buf;
}

function buildShopFacadeTex(): Uint32Array {
  const buf = new Uint32Array(TEX_SIZE * TEX_SIZE);
  for (let y = 0; y < TEX_SIZE; y++) {
    for (let x = 0; x < TEX_SIZE; x++) {
      const n = (hash2d(x, y, 73) - 0.5) * 10;
      const isUpperTimber = y < 28;
      const isAwning = y >= 28 && y <= 35;
      const isStonePillar = x < 6 || x > 57 || y >= 54;
      const isShopWindow = !isUpperTimber && !isAwning && !isStonePillar && y >= 38 && y <= 52 && x >= 12 && x <= 51;
      const isUpperWindow = isUpperTimber && y >= 9 && y <= 22 && (x >= 11 && x <= 23 || x >= 41 && x <= 53);
      const isSignBoard = y >= 14 && y <= 24 && x >= 26 && x <= 38;

      let r = 166 + n;
      let g = 148 + n;
      let b = 118 + n;

      if (isStonePillar) {
        const mortar = y % 8 === 0 || x % 12 === 0;
        r = mortar ? 52 : 98 + n;
        g = mortar ? 48 : 90 + n;
        b = mortar ? 44 : 80 + n;
      } else if (isAwning) {
        const stripe = Math.floor(x / 8) % 2 === 0;
        r = stripe ? 148 + n : 206 + n;
        g = stripe ? 42 + n : 168 + n;
        b = stripe ? 34 + n : 92 + n;
      } else if (isSignBoard) {
        const border = x === 26 || x === 38 || y === 14 || y === 24;
        r = border ? 185 : 74;
        g = border ? 142 : 52;
        b = border ? 62 : 34;
        if (Math.abs(x - 32) <= 2 && Math.abs(y - 19) <= 2) {
          r = 228;
          g = 185;
          b = 88;
        }
      } else if (isShopWindow || isUpperWindow) {
        const frame = x === 12 || x === 51 || x === 32 || y === 38 || y === 45 || y === 52;
        const diamondLead = (x + y) % 5 === 0 || (x - y + 64) % 5 === 0;
        if (frame || diamondLead) {
          r = 52;
          g = 36;
          b = 22;
        } else {
          r = 235 + n;
          g = 184 + n;
          b = 96 + n;
        }
      } else if (y < 4 || (y >= 25 && y <= 27) || Math.abs(x - 32) <= 1) {
        r = 66 + n * 0.5;
        g = 44 + n * 0.5;
        b = 26 + n * 0.4;
      }

      buf[y * TEX_SIZE + x] = packRGBA(
        Math.max(0, Math.min(255, r)),
        Math.max(0, Math.min(255, g)),
        Math.max(0, Math.min(255, b))
      );
    }
  }
  return buf;
}

function buildRampartTex(): Uint32Array {
  const buf = new Uint32Array(TEX_SIZE * TEX_SIZE);
  for (let y = 0; y < TEX_SIZE; y++) {
    const row = Math.floor(y / 12);
    const offset = (row % 2) * 14;
    for (let x = 0; x < TEX_SIZE; x++) {
      const n = (hash2d(x, y, 81) - 0.5) * 14;
      const crenel = y < 10 && Math.floor(x / 16) % 2 === 0;
      const mortar = y % 12 === 0 || (x + offset) % 28 === 0;
      let r = crenel ? 72 : mortar ? 52 : 104 + n;
      let g = crenel ? 68 : mortar ? 49 : 98 + n;
      let b = crenel ? 62 : mortar ? 44 : 88 + n;
      if (y === 12 || y === 13) {
        r += 16;
        g += 14;
        b += 10;
      }
      buf[y * TEX_SIZE + x] = packRGBA(
        Math.max(0, Math.min(255, r)),
        Math.max(0, Math.min(255, g)),
        Math.max(0, Math.min(255, b))
      );
    }
  }
  return buf;
}

function buildDetailedTerrainTex(
  kind:
    | 'plains'
    | 'forest'
    | 'hills'
    | 'mountain'
    | 'snow'
    | 'sand'
    | 'seabed'
    | 'cobble'
    | 'desert'
    | 'swamp'
    | 'volcanic'
    | 'ruins'
    | 'temple'
): Uint32Array {
  const buf = new Uint32Array(TEX_SIZE * TEX_SIZE);
  // Exact periodic angular frequency over TEX_SIZE (64) so tile seams wrap seamlessly
  const P = (Math.PI * 2) / TEX_SIZE;
  for (let y = 0; y < TEX_SIZE; y++) {
    for (let x = 0; x < TEX_SIZE; x++) {
      const fine = (hash2d(x, y, 17) - 0.5) * 14;
      const waveA = Math.sin(x * P * 2 + y * P * 1) * Math.cos(y * P * 2 - x * P * 1);
      const waveB = Math.sin(x * P * 4 - y * P * 3) * 0.5;
      let r = 80;
      let g = 90;
      let b = 60;

      if (kind === 'plains') {
        // Lush natural meadow grass with fine vertical/diagonal grass blades (zero dirt holes)
        const tuft = hash2d(x, y, 31);
        const bladeHi = tuft > 0.78 && ((x + y * 2) % 3 === 0);
        const bladeShadow = tuft < 0.22 && ((x * 2 + y) % 3 === 0);
        const clover = hash2d(x, y, 39) > 0.985;
        r = 62 + fine * 0.8 + waveA * 6 + waveB * 4 + (bladeHi ? 12 : 0) - (bladeShadow ? 9 : 0);
        g = 112 + fine * 0.9 + waveA * 9 + waveB * 5 + (bladeHi ? 18 : 0) - (bladeShadow ? 12 : 0);
        b = 42 + fine * 0.5 + waveA * 4 + (bladeHi ? 5 : 0) - (bladeShadow ? 6 : 0);
        if (clover) {
          r += 24;
          g += 28;
          b += 14;
        }
      } else if (kind === 'forest') {
        const needle = hash2d(x, y, 41) > 0.7;
        const moss = waveA > 0.15;
        const fernTint = waveB > 0.28;
        r = (moss ? 40 : 48) + fine * 0.75 + waveA * 5 + (needle ? 7 : 0);
        g = (moss ? 86 : 74) + fine * 0.85 + waveA * 7 + (fernTint ? 8 : 0) - (needle ? 6 : 0);
        b = (moss ? 33 : 29) + fine * 0.45 + waveA * 3;
      } else if (kind === 'hills') {
        // Upland meadow grass blended smoothly with natural slate flecks
        const stoneFleck = waveA + waveB * 0.6 > 0.52;
        const blade = hash2d(x, y, 47) > 0.74;
        r = (stoneFleck ? 98 : 76) + fine * 0.8 + waveA * 7 + (blade ? 6 : 0);
        g = (stoneFleck ? 96 : 102) + fine * 0.85 + waveA * 7 + (blade ? 10 : 0);
        b = (stoneFleck ? 84 : 52) + fine * 0.6 + waveA * 5;
      } else if (kind === 'mountain') {
        // Stratified craggy granite with diagonal seams and subtle alpine moss
        const strata = Math.sin(y * P * 4 + Math.sin(x * P * 2) * 1.4);
        const fissure = Math.abs(strata) < 0.11 || (hash2d(x, y, 51) > 0.93 && waveB < -0.2);
        const lichen = waveA < -0.45 && hash2d(x, y, 54) > 0.65;
        r = 104 + fine * 0.85 + strata * 13 + waveA * 7;
        g = 101 + fine * 0.85 + strata * 12 + waveA * 6;
        b = 97 + fine * 0.85 + strata * 11 + waveA * 6;
        if (fissure) {
          r *= 0.58;
          g *= 0.58;
          b *= 0.6;
        } else if (lichen) {
          r -= 6;
          g += 11;
          b -= 5;
        }
      } else if (kind === 'snow') {
        // Wind-swept snow drifts with soft ice-blue shadows and occasional slate crags
        const drift = Math.sin(x * P * 2 + y * P * 3 + waveA * 1.2);
        const crag = waveA < -0.62 && hash2d(x, y, 61) > 0.72;
        if (crag) {
          r = 112 + fine * 0.7;
          g = 116 + fine * 0.7;
          b = 124 + fine * 0.7;
        } else {
          r = 202 + fine * 0.45 + drift * 14;
          g = 213 + fine * 0.45 + drift * 13;
          b = 228 + fine * 0.45 + drift * 11;
        }
      } else if (kind === 'sand') {
        const ripple = Math.sin(y * P * 4 + Math.sin(x * P * 2) * 1.3) * 8;
        const pebble = hash2d(x, y, 67) > 0.94;
        r = 158 + fine * 0.65 + ripple + (pebble ? -28 : 0);
        g = 140 + fine * 0.65 + ripple * 0.9 + (pebble ? -24 : 0);
        b = 98 + fine * 0.55 + ripple * 0.7 + (pebble ? -18 : 0);
      } else if (kind === 'seabed') {
        const ripple = Math.sin(x * P * 3 + y * P * 2) * 7;
        const kelp = waveA > 0.4;
        r = (kelp ? 34 : 52) + fine * 0.65 + ripple * 0.5;
        g = (kelp ? 78 : 74) + fine * 0.75 + ripple;
        b = (kelp ? 48 : 68) + fine * 0.65 + ripple;
      } else if (kind === 'desert') {
        const dune = Math.sin(x * P * 2 + y * P * 3 + Math.sin(x * P) * 1.4) * 12;
        const sparkle = hash2d(x, y, 83) > 0.96;
        r = 204 + fine * 0.55 + dune + (sparkle ? 18 : 0);
        g = 166 + fine * 0.5 + dune * 0.82 + (sparkle ? 14 : 0);
        b = 104 + fine * 0.4 + dune * 0.55;
      } else if (kind === 'swamp') {
        const puddle = waveA + waveB * 0.6 > 0.44;
        const mossSpot = hash2d(x, y, 91) > 0.72;
        if (puddle) {
          r = 42 + fine * 0.5;
          g = 62 + fine * 0.6;
          b = 44 + fine * 0.5;
        } else {
          r = 46 + fine * 0.7 + (mossSpot ? -4 : 6);
          g = 78 + fine * 0.8 + waveA * 6 + (mossSpot ? 12 : 0);
          b = 38 + fine * 0.5;
        }
      } else if (kind === 'volcanic') {
        const crack = Math.abs(Math.sin(x * P * 3 + y * P * 2 + waveA * 1.5)) < 0.08;
        const ember = crack && hash2d(x, y, 97) > 0.52;
        if (ember) {
          r = 185 + fine;
          g = 68 + fine * 0.5;
          b = 22;
        } else if (crack) {
          r = 24;
          g = 21;
          b = 22;
        } else {
          r = 56 + fine * 0.7 + waveA * 6;
          g = 52 + fine * 0.7 + waveA * 5;
          b = 54 + fine * 0.7 + waveA * 5;
        }
      } else if (kind === 'ruins') {
        const row = Math.floor(y / 16);
        const bx = (x + (row % 2) * 16) % TEX_SIZE;
        const mortar = y % 16 <= 1 || bx % 32 <= 1;
        const mossPatch = waveA > 0.25 && hash2d(x, y, 103) > 0.55;
        const stoneTint = (hash2d(Math.floor(bx / 32), row, 105) - 0.5) * 18;
        r = 92 + fine * 0.7 + stoneTint;
        g = 90 + fine * 0.7 + stoneTint;
        b = 84 + fine * 0.7 + stoneTint;
        if (mortar) {
          r *= 0.44;
          g *= 0.44;
          b *= 0.44;
        } else if (mossPatch) {
          r -= 12;
          g += 16;
          b -= 10;
        }
      } else if (kind === 'temple') {
        const row = Math.floor(y / 16);
        const bx = (x + (row % 2) * 16) % TEX_SIZE;
        const seam = y % 16 === 0 || bx % 32 === 0;
        const vein = Math.abs(Math.sin(x * P * 2 + y * P * 2 + waveA)) < 0.08;
        const tileTint = (hash2d(Math.floor(bx / 32), row, 117) - 0.5) * 12;
        r = 196 + fine * 0.4 + tileTint;
        g = 188 + fine * 0.4 + tileTint;
        b = 172 + fine * 0.4 + tileTint;
        if (seam) {
          r *= 0.68;
          g *= 0.66;
          b *= 0.62;
        } else if (vein) {
          r += 16;
          g += 10;
          b -= 8;
        }
      } else {
        // Medieval beveled cobblestone road & city plaza
        const row = Math.floor(y / 16);
        const bx = (x + (row % 2) * 16) % TEX_SIZE;
        const mortar = y % 16 <= 1 || bx % 32 <= 1;
        const bevel = y % 16 === 2 || bx % 32 === 2;
        const stoneTint = (hash2d(Math.floor(bx / 32), row, 75) - 0.5) * 18;
        r = 86 + fine * 0.7 + stoneTint;
        g = 79 + fine * 0.7 + stoneTint;
        b = 69 + fine * 0.7 + stoneTint;
        if (mortar) {
          r *= 0.46;
          g *= 0.46;
          b *= 0.46;
        } else if (bevel) {
          r += 14;
          g += 12;
          b += 10;
        }
      }

      buf[y * TEX_SIZE + x] = packRGBA(
        Math.max(0, Math.min(255, r)),
        Math.max(0, Math.min(255, g)),
        Math.max(0, Math.min(255, b))
      );
    }
  }
  return buf;
}

function buildDirtTrailTex(): Uint32Array {
  const buf = new Uint32Array(TEX_SIZE * TEX_SIZE);
  const P = (Math.PI * 2) / TEX_SIZE;
  for (let y = 0; y < TEX_SIZE; y++) {
    for (let x = 0; x < TEX_SIZE; x++) {
      const fine = (hash2d(x, y, 121) - 0.5) * 16;
      const wave = Math.sin(x * P * 2 + y * P * 2) * 7;
      const pebble = hash2d(x, y, 123) > 0.94;
      const r = 122 + fine + wave - (pebble ? 24 : 0);
      const g = 96 + fine * 0.85 + wave * 0.8 - (pebble ? 20 : 0);
      const b = 62 + fine * 0.6 + wave * 0.5 - (pebble ? 14 : 0);
      buf[y * TEX_SIZE + x] = packRGBA(
        Math.max(0, Math.min(255, r)),
        Math.max(0, Math.min(255, g)),
        Math.max(0, Math.min(255, b))
      );
    }
  }
  return buf;
}

function buildWoodFloorTex(): Uint32Array {
  const buf = new Uint32Array(TEX_SIZE * TEX_SIZE);
  for (let y = 0; y < TEX_SIZE; y++) {
    const plank = Math.floor(y / 8);
    const seamY = y % 8 === 0;
    const plankOffset = (plank % 2) * 24;
    for (let x = 0; x < TEX_SIZE; x++) {
      const seamX = (x + plankOffset) % 48 === 0;
      const grain = Math.sin((y % 8) * 1.1 + x * 0.14) * 7;
      const n = (hash2d(x, y, 131) - 0.5) * 10;
      const tint = (hash2d(Math.floor((x + plankOffset) / 48), plank, 135) - 0.5) * 14;
      let r = 98 + grain + n + tint;
      let g = 66 + grain * 0.7 + n * 0.7 + tint * 0.7;
      let b = 38 + grain * 0.5 + n * 0.5 + tint * 0.5;
      if (seamY || seamX) {
        r *= 0.45;
        g *= 0.45;
        b *= 0.45;
      }
      buf[y * TEX_SIZE + x] = packRGBA(
        Math.max(0, Math.min(255, r)),
        Math.max(0, Math.min(255, g)),
        Math.max(0, Math.min(255, b))
      );
    }
  }
  return buf;
}

function buildRoofTex(snowy = false): Uint32Array {
  const buf = new Uint32Array(TEX_SIZE * TEX_SIZE);
  for (let y = 0; y < TEX_SIZE; y++) {
    const row = Math.floor(y / 8);
    const edge = y % 8 === 0;
    for (let x = 0; x < TEX_SIZE; x++) {
      const n = (hash2d(x, y, 108) - 0.5) * 14;
      const tileSplit = (x + (row % 2) * 6) % 12 === 0;
      let r = snowy ? 204 + n * 0.6 : 128 + n;
      let g = snowy ? 212 + n * 0.6 : 86 + n * 0.7;
      let b = snowy ? 222 + n * 0.6 : 48 + n * 0.5;
      if (edge || tileSplit) {
        r *= snowy ? 0.85 : 0.68;
        g *= snowy ? 0.85 : 0.68;
        b *= snowy ? 0.87 : 0.68;
      }
      buf[y * TEX_SIZE + x] = packRGBA(
        Math.max(0, Math.min(255, r)),
        Math.max(0, Math.min(255, g)),
        Math.max(0, Math.min(255, b))
      );
    }
  }
  return buf;
}

function getTextures(): TextureSet {
  if (cachedTextures) return cachedTextures;

  const walls: Record<number, Uint32Array> = {
    1: buildStoneBrickTex(76, 72, 64, 1, true, false, false),
    2: buildStoneBrickTex(88, 82, 74, 2, false, false, true),
    3: buildStoneBrickTex(92, 56, 48, 3, false, false, false),
    4: buildDoorTex(false),
    5: buildDoorTex(true),
    6: buildStoneBrickTex(78, 72, 63, 1, true, true, false),
    7: buildStairsTex(true),
    8: buildStairsTex(false),
    9: buildStoneBrickTex(48, 44, 54, 9, false, false, true),
    10: buildHalfTimberTex(),
    11: buildShopFacadeTex(),
    12: buildRampartTex(),
  };

  const darkCobble = getDarkFantasyTextureUint32('cobblestone');
  const darkGrass = getDarkFantasyTextureUint32('wildflowerGrass');
  const darkTrail = getDarkFantasyTextureUint32('dirtTrail');
  const darkForest = getDarkFantasyTextureUint32('denseForestGrass');
  const darkStone = getDarkFantasyTextureUint32('mossyStone');
  const darkRock = getDarkFantasyTextureUint32('rockyDirt');

  cachedTextures = {
    walls,
    floor: buildStoneBrickTex(50, 45, 39, 12, false, false, false),
    ceiling: buildStoneBrickTex(32, 29, 26, 19, false, false, false),
    // Cities have clean medieval stone cobblestone paving with zero weeds or moss
    cityCobble: darkCobble || buildDetailedTerrainTex('cobble'),
    plainsGrass: darkGrass || buildDetailedTerrainTex('plains'),
    forestFloor: darkForest || buildDetailedTerrainTex('forest'),
    hillRock: darkRock || buildDetailedTerrainTex('hills'),
    mountainGranite: buildDetailedTerrainTex('mountain'),
    snowPeak: buildDetailedTerrainTex('snow'),
    sandShore: buildDetailedTerrainTex('sand'),
    seabed: buildDetailedTerrainTex('seabed'),
    desertSand: buildDetailedTerrainTex('desert'),
    swampMoss: buildDetailedTerrainTex('swamp'),
    volcanicBasalt: buildDetailedTerrainTex('volcanic'),
    ruinsStone: darkCobble || darkStone || buildDetailedTerrainTex('ruins'),
    templeMarble: buildDetailedTerrainTex('temple'),
    dirtTrail: darkTrail || buildDirtTrailTex(),
    woodFloor: buildWoodFloorTex(),
    roofTile: buildRoofTex(false),
    snowRoof: buildRoofTex(true),
  };
  return cachedTextures;
}

function makeCanvas(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  draw(ctx);
  return c;
}

function getPropSprites(): PropSprites {
  if (cachedProps) return cachedProps;

  const drawBoughTexture = (
    ctx: CanvasRenderingContext2D,
    cx: number,
    y: number,
    w: number,
    h: number,
    dark: string,
    mid: string,
    hi: string,
    snowCap = false
  ) => {
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(cx, y);
    ctx.lineTo(cx + w / 2, y + h);
    ctx.lineTo(cx - w / 2, y + h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = mid;
    ctx.beginPath();
    ctx.moveTo(cx, y + 2);
    ctx.lineTo(cx + w * 0.25, y + h - 2);
    ctx.lineTo(cx - w * 0.44, y + h - 2);
    ctx.closePath();
    ctx.fill();

    // Jagged bough needle clusters along edges
    ctx.fillStyle = hi;
    for (let ny = y + 4; ny < y + h - 3; ny += 5) {
      const prog = (ny - y) / h;
      const span = Math.max(2, Math.floor(prog * (w * 0.44)));
      ctx.fillRect(cx - span, ny, Math.max(2, Math.floor(span * 0.65)), 2);
    }
    if (snowCap) {
      ctx.fillStyle = '#dce6f2';
      ctx.beginPath();
      ctx.moveTo(cx, y);
      ctx.lineTo(cx + w * 0.34, y + h * 0.48);
      ctx.lineTo(cx - w * 0.34, y + h * 0.48);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f2f7fc';
      ctx.fillRect(cx - Math.max(2, Math.floor(w * 0.14)), y + 2, Math.max(3, Math.floor(w * 0.2)), 4);
    }
  };

  const pine = makeCanvas(72, 136, (ctx) => {
    ctx.fillStyle = '#4a301c';
    ctx.fillRect(32, 94, 8, 42);
    ctx.fillStyle = '#301e11';
    ctx.fillRect(37, 94, 3, 42);
    ctx.fillStyle = '#634227';
    ctx.fillRect(33, 98, 2, 34);
    const tiers = [
      { y: 10, w: 22, h: 28, d: '#1e3d22', m: '#2b5430', hC: '#3f7344' },
      { y: 28, w: 34, h: 30, d: '#1a361e', m: '#264a2a', hC: '#38693d' },
      { y: 48, w: 46, h: 32, d: '#172e1a', m: '#214225', hC: '#315c35' },
      { y: 70, w: 56, h: 32, d: '#132615', m: '#1c3820', hC: '#294f2d' },
    ];
    for (const t of tiers) drawBoughTexture(ctx, 36, t.y, t.w, t.h, t.d, t.m, t.hC);
  });

  const tallPine = makeCanvas(72, 156, (ctx) => {
    ctx.fillStyle = '#452c19';
    ctx.fillRect(33, 112, 6, 44);
    ctx.fillStyle = '#2b1b0e';
    ctx.fillRect(36, 112, 3, 44);
    const tiers = [
      { y: 6, w: 16, h: 26, d: '#1c3b20', m: '#284f2c', hC: '#3d6e41' },
      { y: 24, w: 26, h: 28, d: '#19351c', m: '#244728', hC: '#366339' },
      { y: 44, w: 36, h: 30, d: '#162e19', m: '#204023', hC: '#305933' },
      { y: 66, w: 46, h: 30, d: '#132815', m: '#1c381f', hC: '#2a4f2c' },
      { y: 90, w: 52, h: 28, d: '#102112', m: '#18301a', hC: '#234525' },
    ];
    for (const t of tiers) drawBoughTexture(ctx, 36, t.y, t.w, t.h, t.d, t.m, t.hC);
  });

  const snowPine = makeCanvas(72, 144, (ctx) => {
    ctx.fillStyle = '#402c1e';
    ctx.fillRect(32, 100, 8, 44);
    ctx.fillStyle = '#291b11';
    ctx.fillRect(37, 100, 3, 44);
    const tiers = [
      { y: 10, w: 22, h: 28, d: '#1d362d', m: '#294a3f', hC: '#426b5c' },
      { y: 30, w: 34, h: 30, d: '#182e26', m: '#234036', hC: '#385e50' },
      { y: 52, w: 46, h: 32, d: '#142620', m: '#1e382f', hC: '#305246' },
      { y: 74, w: 56, h: 32, d: '#11211b', m: '#192e27', hC: '#28453b' },
    ];
    for (const t of tiers) drawBoughTexture(ctx, 36, t.y, t.w, t.h, t.d, t.m, t.hC, true);
  });

  const cypress = makeCanvas(52, 148, (ctx) => {
    ctx.fillStyle = '#4a3422';
    ctx.fillRect(23, 114, 6, 34);
    ctx.fillStyle = '#2e2014';
    ctx.fillRect(26, 114, 3, 34);
    const segs = [
      { y: 12, w: 10, h: 26 },
      { y: 30, w: 16, h: 28 },
      { y: 52, w: 22, h: 30 },
      { y: 76, w: 24, h: 30 },
      { y: 98, w: 20, h: 22 },
    ];
    for (const s of segs) {
      ctx.fillStyle = '#1b381e';
      ctx.beginPath();
      ctx.ellipse(26, s.y + s.h / 2, s.w / 2, s.h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2c572f';
      ctx.beginPath();
      ctx.ellipse(24, s.y + s.h / 2 - 2, s.w * 0.36, s.h * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#3f7342';
    ctx.fillRect(21, 20, 4, 80);
  });

  const oak = makeCanvas(88, 136, (ctx) => {
    // Roots & grooved trunk
    ctx.fillStyle = '#4d321d';
    ctx.beginPath();
    ctx.moveTo(32, 136);
    ctx.lineTo(38, 72);
    ctx.lineTo(50, 72);
    ctx.lineTo(56, 136);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#332012';
    ctx.fillRect(45, 72, 6, 64);
    ctx.fillStyle = '#664328';
    ctx.fillRect(39, 76, 3, 52);
    // Branches peeking under crown
    ctx.fillStyle = '#3d2716';
    ctx.fillRect(28, 62, 14, 4);
    ctx.fillRect(46, 60, 14, 4);
    const blobs = [
      { x: 44, y: 42, r: 26, c: '#234a20' },
      { x: 24, y: 52, r: 20, c: '#1f421c' },
      { x: 64, y: 52, r: 20, c: '#1d3d1b' },
      { x: 38, y: 30, r: 20, c: '#31632c' },
      { x: 54, y: 36, r: 17, c: '#2c5927' },
      { x: 34, y: 24, r: 12, c: '#44823b' },
      { x: 52, y: 26, r: 10, c: '#3d7535' },
    ];
    for (const b of blobs) {
      ctx.fillStyle = b.c;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Crisp leaf cluster speckles
    ctx.fillStyle = '#5ca34d';
    for (let i = 0; i < 18; i++) {
      const lx = 20 + Math.floor(hash2d(i, 1, 91) * 46);
      const ly = 14 + Math.floor(hash2d(i, 2, 91) * 34);
      ctx.fillRect(lx, ly, 3, 2);
    }
  });

  const autumnOak = makeCanvas(88, 136, (ctx) => {
    ctx.fillStyle = '#4a301c';
    ctx.beginPath();
    ctx.moveTo(32, 136);
    ctx.lineTo(38, 72);
    ctx.lineTo(50, 72);
    ctx.lineTo(56, 136);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#301d10';
    ctx.fillRect(45, 72, 6, 64);
    const blobs = [
      { x: 44, y: 42, r: 26, c: '#8f4c1f' },
      { x: 24, y: 52, r: 20, c: '#783b16' },
      { x: 64, y: 52, r: 20, c: '#6e3614' },
      { x: 38, y: 30, r: 20, c: '#b86827' },
      { x: 54, y: 36, r: 17, c: '#a65c21' },
      { x: 35, y: 24, r: 11, c: '#d98834' },
    ];
    for (const b of blobs) {
      ctx.fillStyle = b.c;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ebaa44';
    for (let i = 0; i < 16; i++) {
      const lx = 20 + Math.floor(hash2d(i, 3, 93) * 46);
      const ly = 14 + Math.floor(hash2d(i, 4, 93) * 34);
      ctx.fillRect(lx, ly, 3, 2);
    }
  });

  const gnarledTree = makeCanvas(92, 136, (ctx) => {
    ctx.fillStyle = '#4a3522';
    ctx.beginPath();
    ctx.moveTo(26, 136);
    ctx.lineTo(37, 80);
    ctx.lineTo(32, 52);
    ctx.lineTo(44, 48);
    ctx.lineTo(52, 80);
    ctx.lineTo(66, 136);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#332214';
    ctx.fillRect(45, 62, 6, 74);
    ctx.fillStyle = '#63472e';
    ctx.fillRect(38, 66, 3, 62);
    const puffs = [
      { x: 46, y: 36, r: 25, c: '#265421' },
      { x: 22, y: 48, r: 19, c: '#1f451b' },
      { x: 70, y: 48, r: 19, c: '#1e401a' },
      { x: 39, y: 24, r: 20, c: '#387030' },
      { x: 56, y: 30, r: 17, c: '#31632a' },
      { x: 38, y: 18, r: 11, c: '#4b8f40' },
    ];
    for (const p of puffs) {
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const palm = makeCanvas(80, 136, (ctx) => {
    for (let seg = 0; seg < 15; seg++) {
      const y = 128 - seg * 7;
      const x = 36 + Math.sin(seg * 0.25) * 3;
      ctx.fillStyle = seg % 2 === 0 ? '#704b2d' : '#573921';
      ctx.fillRect(x, y, 7, 8);
    }
    ctx.fillStyle = '#c47e2b';
    ctx.fillRect(35, 34, 5, 6);
    ctx.fillRect(42, 35, 5, 6);
    const fronds = [
      { dx: -28, dy: -8, c: '#356b2e' },
      { dx: -30, dy: 8, c: '#2a5724' },
      { dx: 28, dy: -8, c: '#356b2e' },
      { dx: 30, dy: 9, c: '#2a5724' },
      { dx: -16, dy: -21, c: '#47873c' },
      { dx: 16, dy: -21, c: '#47873c' },
      { dx: 0, dy: -26, c: '#549c46' },
    ];
    for (const f of fronds) {
      ctx.strokeStyle = f.c;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(40, 32);
      ctx.quadraticCurveTo(40 + f.dx * 0.55, 22 + f.dy * 0.4, 40 + f.dx, 32 + f.dy);
      ctx.stroke();
    }
  });

  const tallGrass0 = makeCanvas(40, 40, (ctx) => {
    const blades = [
      { x: 6, h: 24, lean: -4, c: '#36692c' },
      { x: 11, h: 31, lean: -2, c: '#488236' },
      { x: 16, h: 35, lean: 1, c: '#5d993e' },
      { x: 21, h: 33, lean: 3, c: '#488236' },
      { x: 26, h: 29, lean: -1, c: '#6aa646' },
      { x: 31, h: 25, lean: 4, c: '#3b6e2f' },
    ];
    for (const b of blades) {
      ctx.fillStyle = b.c;
      ctx.beginPath();
      ctx.moveTo(b.x - 2, 40);
      ctx.lineTo(b.x + b.lean, 40 - b.h);
      ctx.lineTo(b.x + 2, 40);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#87ba58';
    ctx.fillRect(15, 7, 2, 4);
    ctx.fillRect(25, 11, 2, 3);
  });

  const tallGrass1 = makeCanvas(40, 40, (ctx) => {
    const blades = [
      { x: 7, h: 26, lean: -3, c: '#2e5926' },
      { x: 12, h: 34, lean: 2, c: '#4c8032' },
      { x: 18, h: 36, lean: -1, c: '#6fa343' },
      { x: 23, h: 30, lean: 2, c: '#548c38' },
      { x: 29, h: 27, lean: 5, c: '#3d702d' },
    ];
    for (const b of blades) {
      ctx.fillStyle = b.c;
      ctx.beginPath();
      ctx.moveTo(b.x - 2, 40);
      ctx.lineTo(b.x + b.lean, 40 - b.h);
      ctx.lineTo(b.x + 2, 40);
      ctx.closePath();
      ctx.fill();
    }
    // Tiny wheat/seed tips
    ctx.fillStyle = '#d1bd64';
    ctx.fillRect(17, 4, 2, 4);
    ctx.fillRect(13, 6, 2, 3);
  });

  const rock0 = makeCanvas(44, 36, (ctx) => {
    ctx.fillStyle = '#5c5954';
    ctx.beginPath();
    ctx.moveTo(3, 35);
    ctx.lineTo(7, 17);
    ctx.lineTo(18, 9);
    ctx.lineTo(31, 11);
    ctx.lineTo(40, 22);
    ctx.lineTo(39, 35);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#78746d';
    ctx.beginPath();
    ctx.moveTo(7, 17);
    ctx.lineTo(18, 9);
    ctx.lineTo(29, 13);
    ctx.lineTo(20, 21);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3f3d39';
    ctx.fillRect(26, 22, 10, 12);
    ctx.fillStyle = '#4f6e3f';
    ctx.fillRect(11, 28, 7, 5);
  });

  const rock1 = makeCanvas(44, 36, (ctx) => {
    ctx.fillStyle = '#66615b';
    ctx.beginPath();
    ctx.moveTo(6, 35);
    ctx.lineTo(12, 14);
    ctx.lineTo(25, 7);
    ctx.lineTo(37, 17);
    ctx.lineTo(41, 35);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#858077';
    ctx.beginPath();
    ctx.moveTo(12, 14);
    ctx.lineTo(25, 7);
    ctx.lineTo(24, 22);
    ctx.lineTo(14, 24);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#45423d';
    ctx.fillRect(25, 19, 9, 15);
  });

  const bush = makeCanvas(44, 38, (ctx) => {
    const puffs = [
      { x: 22, y: 21, r: 14, c: '#295424' },
      { x: 12, y: 25, r: 10, c: '#23471e' },
      { x: 32, y: 25, r: 10, c: '#21451d' },
      { x: 20, y: 16, r: 10, c: '#387030' },
      { x: 28, y: 20, r: 8, c: '#32632b' },
    ];
    for (const p of puffs) {
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#c43e33';
    ctx.fillRect(14, 21, 2, 2);
    ctx.fillRect(25, 17, 2, 2);
    ctx.fillRect(28, 25, 2, 2);
  });

  const herb = makeCanvas(32, 32, (ctx) => {
    ctx.fillStyle = '#2d6332';
    ctx.fillRect(14, 14, 3, 16);
    ctx.fillRect(9, 18, 5, 9);
    ctx.fillRect(18, 17, 5, 10);
    ctx.fillStyle = '#cf3e32';
    ctx.fillRect(11, 7, 9, 8);
    ctx.fillRect(8, 13, 5, 5);
    ctx.fillRect(19, 12, 5, 5);
    ctx.fillStyle = '#f5c76e';
    ctx.fillRect(14, 9, 3, 3);
  });

  const herbMoon = makeCanvas(32, 32, (ctx) => {
    ctx.fillStyle = '#2b5e4d';
    ctx.fillRect(15, 13, 3, 17);
    ctx.fillRect(10, 19, 5, 8);
    ctx.fillRect(18, 18, 5, 9);
    ctx.fillStyle = '#6ec3f5';
    ctx.fillRect(11, 6, 10, 8);
    ctx.fillRect(8, 12, 5, 5);
    ctx.fillStyle = '#e6f7ff';
    ctx.fillRect(14, 8, 4, 4);
  });

  const herbLily = makeCanvas(32, 32, (ctx) => {
    ctx.fillStyle = '#336e2c';
    ctx.fillRect(14, 14, 3, 16);
    ctx.fillRect(9, 18, 5, 9);
    ctx.fillRect(18, 18, 5, 9);
    ctx.fillStyle = '#ebad28';
    ctx.fillRect(11, 6, 9, 8);
    ctx.fillRect(19, 12, 5, 5);
    ctx.fillStyle = '#fff08a';
    ctx.fillRect(13, 8, 5, 4);
  });

  const mushroom = makeCanvas(32, 32, (ctx) => {
    ctx.fillStyle = '#d4cbb8';
    ctx.fillRect(13, 18, 6, 12);
    ctx.fillRect(7, 22, 4, 8);
    ctx.fillStyle = '#3b78b8';
    ctx.beginPath();
    ctx.arc(16, 16, 9, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#8ad4ff';
    ctx.fillRect(12, 11, 2, 2);
    ctx.fillRect(18, 13, 2, 2);
  });

  const ore = makeCanvas(36, 36, (ctx) => {
    ctx.fillStyle = '#5c5852';
    ctx.beginPath();
    ctx.moveTo(4, 34);
    ctx.lineTo(10, 12);
    ctx.lineTo(24, 9);
    ctx.lineTo(33, 24);
    ctx.lineTo(31, 34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#b5945b';
    ctx.fillRect(13, 16, 5, 4);
    ctx.fillRect(21, 21, 6, 4);
    ctx.fillStyle = '#e8c782';
    ctx.fillRect(14, 17, 2, 2);
  });

  const pearl = makeCanvas(32, 32, (ctx) => {
    ctx.fillStyle = '#736570';
    ctx.beginPath();
    ctx.arc(16, 22, 10, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#574c54';
    ctx.beginPath();
    ctx.arc(16, 15, 9, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#eef8ff';
    ctx.beginPath();
    ctx.arc(16, 20, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  const alchemy = makeCanvas(48, 56, (ctx) => {
    ctx.fillStyle = '#593b22';
    ctx.fillRect(6, 28, 36, 8);
    ctx.fillRect(9, 36, 5, 18);
    ctx.fillRect(34, 36, 5, 18);
    ctx.fillStyle = '#c43e33';
    ctx.fillRect(11, 18, 7, 10);
    ctx.fillStyle = '#4794d4';
    ctx.fillRect(21, 14, 8, 14);
    ctx.fillStyle = '#72c982';
    ctx.fillRect(32, 19, 6, 9);
    ctx.fillStyle = '#f2e7d5';
    ctx.fillRect(23, 10, 4, 4);
  });

  const forge = makeCanvas(52, 56, (ctx) => {
    ctx.fillStyle = '#383430';
    ctx.fillRect(8, 30, 36, 24);
    ctx.fillStyle = '#d96326';
    ctx.fillRect(14, 34, 24, 6);
    ctx.fillStyle = '#f5be58';
    ctx.fillRect(18, 35, 16, 3);
    ctx.fillStyle = '#676d75';
    ctx.fillRect(12, 18, 28, 7);
    ctx.fillRect(19, 25, 14, 6);
    ctx.fillStyle = '#9aa1ab';
    ctx.fillRect(12, 18, 28, 2);
  });

  // Pixel-art wildlife sprites (facing right by default, 2 walk frames + dead)
  const makeDeer = (stride: number, dead = false) =>
    makeCanvas(48, 44, (ctx) => {
      if (dead) {
        ctx.fillStyle = '#7a4d2c';
        ctx.fillRect(10, 32, 24, 8);
        ctx.fillStyle = '#a36e42';
        ctx.fillRect(14, 30, 14, 5);
        ctx.fillStyle = '#d8cbb8';
        ctx.fillRect(30, 26, 4, 4);
        return;
      }
      // Body
      ctx.fillStyle = '#8c5832';
      ctx.fillRect(13, 19, 19, 10);
      ctx.fillStyle = '#a86f43';
      ctx.fillRect(15, 19, 14, 5);
      // Belly & tail
      ctx.fillStyle = '#d9c5a7';
      ctx.fillRect(16, 27, 12, 2);
      ctx.fillRect(10, 19, 3, 4);
      // Neck & head
      ctx.fillStyle = '#8c5832';
      ctx.fillRect(28, 12, 6, 10);
      ctx.fillRect(30, 9, 9, 6);
      ctx.fillStyle = '#241a12';
      ctx.fillRect(37, 11, 2, 2);
      // Antlers
      ctx.fillStyle = '#cbb68e';
      ctx.fillRect(31, 3, 2, 6);
      ctx.fillRect(29, 4, 2, 3);
      ctx.fillRect(33, 4, 3, 2);
      // Legs
      ctx.fillStyle = '#6e4222';
      ctx.fillRect(14 + stride, 29, 3, 13);
      ctx.fillRect(19 - stride, 29, 3, 13);
      ctx.fillRect(26 + stride, 29, 3, 13);
      ctx.fillRect(30 - stride, 29, 3, 13);
    });

  const makeRabbit = (hop: number, dead = false) =>
    makeCanvas(28, 24, (ctx) => {
      if (dead) {
        ctx.fillStyle = '#9e8e7a';
        ctx.fillRect(7, 18, 12, 5);
        return;
      }
      const lift = hop > 0 ? -3 : 0;
      ctx.fillStyle = '#b5a48e';
      ctx.fillRect(7, 13 + lift, 11, 7);
      ctx.fillStyle = '#d9cdb8';
      ctx.fillRect(5, 15 + lift, 3, 3);
      ctx.fillRect(16, 11 + lift, 6, 5);
      // Ears
      ctx.fillStyle = '#9e8e7a';
      ctx.fillRect(17, 5 + lift, 2, 6);
      ctx.fillRect(20, 6 + lift, 2, 5);
      ctx.fillStyle = '#241a12';
      ctx.fillRect(20, 12 + lift, 2, 2);
      ctx.fillStyle = '#8a7a66';
      ctx.fillRect(8, 20 + lift, 3, 3);
      ctx.fillRect(15, 20 + lift, 3, 3);
    });

  const makeBoar = (stride: number, dead = false) =>
    makeCanvas(40, 32, (ctx) => {
      if (dead) {
        ctx.fillStyle = '#47362b';
        ctx.fillRect(8, 22, 22, 8);
        ctx.fillStyle = '#ede2c8';
        ctx.fillRect(28, 24, 3, 2);
        return;
      }
      ctx.fillStyle = '#4d3a2d';
      ctx.fillRect(8, 12, 22, 12);
      ctx.fillStyle = '#634b3b';
      ctx.fillRect(10, 10, 14, 4);
      // Snout & tusks
      ctx.fillStyle = '#3b2b20';
      ctx.fillRect(28, 15, 7, 7);
      ctx.fillStyle = '#f2e8cf';
      ctx.fillRect(32, 18, 4, 2);
      ctx.fillStyle = '#c94c38';
      ctx.fillRect(28, 14, 2, 2);
      // Legs
      ctx.fillStyle = '#2e2119';
      ctx.fillRect(10 + stride, 24, 3, 7);
      ctx.fillRect(16 - stride, 24, 3, 7);
      ctx.fillRect(24 + stride, 24, 3, 7);
    });

  const makeWolf = (stride: number, dead = false) =>
    makeCanvas(44, 34, (ctx) => {
      if (dead) {
        ctx.fillStyle = '#62666b';
        ctx.fillRect(8, 24, 24, 7);
        return;
      }
      // Body & bushy tail
      ctx.fillStyle = '#6c7078';
      ctx.fillRect(11, 13, 19, 9);
      ctx.fillStyle = '#898e96';
      ctx.fillRect(14, 13, 14, 4);
      ctx.fillStyle = '#565a61';
      ctx.fillRect(4, 15, 8, 4);
      // Head, ears, amber eye
      ctx.fillStyle = '#6c7078';
      ctx.fillRect(28, 9, 10, 7);
      ctx.fillRect(29, 5, 2, 4);
      ctx.fillRect(33, 5, 2, 4);
      ctx.fillStyle = '#f2b84b';
      ctx.fillRect(34, 11, 2, 2);
      ctx.fillStyle = '#c4ccd4';
      ctx.fillRect(28, 16, 4, 4);
      // Legs
      ctx.fillStyle = '#4e5259';
      ctx.fillRect(12 + stride, 22, 3, 10);
      ctx.fillRect(17 - stride, 22, 3, 10);
      ctx.fillRect(25 + stride, 22, 3, 10);
      ctx.fillRect(29 - stride, 22, 3, 10);
    });

  const spireRock = makeCanvas(52, 108, (ctx) => {
    ctx.fillStyle = '#4e4b47';
    ctx.beginPath();
    ctx.moveTo(4, 108);
    ctx.lineTo(14, 52);
    ctx.lineTo(24, 10);
    ctx.lineTo(35, 38);
    ctx.lineTo(47, 108);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#6b6761';
    ctx.beginPath();
    ctx.moveTo(14, 52);
    ctx.lineTo(24, 10);
    ctx.lineTo(27, 74);
    ctx.lineTo(12, 92);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#383532';
    ctx.fillRect(28, 45, 11, 63);
  });

  const stump = makeCanvas(32, 30, (ctx) => {
    ctx.fillStyle = '#5c422c';
    ctx.beginPath();
    ctx.moveTo(4, 30);
    ctx.lineTo(9, 10);
    ctx.lineTo(23, 10);
    ctx.lineTo(28, 30);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#856547';
    ctx.fillRect(10, 9, 12, 3);
    ctx.fillStyle = '#3d2a1b';
    ctx.fillRect(18, 13, 5, 17);
  });

  const giantMushroom = makeCanvas(44, 54, (ctx) => {
    // Classic Daggerfall giant spotted toadstool
    ctx.fillStyle = '#c4a989';
    ctx.beginPath();
    ctx.moveTo(15, 54);
    ctx.lineTo(18, 22);
    ctx.lineTo(26, 22);
    ctx.lineTo(29, 54);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#9c8367';
    ctx.fillRect(23, 22, 5, 32);
    ctx.fillStyle = '#7d5634';
    ctx.beginPath();
    ctx.arc(22, 23, 18, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#996c44';
    ctx.beginPath();
    ctx.arc(20, 20, 13, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#dfd1b8';
    ctx.fillRect(11, 14, 4, 3);
    ctx.fillRect(21, 9, 5, 3);
    ctx.fillRect(29, 15, 4, 3);
  });

  const purpleFlowers = makeCanvas(40, 32, (ctx) => {
    const stems = [8, 14, 19, 24, 31];
    ctx.fillStyle = '#2e5926';
    for (const sx of stems) {
      ctx.fillRect(sx, 12, 2, 20);
    }
    const blooms = [
      [7, 10],
      [13, 6],
      [18, 9],
      [23, 7],
      [30, 11],
      [11, 14],
      [26, 13],
    ];
    for (const [bx, by] of blooms) {
      ctx.fillStyle = '#78348f';
      ctx.fillRect(bx, by, 4, 6);
      ctx.fillStyle = '#b55bd4';
      ctx.fillRect(bx + 1, by, 2, 3);
    }
  });

  const yellowFlowers = makeCanvas(40, 32, (ctx) => {
    const stems = [7, 13, 19, 25, 32];
    ctx.fillStyle = '#386b2b';
    for (const sx of stems) {
      ctx.fillRect(sx, 11, 2, 21);
    }
    const blooms = [
      [6, 8],
      [12, 5],
      [18, 9],
      [24, 6],
      [30, 10],
      [15, 13],
      [27, 14],
    ];
    for (const [bx, by] of blooms) {
      ctx.fillStyle = '#e3a622';
      ctx.fillRect(bx, by, 5, 5);
      ctx.fillStyle = '#fff078';
      ctx.fillRect(bx + 1, by + 1, 3, 3);
    }
  });

  const fence = makeCanvas(48, 34, (ctx) => {
    ctx.fillStyle = '#5c3c22';
    ctx.fillRect(4, 6, 5, 28);
    ctx.fillRect(22, 6, 5, 28);
    ctx.fillRect(39, 6, 5, 28);
    ctx.fillStyle = '#734d2c';
    ctx.fillRect(0, 11, 48, 4);
    ctx.fillRect(0, 21, 48, 4);
    ctx.fillStyle = '#3d2715';
    ctx.fillRect(0, 14, 48, 1);
    ctx.fillRect(0, 24, 48, 1);
  });

  const lampPost = makeCanvas(24, 96, (ctx) => {
    ctx.fillStyle = '#474c54';
    ctx.fillRect(8, 84, 8, 12);
    ctx.fillStyle = '#606670';
    ctx.fillRect(10, 22, 4, 64);
    ctx.fillStyle = '#2d3138';
    ctx.fillRect(6, 20, 12, 3);
    ctx.fillRect(7, 4, 10, 3);
    ctx.fillRect(9, 1, 6, 3);
    // Glowing warm lantern core
    ctx.fillStyle = '#f5a638';
    ctx.fillRect(8, 7, 8, 13);
    ctx.fillStyle = '#fff4c2';
    ctx.fillRect(10, 9, 4, 9);
  });

  const tavernTable = makeCanvas(48, 34, (ctx) => {
    ctx.fillStyle = '#5c3b20';
    ctx.fillRect(4, 14, 40, 5);
    ctx.fillStyle = '#422915';
    ctx.fillRect(8, 19, 5, 15);
    ctx.fillRect(35, 19, 5, 15);
    // Brass goblet & plate on table
    ctx.fillStyle = '#d4a359';
    ctx.fillRect(15, 8, 4, 6);
    ctx.fillStyle = '#c4baa6';
    ctx.fillRect(27, 12, 8, 2);
  });

  cachedProps = {
    pine,
    tallPine,
    snowPine,
    cypress,
    oak,
    autumnOak,
    gnarledTree,
    palm,
    tallGrass0,
    tallGrass1,
    rock0,
    rock1,
    spireRock,
    bush,
    stump,
    giantMushroom,
    purpleFlowers,
    yellowFlowers,
    fence,
    lampPost,
    tavernTable,
    herb,
    herbMoon,
    herbLily,
    mushroom,
    ore,
    pearl,
    alchemy,
    forge,
    animals: {
      deer: { f0: makeDeer(0), f1: makeDeer(2), dead: makeDeer(0, true) },
      rabbit: { f0: makeRabbit(0), f1: makeRabbit(1), dead: makeRabbit(0, true) },
      boar: { f0: makeBoar(0), f1: makeBoar(2), dead: makeBoar(0, true) },
      wolf: { f0: makeWolf(0), f1: makeWolf(2), dead: makeWolf(0, true) },
    },
  };
  return cachedProps;
}

function isBlockingTile(tile: TileKind, openProgress = 0): boolean {
  if (tile === 0 || tile === 7 || tile === 8) return false;
  if ((tile === 4 || tile === 5) && openProgress >= 0.85) return false;
  return true;
}

interface BillboardItem {
  x: number;
  y: number;
  z: number;
  distSq: number;
  kind:
    | 'player'
    | 'npc'
    | 'enemy'
    | 'animal'
    | 'chest'
    | 'shrine'
    | 'torch'
    | 'projectile'
    | 'vfx'
    | 'tree'
    | 'worldProp'
    | 'harvest'
    | 'station';
  scale: number;
  data: unknown;
}

interface DustMote {
  x: number;
  y: number;
  z: number;
  speed: number;
  phase: number;
  size: number;
  warm: boolean;
}

interface WeatherDrop {
  x: number;
  y: number;
  speed: number;
  len: number;
  drift: number;
}

interface SkyStar {
  az: number;
  elev: number;
  size: number;
  brightness: number;
  phase: number;
}

interface ThemeAtmosphere {
  fogR: number;
  fogG: number;
  fogB: number;
  fogDensity: number;
  mistCss: string;
  moteColor: string;
  emberColor: string;
}

const THEME_ATMOSPHERE: Record<DungeonFloor['theme'], ThemeAtmosphere> = {
  city: {
    fogR: 138,
    fogG: 152,
    fogB: 168,
    fogDensity: 0.38,
    mistCss: '165, 175, 190',
    moteColor: '#d9d3be',
    emberColor: '#f0bd65',
  },
  catacomb: {
    fogR: 15,
    fogG: 17,
    fogB: 15,
    fogDensity: 0.92,
    mistCss: '18, 22, 18',
    moteColor: '#d9caa6',
    emberColor: '#e8b968',
  },
  crimson_keep: {
    fogR: 22,
    fogG: 11,
    fogB: 10,
    fogDensity: 0.96,
    mistCss: '28, 13, 11',
    moteColor: '#d6b49c',
    emberColor: '#f08c46',
  },
  bone_sanctum: {
    fogR: 13,
    fogG: 16,
    fogB: 22,
    fogDensity: 1.0,
    mistCss: '16, 20, 28',
    moteColor: '#cdd8e6',
    emberColor: '#9ec4e8',
  },
  obsidian_abyss: {
    fogR: 17,
    fogG: 11,
    fogB: 23,
    fogDensity: 1.05,
    mistCss: '22, 14, 30',
    moteColor: '#cbb6e3',
    emberColor: '#b97fe8',
  },
};

export class RaycastRenderer {
  private offCanvas: HTMLCanvasElement;
  private offCtx: CanvasRenderingContext2D;
  private imgData: ImageData;
  private buf32: Uint32Array;
  private zBuffer: Float32Array;
  private pixelDepth: Float32Array;
  private dustMotes: DustMote[];
  private weatherDrops: WeatherDrop[];
  private skyStars: SkyStar[];

  constructor() {
    this.offCanvas = document.createElement('canvas');
    this.offCanvas.width = RENDER_W;
    this.offCanvas.height = RENDER_H;
    this.offCtx = this.offCanvas.getContext('2d')!;
    this.imgData = this.offCtx.createImageData(RENDER_W, RENDER_H);
    this.buf32 = new Uint32Array(this.imgData.data.buffer);
    this.zBuffer = new Float32Array(RENDER_W);
    this.pixelDepth = new Float32Array(RENDER_W * RENDER_H);
    this.dustMotes = Array.from({ length: 56 }, (_, i) => ({
      x: hash2d(i, 1, 77) * 8,
      y: hash2d(i, 2, 77) * 8,
      z: (hash2d(i, 3, 77) - 0.5) * 0.78,
      speed: 0.25 + hash2d(i, 4, 77) * 0.45,
      phase: hash2d(i, 5, 77) * Math.PI * 2,
      size: hash2d(i, 6, 77) > 0.72 ? 2 : 1,
      warm: hash2d(i, 7, 77) > 0.65,
    }));
    this.weatherDrops = Array.from({ length: 280 }, (_, i) => ({
      x: hash2d(i, 11, 88) * RENDER_W,
      y: hash2d(i, 12, 88) * RENDER_H,
      speed: 140 + hash2d(i, 13, 88) * 160,
      len: 5 + hash2d(i, 14, 88) * 9,
      drift: -18 + hash2d(i, 15, 88) * 12,
    }));
    this.skyStars = Array.from({ length: 220 }, (_, i) => ({
      az: (i + hash2d(i, 3, 211)) / 220,
      elev: 0.03 + hash2d(i, 7, 217) * 0.94,
      size: hash2d(i, 11, 219) > 0.84 ? 2 : 1,
      brightness: 0.55 + hash2d(i, 13, 223) * 0.45,
      phase: hash2d(i, 17, 229) * Math.PI * 2,
    }));
  }

  render(
    targetCtx: CanvasRenderingContext2D,
    targetW: number,
    targetH: number,
    floor: DungeonFloor,
    player: PlayerState,
    atlas: SpriteAtlas | null,
    projectiles: Projectile[],
    timeSec: number,
    weaponSwing: { active: boolean; heavy: boolean; progress: number },
    castGlow: number,
    timeOfDay = 11.5,
    weather: WeatherKind = 'clear',
    vfxList: WorldVfx[] = []
  ) {
    if (floor.elevation) {
      this.renderOverworld(
        targetCtx,
        targetW,
        targetH,
        floor,
        player,
        atlas,
        projectiles,
        timeSec,
        weaponSwing,
        castGlow,
        timeOfDay,
        weather,
        vfxList
      );
      return;
    }

    this.renderDungeon(
      targetCtx,
      targetW,
      targetH,
      floor,
      player,
      atlas,
      projectiles,
      timeSec,
      weaponSwing,
      castGlow,
      vfxList
    );
  }

  private getSkyColors(timeOfDay: number, weather: WeatherKind) {
    // Compute daylight 0 (midnight) -> 1 (midday)
    const hour = ((timeOfDay % 24) + 24) % 24;
    let daylight = 0;
    if (hour >= 6 && hour <= 18) {
      daylight = Math.sin(((hour - 6) / 12) * Math.PI);
    }
    const dusk =
      (hour >= 5 && hour < 8.5 ? 1 - Math.abs(hour - 6.75) / 1.75 : 0) +
      (hour >= 16.5 && hour <= 20 ? 1 - Math.abs(hour - 18.25) / 1.75 : 0);

    const stormDim = weather === 'storm' ? 0.55 : weather === 'rain' ? 0.72 : weather === 'mist' ? 0.85 : 1.0;
    const ambient = Math.max(0.24, (0.26 + daylight * 0.74) * stormDim);

    const topR = Math.round((12 + daylight * 46 + dusk * 50) * stormDim);
    const topG = Math.round((16 + daylight * 98 + dusk * 28) * stormDim);
    const topB = Math.round((34 + daylight * 155 + dusk * 18) * stormDim);

    const botR = Math.round((24 + daylight * 116 + dusk * 110) * stormDim);
    const botG = Math.round((30 + daylight * 140 + dusk * 58) * stormDim);
    const botB = Math.round((52 + daylight * 152 + dusk * 12) * stormDim);

    const fogR = weather === 'snow' ? Math.round(165 * ambient + 45) : Math.round(botR * 0.88);
    const fogG = weather === 'snow' ? Math.round(172 * ambient + 45) : Math.round(botG * 0.88);
    const fogB = weather === 'snow' ? Math.round(182 * ambient + 48) : Math.round(botB * 0.9);

    return {
      daylight,
      dusk,
      ambient,
      topR,
      topG,
      topB,
      botR,
      botG,
      botB,
      fogR,
      fogG,
      fogB,
    };
  }

  private computeCameraPose(
    floor: DungeonFloor,
    player: PlayerState,
    dirX: number,
    dirY: number,
    isOverworld: boolean
  ): { camX: number; camY: number; camDist: number } {
    if (player.cameraMode !== 'third') {
      return { camX: player.x, camY: player.y, camDist: 0 };
    }
    const desiredDist = isOverworld ? 1.7 : 1.58;
    let safeDist = desiredDist;
    for (let d = 0.12; d <= desiredDist; d += 0.06) {
      const tx = player.x - dirX * d;
      const ty = player.y - dirY * d;
      const gx = Math.floor(tx);
      const gy = Math.floor(ty);
      const t = getFloorTile(floor, gx, gy);
      const openProg = floor.openDoors[`${gx},${gy}`] ?? 0;
      if (isBlockingTile(t, openProg)) {
        safeDist = Math.max(0.18, d - 0.22);
        break;
      }
    }
    return {
      camX: player.x - dirX * safeDist,
      camY: player.y - dirY * safeDist,
      camDist: safeDist,
    };
  }

  private drawThirdPersonPlayer(
    player: PlayerState,
    screenX: number,
    floorLine: number,
    projNum: number,
    transformY: number,
    itemScale: number,
    castGlow: number,
    isBlockedCol: (sx: number, checkY: number) => boolean
  ) {
    let view: PlayerViewDir = player.lastFacingView || 'front';
    let flipX = player.lastFlipX || false;

    const isAttack =
      player.anim === 'ATTACK_SWORD' ||
      player.anim === 'ATTACK_OVERHEAD' ||
      player.anim === 'ATTACK_BOW' ||
      player.anim === 'CAST';

    if (player.anim === 'WALK_BACK') {
      view = 'front';
      flipX = false;
    } else if (player.anim === 'WALK_FORWARD') {
      view = 'back';
      flipX = false;
    } else if (player.anim === 'WALK') {
      view = 'side';
      flipX =
        Math.abs(player.moveStrafe ?? 0) > 0.05
          ? (player.moveStrafe ?? 0) < 0
          : player.lastFlipX || false;
    } else if (player.anim === 'TURN_LEFT') {
      view = 'side';
      flipX = true;
    } else if (player.anim === 'TURN_RIGHT') {
      view = 'side';
      flipX = false;
    } else if (isAttack) {
      // Attacks face the current heading and alternate combos between left and right!
      view = player.lastFacingView || 'front';
      flipX = view === 'side' ? (player.lastFlipX || false) : player.attackSide === 'left';
    } else {
      // Retain last movement facing direction when idle so player does not snap backwards
      view = player.lastFacingView || 'front';
      flipX = player.lastFlipX || false;
    }

    const cfg = buildPlayerSpriteConfig(player);
    const { canvas: sheet, frame, flipX: finalFlip } = getPlayerSpriteDrawSource(
      cfg,
      player.anim,
      player.animTimer,
      view,
      flipX
    );

    const unitPx = ((projNum / transformY) * itemScale) / REF_SPRITE_H;
    const drawH = Math.max(6, Math.floor(frame.h * unitPx));
    const drawW = Math.max(5, Math.floor(frame.w * unitPx));
    const liftPx = Math.floor(frame.baselineOffset * unitPx);
    const drawBottom = floorLine - liftPx;
    const drawTop = drawBottom - drawH;
    const drawLeft = Math.floor(screenX - drawW / 2);
    const drawRight = drawLeft + drawW;

    if (drawRight < 0 || drawLeft >= RENDER_W) return;

    const checkY = Math.max(0, Math.min(RENDER_H - 1, Math.floor(drawTop + drawH * 0.5)));

    // Ground shadow directly beneath boots
    if (floorLine > 4 && floorLine < RENDER_H - 2) {
      this.offCtx.save();
      this.offCtx.fillStyle = 'rgba(10, 8, 6, 0.42)';
      this.offCtx.beginPath();
      this.offCtx.ellipse(
        screenX,
        floorLine + 1,
        Math.max(5, Math.floor(drawW * 0.44)),
        Math.max(2, Math.floor(drawW * 0.14)),
        0,
        0,
        Math.PI * 2
      );
      this.offCtx.fill();
      this.offCtx.restore();
    }

    // Arcane aura behind character when casting
    if (castGlow > 0.05) {
      this.offCtx.save();
      this.offCtx.fillStyle = `rgba(240, 148, 52, ${(castGlow * 0.35).toFixed(3)})`;
      this.offCtx.beginPath();
      this.offCtx.arc(screenX, drawTop + drawH * 0.42, drawW * 0.55, 0, Math.PI * 2);
      this.offCtx.fill();
      this.offCtx.restore();
    }

    this.offCtx.save();
    this.offCtx.imageSmoothingEnabled = false;
    const startCol = Math.max(0, drawLeft);
    const endCol = Math.min(RENDER_W - 1, drawRight);
    for (let sx = startCol; sx < endCol; sx++) {
      if (isBlockedCol(sx, checkY)) continue;
      const rawU = (sx - drawLeft) / drawW;
      const u = finalFlip ? 1 - rawU : rawU;
      const srcX = frame.x + Math.min(frame.w - 1, Math.max(0, Math.floor(u * frame.w)));
      this.offCtx.drawImage(sheet, srcX, frame.y, 1, frame.h, sx, drawTop, 1, drawH);
    }
    this.offCtx.restore();

    // Visual scabbard / sheathed weapon on back or hip when holstered
    if (!player.weaponDrawn) {
      this.offCtx.save();
      const scabbardX = drawLeft + Math.floor(drawW * (view === 'front' ? 0.38 : 0.62));
      const scabbardTop = drawTop + Math.floor(drawH * 0.22);
      const scabbardH = Math.floor(drawH * 0.44);
      this.offCtx.fillStyle = '#2b1c11';
      this.offCtx.fillRect(scabbardX, scabbardTop, Math.max(2, Math.floor(drawW * 0.08)), scabbardH);
      this.offCtx.fillStyle = '#d4a359';
      this.offCtx.fillRect(scabbardX - 1, scabbardTop, Math.max(4, Math.floor(drawW * 0.14)), 2);
      this.offCtx.fillStyle = '#7a8594';
      this.offCtx.fillRect(scabbardX, scabbardTop - 4, Math.max(2, Math.floor(drawW * 0.1)), 4);
      this.offCtx.restore();
    }
  }

  private drawBillboardProjectile(
    proj: Projectile,
    screenX: number,
    centerY: number,
    spriteH: number,
    transformY: number,
    timeSec: number,
    isBlockedCol: (sx: number, checkY: number) => boolean
  ) {
    const checkY = Math.max(0, Math.min(RENDER_H - 1, centerY));
    if (proj.kind === 'arrow') {
      if (screenX < 0 || screenX >= RENDER_W || isBlockedCol(screenX, checkY)) return;
      const len = Math.max(5, Math.floor(spriteH * 0.85));
      this.offCtx.fillStyle = 'rgba(230, 220, 203, 0.35)';
      this.offCtx.fillRect(screenX - Math.floor(len * 0.8), centerY, Math.max(2, Math.floor(len * 0.5)), 1);
      this.offCtx.fillStyle = '#7a5230';
      this.offCtx.fillRect(screenX - Math.floor(len / 2), centerY - 1, len, 2);
      this.offCtx.fillStyle = '#d4dde6';
      this.offCtx.fillRect(screenX + Math.floor(len / 2) - 2, centerY - 1, 3, 2);
      this.offCtx.fillStyle = '#e6dccb';
      this.offCtx.fillRect(screenX - Math.floor(len / 2), centerY - 2, 2, 4);
      return;
    }

    if (proj.kind === 'axe_throw') {
      if (screenX < 0 || screenX >= RENDER_W || isBlockedCol(screenX, checkY)) return;
      const sz = Math.max(5, Math.floor(spriteH * 0.72));
      const spin = ((timeSec * 16) % (Math.PI * 2));
      const hx = Math.round(Math.cos(spin) * sz * 0.35);
      const hy = Math.round(Math.sin(spin) * sz * 0.35);
      this.offCtx.fillStyle = '#7a5230';
      this.offCtx.fillRect(screenX - 1, centerY - Math.floor(sz * 0.4), 2, Math.max(4, Math.floor(sz * 0.8)));
      this.offCtx.fillStyle = '#d4dde6';
      this.offCtx.fillRect(screenX + hx - 2, centerY + hy - 2, 5, 4);
      return;
    }

    const vfxKey =
      proj.kind === 'frostbolt'
        ? 'frost_proj'
        : proj.kind === 'holy_bolt'
          ? 'holy'
          : proj.kind === 'shadow_bolt' || proj.kind === 'enemy_bolt' || !proj.fromPlayer
            ? 'shadow_proj'
            : 'fire_proj';
    const animProg = ((timeSec * 4.5) % 1 + 1) % 1;
    const src = getVfxDrawSource(vfxKey, animProg);
    if (src) {
      const sz = Math.max(8, Math.floor(spriteH * 1.15));
      const drawW = Math.max(6, Math.round((src.frame.w / Math.max(1, src.frame.h)) * sz));
      const drawH = sz;
      const drawLeft = Math.floor(screenX - drawW / 2);
      const drawTop = Math.floor(centerY - drawH / 2);
      const startCol = Math.max(0, drawLeft);
      const endCol = Math.min(RENDER_W - 1, drawLeft + drawW);
      if (startCol < endCol) {
        this.offCtx.save();
        this.offCtx.globalCompositeOperation = 'lighter';
        this.offCtx.imageSmoothingEnabled = false;
        for (let sx = startCol; sx < endCol; sx++) {
          if (isBlockedCol(sx, checkY)) continue;
          const u = (sx - drawLeft) / drawW;
          const srcX = src.frame.x + Math.min(src.frame.w - 1, Math.max(0, Math.floor(u * src.frame.w)));
          this.offCtx.drawImage(src.canvas, srcX, src.frame.y, 1, src.frame.h, sx, drawTop, 1, drawH);
        }
        this.offCtx.restore();
        return;
      }
    }

    if (screenX >= 0 && screenX < RENDER_W && !isBlockedCol(screenX, checkY)) {
      const r = Math.max(3, Math.floor(spriteH * 0.35));
      this.offCtx.fillStyle = proj.color;
      this.offCtx.beginPath();
      this.offCtx.arc(screenX, centerY, r, 0, Math.PI * 2);
      this.offCtx.fill();
    }
    void transformY;
  }

  private drawWorldVfx(
    vfx: WorldVfx,
    screenX: number,
    centerY: number,
    fullH: number,
    isBlockedCol: (sx: number, checkY: number) => boolean
  ) {
    const prog = Math.max(0, Math.min(0.999, vfx.age / Math.max(0.01, vfx.duration)));
    const src = getVfxDrawSource(vfx.kind, prog);
    if (!src) return;

    const sizeMult =
      vfx.kind === 'shockwave'
        ? 1.15 + prog * 1.1
        : vfx.kind === 'holy'
          ? 1.15
          : vfx.kind === 'heavy_slash'
            ? 1.05
            : 0.92;
    const drawH = Math.max(10, Math.floor(fullH * vfx.scale * sizeMult));
    const drawW = Math.max(10, Math.round((src.frame.w / Math.max(1, src.frame.h)) * drawH));
    const drawLeft = Math.floor(screenX - drawW / 2);
    const drawTop = Math.floor(centerY - drawH / 2);
    const startCol = Math.max(0, drawLeft);
    const endCol = Math.min(RENDER_W - 1, drawLeft + drawW);
    if (startCol >= endCol) return;

    const checkY = Math.max(0, Math.min(RENDER_H - 1, centerY));
    const fadeAlpha = prog > 0.72 ? Math.max(0.12, (1 - prog) / 0.28) : 0.95;

    this.offCtx.save();
    this.offCtx.globalCompositeOperation = 'lighter';
    this.offCtx.globalAlpha = fadeAlpha;
    this.offCtx.imageSmoothingEnabled = false;
    for (let sx = startCol; sx < endCol; sx++) {
      if (isBlockedCol(sx, checkY)) continue;
      const rawU = (sx - drawLeft) / drawW;
      const u = vfx.flipX ? 1 - rawU : rawU;
      const srcX = src.frame.x + Math.min(src.frame.w - 1, Math.max(0, Math.floor(u * src.frame.w)));
      this.offCtx.drawImage(src.canvas, srcX, src.frame.y, 1, src.frame.h, sx, drawTop, 1, drawH);
    }
    this.offCtx.restore();
  }

  private renderOverworld(
    targetCtx: CanvasRenderingContext2D,
    targetW: number,
    targetH: number,
    floor: DungeonFloor,
    player: PlayerState,
    atlas: SpriteAtlas | null,
    projectiles: Projectile[],
    timeSec: number,
    weaponSwing: { active: boolean; heavy: boolean; progress: number },
    castGlow: number,
    timeOfDay: number,
    weather: WeatherKind,
    vfxList: WorldVfx[]
  ) {
    const tex = getTextures();
    const props = getPropSprites();
    const buf = this.buf32;
    const pDepth = this.pixelDepth;
    pDepth.fill(999);

    const dirX = Math.cos(player.angle);
    const dirY = Math.sin(player.angle);
    const fov = 0.66;
    const planeX = -dirY * fov;
    const planeY = dirX * fov;

    const { camX, camY, camDist } = this.computeCameraPose(floor, player, dirX, dirY, true);
    const isThirdPerson = player.cameraMode === 'third' && camDist > 0.35;

    const waterLevel = floor.waterLevel ?? 0.28;
    const sneakOffset = player.sneaking && !player.inWater ? -18 : 0;
    const bobOffset = isThirdPerson
      ? Math.sin(player.bobPhase) * 1.4
      : Math.sin(player.bobPhase) * (player.inWater ? 2.5 : 3.5);
    const horizon = Math.floor(RENDER_H / 2 + player.pitch + sneakOffset + bobOffset);
    const eyeHeight = player.diving
      ? 0.24
      : player.inWater
        ? 0.45
        : player.sneaking
          ? 0.36
          : 0.62;
    const camGroundH = isThirdPerson ? sampleFloorElevation(floor, camX, camY) : player.z;
    const shoulderLift = Math.max(0.36, 0.40 * camDist);
    const camZ = isThirdPerson
      ? Math.max(player.z + shoulderLift + player.jumpZ * 0.45, camGroundH + 0.44)
      : player.z + eyeHeight + player.jumpZ * 0.45;
    const sky = this.getSkyColors(timeOfDay, weather);
    const isNight = sky.daylight < 0.22;
    const lightningFlash =
      weather === 'storm' && Math.sin(timeSec * 3.7) > 0.975 && Math.cos(timeSec * 19) > 0.65
        ? 0.55
        : 0;

    // 1. Skybox / Clouds / Sun / 3D Moon / Distant Horizon Mountain Panorama
    const angleOffset = ((player.angle / (Math.PI * 2)) % 1 + 1) % 1;
    for (let y = 0; y < RENDER_H; y++) {
      const rowOffset = y * RENDER_W;
      if (player.diving) {
        const t = y / RENDER_H;
        const r = Math.round(14 + (1 - t) * 28);
        const g = Math.round(48 + (1 - t) * 76);
        const b = Math.round(68 + (1 - t) * 90);
        const col = packRGBA(r, g, b);
        buf.fill(col, rowOffset, rowOffset + RENDER_W);
      } else {
        const t = Math.max(0, Math.min(1, y / Math.max(1, horizon + 20)));
        const r = Math.min(255, Math.round(sky.topR + (sky.botR - sky.topR) * t + lightningFlash * 150));
        const g = Math.min(255, Math.round(sky.topG + (sky.botG - sky.topG) * t + lightningFlash * 155));
        const b = Math.min(255, Math.round(sky.topB + (sky.botB - sky.topB) * t + lightningFlash * 170));
        const col = packRGBA(r, g, b);
        buf.fill(col, rowOffset, rowOffset + RENDER_W);
      }
    }

    if (!player.diving) {
      // Soft sunlit cloud bands across sky (when clear/mist/snow)
      if (weather !== 'storm' && sky.daylight > 0.15) {
        for (let x = 0; x < RENDER_W; x++) {
          const az = player.angle + ((2 * x) / RENDER_W - 1) * 0.65;
          const cloudWave =
            Math.sin(az * 3.0 + timeSec * 0.015) * 0.5 +
            Math.cos(az * 7.0 - timeSec * 0.022) * 0.35;
          if (cloudWave > 0.18) {
            const bandTop = Math.floor(horizon - 68 - cloudWave * 16);
            const bandBot = Math.floor(horizon - 42 + cloudWave * 8);
            const cStart = Math.max(0, bandTop);
            const cEnd = Math.min(RENDER_H - 1, bandBot);
            for (let py = cStart; py <= cEnd; py++) {
              const tBand = 1 - Math.abs((py - (bandTop + bandBot) * 0.5) / Math.max(1, (bandBot - bandTop) * 0.5));
              const blend = Math.min(0.45, tBand * 0.38 * sky.daylight);
              const cur = buf[py * RENDER_W + x];
              const cr = cur & 255;
              const cg = (cur >> 8) & 255;
              const cb = (cur >> 16) & 255;
              buf[py * RENDER_W + x] = packRGBA(
                (cr * (1 - blend) + 245 * blend) | 0,
                (cg * (1 - blend) + 244 * blend) | 0,
                (cb * (1 - blend) + 240 * blend) | 0
              );
            }
          }
        }
      }

      // Daytime Sun Glow OR Nighttime Stars + Shaded Moon
      if (!isNight && weather !== 'storm' && weather !== 'rain') {
        const sunScreenX = Math.floor((((0.62 - angleOffset + 1.5) % 1) - 0.5) * RENDER_W * 1.4 + RENDER_W / 2);
        const sunScreenY = Math.floor(horizon - 74);
        if (sunScreenX > -18 && sunScreenX < RENDER_W + 18 && sunScreenY > 6 && sunScreenY < RENDER_H) {
          for (let dy = -14; dy <= 14; dy++) {
            for (let dx = -14; dx <= 14; dx++) {
              const d2 = dx * dx + dy * dy;
              if (d2 <= 196) {
                const px = sunScreenX + dx;
                const py = sunScreenY + dy;
                if (px >= 0 && px < RENDER_W && py >= 0 && py < RENDER_H) {
                  if (d2 <= 36) {
                    buf[py * RENDER_W + px] = 0xfff4fcff;
                  } else {
                    const glow = Math.max(0, (1 - Math.sqrt(d2) / 14) * 0.55);
                    const cur = buf[py * RENDER_W + px];
                    buf[py * RENDER_W + px] = packRGBA(
                      Math.min(255, ((cur & 255) + 255 * glow) | 0),
                      Math.min(255, (((cur >> 8) & 255) + 245 * glow) | 0),
                      Math.min(255, (((cur >> 16) & 255) + 210 * glow) | 0)
                    );
                  }
                }
              }
            }
          }
        }
      }

      // Twilight / Night Stars evenly distributed down to mountain ridges + Shaded Moon
      const starAlpha =
        weather === 'storm' ? 0 : Math.max(0, Math.min(1, (0.34 - sky.daylight) / 0.24));
      if (starAlpha > 0.02) {
        const skyBot = Math.max(24, horizon - 2);
        for (const star of this.skyStars) {
          const sx = Math.floor((((star.az - angleOffset + 1) % 1) + 1) % 1 * RENDER_W);
          const sy = Math.floor(2 + star.elev * (skyBot - 2));
          if (sy >= 0 && sy < RENDER_H && sx >= 0 && sx < RENDER_W) {
            const twinkle = 0.72 + 0.28 * Math.sin(timeSec * 2.2 + star.phase);
            const alpha = starAlpha * twinkle * star.brightness;
            for (let dy = 0; dy < star.size; dy++) {
              for (let dx = 0; dx < star.size; dx++) {
                const pxX = sx + dx;
                const pxY = sy + dy;
                if (pxX < RENDER_W && pxY < RENDER_H) {
                  const cur = buf[pxY * RENDER_W + pxX];
                  const cr = cur & 255;
                  const cg = (cur >> 8) & 255;
                  const cb = (cur >> 16) & 255;
                  buf[pxY * RENDER_W + pxX] = packRGBA(
                    Math.min(255, Math.round(cr + (242 - cr) * alpha)),
                    Math.min(255, Math.round(cg + (236 - cg) * alpha)),
                    Math.min(255, Math.round(cb + (222 - cb) * alpha))
                  );
                }
              }
            }
          }
        }
      }

      // Daggerfall iconic twin moons: large reddish cratered Masser + smaller silver Secunda
      if (isNight && weather !== 'storm') {
        const masserX = Math.floor((((0.25 - angleOffset + 1.5) % 1) - 0.5) * RENDER_W * 1.4 + RENDER_W / 2);
        const masserY = Math.floor(horizon - 72);
        const masserR = 14;

        if (masserX > -masserR - 8 && masserX < RENDER_W + masserR + 8 && masserY > 8 && masserY < RENDER_H) {
          // Lunar atmospheric halo
          for (let dy = -masserR - 5; dy <= masserR + 5; dy++) {
            for (let dx = -masserR - 5; dx <= masserR + 5; dx++) {
              const d2 = dx * dx + dy * dy;
              if (d2 <= (masserR + 5) * (masserR + 5) && d2 > masserR * masserR) {
                const pxX = masserX + dx;
                const pxY = masserY + dy;
                if (pxX >= 0 && pxX < RENDER_W && pxY >= 0 && pxY < RENDER_H) {
                  const glowFactor = (1 - (Math.sqrt(d2) - masserR) / 5) * 0.28;
                  const cur = buf[pxY * RENDER_W + pxX];
                  const cr = cur & 255;
                  const cg = (cur >> 8) & 255;
                  const cb = (cur >> 16) & 255;
                  buf[pxY * RENDER_W + pxX] = packRGBA(
                    Math.min(255, Math.round(cr + (210 - cr) * glowFactor)),
                    Math.min(255, Math.round(cg + (130 - cg) * glowFactor)),
                    Math.min(255, Math.round(cb + (95 - cb) * glowFactor))
                  );
                }
              }
            }
          }
          // Masser disk with craters and 3D spherical shading
          for (let dy = -masserR; dy <= masserR; dy++) {
            for (let dx = -masserR; dx <= masserR; dx++) {
              const d2 = dx * dx + dy * dy;
              if (d2 <= masserR * masserR) {
                const pxX = masserX + dx;
                const pxY = masserY + dy;
                if (pxX >= 0 && pxX < RENDER_W && pxY >= 0 && pxY < RENDER_H) {
                  const normDist = Math.sqrt(d2) / masserR;
                  const sphereLight = Math.max(0.45, 1 - normDist * 0.45 + (dx / masserR) * 0.15 - (dy / masserR) * 0.1);
                  // Procedural crater mare mottling
                  const crater =
                    0.86 +
                    Math.sin(dx * 0.75 + dy * 0.5) * 0.08 +
                    Math.cos(dx * 1.3 - dy * 0.9) * 0.06;
                  const baseR = 198;
                  const baseG = 118;
                  const baseB = 84;
                  buf[pxY * RENDER_W + pxX] = packRGBA(
                    Math.min(255, Math.round(baseR * sphereLight * crater)),
                    Math.min(255, Math.round(baseG * sphereLight * crater)),
                    Math.min(255, Math.round(baseB * sphereLight * crater))
                  );
                }
              }
            }
          }
        }

        // Secondary silver-blue moon Secunda
        const secundaX = masserX + 28;
        const secundaY = masserY - 14;
        const secundaR = 6;
        if (secundaX > -secundaR && secundaX < RENDER_W + secundaR && secundaY > 8 && secundaY < RENDER_H) {
          for (let dy = -secundaR; dy <= secundaR; dy++) {
            for (let dx = -secundaR; dx <= secundaR; dx++) {
              if (dx * dx + dy * dy <= secundaR * secundaR) {
                const pxX = secundaX + dx;
                const pxY = secundaY + dy;
                if (pxX >= 0 && pxX < RENDER_W && pxY >= 0 && pxY < RENDER_H) {
                  const light = 0.85 + (dx / secundaR) * 0.2;
                  buf[pxY * RENDER_W + pxX] = packRGBA(
                    Math.min(255, Math.round(215 * light)),
                    Math.min(255, Math.round(225 * light)),
                    Math.min(255, Math.round(240 * light))
                  );
                }
              }
            }
          }
        }
      }

      // Daggerfall Panoramic Distant Mountain Horizon (3 atmospheric shaded ridge layers)
      for (let x = 0; x < RENDER_W; x++) {
        const az = player.angle + ((2 * x) / RENDER_W - 1) * 0.65;
        const farPeak =
          Math.abs(Math.sin(az * 2.0 + 0.7)) * 28 +
          Math.abs(Math.sin(az * 5.0 - 1.1)) * 15 +
          Math.abs(Math.cos(az * 11.0 + 0.3)) * 6;
        const midRidge =
          Math.abs(Math.sin(az * 3.0 - 0.4)) * 18 +
          Math.abs(Math.cos(az * 7.0 + 1.8)) * 9;
        const nearRidge =
          Math.abs(Math.sin(az * 4.0 + 1.3)) * 10 +
          Math.abs(Math.cos(az * 9.0 - 0.6)) * 4;

        const farTop = Math.max(0, Math.floor(horizon - 8 - farPeak));
        const midTop = Math.max(0, Math.floor(horizon - 4 - midRidge));
        const nearTop = Math.max(0, Math.floor(horizon - 1 - nearRidge));
        const horBot = Math.min(RENDER_H - 1, horizon + 6);

        const farR = weather === 'snow' ? 142 : Math.round((78 + sky.daylight * 65) * 0.92);
        const farG = weather === 'snow' ? 148 : Math.round((88 + sky.daylight * 74) * 0.94);
        const farB = weather === 'snow' ? 162 : Math.round((108 + sky.daylight * 92) * 0.98);
        const farCol = packRGBA(farR, farG, farB);
        const snowCapCol = packRGBA(
          Math.min(255, Math.round(farR + 62 * Math.max(0.35, sky.ambient))),
          Math.min(255, Math.round(farG + 65 * Math.max(0.35, sky.ambient))),
          Math.min(255, Math.round(farB + 72 * Math.max(0.35, sky.ambient)))
        );

        for (let py = farTop; py < midTop && py <= horBot; py++) {
          const isSnowCap = farPeak > 23 && py - farTop < 9 + (farPeak - 23) * 0.35;
          buf[py * RENDER_W + x] = isSnowCap ? snowCapCol : farCol;
        }

        const midCol = packRGBA(
          weather === 'snow' ? Math.round(92 + sky.daylight * 44) : Math.round(58 + sky.daylight * 46),
          weather === 'snow' ? Math.round(98 + sky.daylight * 46) : Math.round(68 + sky.daylight * 50),
          weather === 'snow' ? Math.round(112 + sky.daylight * 52) : Math.round(82 + sky.daylight * 62)
        );
        for (let py = midTop; py < nearTop && py <= horBot; py++) {
          buf[py * RENDER_W + x] = midCol;
        }

        const nearCol = packRGBA(
          Math.round(42 + sky.daylight * 36),
          Math.round(52 + sky.daylight * 42),
          Math.round(60 + sky.daylight * 46)
        );
        for (let py = nearTop; py <= horBot; py++) {
          buf[py * RENDER_W + x] = nearCol;
        }
      }
    }

    const maxDrawDist = player.diving ? 10 : weather === 'mist' ? 20 : 36;
    const projScale = RENDER_H * 0.72;
    const fogStrength = player.diving
      ? 1.15
      : weather === 'mist'
        ? 1.1
        : weather === 'storm'
          ? 0.9
          : weather === 'rain'
            ? 0.78
            : 0.52;

    const ox = floor.originX ?? 0;
    const oy = floor.originY ?? 0;
    const oxEnd = ox + floor.width;
    const oyEnd = oy + floor.height;

    // 2. Column-by-column DDA building check + Front-to-Back Heightmap Terrain + Pitched Roofs + Water
    for (let x = 0; x < RENDER_W; x++) {
      const cameraX = (2 * x) / RENDER_W - 1;
      const rayDirX = dirX + planeX * cameraX;
      const rayDirY = dirY + planeY * cameraX;

      // 2A. Find nearest solid building/rampart wall along ray using DDA
      let mapX = Math.floor(camX);
      let mapY = Math.floor(camY);
      const deltaDistX = rayDirX === 0 ? 1e30 : Math.abs(1 / rayDirX);
      const deltaDistY = rayDirY === 0 ? 1e30 : Math.abs(1 / rayDirY);
      let stepX = 0;
      let stepY = 0;
      let sideDistX = 0;
      let sideDistY = 0;

      if (rayDirX < 0) {
        stepX = -1;
        sideDistX = (camX - mapX) * deltaDistX;
      } else {
        stepX = 1;
        sideDistX = (mapX + 1.0 - camX) * deltaDistX;
      }
      if (rayDirY < 0) {
        stepY = -1;
        sideDistY = (camY - mapY) * deltaDistY;
      } else {
        stepY = 1;
        sideDistY = (mapY + 1.0 - camY) * deltaDistY;
      }

      let hitWall = false;
      let side = 0;
      let hitTile: TileKind = 0;
      let steps = 0;

      while (!hitWall && steps < 44) {
        steps++;
        if (sideDistX < sideDistY) {
          sideDistX += deltaDistX;
          mapX += stepX;
          side = 0;
        } else {
          sideDistY += deltaDistY;
          mapY += stepY;
          side = 1;
        }
        if (mapX < ox || mapY < oy || mapX >= oxEnd || mapY >= oyEnd) {
          break;
        }
        const t = getFloorTile(floor, mapX, mapY);
        if (t !== 0) {
          const openProg = floor.openDoors[`${mapX},${mapY}`] ?? 0;
          if (t === 7 || isBlockingTile(t, openProg)) {
            hitWall = true;
            hitTile = t;
          }
        }
      }

      const wallDist = hitWall
        ? side === 0
          ? Math.max(0.12, sideDistX - deltaDistX)
          : Math.max(0.12, sideDistY - deltaDistY)
        : 999;

      // 2B. March front-to-back terrain heightmap with per-pixel texture interpolation
      const marchMax = Math.min(maxDrawDist, wallDist + 0.08);
      let yBuffer = RENDER_H - 1;
      let prevD = 0.12;
      let prevRx = camX + rayDirX * prevD;
      let prevRy = camY + rayDirY * prevD;
      let prevH = sampleFloorElevation(floor, prevRx, prevRy);
      let waterTopY = RENDER_H;
      let waterBotY = -1;
      let waterDistFirst = 999;

      const fogR = player.diving ? 12 : sky.fogR;
      const fogG = player.diving ? 58 : sky.fogG;
      const fogB = player.diving ? 84 : sky.fogB;

      let d = 0.2;
      while (d < marchMax && yBuffer > 0) {
        const rx = camX + rayDirX * d;
        const ry = camY + rayDirY * d;
        if (rx < ox || ry < oy || rx >= oxEnd || ry >= oyEnd) break;

        const h = sampleFloorElevation(floor, rx, ry);
        const screenY = Math.floor(horizon - ((h - camZ) * projScale) / d);

        // Track water surface span when looking from above water
        if (!player.diving && h < waterLevel) {
          const wy = Math.floor(horizon - ((waterLevel - camZ) * projScale) / d);
          if (wy < waterTopY) {
            waterTopY = Math.max(0, wy);
            waterDistFirst = Math.min(waterDistFirst, d);
          }
          if (wy > waterBotY) {
            waterBotY = Math.min(RENDER_H - 1, wy);
          }
        }

        if (screenY < yBuffer) {
          const drawTop = Math.max(0, screenY);
          const span = yBuffer - drawTop + 1;
          const gx = Math.floor(rx);
          const gy = Math.floor(ry);
          const biome = getFloorBiome(floor, gx, gy);

          const slopeRate = (h - prevH) / Math.max(0.02, d - prevD);
          const isSteepFace = biome !== 'city' && biome !== 'ruins' && slopeRate > 0.34;

          let groundTex = tex.plainsGrass;
          const insideHouse =
            floor.interiors?.some(
              (r) => rx >= r.x + 0.2 && rx <= r.x + r.w - 0.2 && ry >= r.y + 0.2 && ry <= r.y + r.h - 0.2
            ) ?? false;
          const onDirtTrail =
            biome !== 'city' &&
            h >= waterLevel + 0.04 &&
            ((Math.abs(ry - (32.5 + Math.sin(rx * 0.18) * 3.8)) < 0.95 && rx >= 45 && rx <= 58) ||
              (Math.abs(rx - (20.5 + Math.cos(ry * 0.16) * 3.2)) < 0.9 && ry >= 8 && ry <= 20));

          if (insideHouse) groundTex = tex.woodFloor;
          else if (biome === 'city') groundTex = tex.cityCobble;
          else if (biome === 'temple') groundTex = tex.templeMarble;
          else if (biome === 'ruins') groundTex = tex.ruinsStone;
          else if (h < waterLevel - 0.03) groundTex = tex.seabed;
          else if (h < waterLevel + 0.05) groundTex = tex.sandShore;
          else if (biome === 'desert') groundTex = tex.desertSand;
          else if (biome === 'swamp') groundTex = tex.swampMoss;
          else if (biome === 'volcanic') groundTex = tex.volcanicBasalt;
          else if (biome === 'tundra') groundTex = tex.snowPeak;
          else if (biome === 'hills' && (floor.kingdomId === 'wrothgar' || weather === 'snow') && h >= 0.42) groundTex = tex.snowPeak;
          else if (isSteepFace) groundTex = h > 1.05 ? tex.mountainGranite : tex.hillRock;
          else if (h >= 2.15 || (weather === 'snow' && !insideHouse && h >= 0.85)) groundTex = tex.snowPeak;
          else if (onDirtTrail) groundTex = tex.dirtTrail;
          else if (biome === 'mountain') groundTex = tex.mountainGranite;
          else if (biome === 'hills') groundTex = tex.hillRock;
          else if (biome === 'forest') groundTex = tex.forestFloor;

          // Directional sunlight normal estimate for crisp hill/mountain ridge relief
          const diagH = sampleFloorElevation(floor, rx + 0.35, ry - 0.35);
          const sunRelief = (h - diagH) * 1.15;
          const baseShade = Math.max(
            0.42,
            Math.min(1.22, sky.ambient * (0.94 + sunRelief) - (isSteepFace ? 0.08 : 0))
          );

          for (let py = drawTop; py <= yBuffer; py++) {
            const t = span <= 1 ? 0 : (py - drawTop) / (span - 1);
            const pxW = rx + (prevRx - rx) * t;
            const pyW = ry + (prevRy - ry) * t;
            const ph = h + (prevH - h) * t;
            const pd = d + (prevD - d) * t;

            const isCity = biome === 'city' || insideHouse || groundTex === tex.cityCobble;
            const terrainScale = isCity ? 1.0 : 0.42;
            const tx = isSteepFace
              ? (Math.floor((pxW + pyW) * 0.72 * TEX_SIZE) & (TEX_SIZE - 1))
              : (Math.floor(pxW * terrainScale * TEX_SIZE) & (TEX_SIZE - 1));
            const ty = isSteepFace
              ? (Math.floor(ph * 1.65 * TEX_SIZE) & (TEX_SIZE - 1))
              : (Math.floor(pyW * terrainScale * TEX_SIZE) & (TEX_SIZE - 1));

            const texCol = groundTex[ty * TEX_SIZE + tx];
            const fogAmt = Math.min(
              0.92,
              Math.pow(Math.min(1, pd / maxDrawDist), 1.35) * fogStrength
            );
            const invFog = 1 - fogAmt;
            // Subtle world-space macro shading so large meadows & hills vary organically with zero tiling grid
            const macro =
              biome === 'city'
                ? 1
                : 1 +
                  Math.sin(pxW * 0.37 + pyW * 0.23) *
                    Math.cos(pyW * 0.31 - pxW * 0.19) *
                    0.095;
            const shade = baseShade * macro;

            const litR = Math.min(255, (texCol & 255) * shade);
            const litG = Math.min(255, ((texCol >> 8) & 255) * shade);
            const litB = Math.min(255, ((texCol >> 16) & 255) * shade);

            buf[py * RENDER_W + x] = packRGBA(
              (litR * invFog + fogR * fogAmt) | 0,
              (litG * invFog + fogG * fogAmt) | 0,
              (litB * invFog + fogB * fogAmt) | 0
            );
            pDepth[py * RENDER_W + x] = pd;
          }
          yBuffer = drawTop - 1;
        }

        prevRx = rx;
        prevRy = ry;
        prevH = h;
        prevD = d;
        d += 0.032 + d * 0.019;
      }

      // 2C. Blend translucent shimmering water surface over seabed
      if (!player.diving && camZ > waterLevel && waterTopY <= waterBotY && waterTopY < RENDER_H) {
        const horizonY = Math.max(0, horizon + 1);
        const wStart = Math.max(horizonY, waterTopY);
        const wEnd = Math.min(RENDER_H - 1, waterBotY);
        if (wStart <= wEnd) {
          for (let py = wStart; py <= wEnd; py++) {
            const currentDepth = pDepth[py * RENDER_W + x];
            if (currentDepth >= 900) continue; // Never blend water over distant sky or unrendered backdrop
            const waterDist = ((camZ - waterLevel) * projScale) / Math.max(0.5, py - horizon);
            if (currentDepth < waterDist - 0.15) continue; // Terrain/wall in front of water

            const base = buf[py * RENDER_W + x];
            const br = base & 255;
            const bg = (base >> 8) & 255;
            const bb = (base >> 16) & 255;
            const ripple = Math.sin(py * 0.45 + x * 0.14 + timeSec * 4.5) * 12;
            const fogAmt = Math.min(
              0.85,
              Math.pow(Math.min(1, waterDist / maxDrawDist), 1.35) * fogStrength
            );
            const invFog = 1 - fogAmt;
            const r = Math.min(
              255,
              Math.max(0, ((br * 0.38 + (22 * sky.ambient + ripple * 0.35)) * invFog + fogR * fogAmt) | 0)
            );
            const g = Math.min(
              255,
              Math.max(0, ((bg * 0.42 + (88 * sky.ambient + ripple * 0.55)) * invFog + fogG * fogAmt) | 0)
            );
            const b = Math.min(
              255,
              Math.max(0, ((bb * 0.42 + (125 * sky.ambient + ripple)) * invFog + fogB * fogAmt) | 0)
            );
            buf[py * RENDER_W + x] = packRGBA(r, g, b);
            pDepth[py * RENDER_W + x] = Math.min(currentDepth, waterDist);
          }
        }
      }

      // 2D. Draw crisp Building Wall + Detailed Pitched Roof at wallDist
      if (hitWall && wallDist < maxDrawDist) {
        const baseH = getFloorElev(floor, mapX, mapY);
        const wallHeightUnits = hitTile === 12 ? 1.28 : hitTile === 7 ? 1.05 : 1.12;

        const wallBottomY = Math.floor(horizon - ((baseH - camZ) * projScale) / wallDist);
        const wallTopY = Math.floor(
          horizon - ((baseH + wallHeightUnits - camZ) * projScale) / wallDist
        );
        const drawStart = Math.max(0, wallTopY);
        const drawEnd = Math.min(yBuffer, wallBottomY);

        let wallX =
          side === 0
            ? camY + wallDist * rayDirY
            : camX + wallDist * rayDirX;
        wallX -= Math.floor(wallX);
        if (hitTile === 4 || hitTile === 5) {
          const openProg = floor.openDoors[`${mapX},${mapY}`] ?? 0;
          wallX = (wallX + openProg) % 1;
        }
        let texX = Math.floor(wallX * TEX_SIZE);
        if (side === 0 && rayDirX > 0) texX = TEX_SIZE - texX - 1;
        if (side === 1 && rayDirY < 0) texX = TEX_SIZE - texX - 1;
        texX = Math.max(0, Math.min(TEX_SIZE - 1, texX));

        const wallTex = tex.walls[hitTile] || tex.walls[10];
        let atten = Math.max(0.32, sky.ambient * (1.05 - (wallDist / maxDrawDist) * 0.45));
        if (side === 1) atten *= 0.84;
        const wallFog = Math.min(
          0.9,
          Math.pow(Math.min(1, wallDist / maxDrawDist), 1.4) * fogStrength
        );
        const invFog = 1 - wallFog;

        if (drawEnd >= drawStart) {
          const spanH = Math.max(1, wallBottomY - wallTopY);
          const step = TEX_SIZE / spanH;
          let texPos = (drawStart - wallTopY) * step;

          for (let py = drawStart; py <= drawEnd; py++) {
            const texY = (texPos | 0) & (TEX_SIZE - 1);
            texPos += step;
            const c = wallTex[texY * TEX_SIZE + texX];
            const cr = c & 255;
            const cg = (c >> 8) & 255;
            const cb = (c >> 16) & 255;
            // Windows glow warmly at night!
            const isWarmWindow = (hitTile === 10 || hitTile === 11) && cr > 205 && cg > 145;
            const windowLit = isWarmWindow && isNight ? 1.1 : atten;
            const r = ((cr * windowLit) * invFog + sky.fogR * wallFog) | 0;
            const g = ((cg * windowLit) * invFog + sky.fogG * wallFog) | 0;
            const b = ((cb * windowLit) * invFog + sky.fogB * wallFog) | 0;
            buf[py * RENDER_W + x] = packRGBA(
              Math.min(255, r),
              Math.min(255, g),
              Math.min(255, b)
            );
            pDepth[py * RENDER_W + x] = wallDist;
          }
          yBuffer = Math.min(yBuffer, drawStart - 1);
        }

        // Pitched terracotta/slate roof for medieval houses (10) & commercial shops (11)
        if ((hitTile === 10 || hitTile === 11) && yBuffer > 0) {
          const roofLayers = 6;
          let roofBottom = Math.min(yBuffer, wallTopY);
          for (let rl = 1; rl <= roofLayers; rl++) {
            const tRoof = rl / roofLayers;
            const rDist = wallDist + tRoof * 0.65;
            const rHeight = baseH + wallHeightUnits + tRoof * 0.56;
            const roofTop = Math.floor(horizon - ((rHeight - camZ) * projScale) / rDist);
            const rStart = Math.max(0, roofTop);
            if (rStart < roofBottom) {
              const rx = camX + rayDirX * rDist;
              const ry = camY + rayDirY * rDist;
              const rtx = ((rx * TEX_SIZE) | 0) & (TEX_SIZE - 1);
              const rty = ((ry * TEX_SIZE) | 0) & (TEX_SIZE - 1);
              const roofTex = weather === 'snow' ? tex.snowRoof : tex.roofTile;
              const rc = roofTex[rty * TEX_SIZE + rtx];
              const rFog = Math.min(0.9, Math.pow(Math.min(1, rDist / maxDrawDist), 1.4) * fogStrength);
              const rInv = 1 - rFog;
              const rShade = sky.ambient * (0.95 - tRoof * 0.14);
              const rr = (((rc & 255) * rShade) * rInv + sky.fogR * rFog) | 0;
              const rg = ((((rc >> 8) & 255) * rShade) * rInv + sky.fogG * rFog) | 0;
              const rb = ((((rc >> 16) & 255) * rShade) * rInv + sky.fogB * rFog) | 0;
              const roofCol = packRGBA(rr, rg, rb);
              for (let py = rStart; py < roofBottom; py++) {
                buf[py * RENDER_W + x] = roofCol;
                pDepth[py * RENDER_W + x] = rDist;
              }
              roofBottom = rStart;
            }
          }
        }
      }

      this.zBuffer[x] = Math.min(wallDist, maxDrawDist);
    }

    this.offCtx.putImageData(this.imgData, 0, 0);

    // 3. Collect all Overworld Billboards (Third-Person Player, NPCs, Enemies, Trees, Harvest Nodes, Stations, Chests, Shrines, Torches, Projectiles)
    const billboards: BillboardItem[] = [];
    const maxBillboardDistSq = maxDrawDist * maxDrawDist;

    if (isThirdPerson) {
      billboards.push({
        x: player.x,
        y: player.y,
        z: player.z + player.jumpZ * 0.45,
        distSq: (player.x - camX) ** 2 + (player.y - camY) ** 2,
        kind: 'player',
        scale: 1.15,
        data: player,
      });
    }

    for (const npc of floor.npcs) {
      if (npc.dead && npc.animTimer > 2.5) continue;
      const dx = npc.x - camX;
      const dy = npc.y - camY;
      const d2 = dx * dx + dy * dy;
      if (d2 > maxBillboardDistSq) continue;
      billboards.push({
        x: npc.x,
        y: npc.y,
        z: sampleFloorElevation(floor, npc.x, npc.y),
        distSq: d2,
        kind: 'npc',
        scale: npc.appearance?.scale ?? 0.92,
        data: npc,
      });
    }

    for (const enemy of floor.enemies) {
      const dx = enemy.x - camX;
      const dy = enemy.y - camY;
      const d2 = dx * dx + dy * dy;
      if (d2 > maxBillboardDistSq) continue;
      billboards.push({
        x: enemy.x,
        y: enemy.y,
        z: sampleFloorElevation(floor, enemy.x, enemy.y),
        distSq: d2,
        kind: 'enemy',
        scale: enemy.isBoss ? 1.45 : 1.25,
        data: enemy,
      });
    }

    if (floor.trees) {
      for (const tree of floor.trees) {
        const dx = tree.x - camX;
        const dy = tree.y - camY;
        const d2 = dx * dx + dy * dy;
        if (d2 > maxBillboardDistSq) continue;
        billboards.push({
          x: tree.x,
          y: tree.y,
          z: sampleFloorElevation(floor, tree.x, tree.y),
          distSq: d2,
          kind: 'tree',
          scale: tree.scale * 1.95,
          data: tree,
        });
      }
    }

    if (floor.worldProps) {
      for (const wp of floor.worldProps) {
        const dx = wp.x - camX;
        const dy = wp.y - camY;
        const d2 = dx * dx + dy * dy;
        const limitSq =
          wp.kind === 'tall_grass' || wp.kind === 'purple_flowers' || wp.kind === 'yellow_flowers'
            ? 240
            : maxBillboardDistSq;
        if (d2 > limitSq) continue;
        billboards.push({
          x: wp.x,
          y: wp.y,
          z: sampleFloorElevation(floor, wp.x, wp.y),
          distSq: d2,
          kind: 'worldProp',
          scale: wp.scale,
          data: wp,
        });
      }
    }

    if (floor.animals) {
      for (const animal of floor.animals) {
        const dx = animal.x - camX;
        const dy = animal.y - camY;
        const d2 = dx * dx + dy * dy;
        if (d2 > maxBillboardDistSq) continue;
        const baseScale =
          animal.kind === 'deer'
            ? 0.78
            : animal.kind === 'rabbit'
              ? 0.34
              : animal.kind === 'boar'
                ? 0.56
                : 0.62;
        billboards.push({
          x: animal.x,
          y: animal.y,
          z: sampleFloorElevation(floor, animal.x, animal.y),
          distSq: d2,
          kind: 'animal',
          scale: baseScale,
          data: animal,
        });
      }
    }

    if (floor.harvestNodes) {
      for (const node of floor.harvestNodes) {
        if (node.collected) continue;
        const dx = node.x - camX;
        const dy = node.y - camY;
        const d2 = dx * dx + dy * dy;
        if (d2 > maxBillboardDistSq) continue;
        billboards.push({
          x: node.x,
          y: node.y,
          z: sampleFloorElevation(floor, node.x, node.y),
          distSq: d2,
          kind: 'harvest',
          scale: node.kind === 'ore' ? 0.55 : 0.48,
          data: node,
        });
      }
    }

    if (floor.craftingStations) {
      for (const st of floor.craftingStations) {
        const dx = st.x - camX;
        const dy = st.y - camY;
        const d2 = dx * dx + dy * dy;
        if (d2 > maxBillboardDistSq) continue;
        billboards.push({
          x: st.x,
          y: st.y,
          z: sampleFloorElevation(floor, st.x, st.y),
          distSq: d2,
          kind: 'station',
          scale: 0.78,
          data: st,
        });
      }
    }

    for (const chest of floor.chests) {
      const dx = chest.x - camX;
      const dy = chest.y - camY;
      const d2 = dx * dx + dy * dy;
      if (d2 > maxBillboardDistSq) continue;
      billboards.push({
        x: chest.x,
        y: chest.y,
        z: sampleFloorElevation(floor, chest.x, chest.y),
        distSq: d2,
        kind: 'chest',
        scale: 0.45,
        data: chest,
      });
    }

    for (const shrine of floor.shrines) {
      const dx = shrine.x - camX;
      const dy = shrine.y - camY;
      const d2 = dx * dx + dy * dy;
      if (d2 > maxBillboardDistSq) continue;
      billboards.push({
        x: shrine.x,
        y: shrine.y,
        z: sampleFloorElevation(floor, shrine.x, shrine.y),
        distSq: d2,
        kind: 'shrine',
        scale: 1.85,
        data: shrine,
      });
    }

    for (const torch of floor.torches) {
      const dx = torch.x - camX;
      const dy = torch.y - camY;
      const d2 = dx * dx + dy * dy;
      if (d2 > maxBillboardDistSq) continue;
      billboards.push({
        x: torch.x,
        y: torch.y,
        z: sampleFloorElevation(floor, torch.x, torch.y),
        distSq: d2,
        kind: 'torch',
        scale: 0.45,
        data: torch,
      });
    }

    for (const proj of projectiles) {
      const dx = proj.x - camX;
      const dy = proj.y - camY;
      billboards.push({
        x: proj.x,
        y: proj.y,
        z: sampleFloorElevation(floor, proj.x, proj.y) + 0.45,
        distSq: dx * dx + dy * dy,
        kind: 'projectile',
        scale: 0.38,
        data: proj,
      });
    }

    for (const vfx of vfxList) {
      const dx = vfx.x - camX;
      const dy = vfx.y - camY;
      billboards.push({
        x: vfx.x,
        y: vfx.y,
        z: sampleFloorElevation(floor, vfx.x, vfx.y) + vfx.zOffset,
        distSq: dx * dx + dy * dy,
        kind: 'vfx',
        scale: vfx.scale,
        data: vfx,
      });
    }

    billboards.sort((a, b) => b.distSq - a.distSq);
    const invDet = 1.0 / (planeX * dirY - dirX * planeY);

    for (const item of billboards) {
      if (item.distSq < 0.04) continue;
      const spriteX = item.x - camX;
      const spriteY = item.y - camY;
      const transformX = invDet * (dirY * spriteX - dirX * spriteY);
      const transformY = invDet * (-planeY * spriteX + planeX * spriteY);
      if (transformY <= 0.16 || transformY > maxDrawDist) continue;

      const screenX = Math.floor((RENDER_W / 2) * (1 + transformX / transformY));
      const floorLine = Math.floor(horizon - ((item.z - camZ) * projScale) / transformY);
      const fullH = Math.abs(Math.floor(projScale / transformY));
      const spriteH = Math.floor(fullH * item.scale);

      if (item.kind === 'player') {
        this.drawThirdPersonPlayer(
          player,
          screenX,
          floorLine,
          projScale,
          transformY,
          item.scale,
          castGlow,
          (sx, checkY) => transformY - 0.12 >= pDepth[checkY * RENDER_W + sx]
        );
      } else if (item.kind === 'npc' || item.kind === 'enemy') {
        if (!atlas || !atlas.ready) continue;
        const entity = item.data as {
          archetype?: EnemyArchetype;
          spriteKind?: NpcSpriteKind;
          palette: PaletteVariant;
          anim: SpriteAnimName;
          animTime?: number;
          animTimer?: number;
          facingAngle?: number;
          patrolAngle?: number;
          hp: number;
          maxHp: number;
          name: string;
          state?: string;
          dead?: boolean;
          isBoss?: boolean;
        };

        const isDead = entity.hp <= 0 || entity.state === 'DEAD' || Boolean(entity.dead);
        if (isDead && transformY < 0.45) continue;

        const elapsed = entity.animTime ?? entity.animTimer ?? timeSec;
        const spriteKind: NpcSpriteKind = entity.spriteKind || 'warrior';

        let effectiveAnim: SpriteAnimName = isDead ? 'DIE' : entity.anim;
        let flipX = false;
        if (
          !isDead &&
          (effectiveAnim === 'WALK' ||
            effectiveAnim === 'RUN' ||
            effectiveAnim === 'WALK_FORWARD' ||
            effectiveAnim === 'WALK_BACK')
        ) {
          const toEntityX = item.x - camX;
          const toEntityY = item.y - camY;
          const dist = Math.max(0.01, Math.hypot(toEntityX, toEntityY));
          const viewX = toEntityX / dist;
          const viewY = toEntityY / dist;
          const moveAng = entity.facingAngle ?? entity.patrolAngle ?? 0;
          const moveX = Math.cos(moveAng);
          const moveY = Math.sin(moveAng);
          const forwardDot = moveX * viewX + moveY * viewY;
          const sideCross = viewX * moveY - viewY * moveX;

          if (forwardDot < -0.42) effectiveAnim = 'WALK_FORWARD';
          else if (forwardDot > 0.42) effectiveAnim = 'WALK_BACK';
          else {
            effectiveAnim = 'WALK';
            flipX = sideCross < 0;
          }
        }

        const customEnemy =
          item.kind === 'enemy'
            ? getEnemySpriteDrawSource(entity.archetype, effectiveAnim, elapsed, flipX)
            : null;
        const { canvas: sheet, frame, flipX: finalFlip } =
          customEnemy ??
          (effectiveAnim === 'WALK_BACK' && !isDead
            ? getNpcBackSpriteSource(spriteKind, entity.palette, effectiveAnim, elapsed)
            : getSpriteDrawSource(
                atlas,
                spriteKind,
                entity.palette,
                effectiveAnim,
                elapsed,
                flipX
              ));

        // Corpse scaling fix: prevent defeated enemies from becoming giant up close
        const scaleDist = isDead ? Math.max(1.15, transformY) : transformY;
        const effectiveScale = isDead ? 0.68 : item.scale;
        const unitPx = ((projScale / scaleDist) * effectiveScale) / REF_SPRITE_H;
        const drawH = Math.max(3, Math.floor(frame.h * unitPx));
        const drawW = Math.max(3, Math.floor(frame.w * unitPx));
        const liftPx = Math.floor(frame.baselineOffset * unitPx);
        const drawBottom = floorLine - liftPx;
        const drawTop = drawBottom - drawH;
        const drawLeft = Math.floor(screenX - drawW / 2);
        const drawRight = drawLeft + drawW;

        if (drawRight < 0 || drawLeft >= RENDER_W) continue;

        const checkY = Math.max(0, Math.min(RENDER_H - 1, Math.floor(drawTop + drawH * 0.55)));
        this.offCtx.save();
        this.offCtx.imageSmoothingEnabled = false;
        this.offCtx.globalAlpha = 1.0;

        const startCol = Math.max(0, drawLeft);
        const endCol = Math.min(RENDER_W - 1, drawRight);
        for (let sx = startCol; sx < endCol; sx++) {
          if (transformY >= pDepth[checkY * RENDER_W + sx]) continue;
          const rawU = (sx - drawLeft) / drawW;
          const u = finalFlip ? 1 - rawU : rawU;
          const srcX = frame.x + Math.min(frame.w - 1, Math.max(0, Math.floor(u * frame.w)));
          this.offCtx.drawImage(sheet, srcX, frame.y, 1, frame.h, sx, drawTop, 1, drawH);
        }
        this.offCtx.restore();

        if (
          !isDead &&
          transformY < 5.5 &&
          screenX >= 0 &&
          screenX < RENDER_W &&
          transformY < pDepth[checkY * RENDER_W + screenX]
        ) {
          const barW = Math.min(48, Math.max(22, drawW));
          const barX = Math.floor(screenX - barW / 2);
          const barY = Math.max(6, drawTop - 7);
          if (item.kind === 'enemy') {
            this.offCtx.fillStyle = 'rgba(14, 10, 8, 0.78)';
            this.offCtx.fillRect(barX - 1, barY - 1, barW + 2, 4);
            this.offCtx.fillStyle = entity.isBoss ? '#e8b968' : '#c43e33';
            this.offCtx.fillRect(
              barX,
              barY,
              Math.floor(barW * Math.max(0, entity.hp / entity.maxHp)),
              2
            );
          } else if (item.kind === 'npc') {
            this.offCtx.fillStyle = 'rgba(232, 185, 104, 0.85)';
            this.offCtx.fillRect(screenX - 1, barY, 3, 3);
          }
        }
      } else if (item.kind === 'tree') {
        const tree = item.data as TreeProp;
        const darkAtlas = getDarkFantasyAtlas();
        const img =
          tree.kind === 'pine' || tree.kind === 'tall_pine'
            ? (darkAtlas?.ready ? darkAtlas.props.pineTree : tree.kind === 'tall_pine' ? props.tallPine : props.pine)
            : tree.kind === 'snow_pine'
              ? (darkAtlas?.ready ? darkAtlas.props.snowPineTree : props.snowPine)
              : tree.kind === 'cypress'
                ? (darkAtlas?.ready ? darkAtlas.props.slenderTree : props.cypress)
                : tree.kind === 'autumn_oak'
                  ? (darkAtlas?.ready ? darkAtlas.props.oakTree : props.autumnOak)
                  : tree.kind === 'gnarled'
                    ? (darkAtlas?.ready ? darkAtlas.props.deadTree : props.gnarledTree)
                    : tree.kind === 'palm'
                      ? props.palm
                      : (darkAtlas?.ready ? darkAtlas.props.oakTree : props.oak);
        const drawH = Math.max(8, spriteH);
        const drawW = Math.max(6, Math.floor((img.width / img.height) * drawH));
        const drawLeft = Math.floor(screenX - drawW / 2);
        const drawTop = floorLine - drawH;
        const drawRight = drawLeft + drawW;
        if (drawRight < -10 || drawLeft >= RENDER_W + 10) continue;

        this.offCtx.save();
        this.offCtx.imageSmoothingEnabled = false;
        this.offCtx.globalAlpha = 1.0;

        // Solid stationary tree rendering (trees do not shake in the wind)
        const checkY = Math.max(0, Math.min(RENDER_H - 1, Math.floor(drawTop + drawH * 0.6)));
        const startCol = Math.max(0, drawLeft);
        const endCol = Math.min(RENDER_W - 1, drawRight);
        for (let sx = startCol; sx < endCol; sx++) {
          if (transformY >= pDepth[checkY * RENDER_W + sx]) continue;
          const u = (sx - drawLeft) / drawW;
          const srcX = Math.min(img.width - 1, Math.max(0, Math.floor(u * img.width)));
          this.offCtx.drawImage(img, srcX, 0, 1, img.height, sx, drawTop, 1, drawH);
        }
        this.offCtx.restore();
      } else if (item.kind === 'worldProp') {
        const wp = item.data as WorldProp;
        const darkAtlas = getDarkFantasyAtlas();
        let img = props.bush;
        if (wp.kind === 'tall_grass') {
          img = darkAtlas?.ready
            ? (wp.variant === 0 ? darkAtlas.props.tallGrass : darkAtlas.props.fern)
            : (wp.variant === 0 ? props.tallGrass0 : props.tallGrass1);
        } else if (wp.kind === 'rock') {
          img = darkAtlas?.ready ? darkAtlas.props.mossyBoulders : (wp.variant === 0 ? props.rock0 : props.rock1);
        } else if (wp.kind === 'stump') {
          img = darkAtlas?.ready ? darkAtlas.props.stump : props.stump;
        } else if (wp.kind === 'giant_mushroom') {
          img = darkAtlas?.ready ? darkAtlas.props.purpleMushroom : props.giantMushroom;
        } else if (wp.kind === 'purple_flowers') {
          img = darkAtlas?.ready ? darkAtlas.props.purpleFlowerBush : props.purpleFlowers;
        } else if (wp.kind === 'yellow_flowers') {
          img = darkAtlas?.ready ? darkAtlas.props.bush : props.yellowFlowers;
        } else if (wp.kind === 'fence') {
          img = darkAtlas?.ready ? darkAtlas.props.fence : props.fence;
        } else if (wp.kind === 'lamp_post') {
          img = darkAtlas?.ready ? darkAtlas.props.lanternPost : props.lampPost;
        } else if (wp.kind === 'spire_rock') {
          img = props.spireRock; // Mountain natural rock remains a natural rock crag!
        } else if (wp.kind === 'ruin_pillar') {
          img = darkAtlas?.ready ? darkAtlas.props.ruinPillar : props.spireRock;
        } else if (wp.kind === 'ruin_arch') {
          img = darkAtlas?.ready ? darkAtlas.props.ruinArch : props.spireRock;
        } else if (wp.kind === 'ruin_broken_arch') {
          img = darkAtlas?.ready ? darkAtlas.props.ruinBrokenArch : props.spireRock;
        } else if (wp.kind === 'tavern_table') {
          img = darkAtlas?.ready ? darkAtlas.props.crate : props.tavernTable;
        }

        const drawH = Math.max(4, spriteH);
        const drawW = Math.max(4, Math.floor((img.width / img.height) * drawH));
        const drawLeft = Math.floor(screenX - drawW / 2);
        const drawTop = floorLine - drawH;
        const drawRight = drawLeft + drawW;
        if (drawRight < -10 || drawLeft >= RENDER_W + 10) continue;

        this.offCtx.save();
        this.offCtx.imageSmoothingEnabled = false;
        this.offCtx.globalAlpha = 1.0;

        const isVegetation =
          wp.kind === 'tall_grass' ||
          wp.kind === 'purple_flowers' ||
          wp.kind === 'yellow_flowers' ||
          wp.kind === 'bush';

        if (isVegetation) {
          // Dynamic tip-flexing wind sway for grass, ferns, flowers, and bushes
          const vFreq = wp.kind === 'tall_grass' ? 4.2 : wp.kind === 'purple_flowers' ? 3.3 : 2.5;
          const vPhase = timeSec * vFreq + wp.x * 2.2 + wp.y * 1.7;
          const vMaxSway = (wp.kind === 'tall_grass' ? 3.6 : 2.2) * Math.min(1.4, Math.max(0.5, drawW / 16));
          const vSlices = 5;
          const vSliceH = Math.ceil(drawH / vSlices);

          for (let s = 0; s < vSlices; s++) {
            const normY = s / vSlices;
            const bend = Math.pow(1 - normY, 1.5);
            const swayPx = Math.round(Math.sin(vPhase) * vMaxSway * bend);
            const curTop = drawTop + s * vSliceH;
            const curH = Math.min(vSliceH, drawH - s * vSliceH);
            if (curH <= 0) break;

            const curLeft = drawLeft + swayPx;
            const curRight = curLeft + drawW;
            const startCol = Math.max(0, curLeft);
            const endCol = Math.min(RENDER_W - 1, curRight);
            const srcY = Math.floor((s / vSlices) * img.height);
            const srcH = Math.max(1, Math.floor((curH / drawH) * img.height));
            const checkY = Math.max(0, Math.min(RENDER_H - 1, curTop + Math.floor(curH * 0.5)));

            for (let sx = startCol; sx < endCol; sx++) {
              if (transformY >= pDepth[checkY * RENDER_W + sx]) continue;
              const u = (sx - curLeft) / drawW;
              const srcX = Math.min(img.width - 1, Math.max(0, Math.floor(u * img.width)));
              this.offCtx.drawImage(img, srcX, srcY, 1, srcH, sx, curTop, 1, curH);
            }
          }
        } else {
          // Solid props (stone boulders, pillars, fences, lamp posts, chests)
          const checkY = Math.max(0, Math.min(RENDER_H - 1, Math.floor(drawTop + drawH * 0.65)));
          const startCol = Math.max(0, drawLeft);
          const endCol = Math.min(RENDER_W - 1, drawRight);
          for (let sx = startCol; sx < endCol; sx++) {
            if (transformY >= pDepth[checkY * RENDER_W + sx]) continue;
            const u = (sx - drawLeft) / drawW;
            const srcX = Math.min(img.width - 1, Math.max(0, Math.floor(u * img.width)));
            this.offCtx.drawImage(img, srcX, 0, 1, img.height, sx, drawTop, 1, drawH);
          }
        }
        // Warm street lantern glow on lamp posts
        if (wp.kind === 'lamp_post' && screenX >= 0 && screenX < RENDER_W) {
          const lampCheckY = Math.max(0, Math.min(RENDER_H - 1, Math.floor(drawTop + drawH * 0.65)));
          if (transformY < pDepth[lampCheckY * RENDER_W + screenX]) {
            const glowAlpha = isNight || weather === 'snow' || weather === 'mist' ? 0.42 : 0.16;
            const glowR = Math.max(4, Math.floor(drawW * 1.15));
            const glowY = drawTop + Math.floor(drawH * 0.14);
            this.offCtx.fillStyle = `rgba(255, 198, 92, ${glowAlpha})`;
            this.offCtx.beginPath();
            this.offCtx.arc(screenX, glowY, glowR, 0, Math.PI * 2);
            this.offCtx.fill();
          }
        }
        this.offCtx.restore();
      } else if (item.kind === 'animal') {
        const animal = item.data as WorldAnimal;
        if (animal.dead && transformY < 0.45) continue;
        const spriteSet = getPixelAnimalSprites(animal.kind) || props.animals[animal.kind];
        const isAttacking =
          !animal.dead &&
          animal.aggressive &&
          (animal.attackCooldown > 0.35 || (Math.floor(animal.animTime * 4) % 3 === 1));
        const frameIdx = animal.isMoving ? Math.floor(animal.animTime * 6) % 2 : 0;
        const img = animal.dead
          ? spriteSet.dead
          : isAttacking && spriteSet.fAttack
            ? spriteSet.fAttack
            : frameIdx === 0
              ? spriteSet.f0
              : spriteSet.f1;
        const scaleDist = animal.dead ? Math.max(1.0, transformY) : transformY;
        const effScale = animal.dead ? item.scale * 0.65 : item.scale;
        const drawH = Math.max(4, Math.floor(Math.abs(projScale / scaleDist) * effScale));
        const drawW = Math.max(4, Math.floor((img.width / img.height) * drawH));
        const drawLeft = Math.floor(screenX - drawW / 2);
        const drawTop = floorLine - drawH;
        const drawRight = drawLeft + drawW;
        if (drawRight < 0 || drawLeft >= RENDER_W) continue;

        // Flip horizontal orientation relative to camera screen-right vector
        const screenRightDot = Math.cos(animal.angle) * (-dirY) + Math.sin(animal.angle) * dirX;
        const flipAnimal = screenRightDot < 0;

        const checkY = Math.max(0, Math.min(RENDER_H - 1, Math.floor(drawTop + drawH * 0.6)));
        this.offCtx.save();
        this.offCtx.imageSmoothingEnabled = false;
        this.offCtx.globalAlpha = 1.0;
        const startCol = Math.max(0, drawLeft);
        const endCol = Math.min(RENDER_W - 1, drawRight);
        for (let sx = startCol; sx < endCol; sx++) {
          if (transformY >= pDepth[checkY * RENDER_W + sx]) continue;
          const rawU = (sx - drawLeft) / drawW;
          const u = flipAnimal ? 1 - rawU : rawU;
          const srcX = Math.min(img.width - 1, Math.max(0, Math.floor(u * img.width)));
          this.offCtx.drawImage(img, srcX, 0, 1, img.height, sx, drawTop, 1, drawH);
        }
        this.offCtx.restore();

        if (
          !animal.dead &&
          (animal.hp < animal.maxHp || animal.aggressive) &&
          transformY < 5.2 &&
          screenX >= 0 &&
          screenX < RENDER_W &&
          transformY < pDepth[checkY * RENDER_W + screenX]
        ) {
          const barW = Math.min(36, Math.max(16, drawW));
          const barX = Math.floor(screenX - barW / 2);
          const barY = Math.max(6, drawTop - 6);
          this.offCtx.fillStyle = 'rgba(14, 10, 8, 0.72)';
          this.offCtx.fillRect(barX - 1, barY - 1, barW + 2, 4);
          this.offCtx.fillStyle = animal.aggressive ? '#d47938' : '#70b85a';
          this.offCtx.fillRect(
            barX,
            barY,
            Math.floor(barW * Math.max(0, animal.hp / animal.maxHp)),
            2
          );
        }
      } else if (item.kind === 'harvest' || item.kind === 'station') {
        let img = props.herb;
        if (item.kind === 'harvest') {
          const node = item.data as HarvestNode;
          if (node.kind === 'mushroom') img = props.mushroom;
          else if (node.kind === 'ore') img = props.ore;
          else if (node.kind === 'pearl') img = props.pearl;
          else if (node.reagentName === 'Flor de Luar') img = props.herbMoon;
          else if (node.reagentName === 'Lírio Dourado') img = props.herbLily;
          else img = props.herb;
        } else {
          const st = item.data as CraftingStation;
          img = st.kind === 'forge' ? props.forge : props.alchemy;
        }
        const drawH = Math.max(5, spriteH);
        const drawW = Math.max(5, Math.floor((img.width / img.height) * drawH));
        const drawLeft = Math.floor(screenX - drawW / 2);
        const drawTop = floorLine - drawH;
        const checkY = Math.max(0, Math.min(RENDER_H - 1, Math.floor(drawTop + drawH * 0.5)));
        if (
          screenX >= 0 &&
          screenX < RENDER_W &&
          transformY < pDepth[checkY * RENDER_W + screenX]
        ) {
          this.offCtx.save();
          this.offCtx.imageSmoothingEnabled = false;
          this.offCtx.drawImage(img, drawLeft, drawTop, drawW, drawH);
          this.offCtx.restore();
        }
      } else if (item.kind === 'chest') {
        const chest = item.data as { opened: boolean; locked: boolean };
        const darkAtlas = getDarkFantasyAtlas();
        const w = Math.max(8, Math.floor(spriteH * 1.05));
        const h = Math.max(8, spriteH);
        const left = Math.floor(screenX - w / 2);
        const top = floorLine - h;
        const checkY = Math.max(0, Math.min(RENDER_H - 1, Math.floor(top + h * 0.5)));
        if (
          screenX >= 0 &&
          screenX < RENDER_W &&
          transformY < pDepth[checkY * RENDER_W + screenX]
        ) {
          if (darkAtlas?.ready) {
            const img = chest.opened ? darkAtlas.props.chestOpen : darkAtlas.props.chest;
            this.offCtx.drawImage(img, left, top, w, h);
          } else {
            this.offCtx.fillStyle = chest.opened ? '#423020' : '#6e4926';
            this.offCtx.fillRect(left, top, w, h);
            this.offCtx.strokeStyle = chest.locked ? '#d4a359' : '#261a10';
            this.offCtx.lineWidth = 1;
            this.offCtx.strokeRect(left, top, w, h);
          }
        }
      } else if (item.kind === 'shrine') {
        const shrine = item.data as { corrupted: boolean; used: boolean };
        const darkAtlas = getDarkFantasyAtlas();
        const baseH = fullH * 1.85;
        if (darkAtlas?.ready) {
          const img = shrine.corrupted ? darkAtlas.props.smallObelisk : darkAtlas.props.obelisk;
          const h = Math.max(24, Math.floor(baseH));
          const w = Math.max(16, Math.floor((img.width / img.height) * h));
          const left = Math.floor(screenX - w / 2);
          const top = floorLine - h;
          const checkY = Math.max(0, Math.min(RENDER_H - 1, Math.floor(top + h * 0.65)));
          const startCol = Math.max(0, left);
          const endCol = Math.min(RENDER_W - 1, left + w);
          for (let sx = startCol; sx < endCol; sx++) {
            if (transformY >= pDepth[checkY * RENDER_W + sx]) continue;
            const u = (sx - left) / w;
            const srcX = Math.min(img.width - 1, Math.max(0, Math.floor(u * img.width)));
            this.offCtx.drawImage(img, srcX, 0, 1, img.height, sx, top, 1, h);
          }
        } else {
          const w = Math.max(16, Math.floor(baseH * 0.65));
          const h = Math.max(24, Math.floor(baseH));
          const left = Math.floor(screenX - w / 2);
          const top = floorLine - h;
          const checkY = Math.max(0, Math.min(RENDER_H - 1, Math.floor(top + h * 0.5)));
          if (
            screenX >= 0 &&
            screenX < RENDER_W &&
            transformY < pDepth[checkY * RENDER_W + screenX]
          ) {
            this.offCtx.fillStyle = '#5c5852';
            this.offCtx.fillRect(left, top, w, h);
            this.offCtx.fillStyle = shrine.corrupted
              ? '#a83636'
              : shrine.used
                ? '#6e6a64'
                : '#5ca3d6';
            this.offCtx.fillRect(
              left + Math.floor(w * 0.22),
              top + Math.floor(h * 0.18),
              Math.max(2, Math.floor(w * 0.56)),
              Math.max(2, Math.floor(h * 0.28))
            );
          }
        }
      } else if (item.kind === 'torch') {
        const torch = item.data as { phase: number };
        const flameY = Math.floor(floorLine - fullH * 0.58);
        const checkY = Math.max(0, Math.min(RENDER_H - 1, flameY));
        if (
          screenX >= 0 &&
          screenX < RENDER_W &&
          transformY < pDepth[checkY * RENDER_W + screenX]
        ) {
          const r = Math.max(2, Math.floor(spriteH * 0.16));
          const pulse = 0.8 + Math.sin(timeSec * 11 + torch.phase) * 0.25;
          this.offCtx.fillStyle = '#3d2c1e';
          this.offCtx.fillRect(screenX - 1, flameY, 2, Math.max(3, Math.floor(fullH * 0.58)));
          this.offCtx.fillStyle = `rgba(255, 168, 56, ${0.8 * pulse})`;
          this.offCtx.beginPath();
          this.offCtx.arc(screenX, flameY, r * 1.4, 0, Math.PI * 2);
          this.offCtx.fill();
          this.offCtx.fillStyle = '#fff0b3';
          this.offCtx.beginPath();
          this.offCtx.arc(screenX, flameY, Math.max(1, r * 0.6), 0, Math.PI * 2);
          this.offCtx.fill();
        }
      } else if (item.kind === 'projectile') {
        const proj = item.data as Projectile;
        const py = Math.floor(floorLine - fullH * 0.45);
        this.drawBillboardProjectile(
          proj,
          screenX,
          py,
          spriteH,
          transformY,
          timeSec,
          (sx, cy) => transformY >= pDepth[cy * RENDER_W + sx]
        );
      } else if (item.kind === 'vfx') {
        const vfx = item.data as WorldVfx;
        const vy = Math.floor(floorLine - fullH * 0.42);
        this.drawWorldVfx(
          vfx,
          screenX,
          vy,
          fullH,
          (sx, cy) => transformY >= pDepth[cy * RENDER_W + sx]
        );
      }
    }

    // 4. Weather particles (rain, storm, snow, mist) or Underwater bubbles
    this.renderWeatherOrUnderwater(this.offCtx, player, weather, timeSec, horizon);

    // 5. First-Person Weapon / Shield / Spell Foreground (hidden in Third-Person)
    if (!isThirdPerson) {
      this.renderFirstPersonHands(this.offCtx, player, weaponSwing, castGlow, timeSec);
    }

    if (player.hurtFlash > 0) {
      this.offCtx.fillStyle = `rgba(170, 32, 24, ${Math.min(0.45, player.hurtFlash * 0.5)})`;
      this.offCtx.fillRect(0, 0, RENDER_W, RENDER_H);
    }

    targetCtx.imageSmoothingEnabled = false;
    targetCtx.clearRect(0, 0, targetW, targetH);
    targetCtx.drawImage(this.offCanvas, 0, 0, RENDER_W, RENDER_H, 0, 0, targetW, targetH);
  }

  private renderWeatherOrUnderwater(
    ctx: CanvasRenderingContext2D,
    player: PlayerState,
    weather: WeatherKind,
    timeSec: number,
    horizon: number
  ) {
    if (player.diving) {
      // Underwater blue-teal filter + caustic light rays + rising bubbles
      ctx.fillStyle = 'rgba(14, 72, 98, 0.28)';
      ctx.fillRect(0, 0, RENDER_W, RENDER_H);
      ctx.save();
      for (let i = 0; i < 28; i++) {
        const bx = ((hash2d(i, 5, 303) * RENDER_W + Math.sin(timeSec * 2 + i) * 6) % RENDER_W + RENDER_W) % RENDER_W;
        const by =
          ((RENDER_H - ((timeSec * (28 + (i % 5) * 8) + i * 31) % RENDER_H)) % RENDER_H +
            RENDER_H) %
          RENDER_H;
        const r = i % 3 === 0 ? 2 : 1.2;
        ctx.fillStyle = 'rgba(205, 245, 255, 0.6)';
        ctx.beginPath();
        ctx.arc(bx, by, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    if (weather === 'mist') {
      const fogGrad = ctx.createLinearGradient(0, Math.max(0, horizon - 40), 0, RENDER_H);
      fogGrad.addColorStop(0, 'rgba(176, 184, 194, 0.05)');
      fogGrad.addColorStop(0.5, 'rgba(176, 184, 194, 0.24)');
      fogGrad.addColorStop(1, 'rgba(176, 184, 194, 0.08)');
      ctx.fillStyle = fogGrad;
      ctx.fillRect(0, 0, RENDER_W, RENDER_H);
      return;
    }

    if (weather === 'rain' || weather === 'storm') {
      ctx.save();
      ctx.strokeStyle =
        weather === 'storm' ? 'rgba(195, 215, 238, 0.46)' : 'rgba(175, 200, 228, 0.36)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const drop of this.weatherDrops) {
        const mult = weather === 'storm' ? 1.45 : 1.0;
        const px = ((drop.x + timeSec * drop.drift * mult) % RENDER_W + RENDER_W) % RENDER_W;
        const py = (drop.y + timeSec * drop.speed * mult) % RENDER_H;
        ctx.moveTo(px, py);
        ctx.lineTo(px + (weather === 'storm' ? -3 : -1), py + drop.len);
      }
      ctx.stroke();
      ctx.restore();
    } else if (weather === 'snow') {
      ctx.save();
      ctx.fillStyle = 'rgba(235, 242, 250, 0.84)';
      for (let i = 0; i < this.weatherDrops.length; i++) {
        const drop = this.weatherDrops[i];
        const px =
          ((drop.x + Math.sin(timeSec * 1.4 + i) * 14 + timeSec * 10) % RENDER_W + RENDER_W) %
          RENDER_W;
        const py = (drop.y + timeSec * (drop.speed * 0.22)) % RENDER_H;
        const sz = i % 4 === 0 ? 2 : 1;
        ctx.fillRect(px, py, sz, sz);
      }
      ctx.restore();
    }
  }

  private renderDungeon(
    targetCtx: CanvasRenderingContext2D,
    targetW: number,
    targetH: number,
    floor: DungeonFloor,
    player: PlayerState,
    atlas: SpriteAtlas | null,
    projectiles: Projectile[],
    timeSec: number,
    weaponSwing: { active: boolean; heavy: boolean; progress: number },
    castGlow: number,
    vfxList: WorldVfx[]
  ) {
    const tex = getTextures();
    const buf = this.buf32;

    const dirX = Math.cos(player.angle);
    const dirY = Math.sin(player.angle);
    const fov = 0.66;
    const planeX = -dirY * fov;
    const planeY = dirX * fov;

    const { camX, camY, camDist } = this.computeCameraPose(floor, player, dirX, dirY, false);
    const isThirdPerson = player.cameraMode === 'third' && camDist > 0.35;

    const sneakOffset = player.sneaking ? -26 : 0;
    const bobOffset = isThirdPerson ? Math.sin(player.bobPhase) * 1.5 : Math.sin(player.bobPhase) * 4.5;
    const horizon = Math.floor(
      RENDER_H / 2 + player.pitch + sneakOffset + bobOffset + player.jumpZ * 32
    );

    const torchFlicker =
      0.92 +
      Math.sin(timeSec * 8.3) * 0.04 +
      Math.sin(timeSec * 14.7) * 0.03;
    const fuelMult = 0.45 + (player.torchFuel / 100) * 0.65;
    const lightRange = (isThirdPerson ? 8.6 : 7.2) * torchFlicker * fuelMult;

    const atmo = THEME_ATMOSPHERE[floor.theme] || THEME_ATMOSPHERE.catacomb;
    const depthMistBoost = Math.min(0.22, (floor.depth - 1) * 0.05);

    // 1. Floor & Ceiling casting
    for (let y = 0; y < RENDER_H; y++) {
      const isFloor = y >= horizon;
      const rowOffset = y * RENDER_W;

      const p = isFloor ? y - horizon : horizon - y;
      const rowDist = p === 0 ? 99 : (0.5 * RENDER_H) / p;

      const atten = Math.max(0.06, Math.min(1, 1 - rowDist / lightRange));
      const baseFogAmt = Math.min(
        0.95,
        Math.pow(Math.min(1, rowDist / lightRange), 1.35) * atmo.fogDensity +
          depthMistBoost * 0.4
      );
      const rayDirX0 = dirX - planeX;
      const rayDirY0 = dirY - planeY;
      const rayDirX1 = dirX + planeX;
      const rayDirY1 = dirY + planeY;

      const floorStepX = (rowDist * (rayDirX1 - rayDirX0)) / RENDER_W;
      const floorStepY = (rowDist * (rayDirY1 - rayDirY0)) / RENDER_W;

      let floorX = camX + rowDist * rayDirX0;
      let floorY = camY + rowDist * rayDirY0;

      const srcTex = isFloor ? tex.floor : tex.ceiling;

      for (let x = 0; x < RENDER_W; x++) {
        const tx = ((floorX * TEX_SIZE) | 0) & (TEX_SIZE - 1);
        const ty = ((floorY * TEX_SIZE) | 0) & (TEX_SIZE - 1);

        let fogAmt = baseFogAmt;
        if (isFloor && rowDist > 1.4) {
          const wisp =
            Math.sin(floorX * 1.15 + timeSec * 0.42) *
            Math.cos(floorY * 1.15 - timeSec * 0.34);
          if (wisp > 0) {
            fogAmt = Math.min(0.96, fogAmt + wisp * 0.18);
          }
        }

        floorX += floorStepX;
        floorY += floorStepY;

        const c = srcTex[ty * TEX_SIZE + tx];
        const litR = (c & 255) * atten;
        const litG = ((c >> 8) & 255) * atten;
        const litB = ((c >> 16) & 255) * atten;
        const invFog = 1 - fogAmt;
        const r = (litR * invFog + atmo.fogR * fogAmt) | 0;
        const g = (litG * invFog + atmo.fogG * fogAmt) | 0;
        const b = (litB * invFog + atmo.fogB * fogAmt) | 0;
        buf[rowOffset + x] = (255 << 24) | (b << 16) | (g << 8) | r;
      }
    }

    // 2. Wall DDA Raycasting
    for (let x = 0; x < RENDER_W; x++) {
      const cameraX = (2 * x) / RENDER_W - 1;
      const rayDirX = dirX + planeX * cameraX;
      const rayDirY = dirY + planeY * cameraX;

      let mapX = Math.floor(camX);
      let mapY = Math.floor(camY);

      const deltaDistX = rayDirX === 0 ? 1e30 : Math.abs(1 / rayDirX);
      const deltaDistY = rayDirY === 0 ? 1e30 : Math.abs(1 / rayDirY);

      let stepX = 0;
      let stepY = 0;
      let sideDistX = 0;
      let sideDistY = 0;

      if (rayDirX < 0) {
        stepX = -1;
        sideDistX = (camX - mapX) * deltaDistX;
      } else {
        stepX = 1;
        sideDistX = (mapX + 1.0 - camX) * deltaDistX;
      }

      if (rayDirY < 0) {
        stepY = -1;
        sideDistY = (camY - mapY) * deltaDistY;
      } else {
        stepY = 1;
        sideDistY = (mapY + 1.0 - camY) * deltaDistY;
      }

      let hit = false;
      let side = 0;
      let hitTile: TileKind = 1;
      let steps = 0;

      while (!hit && steps < 48) {
        steps++;
        if (sideDistX < sideDistY) {
          sideDistX += deltaDistX;
          mapX += stepX;
          side = 0;
        } else {
          sideDistY += deltaDistY;
          mapY += stepY;
          side = 1;
        }
        if (mapX < 0 || mapY < 0 || mapX >= floor.width || mapY >= floor.height) {
          hit = true;
          hitTile = 1;
          break;
        }
        const t = getFloorTile(floor, mapX, mapY);
        if (t !== 0) {
          const openProg = floor.openDoors[`${mapX},${mapY}`] ?? 0;
          if (t === 7 || t === 8) {
            if (steps > 0) {
              hit = true;
              hitTile = t;
            }
          } else if (isBlockingTile(t, openProg)) {
            hit = true;
            hitTile = t;
          }
        }
      }

      const perpWallDist =
        side === 0
          ? Math.max(0.1, sideDistX - deltaDistX)
          : Math.max(0.1, sideDistY - deltaDistY);

      this.zBuffer[x] = perpWallDist;

      const lineHeight = Math.floor(RENDER_H / perpWallDist);
      const rawStart = Math.floor(-lineHeight / 2 + horizon);
      const rawEnd = Math.floor(lineHeight / 2 + horizon);
      const drawStart = Math.max(0, rawStart);
      const drawEnd = Math.min(RENDER_H - 1, rawEnd);

      let wallX =
        side === 0
          ? camY + perpWallDist * rayDirY
          : camX + perpWallDist * rayDirX;
      wallX -= Math.floor(wallX);

      if (hitTile === 4 || hitTile === 5) {
        const openProg = floor.openDoors[`${mapX},${mapY}`] ?? 0;
        wallX = (wallX + openProg) % 1;
      }

      let texX = Math.floor(wallX * TEX_SIZE);
      if (side === 0 && rayDirX > 0) texX = TEX_SIZE - texX - 1;
      if (side === 1 && rayDirY < 0) texX = TEX_SIZE - texX - 1;
      texX = Math.max(0, Math.min(TEX_SIZE - 1, texX));

      const wallTex = tex.walls[hitTile] || tex.walls[1];
      let atten = Math.max(0.06, Math.min(1, 1 - perpWallDist / lightRange));
      if (side === 1) atten *= 0.84;
      const wallFogAmt = Math.min(
        0.95,
        Math.pow(Math.min(1, perpWallDist / lightRange), 1.35) * atmo.fogDensity +
          depthMistBoost * 0.35
      );
      const invWallFog = 1 - wallFogAmt;

      const step = TEX_SIZE / Math.max(1, lineHeight);
      let texPos = (drawStart - horizon + lineHeight / 2) * step;

      for (let y = drawStart; y <= drawEnd; y++) {
        const texY = (texPos | 0) & (TEX_SIZE - 1);
        texPos += step;
        const c = wallTex[texY * TEX_SIZE + texX];
        const litR = (c & 255) * atten;
        const litG = ((c >> 8) & 255) * atten;
        const litB = ((c >> 16) & 255) * atten;
        const r = (litR * invWallFog + atmo.fogR * wallFogAmt) | 0;
        const g = (litG * invWallFog + atmo.fogG * wallFogAmt) | 0;
        const b = (litB * invWallFog + atmo.fogB * wallFogAmt) | 0;
        buf[y * RENDER_W + x] = (255 << 24) | (b << 16) | (g << 8) | r;
      }
    }

    this.offCtx.putImageData(this.imgData, 0, 0);

    // 3. Collect and sort Billboards
    const billboards: BillboardItem[] = [];

    if (isThirdPerson) {
      billboards.push({
        x: player.x,
        y: player.y,
        z: 0,
        distSq: (player.x - camX) ** 2 + (player.y - camY) ** 2,
        kind: 'player',
        scale: 1.04,
        data: player,
      });
    }

    for (const npc of floor.npcs) {
      if (npc.dead && npc.animTimer > 2.5) continue;
      const dx = npc.x - camX;
      const dy = npc.y - camY;
      billboards.push({
        x: npc.x,
        y: npc.y,
        z: 0,
        distSq: dx * dx + dy * dy,
        kind: 'npc',
        scale: 0.92,
        data: npc,
      });
    }

    for (const enemy of floor.enemies) {
      const dx = enemy.x - camX;
      const dy = enemy.y - camY;
      billboards.push({
        x: enemy.x,
        y: enemy.y,
        z: 0,
        distSq: dx * dx + dy * dy,
        kind: 'enemy',
        scale: enemy.isBoss ? 1.45 : 1.25,
        data: enemy,
      });
    }

    for (const chest of floor.chests) {
      const dx = chest.x - camX;
      const dy = chest.y - camY;
      billboards.push({
        x: chest.x,
        y: chest.y,
        z: 0,
        distSq: dx * dx + dy * dy,
        kind: 'chest',
        scale: 0.45,
        data: chest,
      });
    }

    for (const shrine of floor.shrines) {
      const dx = shrine.x - camX;
      const dy = shrine.y - camY;
      billboards.push({
        x: shrine.x,
        y: shrine.y,
        z: 0,
        distSq: dx * dx + dy * dy,
        kind: 'shrine',
        scale: 1.85,
        data: shrine,
      });
    }

    for (const torch of floor.torches) {
      const dx = torch.x - camX;
      const dy = torch.y - camY;
      billboards.push({
        x: torch.x,
        y: torch.y,
        z: 0,
        distSq: dx * dx + dy * dy,
        kind: 'torch',
        scale: 0.45,
        data: torch,
      });
    }

    for (const proj of projectiles) {
      const dx = proj.x - camX;
      const dy = proj.y - camY;
      billboards.push({
        x: proj.x,
        y: proj.y,
        z: 0,
        distSq: dx * dx + dy * dy,
        kind: 'projectile',
        scale: 0.38,
        data: proj,
      });
    }

    for (const vfx of vfxList) {
      const dx = vfx.x - camX;
      const dy = vfx.y - camY;
      billboards.push({
        x: vfx.x,
        y: vfx.y,
        z: vfx.zOffset,
        distSq: dx * dx + dy * dy,
        kind: 'vfx',
        scale: vfx.scale,
        data: vfx,
      });
    }

    billboards.sort((a, b) => b.distSq - a.distSq);
    const invDet = 1.0 / (planeX * dirY - dirX * planeY);

    for (const item of billboards) {
      if (item.distSq < 0.04) continue;
      const spriteX = item.x - camX;
      const spriteY = item.y - camY;

      const transformX = invDet * (dirY * spriteX - dirX * spriteY);
      const transformY = invDet * (-planeY * spriteX + planeX * spriteY);
      if (transformY <= 0.12 || transformY > lightRange + 1.5) continue;

      const screenX = Math.floor((RENDER_W / 2) * (1 + transformX / transformY));
      const fullH = Math.abs(Math.floor(RENDER_H / transformY));
      const spriteH = Math.floor(fullH * item.scale);
      const floorLine = Math.floor(horizon + fullH * 0.5);

      if (item.kind === 'player') {
        this.drawThirdPersonPlayer(
          player,
          screenX,
          floorLine,
          RENDER_H,
          transformY,
          item.scale,
          castGlow,
          (sx) => transformY - 0.12 >= this.zBuffer[sx]
        );
      } else if (item.kind === 'npc' || item.kind === 'enemy') {
        if (!atlas || !atlas.ready) continue;
        const entity = item.data as {
          archetype?: EnemyArchetype;
          spriteKind?: NpcSpriteKind;
          palette: PaletteVariant;
          anim: SpriteAnimName;
          animTime?: number;
          animTimer?: number;
          facingAngle?: number;
          patrolAngle?: number;
          hp: number;
          maxHp: number;
          name: string;
          state?: string;
          dead?: boolean;
          isBoss?: boolean;
        };

        const isDead = entity.hp <= 0 || entity.state === 'DEAD' || Boolean(entity.dead);
        if (isDead && transformY < 0.45) continue;

        const elapsed = entity.animTime ?? entity.animTimer ?? timeSec;
        const spriteKind: NpcSpriteKind = entity.spriteKind || 'warrior';

        let effectiveAnim: SpriteAnimName = isDead ? 'DIE' : entity.anim;
        let flipX = false;
        if (
          !isDead &&
          (effectiveAnim === 'WALK' ||
            effectiveAnim === 'RUN' ||
            effectiveAnim === 'WALK_FORWARD' ||
            effectiveAnim === 'WALK_BACK')
        ) {
          const toEntityX = item.x - camX;
          const toEntityY = item.y - camY;
          const dist = Math.max(0.01, Math.hypot(toEntityX, toEntityY));
          const viewX = toEntityX / dist;
          const viewY = toEntityY / dist;
          const moveAng = entity.facingAngle ?? entity.patrolAngle ?? 0;
          const moveX = Math.cos(moveAng);
          const moveY = Math.sin(moveAng);
          const forwardDot = moveX * viewX + moveY * viewY;
          const sideCross = viewX * moveY - viewY * moveX;

          if (forwardDot < -0.42) effectiveAnim = 'WALK_FORWARD';
          else if (forwardDot > 0.42) effectiveAnim = 'WALK_BACK';
          else {
            effectiveAnim = 'WALK';
            flipX = sideCross < 0;
          }
        }

        const customEnemy =
          item.kind === 'enemy'
            ? getEnemySpriteDrawSource(entity.archetype, effectiveAnim, elapsed, flipX)
            : null;
        const { canvas: sheet, frame, flipX: finalFlip } =
          customEnemy ??
          (effectiveAnim === 'WALK_BACK' && !isDead
            ? getNpcBackSpriteSource(spriteKind, entity.palette, effectiveAnim, elapsed)
            : getSpriteDrawSource(
                atlas,
                spriteKind,
                entity.palette,
                effectiveAnim,
                elapsed,
                flipX
              ));

        // Fix defeated enemy giant scaling: clamp minimum distance & cap corpse scale
        const scaleDist = isDead ? Math.max(1.15, transformY) : transformY;
        const effectiveScale = isDead ? 0.68 : item.scale;
        const unitPx = ((RENDER_H / scaleDist) * effectiveScale) / REF_SPRITE_H;
        const drawH = Math.max(3, Math.floor(frame.h * unitPx));
        const drawW = Math.max(3, Math.floor(frame.w * unitPx));
        const liftPx = Math.floor(frame.baselineOffset * unitPx);
        const drawBottom = floorLine - liftPx;
        const drawTop = drawBottom - drawH;
        const drawLeft = Math.floor(screenX - drawW / 2);
        const drawRight = drawLeft + drawW;

        if (drawRight < 0 || drawLeft >= RENDER_W) continue;

        this.offCtx.save();
        this.offCtx.imageSmoothingEnabled = false;
        this.offCtx.globalAlpha = 1.0;

        const startCol = Math.max(0, drawLeft);
        const endCol = Math.min(RENDER_W - 1, drawRight);
        for (let sx = startCol; sx < endCol; sx++) {
          if (transformY >= this.zBuffer[sx]) continue;
          const rawU = (sx - drawLeft) / drawW;
          const u = finalFlip ? 1 - rawU : rawU;
          const srcX = frame.x + Math.min(frame.w - 1, Math.max(0, Math.floor(u * frame.w)));
          this.offCtx.drawImage(sheet, srcX, frame.y, 1, frame.h, sx, drawTop, 1, drawH);
        }
        this.offCtx.restore();

        if (
          !isDead &&
          transformY < 4.5 &&
          screenX >= 0 &&
          screenX < RENDER_W &&
          transformY < this.zBuffer[screenX]
        ) {
          const barW = Math.min(48, Math.max(22, drawW));
          const barX = Math.floor(screenX - barW / 2);
          const barY = Math.max(6, drawTop - 7);
          if (item.kind === 'enemy') {
            this.offCtx.fillStyle = 'rgba(14, 10, 8, 0.78)';
            this.offCtx.fillRect(barX - 1, barY - 1, barW + 2, 4);
            this.offCtx.fillStyle = entity.isBoss ? '#e8b968' : '#c43e33';
            this.offCtx.fillRect(
              barX,
              barY,
              Math.floor(barW * Math.max(0, entity.hp / entity.maxHp)),
              2
            );
          } else if (item.kind === 'npc') {
            this.offCtx.fillStyle = 'rgba(232, 185, 104, 0.85)';
            this.offCtx.fillRect(screenX - 1, barY, 3, 3);
          }
        }
      } else if (item.kind === 'chest') {
        const chest = item.data as { opened: boolean; locked: boolean };
        const darkAtlas = getDarkFantasyAtlas();
        const w = Math.max(8, Math.floor(spriteH * 1.05));
        const h = Math.max(8, spriteH);
        const left = Math.floor(screenX - w / 2);
        const top = floorLine - h;
        if (
          screenX >= 0 &&
          screenX < RENDER_W &&
          transformY < this.zBuffer[screenX]
        ) {
          if (darkAtlas?.ready) {
            const img = chest.opened ? darkAtlas.props.chestOpen : darkAtlas.props.chest;
            this.offCtx.drawImage(img, left, top, w, h);
          } else {
            this.offCtx.fillStyle = chest.opened ? '#423020' : '#6e4926';
            this.offCtx.fillRect(left, top, w, h);
            this.offCtx.strokeStyle = chest.locked ? '#d4a359' : '#261a10';
            this.offCtx.lineWidth = 1;
            this.offCtx.strokeRect(left, top, w, h);
          }
        }
      } else if (item.kind === 'shrine') {
        const shrine = item.data as { corrupted: boolean; used: boolean };
        const darkAtlas = getDarkFantasyAtlas();
        const baseH = fullH * 1.85;
        if (darkAtlas?.ready) {
          const img = shrine.corrupted ? darkAtlas.props.smallObelisk : darkAtlas.props.obelisk;
          const h = Math.max(24, Math.floor(baseH));
          const w = Math.max(16, Math.floor((img.width / img.height) * h));
          const left = Math.floor(screenX - w / 2);
          const top = floorLine - h;
          const startCol = Math.max(0, left);
          const endCol = Math.min(RENDER_W - 1, left + w);
          for (let sx = startCol; sx < endCol; sx++) {
            if (transformY >= this.zBuffer[sx]) continue;
            const u = (sx - left) / w;
            const srcX = Math.min(img.width - 1, Math.max(0, Math.floor(u * img.width)));
            this.offCtx.drawImage(img, srcX, 0, 1, img.height, sx, top, 1, h);
          }
        } else {
          const w = Math.max(16, Math.floor(baseH * 0.65));
          const h = Math.max(24, Math.floor(baseH));
          const left = Math.floor(screenX - w / 2);
          const top = floorLine - h;
          if (
            screenX >= 0 &&
            screenX < RENDER_W &&
            transformY < this.zBuffer[screenX]
          ) {
            this.offCtx.fillStyle = '#5c5852';
            this.offCtx.fillRect(left, top, w, h);
            this.offCtx.fillStyle = shrine.corrupted
              ? '#a83636'
              : shrine.used
                ? '#6e6a64'
                : '#5ca3d6';
            this.offCtx.fillRect(
              left + Math.floor(w * 0.22),
              top + Math.floor(h * 0.18),
              Math.max(2, Math.floor(w * 0.56)),
              Math.max(2, Math.floor(h * 0.28))
            );
          }
        }
      } else if (item.kind === 'torch') {
        const torch = item.data as { phase: number };
        if (
          screenX >= 0 &&
          screenX < RENDER_W &&
          transformY < this.zBuffer[screenX]
        ) {
          const r = Math.max(2, Math.floor(spriteH * 0.16));
          const flameY = Math.floor(horizon - fullH * 0.08);
          const pulse = 0.8 + Math.sin(timeSec * 11 + torch.phase) * 0.25;
          this.offCtx.fillStyle = `rgba(255, 168, 56, ${0.78 * pulse})`;
          this.offCtx.beginPath();
          this.offCtx.arc(screenX, flameY, r * 1.4, 0, Math.PI * 2);
          this.offCtx.fill();
          this.offCtx.fillStyle = '#fff0b3';
          this.offCtx.beginPath();
          this.offCtx.arc(screenX, flameY, Math.max(1, r * 0.6), 0, Math.PI * 2);
          this.offCtx.fill();
        }
      } else if (item.kind === 'projectile') {
        const proj = item.data as Projectile;
        this.drawBillboardProjectile(
          proj,
          screenX,
          horizon,
          spriteH,
          transformY,
          timeSec,
          (sx) => transformY >= this.zBuffer[sx]
        );
      } else if (item.kind === 'vfx') {
        const vfx = item.data as WorldVfx;
        this.drawWorldVfx(
          vfx,
          screenX,
          horizon,
          fullH,
          (sx) => transformY >= this.zBuffer[sx]
        );
      }
    }

    this.renderDungeonDustAndMist(
      this.offCtx,
      camX,
      camY,
      dirX,
      dirY,
      planeX,
      planeY,
      invDet,
      horizon,
      lightRange,
      timeSec,
      atmo,
      depthMistBoost
    );

    if (!isThirdPerson) {
      this.renderFirstPersonHands(
        this.offCtx,
        player,
        weaponSwing,
        castGlow,
        timeSec
      );
    }

    if (player.hurtFlash > 0) {
      this.offCtx.fillStyle = `rgba(170, 32, 24, ${Math.min(0.45, player.hurtFlash * 0.5)})`;
      this.offCtx.fillRect(0, 0, RENDER_W, RENDER_H);
    }

    targetCtx.imageSmoothingEnabled = false;
    targetCtx.clearRect(0, 0, targetW, targetH);
    targetCtx.drawImage(this.offCanvas, 0, 0, RENDER_W, RENDER_H, 0, 0, targetW, targetH);
  }

  private renderDungeonDustAndMist(
    ctx: CanvasRenderingContext2D,
    camX: number,
    camY: number,
    dirX: number,
    dirY: number,
    planeX: number,
    planeY: number,
    invDet: number,
    horizon: number,
    lightRange: number,
    timeSec: number,
    atmo: ThemeAtmosphere,
    depthMistBoost: number
  ) {
    const mistAlpha = Math.min(0.32, 0.14 + depthMistBoost * 0.45);
    const sway = Math.sin(timeSec * 0.55) * 8;
    const fogGrad = ctx.createLinearGradient(0, horizon - 26 + sway, 0, RENDER_H);
    fogGrad.addColorStop(0, `rgba(${atmo.mistCss}, 0)`);
    fogGrad.addColorStop(0.32, `rgba(${atmo.mistCss}, ${(mistAlpha * 0.85).toFixed(3)})`);
    fogGrad.addColorStop(0.65, `rgba(${atmo.mistCss}, ${(mistAlpha * 0.4).toFixed(3)})`);
    fogGrad.addColorStop(1, `rgba(${atmo.mistCss}, 0)`);
    ctx.fillStyle = fogGrad;
    ctx.fillRect(0, Math.max(0, horizon - 26), RENDER_W, RENDER_H - Math.max(0, horizon - 26));

    ctx.save();
    for (const mote of this.dustMotes) {
      const wx = mote.x + Math.sin(timeSec * mote.speed + mote.phase) * 0.45;
      const wy = mote.y + Math.cos(timeSec * mote.speed * 0.8 + mote.phase) * 0.45;
      const relX = ((((wx - camX + 4) % 8) + 8) % 8) - 4;
      const relY = ((((wy - camY + 4) % 8) + 8) % 8) - 4;

      const transformX = invDet * (dirY * relX - dirX * relY);
      const transformY = invDet * (-planeY * relX + planeX * relY);
      if (transformY <= 0.25 || transformY > lightRange * 0.9) continue;

      const screenX = Math.floor((RENDER_W / 2) * (1 + transformX / transformY));
      if (screenX < 0 || screenX >= RENDER_W) continue;
      if (transformY >= this.zBuffer[screenX]) continue;

      const bobZ = mote.z + Math.sin(timeSec * (mote.speed * 1.4) + mote.phase) * 0.12;
      const screenY = Math.floor(horizon - (bobZ * RENDER_H) / transformY);
      if (screenY < 4 || screenY >= RENDER_H - 4) continue;

      const distFade = Math.max(0.12, Math.min(0.82, 1 - transformY / (lightRange * 0.9)));
      const shimmer = 0.6 + 0.4 * Math.sin(timeSec * 3.2 + mote.phase);
      ctx.globalAlpha = distFade * shimmer;
      ctx.fillStyle = mote.warm && transformY < 3.4 ? atmo.emberColor : atmo.moteColor;

      const sz = transformY < 2.2 ? mote.size : 1;
      ctx.fillRect(screenX, screenY, sz, sz);
    }
    ctx.restore();
  }

  private renderFirstPersonHands(
    ctx: CanvasRenderingContext2D,
    player: PlayerState,
    swing: { active: boolean; heavy: boolean; progress: number },
    castGlow: number,
    timeSec: number
  ) {
    const idleSwayX = Math.cos(player.bobPhase * 0.5) * 4;
    const idleSwayY = Math.abs(Math.sin(player.bobPhase * 0.5)) * 5;

    if (player.blocking) {
      ctx.save();
      ctx.translate(82 + idleSwayX * 0.4, RENDER_H - 96 + idleSwayY * 0.4);
      ctx.fillStyle = '#5a432b';
      ctx.strokeStyle = '#d4a359';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-42, -48);
      ctx.lineTo(42, -48);
      ctx.lineTo(36, 26);
      ctx.lineTo(0, 62);
      ctx.lineTo(-36, 26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d4a359';
      ctx.fillRect(-5, -24, 10, 48);
      ctx.fillRect(-20, -6, 40, 10);
      ctx.restore();
    }

    if (castGlow > 0.02) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(0.95, castGlow);
      const vfxSrc = getVfxDrawSource('fire_proj', 1 - castGlow);
      if (vfxSrc) {
        const sz = Math.round(74 * (0.65 + castGlow * 0.45));
        ctx.drawImage(
          vfxSrc.canvas,
          vfxSrc.frame.x,
          vfxSrc.frame.y,
          vfxSrc.frame.w,
          vfxSrc.frame.h,
          110 - sz / 2,
          RENDER_H - 64 - sz / 2,
          sz,
          sz
        );
      } else {
        const pulse = 0.8 + Math.sin(timeSec * 22) * 0.2;
        ctx.fillStyle = `rgba(240, 148, 52, ${castGlow * 0.65 * pulse})`;
        ctx.beginPath();
        ctx.arc(110, RENDER_H - 58, 32 * castGlow, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (swing.active && inferWeaponKind(player.equippedWeapon) !== 'bow') {
      const slashSrc = getVfxDrawSource(swing.heavy ? 'heavy_slash' : 'slash', swing.progress);
      if (slashSrc) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.max(0.15, 1 - swing.progress * 0.7);
        const h = swing.heavy ? 128 : 98;
        const w = Math.round((slashSrc.frame.w / Math.max(1, slashSrc.frame.h)) * h);
        ctx.drawImage(
          slashSrc.canvas,
          slashSrc.frame.x,
          slashSrc.frame.y,
          slashSrc.frame.w,
          slashSrc.frame.h,
          Math.round(RENDER_W * 0.5 - w * 0.5),
          Math.round(RENDER_H * 0.52 - h * 0.5),
          w,
          h
        );
        ctx.restore();
      }
    }

    if (!player.weaponDrawn) return;

    const weaponKind = inferWeaponKind(player.equippedWeapon);
    ctx.save();
    let swordX = RENDER_W - 95 + idleSwayX;
    let swordY = RENDER_H - 22 + idleSwayY;
    let swordRot = -0.45;

    if (swing.active) {
      const p = swing.progress;
      if (weaponKind === 'bow') {
        swordX = RENDER_W - 115 - Math.sin(p * Math.PI) * 14;
        swordY = RENDER_H - 65;
        swordRot = -0.1;
      } else if (swing.heavy) {
        swordX = RENDER_W * 0.56 - Math.sin(p * Math.PI) * 55;
        swordY = RENDER_H - 135 + p * 145;
        swordRot = -0.15 - p * 1.15;
      } else {
        swordX = RENDER_W - 60 - p * 210;
        swordY = RENDER_H - 45 - Math.sin(p * Math.PI) * 45;
        swordRot = -0.25 - p * 1.65;
      }
    } else if (weaponKind === 'bow') {
      swordX = RENDER_W - 112 + idleSwayX;
      swordY = RENDER_H - 62 + idleSwayY;
      swordRot = -0.14;
    }

    ctx.translate(swordX, swordY);
    ctx.rotate(swordRot);

    if (weaponKind === 'bow') {
      ctx.strokeStyle = '#6e4726';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, 56, -Math.PI * 0.42, Math.PI * 0.42);
      ctx.stroke();
      ctx.strokeStyle = '#d9cfb8';
      ctx.lineWidth = 1.5;
      const pull = swing.active ? -18 * Math.sin(swing.progress * Math.PI) : -4;
      ctx.beginPath();
      ctx.moveTo(12, -52);
      ctx.lineTo(pull, 0);
      ctx.lineTo(12, 52);
      ctx.stroke();
      if (swing.active) {
        ctx.fillStyle = '#8c6239';
        ctx.fillRect(pull, -2, 62, 3);
        ctx.fillStyle = '#d4dde6';
        ctx.fillRect(pull + 58, -4, 8, 7);
      }
    } else if (weaponKind === 'axe') {
      ctx.fillStyle = '#5c3b22';
      ctx.fillRect(-4, -125, 8, 155);
      ctx.fillStyle = '#8b95a3';
      ctx.beginPath();
      ctx.moveTo(2, -120);
      ctx.lineTo(38, -134);
      ctx.lineTo(42, -88);
      ctx.lineTo(2, -96);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e2ebf5';
      ctx.fillRect(36, -130, 5, 40);
    } else if (weaponKind === 'staff') {
      ctx.fillStyle = '#5c3b22';
      ctx.fillRect(-4, -132, 8, 165);
      ctx.fillStyle = '#d4a359';
      ctx.fillRect(-8, -136, 16, 6);
      ctx.fillStyle = '#3b82c4';
      ctx.beginPath();
      ctx.arc(0, -146, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#bae8ff';
      ctx.beginPath();
      ctx.arc(-3, -149, 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const len = weaponKind === 'dagger' ? 86 : 128;
      ctx.fillStyle = '#c8cfd6';
      ctx.beginPath();
      ctx.moveTo(-6, 0);
      ctx.lineTo(-4, -len);
      ctx.lineTo(0, -(len + 16));
      ctx.lineTo(4, -len);
      ctx.lineTo(6, 0);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#eef3f7';
      ctx.fillRect(-1, -(len + 6), 2, len + 4);

      ctx.fillStyle = '#d4a359';
      ctx.fillRect(weaponKind === 'dagger' ? -14 : -20, -4, weaponKind === 'dagger' ? 28 : 40, 8);

      ctx.fillStyle = '#4e2f1a';
      ctx.fillRect(-4, 4, 8, 28);
      ctx.fillStyle = '#d4a359';
      ctx.beginPath();
      ctx.arc(0, 35, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}
