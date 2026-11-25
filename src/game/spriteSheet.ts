import type { NpcSpriteKind, PaletteVariant, SpriteAnimName } from './types';
import { preloadPlayerClassSheets } from './playerSprite';
import { preloadVfxSheets } from './vfxSprites';

export const SPRITE_SHEET_URL =
  '/assets/aistudio/Sprite_Sheet_de_Guerreiro_Medieval_Pixelado_3a19a773.png';

export const NPC_SHEET_URLS: Record<Exclude<NpcSpriteKind, 'warrior'>, string> = {
  peasant_woman: '/src/assets/images/npc_peasant_woman_1795385284699.jpg',
  peasant_man: '/src/assets/images/npc_peasant_man_1795385284554.jpg',
  noble_woman: '/src/assets/images/npc_noble_woman_1795385284367.jpg',
  townsfolk_elder: '/src/assets/images/npc_townsfolk_elder_1795385285164.jpg',
};

export const REF_SPRITE_H = 128;

export interface SpriteFrame {
  x: number;
  y: number;
  w: number;
  h: number;
  baselineOffset: number;
  flipX?: boolean;
}

export interface AnimDef {
  frames: SpriteFrame[];
  fps: number;
  loop: boolean;
}

const makeFrame = (
  x: number,
  y: number,
  w: number,
  h: number,
  rowBaseline: number,
  flipX = false
): SpriteFrame => ({
  x,
  y,
  w,
  h,
  baselineOffset: Math.max(0, rowBaseline - (y + h)),
  flipX,
});

const R1 = 172;
const R2 = 376;
const R3 = 563;
const R4 = 764;
const R5 = 978;
const R6 = 1170; // Synthesized forward & backward walking row (built from player's own pixels)

