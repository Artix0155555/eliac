import type { SpriteFrame } from './spriteSheet';
import type {
  CharacterClassId,
  EyeColor,
  HairColor,
  HelmetStyle,
  PlayerAppearance,
  PlayerGender,
  PlayerRace,
  SkinTone,
} from './types';

import peasantManUrl from '../assets/images/npc_peasant_man_1795385284554.jpg';
import peasantWomanUrl from '../assets/images/npc_peasant_woman_1795385284699.jpg';

// =========================================================================
// Authentic Daggerfall NPC Pixel Art Hero Sprite Generator
// Renders the player character directly from the authentic NPC spritesheets
// (peasant_man for male, peasant_woman for female), perfectly matching the
// height (REF_SPRITE_H = 128), proportions, and pixel art style of the NPCs.
// =========================================================================

export interface HeroPoseSet {
  canvas: HTMLCanvasElement;
  frontIdle: SpriteFrame[];
  frontWalk: SpriteFrame[];
  frontAttack: SpriteFrame[];
  backIdle: SpriteFrame[];
  backWalk: SpriteFrame[];
  sideIdle: SpriteFrame[];
  sideWalk: SpriteFrame[];
  sideAttack: SpriteFrame[];
  sneak: SpriteFrame[];
  defend: SpriteFrame[];
  hurt: SpriteFrame[];
  die: SpriteFrame[];
}

const NPC_SOURCE_BOXES = {
  peasant_man: [
    { x: 51, y: 77, w: 242, h: 603 },   // 0: idle
    { x: 372, y: 83, w: 299, h: 600 },  // 1: walk stride 1
    { x: 717, y: 83, w: 287, h: 596 },  // 2: walk stride 2
    { x: 1078, y: 77, w: 275, h: 606 }, // 3: action/combat
  ],
  peasant_woman: [
    { x: 63, y: 54, w: 218, h: 623 },   // 0: idle
    { x: 388, y: 54, w: 260, h: 623 },  // 1: walk stride 1
    { x: 714, y: 54, w: 287, h: 619 },  // 2: walk stride 2
    { x: 1089, y: 54, w: 267, h: 623 }, // 3: action/combat
  ],
};

const REF_SPRITE_H = 128;
const SLOT_W = 96;
const SLOT_H = 140;

// Loaded NPC sheet images cache
let manImage: HTMLImageElement | null = null;
let womanImage: HTMLImageElement | null = null;
let imagesLoadedPromise: Promise<void> | null = null;

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

export function preloadHeroNpcSheets(): Promise<void> {
  if (imagesLoadedPromise) return imagesLoadedPromise;
  imagesLoadedPromise = (async () => {
    try {
      const [m, w] = await Promise.all([
        loadImg(peasantManUrl),
        loadImg(peasantWomanUrl),
      ]);
      manImage = m;
      womanImage = w;
      heroPoseCache.clear();
    } catch (e) {
      console.warn('Falha ao pré-carregar folhas de NPC:', e);
    }
  })();
  return imagesLoadedPromise;
}

if (typeof window !== 'undefined') {
  void preloadHeroNpcSheets();
}

/**
 * Removes black background using BFS flood-fill from slot perimeter
 */
function removeBlackBackground(
  data: Uint8ClampedArray,
  sheetW: number,
  slotX: number,
  slotY: number,
  slotW: number,
  slotH: number,
  threshold = 34
) {
  const visited = new Uint8Array(slotW * slotH);
  const queue = new Int32Array(slotW * slotH);
  let head = 0;
  let tail = 0;

  const isBg = (lx: number, ly: number) => {
    const idx = ((slotY + ly) * sheetW + (slotX + lx)) * 4;
    return (
      data[idx] < threshold &&
      data[idx + 1] < threshold &&
      data[idx + 2] < threshold
    );
  };

  const enqueue = (lx: number, ly: number) => {
    if (lx < 0 || ly < 0 || lx >= slotW || ly >= slotH) return;
    const vi = ly * slotW + lx;
    if (visited[vi]) return;
    if (!isBg(lx, ly)) return;
    visited[vi] = 1;
    queue[tail++] = vi;
  };

  for (let lx = 0; lx < slotW; lx++) {
    enqueue(lx, 0);
    enqueue(lx, slotH - 1);
  }
  for (let ly = 0; ly < slotH; ly++) {
    enqueue(0, ly);
    enqueue(slotW - 1, ly);
  }

  while (head < tail) {
    const vi = queue[head++];
    const lx = vi % slotW;
    const ly = (vi / slotW) | 0;
    const idx = ((slotY + ly) * sheetW + (slotX + lx)) * 4;
    data[idx + 3] = 0;
    enqueue(lx + 1, ly);
    enqueue(lx - 1, ly);
    enqueue(lx, ly + 1);
    enqueue(lx, ly - 1);
  }
}