export const ANIMATIONS: Record<SpriteAnimName, AnimDef> = {
  IDLE: {
    fps: 4,
    loop: true,
    frames: [
      makeFrame(39, 48, 58, 124, R1),
      makeFrame(124, 46, 66, 126, R1),
      makeFrame(227, 46, 59, 124, R1),
      makeFrame(325, 46, 58, 123, R1),
    ],
  },
  WALK: {
    fps: 8,
    loop: true,
    frames: [
      makeFrame(453, 50, 63, 122, R1),
      makeFrame(552, 51, 53, 121, R1),
      makeFrame(637, 51, 68, 119, R1),
      makeFrame(724, 51, 67, 120, R1),
      makeFrame(812, 51, 64, 120, R1),
      makeFrame(895, 52, 66, 119, R1),
    ],
  },
  WALK_FORWARD: {
    fps: 7,
    loop: true,
    frames: [
      makeFrame(40, 1044, 66, 126, R6),
      makeFrame(140, 1044, 66, 126, R6),
      makeFrame(240, 1044, 66, 126, R6),
      makeFrame(340, 1044, 66, 126, R6),
    ],
  },
  WALK_BACK: {
    fps: 7,
    loop: true,
    frames: [
      makeFrame(460, 1040, 56, 130, R6),
      makeFrame(550, 1040, 56, 130, R6),
      makeFrame(640, 1040, 56, 130, R6),
      makeFrame(730, 1040, 56, 130, R6),
    ],
  },
  RUN: {
    fps: 11,
    loop: true,
    frames: [
      makeFrame(1035, 53, 89, 114, R1),
      makeFrame(1143, 56, 72, 114, R1),
      makeFrame(1231, 53, 79, 114, R1),
      makeFrame(1326, 54, 82, 116, R1),
      makeFrame(1428, 54, 73, 117, R1),
    ],
  },
  TURN_LEFT: {
    fps: 8,
    loop: true,
    frames: [
      makeFrame(28, 249, 62, 127, R2),
      makeFrame(128, 246, 49, 124, R2),
      makeFrame(219, 245, 51, 130, R2),
      makeFrame(304, 248, 60, 124, R2),
    ],
  },
  TURN_RIGHT: {
    fps: 8,
    loop: true,
    frames: [
      makeFrame(405, 254, 44, 121, R2),
      makeFrame(474, 250, 55, 125, R2),
      makeFrame(552, 250, 49, 125, R2),
      makeFrame(625, 249, 54, 127, R2),
      makeFrame(724, 250, 58, 125, R2),
    ],
  },
  ATTACK_SWORD: {
    fps: 12,
    loop: false,
    frames: [
      makeFrame(819, 265, 55, 110, R2),
      makeFrame(906, 264, 50, 112, R2),
      makeFrame(982, 248, 62, 128, R2),
      makeFrame(1064, 264, 48, 112, R2),
      makeFrame(1134, 267, 56, 111, R2),
    ],
  },
  ATTACK_OVERHEAD: {
    fps: 10,
    loop: false,
    frames: [
      makeFrame(1222, 236, 56, 139, R2),
      makeFrame(1302, 267, 52, 107, R2),
      makeFrame(1378, 239, 50, 135, R2),
      makeFrame(1448, 275, 55, 100, R2),
    ],
  },
  ATTACK_BOW: {
    fps: 10,
    loop: false,
    frames: [
      makeFrame(819, 265, 55, 110, R2),
      makeFrame(906, 264, 50, 112, R2),
      makeFrame(982, 248, 62, 128, R2),
      makeFrame(1064, 264, 48, 112, R2),
    ],
  },
  DEFEND: {
    fps: 7,
    loop: true,
    frames: [
      makeFrame(26, 440, 61, 123, R3),
      makeFrame(118, 436, 57, 126, R3),
      makeFrame(211, 437, 69, 127, R3),
      makeFrame(303, 436, 58, 128, R3),
    ],
  },
  HURT: {
    fps: 9,
    loop: false,
    frames: [
      makeFrame(445, 445, 59, 119, R3),
      makeFrame(532, 436, 59, 126, R3),
      makeFrame(632, 448, 92, 115, R3),
    ],
  },
  DIE: {
    fps: 6,
    loop: false,
    frames: [
      makeFrame(808, 461, 73, 102, R3),
      makeFrame(916, 477, 76, 85, R3),
      makeFrame(1009, 503, 104, 60, R3),
      makeFrame(1126, 523, 99, 34, R3),
    ],
  },
  CAST: {
    fps: 8,
    loop: false,
    frames: [
      makeFrame(1257, 444, 56, 120, R3),
      makeFrame(1348, 444, 61, 118, R3),
      makeFrame(1450, 448, 53, 114, R3),
    ],
  },
  ITEM_USE: {
    fps: 7,
    loop: false,
    frames: [
      makeFrame(34, 636, 56, 126, R4),
      makeFrame(119, 637, 59, 122, R4),
      makeFrame(203, 637, 73, 126, R4),
      makeFrame(306, 637, 61, 124, R4),
    ],
  },
  PICK_UP: {
    fps: 7,
    loop: false,
    frames: [
      makeFrame(432, 647, 70, 114, R4),
      makeFrame(534, 649, 74, 112, R4),
      makeFrame(648, 642, 60, 116, R4),
    ],
  },
  TALK: {
    fps: 6,
    loop: true,
    frames: [
      makeFrame(821, 637, 61, 128, R4),
      makeFrame(916, 637, 69, 128, R4),
      makeFrame(1008, 637, 68, 128, R4),
      makeFrame(1102, 649, 56, 116, R4),
    ],
  },
  CHEER: {
    fps: 6,
    loop: true,
    frames: [
      makeFrame(1255, 642, 60, 123, R4),
      makeFrame(1350, 642, 51, 120, R4),
      makeFrame(1438, 641, 57, 121, R4),
    ],
  },
  SNEAK: {
    fps: 6,
    loop: true,
    frames: [
      makeFrame(35, 870, 68, 109, R5),
      makeFrame(143, 872, 76, 106, R5),
      makeFrame(269, 873, 67, 106, R5),
    ],
  },
  JUMP: {
    fps: 7,
    loop: false,
    frames: [
      makeFrame(414, 858, 70, 118, R5),
      makeFrame(518, 829, 75, 115, R5),
      makeFrame(623, 829, 75, 118, R5),
    ],
  },
  PAIN: {
    fps: 7,
    loop: false,
    frames: [
      makeFrame(809, 857, 70, 122, R5),
      makeFrame(929, 841, 67, 138, R5),
      makeFrame(1046, 843, 77, 136, R5),
    ],
  },
  SHOUT: {
    fps: 6,
    loop: true,
    frames: [
      makeFrame(1198, 861, 71, 118, R5),
      makeFrame(1314, 855, 67, 124, R5),
      makeFrame(1421, 852, 67, 127, R5),
    ],
  },
};