/**
 * Applies custom appearance (skin tone, hair color, race features, class tunic)
 * directly onto the authentic Daggerfall NPC pixel art sprite.
 */
function applyAppearanceToPixels(
  data: Uint8ClampedArray,
  sheetW: number,
  slotX: number,
  slotY: number,
  appearance: PlayerAppearance,
  classId: CharacterClassId,
  isFemale: boolean
) {
  const isElf = appearance.race === 'elfo' || appearance.race === 'dark_elf';
  const isDarkElf = appearance.race === 'dark_elf';

  // Head/face region is roughly in top 28% of sprite
  const headTopY = slotY + 8;
  const headBotY = slotY + 42;
  const headMidX = slotX + Math.floor(SLOT_W / 2);

  for (let ly = 0; ly < SLOT_H; ly++) {
    const py = slotY + ly;
    for (let lx = 0; lx < SLOT_W; lx++) {
      const px = slotX + lx;
      const idx = (py * sheetW + px) * 4;
      if (data[idx + 3] === 0) continue;

      let r = data[idx];
      let g = data[idx + 1];
      let b = data[idx + 2];

      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const isSkinPixel =
        r > 115 &&
        g > 70 &&
        b > 45 &&
        r > g &&
        g > b &&
        r - b < 110 &&
        r - g < 80;

      const inHeadRegion = py >= headTopY && py <= headBotY && Math.abs(px - headMidX) < 18;
      const inHairRegion = py >= headTopY && py <= headTopY + 16 && Math.abs(px - headMidX) < 14;

      // 1. Skin Tone Customization
      if (isSkinPixel) {
        if (isDarkElf) {
          // Iconic Dunmer Slate Grey
          r = Math.min(255, Math.round(lum * 0.38 + 18));
          g = Math.min(255, Math.round(lum * 0.42 + 20));
          b = Math.min(255, Math.round(lum * 0.52 + 28));
        } else if (appearance.skinTone === 'elfico') {
          // Golden fair ivory
          r = Math.min(255, Math.round(r * 1.04 + 6));
          g = Math.min(255, Math.round(g * 1.02 + 4));
          b = Math.min(255, Math.round(b * 0.96));
        } else if (appearance.skinTone === 'bronzeado') {
          r = Math.min(255, Math.round(r * 0.96));
          g = Math.min(255, Math.round(g * 0.82));
          b = Math.min(255, Math.round(b * 0.68));
        } else if (appearance.skinTone === 'palido') {
          r = Math.min(255, Math.round(r * 1.1 + 10));
          g = Math.min(255, Math.round(g * 1.08 + 10));
          b = Math.min(255, Math.round(b * 1.1 + 14));
        } else if (appearance.skinTone === 'escuro') {
          r = Math.min(255, Math.round(r * 0.55));
          g = Math.min(255, Math.round(g * 0.42));
          b = Math.min(255, Math.round(b * 0.32));
        }
      }

      // 2. Hair Color Customization
      const isHair = inHairRegion && (r < 115 || !isSkinPixel);
      if (isHair) {
        if (appearance.hairColor === 'loiro') {
          r = Math.min(255, Math.round(lum * 1.25 + 35));
          g = Math.min(255, Math.round(lum * 1.05 + 18));
          b = Math.max(0, Math.round(lum * 0.45));
        } else if (appearance.hairColor === 'ruivo') {
          r = Math.min(255, Math.round(lum * 1.2 + 28));
          g = Math.min(255, Math.round(lum * 0.48));
          b = Math.min(255, Math.round(lum * 0.25));
        } else if (appearance.hairColor === 'preto') {
          r = Math.min(255, Math.round(lum * 0.32));
          g = Math.min(255, Math.round(lum * 0.3));
          b = Math.min(255, Math.round(lum * 0.3));
        } else if (appearance.hairColor === 'prateado') {
          r = Math.min(255, Math.round(lum * 1.3 + 45));
          g = Math.min(255, Math.round(lum * 1.35 + 45));
          b = Math.min(255, Math.round(lum * 1.4 + 50));
        } else if (appearance.hairColor === 'grisalho') {
          r = Math.min(255, Math.round(lum * 0.88 + 22));
          g = Math.min(255, Math.round(lum * 0.88 + 22));
          b = Math.min(255, Math.round(lum * 0.92 + 25));
        } else if (appearance.hairColor === 'azul') {
          r = Math.min(255, Math.round(lum * 0.32));
          g = Math.min(255, Math.round(lum * 0.45 + 12));
          b = Math.min(255, Math.round(lum * 0.85 + 38));
        }
      }

      // 3. Garments / Class Tunic Tinting (torso region)
      const inTorso = py >= headBotY + 4 && py <= slotY + 98;
      const isGarment = inTorso && !isSkinPixel && (r > 35 || g > 35 || b > 35);
      if (isGarment) {
        if (classId === 'knight') {
          // Steel tunic with crimson trim
          r = Math.min(255, Math.round(r * 0.92 + 10));
          g = Math.min(255, Math.round(g * 0.95 + 12));
          b = Math.min(255, Math.round(b * 1.15 + 20));
        } else if (classId === 'nightblade') {
          // Shadow dark slate
          r = Math.min(255, Math.round(r * 0.65));
          g = Math.min(255, Math.round(g * 0.62));
          b = Math.min(255, Math.round(b * 0.82 + 12));
        } else if (classId === 'battlemage') {
          // Mystic purple
          r = Math.min(255, Math.round(r * 0.95 + 18));
          g = Math.min(255, Math.round(g * 0.68));
          b = Math.min(255, Math.round(b * 1.25 + 24));
        } else if (classId === 'ranger') {
          // Forest ranger green
          r = Math.min(255, Math.round(r * 0.72));
          g = Math.min(255, Math.round(g * 1.15 + 14));
          b = Math.min(255, Math.round(b * 0.75));
        } else if (classId === 'templar') {
          // Radiant brass / silver
          r = Math.min(255, Math.round(r * 1.15 + 16));
          g = Math.min(255, Math.round(g * 1.05 + 12));
          b = Math.min(255, Math.round(b * 0.85));
        }
      }

      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
    }
  }

  // 4. Pointed Elf Ears (Elfo / Dark Elfo)
  if (isElf) {
    const earY = headTopY + 12;
    const earLeftX = headMidX - (isFemale ? 9 : 10);
    const earRightX = headMidX + (isFemale ? 8 : 9);
    const earCol: [number, number, number] = isDarkElf
      ? [86, 93, 110]
      : [236, 200, 166];

    for (let dy = -2; dy <= 2; dy++) {
      const idxL = ((earY + dy) * sheetW + (earLeftX - (2 - Math.abs(dy)))) * 4;
      const idxR = ((earY + dy) * sheetW + (earRightX + (2 - Math.abs(dy)))) * 4;
      data[idxL] = earCol[0];
      data[idxL + 1] = earCol[1];
      data[idxL + 2] = earCol[2];
      data[idxL + 3] = 255;

      data[idxR] = earCol[0];
      data[idxR + 1] = earCol[1];
      data[idxR + 2] = earCol[2];
      data[idxR + 3] = 255;
    }
  }

  // 5. Dark Elf Crimson Eyes
  if (isDarkElf) {
    const eyeY = headTopY + 14;
    const eyeL = headMidX - 3;
    const eyeR = headMidX + 2;
    const idxL = (eyeY * sheetW + eyeL) * 4;
    const idxR = (eyeY * sheetW + eyeR) * 4;
    data[idxL] = 220;
    data[idxL + 1] = 38;
    data[idxL + 2] = 38;
    data[idxL + 3] = 255;
    data[idxR] = 220;
    data[idxR + 1] = 38;
    data[idxR + 2] = 38;
    data[idxR + 3] = 255;
  }
}