// Exact bounding boxes extracted from the 4 generated 1376x768 NPC sheets
const NPC_SOURCE_BOUNDS: Record<
  Exclude<NpcSpriteKind, 'warrior'>,
  { x: number; y: number; w: number; h: number }[]
> = {
  peasant_woman: [
    { x: 63, y: 54, w: 218, h: 623 },
    { x: 388, y: 54, w: 260, h: 623 },
    { x: 714, y: 54, w: 287, h: 619 },
    { x: 1089, y: 54, w: 267, h: 623 },
  ],
  peasant_man: [
    { x: 51, y: 77, w: 242, h: 603 },
    { x: 372, y: 83, w: 299, h: 600 },
    { x: 717, y: 83, w: 287, h: 596 },
    { x: 1078, y: 77, w: 275, h: 606 },
  ],
  noble_woman: [
    { x: 72, y: 126, w: 204, h: 522 },
    { x: 413, y: 129, w: 215, h: 524 },
    { x: 757, y: 129, w: 215, h: 522 },
    { x: 1049, y: 129, w: 259, h: 519 },
  ],
  townsfolk_elder: [
    { x: 40, y: 111, w: 281, h: 568 },
    { x: 372, y: 111, w: 299, h: 574 },
    { x: 722, y: 111, w: 293, h: 574 },
    { x: 1066, y: 111, w: 276, h: 568 },
  ],
};

export interface NpcSpriteSheetData {
  variants: Record<PaletteVariant, HTMLCanvasElement>;
  frames: SpriteFrame[]; // [0]=idle, [1]=walk1, [2]=walk2, [3]=talk
}

export interface SpriteAtlas {
  ready: boolean;
  variants: Record<PaletteVariant, HTMLCanvasElement>;
  npcSheets: Partial<Record<Exclude<NpcSpriteKind, 'warrior'>, NpcSpriteSheetData>>;
}

let cachedAtlas: SpriteAtlas | null = null;
let loadingPromise: Promise<SpriteAtlas> | null = null;

function shiftHueAndTint(
  r: number,
  g: number,
  b: number,
  variant: PaletteVariant
): [number, number, number] {
  if (variant === 'gold') return [r, g, b];

  const isWarmGold = r > 110 && g > 70 && b < 95 && r - b > 35;
  const isRedCloak = r > 100 && r > g * 1.45 && r > b * 1.6;

  if (variant === 'bone') {
    const lum = Math.round(r * 0.35 + g * 0.45 + b * 0.2);
    if (isRedCloak)
      return [
        Math.min(255, Math.round(lum * 0.7)),
        Math.round(lum * 0.55),
        Math.round(lum * 0.55),
      ];
    if (isWarmGold)
      return [
        Math.min(255, lum + 35),
        Math.min(255, lum + 32),
        Math.min(255, lum + 22),
      ];
    return [lum, lum, Math.min(255, lum + 10)];
  }

  if (variant === 'crimson') {
    if (isWarmGold)
      return [
        Math.min(255, Math.round(r * 1.05)),
        Math.round(g * 0.45),
        Math.round(b * 0.45),
      ];
    if (isRedCloak)
      return [
        Math.round(r * 0.4),
        Math.round(g * 0.35),
        Math.round(b * 0.35),
      ];
    return [r, g, b];
  }

  if (variant === 'cobalt') {
    if (isWarmGold)
      return [
        Math.round(b * 1.2 + 40),
        Math.round(g * 0.95),
        Math.min(255, Math.round(r * 1.15)),
      ];
    if (isRedCloak)
      return [
        Math.round(b * 0.9 + 25),
        Math.round(g * 0.7 + 20),
        Math.min(255, r),
      ];
    return [r, g, b];
  }

  if (variant === 'emerald') {
    if (isWarmGold)
      return [
        Math.round(g * 0.55),
        Math.min(255, Math.round(r * 0.85)),
        Math.round(b * 0.7 + 35),
      ];
    if (isRedCloak)
      return [
        Math.round(g * 0.6),
        Math.round(r * 0.55),
        Math.round(b * 0.5),
      ];
    return [r, g, b];
  }

  if (variant === 'violet') {
    if (isWarmGold)
      return [
        Math.round(r * 0.78),
        Math.round(g * 0.45),
        Math.min(255, Math.round(r * 0.95)),
      ];
    if (isRedCloak)
      return [
        Math.round(r * 0.75),
        Math.round(b * 0.7 + 15),
        Math.min(255, r),
      ];
    return [r, g, b];
  }

  return [r, g, b];
}