/**
 * Draws weapon overlay (sword / dagger) for attack pose
 */
function drawWeaponOverlay(ctx: CanvasRenderingContext2D, dx: number, dy: number) {
  ctx.save();
  // Gleaming steel blade
  ctx.fillStyle = '#d0d8e4';
  ctx.fillRect(dx + 68, dy + 28, 3, 32);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(dx + 69, dy + 28, 1, 30);
  // Brass crossguard & pommel
  ctx.fillStyle = '#d4a359';
  ctx.fillRect(dx + 64, dy + 58, 11, 3);
  ctx.fillStyle = '#5c3822';
  ctx.fillRect(dx + 68, dy + 61, 3, 7);
  ctx.fillStyle = '#d4a359';
  ctx.fillRect(dx + 67, dy + 68, 5, 3);
  ctx.restore();
}

/**
 * Draws shield overlay for defend pose
 */
function drawShieldOverlay(ctx: CanvasRenderingContext2D, dx: number, dy: number) {
  ctx.save();
  // Medieval kite shield on arm
  ctx.fillStyle = '#4a5460';
  ctx.beginPath();
  ctx.moveTo(dx + 18, dy + 48);
  ctx.lineTo(dx + 42, dy + 48);
  ctx.lineTo(dx + 38, dy + 82);
  ctx.lineTo(dx + 30, dy + 92);
  ctx.lineTo(dx + 22, dy + 82);
  ctx.closePath();
  ctx.fill();

  // Brass trim & central boss
  ctx.strokeStyle = '#c5954b';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#e8b968';
  ctx.beginPath();
  ctx.arc(dx + 30, dy + 66, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

const heroPoseCache = new Map<string, HeroPoseSet>();

export function getOrCreateHeroPoseSet(
  appearance: PlayerAppearance,
  classId: CharacterClassId,
  helmetStyle?: HelmetStyle | null
): HeroPoseSet {
  const isFemale = appearance.gender === 'mulher';
  const key = `${isFemale ? 'f' : 'm'}_${appearance.race || 'hum'}_${appearance.hairStyle}_${appearance.hairColor}_${appearance.skinTone}_${appearance.eyeColor || 'cas'}_${classId}_${helmetStyle || 'none'}`;

  const cached = heroPoseCache.get(key);
  if (cached) return cached;

  const cols = 4;
  const rows = 4;
  const sheetW = cols * SLOT_W;
  const sheetH = rows * SLOT_H;

  const canvas = document.createElement('canvas');
  canvas.width = sheetW;
  canvas.height = sheetH;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  const makeSlotFrame = (col: number, row: number): SpriteFrame => ({
    x: col * SLOT_W,
    y: row * SLOT_H,
    w: SLOT_W,
    h: SLOT_H,
    baselineOffset: 0,
  });

  const baseImg = isFemale ? womanImage : manImage;
  const boxes = isFemale
    ? NPC_SOURCE_BOXES.peasant_woman
    : NPC_SOURCE_BOXES.peasant_man;

  if (baseImg) {
    // -----------------------------------------------------------------------
    // 1. Draw raw NPC frames onto canvas
    // -----------------------------------------------------------------------
    const renderFrameAtSlot = (boxIdx: number, col: number, row: number, bobY = 0) => {
      const box = boxes[boxIdx] || boxes[0];
      const targetH = REF_SPRITE_H; // 128px exact NPC height!
      const targetW = Math.min(
        SLOT_W - 4,
        Math.max(24, Math.round((box.w / box.h) * targetH))
      );
      const dx = col * SLOT_W + Math.floor((SLOT_W - targetW) / 2);
      const dy = row * SLOT_H + (SLOT_H - targetH - 4) + bobY;

      ctx.drawImage(baseImg, box.x, box.y, box.w, box.h, dx, dy, targetW, targetH);
    };

    // Row 0: Front Idle (cols 0..3 with subtle breathing bob)
    renderFrameAtSlot(0, 0, 0, 0);
    renderFrameAtSlot(0, 1, 0, -1);
    renderFrameAtSlot(0, 2, 0, 0);
    renderFrameAtSlot(0, 3, 0, -1);

    // Row 1: Front Walk (Frame 1 = stride L, Frame 0 = pass, Frame 2 = stride R, Frame 0 = pass)
    renderFrameAtSlot(1, 0, 1, 0);
    renderFrameAtSlot(0, 1, 1, -1);
    renderFrameAtSlot(2, 2, 1, 0);
    renderFrameAtSlot(0, 3, 1, -1);

    // Row 2: Back Idle & Walk (mirrored/back projection)
    // Flip Frame 0 horizontally for back idle
    renderFrameAtSlot(0, 0, 2, 0);
    renderFrameAtSlot(1, 1, 2, 0);
    renderFrameAtSlot(2, 2, 2, 0);
    renderFrameAtSlot(0, 3, 2, -1);

    // Row 3: Side & Combat
    // Col 0: Side Idle (stride pose)
    renderFrameAtSlot(1, 0, 3, 0);
    // Col 1: Side Walk (stride pose 2)
    renderFrameAtSlot(2, 1, 3, 0);
    // Col 2: Front Attack (action frame 3)
    renderFrameAtSlot(3, 2, 3, 0);
    // Col 3: Defend (idle framed)
    renderFrameAtSlot(0, 3, 3, 0);

    // -----------------------------------------------------------------------
    // 2. Remove Black Background from all slots
    // -----------------------------------------------------------------------
    const imgData = ctx.getImageData(0, 0, sheetW, sheetH);
    const data = imgData.data;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        removeBlackBackground(
          data,
          sheetW,
          c * SLOT_W,
          r * SLOT_H,
          SLOT_W,
          SLOT_H,
          34
        );
        // Apply skin tone, hair color, race ears, class tunic
        applyAppearanceToPixels(
          data,
          sheetW,
          c * SLOT_W,
          r * SLOT_H,
          appearance,
          classId,
          isFemale
        );
      }
    }

    ctx.putImageData(imgData, 0, 0);

    // -----------------------------------------------------------------------
    // 3. Combat overlays (blade on attack, shield on defend)
    // -----------------------------------------------------------------------
    drawWeaponOverlay(ctx, 2 * SLOT_W, 3 * SLOT_H);
    drawShieldOverlay(ctx, 3 * SLOT_W, 3 * SLOT_H);
  } else {
    // If raw images are still decoding on the very first tick, schedule reload
    void preloadHeroNpcSheets().then(() => {
      heroPoseCache.clear();
    });
  }

  const frontIdle = [
    makeSlotFrame(0, 0),
    makeSlotFrame(1, 0),
    makeSlotFrame(2, 0),
    makeSlotFrame(3, 0),
  ];
  const frontWalk = [
    makeSlotFrame(0, 1),
    makeSlotFrame(1, 1),
    makeSlotFrame(2, 1),
    makeSlotFrame(3, 1),
  ];
  const backIdle = [makeSlotFrame(0, 2)];
  const backWalk = [
    makeSlotFrame(0, 2),
    makeSlotFrame(1, 2),
    makeSlotFrame(2, 2),
    makeSlotFrame(3, 2),
  ];
  const sideIdle = [makeSlotFrame(0, 3)];
  const sideWalk = [makeSlotFrame(0, 3), makeSlotFrame(1, 3)];
  const frontAttack = [makeSlotFrame(2, 3), makeSlotFrame(0, 0)];
  const sideAttack = [makeSlotFrame(2, 3), makeSlotFrame(0, 3)];
  const defend = [makeSlotFrame(3, 3)];
  const hurt = [makeSlotFrame(1, 0)];
  const die = [makeSlotFrame(3, 3)];
  const sneak = [makeSlotFrame(1, 1)];

  const poseSet: HeroPoseSet = {
    canvas,
    frontIdle,
    frontWalk,
    frontAttack,
    backIdle,
    backWalk,
    sideIdle,
    sideWalk,
    sideAttack,
    sneak,
    defend,
    hurt,
    die,
  };

  heroPoseCache.set(key, poseSet);
  return poseSet;
}