// Gentle garment-only tinting for townsfolk/peasant NPCs (preserves skin & hair tones!)
function tintVillagerClothing(
  r: number,
  g: number,
  b: number,
  variant: PaletteVariant
): [number, number, number] {
  if (variant === 'gold') return [r, g, b];
  // Protect warm skin tones and very dark outlines
  const isSkin = r > 135 && g > 85 && b > 55 && r > g && g > b && r - b < 95;
  const isDark = r < 40 && g < 40 && b < 40;
  if (isSkin || isDark) return [r, g, b];

  if (variant === 'cobalt') {
    return [Math.round(r * 0.78), Math.round(g * 0.88), Math.min(255, Math.round(b * 1.25 + 18))];
  }
  if (variant === 'emerald') {
    return [Math.round(r * 0.78), Math.min(255, Math.round(g * 1.18 + 12)), Math.round(b * 0.85)];
  }
  if (variant === 'crimson') {
    return [Math.min(255, Math.round(r * 1.2 + 15)), Math.round(g * 0.78), Math.round(b * 0.78)];
  }
  if (variant === 'violet') {
    return [Math.min(255, Math.round(r * 1.05 + 8)), Math.round(g * 0.75), Math.min(255, Math.round(b * 1.2 + 16))];
  }
  if (variant === 'bone') {
    return [Math.min(255, Math.round(r * 1.1)), Math.min(255, Math.round(g * 1.08)), Math.min(255, Math.round(b * 1.05))];
  }
  return [r, g, b];
}

function removeBlackBackgroundFromFrame(
  data: Uint8ClampedArray,
  sheetW: number,
  frame: { x: number; y: number; w: number; h: number },
  threshold = 24
) {
  const { x: fx, y: fy, w, h } = frame;
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const isBg = (lx: number, ly: number) => {
    const idx = ((fy + ly) * sheetW + (fx + lx)) * 4;
    return (
      data[idx] < threshold &&
      data[idx + 1] < threshold &&
      data[idx + 2] < threshold
    );
  };

  const enqueue = (lx: number, ly: number) => {
    if (lx < 0 || ly < 0 || lx >= w || ly >= h) return;
    const vi = ly * w + lx;
    if (visited[vi]) return;
    if (!isBg(lx, ly)) return;
    visited[vi] = 1;
    queue[tail++] = vi;
  };

  for (let lx = 0; lx < w; lx++) {
    enqueue(lx, 0);
    enqueue(lx, h - 1);
  }
  for (let ly = 0; ly < h; ly++) {
    enqueue(0, ly);
    enqueue(w - 1, ly);
  }

  while (head < tail) {
    const vi = queue[head++];
    const lx = vi % w;
    const ly = (vi / w) | 0;
    const idx = ((fy + ly) * sheetW + (fx + lx)) * 4;
    data[idx + 3] = 0;
    enqueue(lx + 1, ly);
    enqueue(lx - 1, ly);
    enqueue(lx, ly + 1);
    enqueue(lx, ly - 1);
  }
}

// Builds pixel-accurate front-walking (WALK_FORWARD) and back-walking (WALK_BACK) frames
// directly from the player's own sprite pixels without altering appearance.
function synthesizePlayerWalkRow(ctx: CanvasRenderingContext2D) {
  const idle0 = ANIMATIONS.IDLE.frames[0];
  const idle1 = ANIMATIONS.IDLE.frames[1];
  const idle2 = ANIMATIONS.IDLE.frames[2];
  const idle3 = ANIMATIONS.IDLE.frames[3];

  const drawFrontStride = (
    src: SpriteFrame,
    destX: number,
    leftFootOffset: number,
    rightFootOffset: number,
    torsoBob: number
  ) => {
    const destY = R6 - src.h;
    const splitY = Math.floor(src.h * 0.58);
    const halfW = Math.floor(src.w / 2);
    const centerPad = Math.floor((66 - src.w) / 2);

    // Upper body / armor / helmet
    ctx.drawImage(
      ctx.canvas,
      src.x,
      src.y,
      src.w,
      splitY,
      destX + centerPad,
      destY + torsoBob,
      src.w,
      splitY
    );
    // Left leg
    ctx.drawImage(
      ctx.canvas,
      src.x,
      src.y + splitY,
      halfW,
      src.h - splitY,
      destX + centerPad,
      destY + splitY + leftFootOffset,
      halfW,
      src.h - splitY - Math.max(0, leftFootOffset)
    );
    // Right leg
    ctx.drawImage(
      ctx.canvas,
      src.x + halfW,
      src.y + splitY,
      src.w - halfW,
      src.h - splitY,
      destX + centerPad + halfW,
      destY + splitY + rightFootOffset,
      src.w - halfW,
      src.h - splitY - Math.max(0, rightFootOffset)
    );
  };

  drawFrontStride(idle0, 40, 2, -4, -1);
  drawFrontStride(idle1, 140, 0, 0, 0);
  drawFrontStride(idle2, 240, -4, 2, -1);
  drawFrontStride(idle3, 340, 0, 0, 0);

  // WALK_BACK: synthesized from TURN_LEFT[2] (back/3-4 cape view from the uploaded sheet)
  const backSrc = ANIMATIONS.TURN_LEFT.frames[2];
  const drawBackStride = (
    destX: number,
    leftFootOffset: number,
    rightFootOffset: number,
    torsoBob: number,
    mirror: boolean
  ) => {
    const destY = R6 - backSrc.h;
    const splitY = Math.floor(backSrc.h * 0.58);
    const halfW = Math.floor(backSrc.w / 2);

    ctx.save();
    if (mirror) {
      ctx.translate(destX + backSrc.w, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(
        ctx.canvas,
        backSrc.x,
        backSrc.y,
        backSrc.w,
        splitY,
        0,
        destY + torsoBob,
        backSrc.w,
        splitY
      );
      ctx.drawImage(
        ctx.canvas,
        backSrc.x,
        backSrc.y + splitY,
        halfW,
        backSrc.h - splitY,
        0,
        destY + splitY + leftFootOffset,
        halfW,
        backSrc.h - splitY - Math.max(0, leftFootOffset)
      );
      ctx.drawImage(
        ctx.canvas,
        backSrc.x + halfW,
        backSrc.y + splitY,
        backSrc.w - halfW,
        backSrc.h - splitY,
        halfW,
        destY + splitY + rightFootOffset,
        backSrc.w - halfW,
        backSrc.h - splitY - Math.max(0, rightFootOffset)
      );
    } else {
      ctx.drawImage(
        ctx.canvas,
        backSrc.x,
        backSrc.y,
        backSrc.w,
        splitY,
        destX,
        destY + torsoBob,
        backSrc.w,
        splitY
      );
      ctx.drawImage(
        ctx.canvas,
        backSrc.x,
        backSrc.y + splitY,
        halfW,
        backSrc.h - splitY,
        destX,
        destY + splitY + leftFootOffset,
        halfW,
        backSrc.h - splitY - Math.max(0, leftFootOffset)
      );
      ctx.drawImage(
        ctx.canvas,
        backSrc.x + halfW,
        backSrc.y + splitY,
        backSrc.w - halfW,
        backSrc.h - splitY,
        destX + halfW,
        destY + splitY + rightFootOffset,
        backSrc.w - halfW,
        backSrc.h - splitY - Math.max(0, rightFootOffset)
      );
    }
    ctx.restore();
  };

  drawBackStride(460, 2, -4, -1, false);
  drawBackStride(550, 0, 0, 0, false);
  drawBackStride(640, -4, 2, -1, true);
  drawBackStride(730, 0, 0, 0, true);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function buildNpcSheetData(
  img: HTMLImageElement,
  kind: Exclude<NpcSpriteKind, 'warrior'>
): NpcSpriteSheetData {
  const boxes = NPC_SOURCE_BOUNDS[kind];
  const slotW = 96;
  const sheetW = slotW * 4;
  const sheetH = 140;

  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = sheetW;
  baseCanvas.height = sheetH;
  const bctx = baseCanvas.getContext('2d')!;
  bctx.imageSmoothingEnabled = true;
  bctx.imageSmoothingQuality = 'low';

  const frames: SpriteFrame[] = [];
  boxes.forEach((box, idx) => {
    const targetH = REF_SPRITE_H;
    const targetW = Math.min(slotW - 4, Math.max(24, Math.round((box.w / box.h) * targetH)));
    const dx = idx * slotW + Math.floor((slotW - targetW) / 2);
    const dy = sheetH - targetH - 4;
    bctx.drawImage(img, box.x, box.y, box.w, box.h, dx, dy, targetW, targetH);
    frames.push({
      x: dx,
      y: dy,
      w: targetW,
      h: targetH,
      baselineOffset: 0,
    });
  });

  const baseImgData = bctx.getImageData(0, 0, sheetW, sheetH);
  const baseData = baseImgData.data;
  for (let idx = 0; idx < 4; idx++) {
    removeBlackBackgroundFromFrame(
      baseData,
      sheetW,
      { x: idx * slotW, y: 0, w: slotW, h: sheetH },
      34
    );
  }
  bctx.putImageData(baseImgData, 0, 0);

  const variantsList: PaletteVariant[] = [
    'gold',
    'crimson',
    'cobalt',
    'emerald',
    'violet',
    'bone',
  ];
  const variants = {} as Record<PaletteVariant, HTMLCanvasElement>;

  for (const variant of variantsList) {
    if (variant === 'gold') {
      variants[variant] = baseCanvas;
      continue;
    }
    const vc = document.createElement('canvas');
    vc.width = sheetW;
    vc.height = sheetH;
    const vctx = vc.getContext('2d')!;
    const vImg = new ImageData(new Uint8ClampedArray(baseData), sheetW, sheetH);
    const vd = vImg.data;
    for (let i = 0; i < vd.length; i += 4) {
      if (vd[i + 3] === 0) continue;
      const [nr, ng, nb] = tintVillagerClothing(vd[i], vd[i + 1], vd[i + 2], variant);
      vd[i] = nr;
      vd[i + 1] = ng;
      vd[i + 2] = nb;
    }
    vctx.putImageData(vImg, 0, 0);
    variants[variant] = vc;
  }

  return { variants, frames };
}

export async function loadSpriteAtlas(): Promise<SpriteAtlas> {
  if (cachedAtlas) return cachedAtlas;
  if (loadingPromise) return loadingPromise;

  loadingPromise = (async () => {
    const img = await loadImage(SPRITE_SHEET_URL);
    const w = img.naturalWidth;
    const h = Math.max(img.naturalHeight, 1200);

    const baseCanvas = document.createElement('canvas');
    baseCanvas.width = w;
    baseCanvas.height = h;
    const baseCtx = baseCanvas.getContext('2d')!;
    baseCtx.drawImage(img, 0, 0);

    const baseImgData = baseCtx.getImageData(0, 0, w, img.naturalHeight);
    const baseData = baseImgData.data;

    // Key out exterior black background per-frame for all original rows
    for (const [key, anim] of Object.entries(ANIMATIONS)) {
      if (key === 'WALK_FORWARD' || key === 'WALK_BACK') continue;
      for (const frame of anim.frames) {
        const padFrame = {
          x: Math.max(0, frame.x - 2),
          y: Math.max(0, frame.y - 2),
          w: Math.min(w - Math.max(0, frame.x - 2), frame.w + 4),
          h: Math.min(img.naturalHeight - Math.max(0, frame.y - 2), frame.h + 4),
        };
        removeBlackBackgroundFromFrame(baseData, w, padFrame, 24);
      }
    }
    baseCtx.putImageData(baseImgData, 0, 0);

    // Synthesize WALK_FORWARD & WALK_BACK directly from the transparent player frames
    synthesizePlayerWalkRow(baseCtx);

    const fullImgData = baseCtx.getImageData(0, 0, w, h);
    const fullData = fullImgData.data;

    const variantsList: PaletteVariant[] = [
      'gold',
      'crimson',
      'cobalt',
      'emerald',
      'violet',
      'bone',
    ];
    const variants = {} as Record<PaletteVariant, HTMLCanvasElement>;

    for (const variant of variantsList) {
      if (variant === 'gold') {
        variants[variant] = baseCanvas;
        continue;
      }
      const vc = document.createElement('canvas');
      vc.width = w;
      vc.height = h;
      const vctx = vc.getContext('2d')!;
      const vImg = new ImageData(new Uint8ClampedArray(fullData), w, h);
      const vd = vImg.data;
      for (let i = 0; i < vd.length; i += 4) {
        if (vd[i + 3] === 0) continue;
        const [nr, ng, nb] = shiftHueAndTint(vd[i], vd[i + 1], vd[i + 2], variant);
        vd[i] = nr;
        vd[i + 1] = ng;
        vd[i + 2] = nb;
      }
      vctx.putImageData(vImg, 0, 0);
      variants[variant] = vc;
    }

    // Load generated villager/peasant/noble NPC sheets in parallel
    const npcSheets: SpriteAtlas['npcSheets'] = {};
    const npcEntries = Object.entries(NPC_SHEET_URLS) as [
      Exclude<NpcSpriteKind, 'warrior'>,
      string,
    ][];
    await Promise.all([
      preloadPlayerClassSheets(),
      preloadVfxSheets(),
      ...npcEntries.map(async ([kind, url]) => {
        try {
          const npcImg = await loadImage(url);
          npcSheets[kind] = buildNpcSheetData(npcImg, kind);
        } catch (err) {
          console.warn(`Falha ao carregar spritesheet NPC ${kind}:`, err);
        }
      }),
    ]);

    cachedAtlas = { ready: true, variants, npcSheets };
    return cachedAtlas;
  })();

  return loadingPromise;
}

export function getAnimFrame(
  animName: SpriteAnimName,
  elapsedSeconds: number
): SpriteFrame {
  const def = ANIMATIONS[animName] || ANIMATIONS.IDLE;
  const total = def.frames.length;
  let idx = Math.floor(elapsedSeconds * def.fps);
  if (def.loop) {
    idx = ((idx % total) + total) % total;
  } else {
    idx = Math.min(total - 1, Math.max(0, idx));
  }
  return def.frames[idx];
}

export function getSpriteDrawSource(
  atlas: SpriteAtlas,
  spriteKind: NpcSpriteKind,
  palette: PaletteVariant,
  animName: SpriteAnimName,
  elapsedSeconds: number,
  flipX = false
): { canvas: HTMLCanvasElement; frame: SpriteFrame; flipX: boolean } {
  if (spriteKind !== 'warrior') {
    const npcData = atlas.npcSheets[spriteKind];
    if (npcData) {
      const sheet = npcData.variants[palette] || npcData.variants.gold;
      const [idle, walk1, walk2, talk] = npcData.frames;
      let frame = idle;
      let autoFlip = flipX;

      if (
        animName === 'WALK' ||
        animName === 'WALK_FORWARD' ||
        animName === 'WALK_BACK' ||
        animName === 'RUN'
      ) {
        const step = Math.floor(elapsedSeconds * 6) % 4;
        if (step === 0) frame = walk1;
        else if (step === 1) frame = walk2;
        else if (step === 2) {
          frame = walk1;
          autoFlip = !flipX;
        } else {
          frame = walk2;
          autoFlip = !flipX;
        }
      } else if (animName === 'TALK' || animName === 'CHEER' || animName === 'SHOUT') {
        const beat = Math.floor(elapsedSeconds * 3.5) % 2;
        frame = beat === 0 ? talk : idle;
      }

      return { canvas: sheet, frame, flipX: autoFlip };
    }
  }

  const sheet = atlas.variants[palette] || atlas.variants.gold;
  const frame = getAnimFrame(animName, elapsedSeconds);
  return {
    canvas: sheet,
    frame,
    flipX: Boolean(frame.flipX) !== flipX,
  };
}
