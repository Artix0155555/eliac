import type { SpriteFrame } from './spriteSheet';
import type { AnimalKind, EnemyArchetype, SpriteAnimName } from './types';

import woodlandPreyUrl from '../assets/images/woodland_prey_sheet_1796017031330.jpg';
import wildBeastsUrl from '../assets/images/wild_beasts_sheet_1796017032684.jpg';
import wolfBeastUrl from '../assets/images/wolf_beast_sheet_1796075956703.jpg';
import skeletonKnightUrl from '../assets/images/skeleton_knight_sheet_1796017033078.jpg';
import bloodGuardUrl from '../assets/images/blood_guard_sheet_1796017034386.jpg';
import ashWarlockUrl from '../assets/images/ash_warlock_sheet_1796017035748.jpg';
import cryptChampionUrl from '../assets/images/crypt_champion_sheet_1796017036029.jpg';

const REF_H = 128;

export interface AnimalSpriteTriplet {
  f0: HTMLCanvasElement;
  f1: HTMLCanvasElement;
  fAttack?: HTMLCanvasElement;
  dead: HTMLCanvasElement;
}

interface EnemyPoseSet {
  canvas: HTMLCanvasElement;
  frontIdle: SpriteFrame[];
  frontWalk: SpriteFrame[];
  backIdle: SpriteFrame[];
  backWalk: SpriteFrame[];
  sideIdle: SpriteFrame[];
  sideWalk: SpriteFrame[];
  attack: SpriteFrame[];
  defend: SpriteFrame[];
  hurt: SpriteFrame[];
  die: SpriteFrame[];
}

const animalSpriteCache = new Map<AnimalKind, AnimalSpriteTriplet>();
const enemyPoseCache = new Map<EnemyArchetype, EnemyPoseSet>();
let unitsLoadPromise: Promise<void> | null = null;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/**
 * Overflow-proof outer-border BFS background removal combined with
 * Pass 2 pocket clearing to remove enclosed dark slate holes between limbs,
 * ribs, and weapons while keeping armor, fur, and bones 100% opaque.
 */
function keyOutDarkSlateCell(
  data: Uint8ClampedArray,
  w: number,
  x0: number,
  y0: number,
  cw: number,
  ch: number
) {
  const sampleIdx = (y0 * w + x0) * 4;
  const bgR = data[sampleIdx];
  const bgG = data[sampleIdx + 1];
  const bgB = data[sampleIdx + 2];

  const isBg = (p: number) => {
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    return (
      (lum < 36 &&
        Math.abs(r - bgR) <= 17 &&
        Math.abs(g - bgG) <= 17 &&
        Math.abs(b - bgB) <= 20) ||
      (lum < 24 && r < 24 && g < 26 && b < 34 && b >= r - 1)
    );
  };

  const total = cw * ch;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const enqueue = (lx: number, ly: number) => {
    if (lx < 0 || ly < 0 || lx >= cw || ly >= ch) return;
    const li = ly * cw + lx;
    if (visited[li]) return;
    const p = ((y0 + ly) * w + (x0 + lx)) * 4;
    if (!isBg(p)) return;
    visited[li] = 1;
    queue[tail++] = li;
  };

  for (let lx = 0; lx < cw; lx++) {
    enqueue(lx, 0);
    enqueue(lx, ch - 1);
  }
  for (let ly = 1; ly < ch - 1; ly++) {
    enqueue(0, ly);
    enqueue(cw - 1, ly);
  }

  // Pass 1: Outer border flood-fill
  while (head < tail) {
    const li = queue[head++];
    const lx = li % cw;
    const ly = (li / cw) | 0;
    const p = ((y0 + ly) * w + (x0 + lx)) * 4;
    data[p + 3] = 0;
    enqueue(lx + 1, ly);
    enqueue(lx - 1, ly);
    enqueue(lx, ly + 1);
    enqueue(lx, ly - 1);
  }

  // Pass 2: Clean 1px outer dark JPEG halo directly bordering transparent outer background only
  // (Pass 1 outer BFS handles all background clearing; skipping interior color wiping preserves
  // 100% solid opacity for dark wolf fur, steel knight armor, skeletons, and beasts)
  const toClear: number[] = [];
  for (let ly = 1; ly < ch - 1; ly++) {
    for (let lx = 1; lx < cw - 1; lx++) {
      const gx = x0 + lx;
      const gy = y0 + ly;
      const p = (gy * w + gx) * 4;
      if (data[p + 3] === 0) continue;
      const nearClear =
        data[((gy - 1) * w + gx) * 4 + 3] === 0 ||
        data[((gy + 1) * w + gx) * 4 + 3] === 0 ||
        data[(gy * w + gx - 1) * 4 + 3] === 0 ||
        data[(gy * w + gx + 1) * 4 + 3] === 0;
      if (!nearClear) continue;
      const lum = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
      if (
        lum < 30 &&
        Math.abs(data[p] - bgR) <= 10 &&
        Math.abs(data[p + 1] - bgG) <= 10 &&
        Math.abs(data[p + 2] - bgB) <= 12
      ) {
        toClear.push(p);
      }
    }
  }
  for (const p of toClear) {
    data[p + 3] = 0;
  }
}

function findCellBounds(
  data: Uint8ClampedArray,
  imgW: number,
  x0: number,
  y0: number,
  cw: number,
  ch: number,
  stripBottomText: boolean
): { x: number; y: number; w: number; h: number } | null {
  let effectiveH = ch;

  // Strip detached bottom text labels (separated from sprite boots by >= 4 empty rows)
  if (stripBottomText) {
    const searchMinY = y0 + Math.floor(ch * 0.72);
    const searchMaxY = y0 + ch - 1;
    let emptyRun = 0;
    let sawLabelPixels = false;
    for (let y = searchMaxY; y >= searchMinY; y--) {
      let rowOpaque = 0;
      for (let x = x0; x < x0 + cw; x++) {
        if (data[(y * imgW + x) * 4 + 3] > 28) rowOpaque++;
      }
      if (rowOpaque > 2) {
        sawLabelPixels = true;
        emptyRun = 0;
      } else if (sawLabelPixels) {
        emptyRun++;
        if (emptyRun >= 4) {
          effectiveH = y - y0 + 1;
          break;
        }
      }
    }
  }

  let minX = x0 + cw;
  let minY = y0 + effectiveH;
  let maxX = x0 - 1;
  let maxY = y0 - 1;

  for (let y = y0; y < y0 + effectiveH; y++) {
    for (let x = x0; x < x0 + cw; x++) {
      if (data[(y * imgW + x) * 4 + 3] > 28) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) return null;
  return { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 };
}

function extractAnimalRowFrames(
  img: HTMLImageElement,
  cols: number,
  rows: number,
  rowMap: { kind: AnimalKind; row: number }[]
) {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const sctx = srcCanvas.getContext('2d')!;
  sctx.drawImage(img, 0, 0);

  const imgData = sctx.getImageData(0, 0, w, h);
  for (let r = 0; r < rows; r++) {
    const cy0 = Math.round((r * h) / rows);
    const cy1 = Math.round(((r + 1) * h) / rows);
    for (let c = 0; c < cols; c++) {
      const cx0 = Math.round((c * w) / cols);
      const cx1 = Math.round(((c + 1) * w) / cols);
      keyOutDarkSlateCell(imgData.data, w, cx0, cy0, cx1 - cx0, cy1 - cy0);
    }
  }
  sctx.putImageData(imgData, 0, 0);

  const cropCell = (r: number, c: number, maxH = 96): HTMLCanvasElement => {
    const cx0 = Math.round((c * w) / cols);
    const cy0 = Math.round((r * h) / rows);
    const cx1 = Math.round(((c + 1) * w) / cols);
    const cy1 = Math.round(((r + 1) * h) / rows);
    const box = findCellBounds(imgData.data, w, cx0, cy0, cx1 - cx0, cy1 - cy0, false);
    const out = document.createElement('canvas');
    if (!box) {
      out.width = 32;
      out.height = 32;
      return out;
    }
    const scale = box.h > maxH ? maxH / box.h : 1;
    out.width = Math.max(12, Math.round(box.w * scale));
    out.height = Math.max(12, Math.round(box.h * scale));
    const octx = out.getContext('2d')!;
    octx.imageSmoothingEnabled = false;
    octx.drawImage(srcCanvas, box.x, box.y, box.w, box.h, 0, 0, out.width, out.height);
    return out;
  };

  for (const entry of rowMap) {
    animalSpriteCache.set(entry.kind, {
      f0: cropCell(entry.row, 0, 96),
      f1: cropCell(entry.row, 1, 96),
      dead: cropCell(entry.row, 2, 72),
    });
  }
}

function buildEnemySet(img: HTMLImageElement, stripBottomText: boolean): EnemyPoseSet {
  const cols = 4;
  const rows = 3;
  const w = img.naturalWidth;
  const h = img.naturalHeight;

  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const sctx = srcCanvas.getContext('2d')!;
  sctx.drawImage(img, 0, 0);

  const imgData = sctx.getImageData(0, 0, w, h);
  for (let r = 0; r < rows; r++) {
    const cy0 = Math.round((r * h) / rows);
    const cy1 = Math.round(((r + 1) * h) / rows);
    for (let c = 0; c < cols; c++) {
      const cx0 = Math.round((c * w) / cols);
      const cx1 = Math.round(((c + 1) * w) / cols);
      keyOutDarkSlateCell(imgData.data, w, cx0, cy0, cx1 - cx0, cy1 - cy0);
    }
  }
  sctx.putImageData(imgData, 0, 0);

  const boxes: ({ x: number; y: number; w: number; h: number } | null)[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx0 = Math.round((c * w) / cols);
      const cy0 = Math.round((r * h) / rows);
      const cx1 = Math.round(((c + 1) * w) / cols);
      const cy1 = Math.round(((r + 1) * h) / rows);
      boxes.push(
        findCellBounds(imgData.data, w, cx0, cy0, cx1 - cx0, cy1 - cy0, stripBottomText)
      );
    }
  }

  const standRefIndices = [0, 1, 2, 4, 5, 6];
  const heights = standRefIndices
    .map((idx) => boxes[idx]?.h ?? 0)
    .filter((v) => v > 20)
    .sort((a, b) => a - b);
  const standRefH =
    heights.length > 0 ? heights[Math.floor(heights.length / 2)] : Math.round(h / rows);
  const scale = REF_H / Math.max(20, standRefH);

  const slotW = 224;
  const slotH = 168;
  const outCanvas = document.createElement('canvas');
  outCanvas.width = cols * slotW;
  outCanvas.height = rows * slotH;
  const octx = outCanvas.getContext('2d')!;
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'medium';

  const frames: (SpriteFrame | null)[] = boxes.map((box, idx) => {
    if (!box) return null;
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const fitScale = Math.min(
      scale,
      (slotW - 6) / Math.max(1, box.w),
      (slotH - 6) / Math.max(1, box.h)
    );
    const targetW = Math.max(16, Math.round(box.w * fitScale));
    const targetH = Math.max(16, Math.round(box.h * fitScale));
    const dx = col * slotW + Math.floor((slotW - targetW) / 2);
    const dy = (row + 1) * slotH - targetH - 4;
    octx.drawImage(srcCanvas, box.x, box.y, box.w, box.h, dx, dy, targetW, targetH);
    return { x: dx, y: dy, w: targetW, h: targetH, baselineOffset: 0 };
  });

  const pick = (idxs: number[]): SpriteFrame[] => {
    const res = idxs.map((i) => frames[i]).filter((f): f is SpriteFrame => f !== null);
    if (res.length > 0) return res;
    const fb = frames.find((f): f is SpriteFrame => f !== null);
    return fb ? [fb] : [{ x: 0, y: 0, w: 64, h: 128, baselineOffset: 0 }];
  };

  return {
    canvas: outCanvas,
    frontIdle: pick([0]),
    frontWalk: pick([1, 0]),
    backIdle: pick([4]),
    backWalk: pick([5, 4, 6, 4]),
    sideIdle: pick([2]),
    sideWalk: pick([2, 7]),
    attack: pick([3, 8]),
    defend: pick([9]),
    hurt: pick([10]),
    die: pick([11]),
  };
}

function extractWolfSprites(img: HTMLImageElement) {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const cols = 4;
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const sctx = srcCanvas.getContext('2d')!;
  sctx.drawImage(img, 0, 0);

  const imgData = sctx.getImageData(0, 0, w, h);
  for (let c = 0; c < cols; c++) {
    const cx0 = Math.round((c * w) / cols);
    const cx1 = Math.round(((c + 1) * w) / cols);
    keyOutDarkSlateCell(imgData.data, w, cx0, 0, cx1 - cx0, h);
  }
  sctx.putImageData(imgData, 0, 0);

  const cropCell = (c: number, maxH = 96): HTMLCanvasElement => {
    const cx0 = Math.round((c * w) / cols);
    const cx1 = Math.round(((c + 1) * w) / cols);
    const box = findCellBounds(imgData.data, w, cx0, 0, cx1 - cx0, h, false);
    const out = document.createElement('canvas');
    if (!box) {
      out.width = 32;
      out.height = 32;
      return out;
    }
    const scale = box.h > maxH ? maxH / box.h : 1;
    out.width = Math.max(12, Math.round(box.w * scale));
    out.height = Math.max(12, Math.round(box.h * scale));
    const octx = out.getContext('2d')!;
    octx.imageSmoothingEnabled = false;
    octx.drawImage(srcCanvas, box.x, box.y, box.w, box.h, 0, 0, out.width, out.height);
    return out;
  };

  animalSpriteCache.set('wolf', {
    f0: cropCell(0, 96),
    f1: cropCell(1, 96),
    fAttack: cropCell(2, 96),
    dead: cropCell(3, 72),
  });
}

export async function preloadDarkFantasyUnits(): Promise<void> {
  if (unitsLoadPromise) return unitsLoadPromise;
  unitsLoadPromise = (async () => {
    try {
      const [preyImg, beastsImg, wolfImg, skelImg, bloodImg, warlockImg, champImg] =
        await Promise.all([
          loadImage(woodlandPreyUrl),
          loadImage(wildBeastsUrl),
          loadImage(wolfBeastUrl),
          loadImage(skeletonKnightUrl),
          loadImage(bloodGuardUrl),
          loadImage(ashWarlockUrl),
          loadImage(cryptChampionUrl),
        ]);

      extractAnimalRowFrames(preyImg, 3, 2, [
        { kind: 'deer', row: 0 },
        { kind: 'rabbit', row: 1 },
      ]);
      extractAnimalRowFrames(beastsImg, 3, 3, [
        { kind: 'boar', row: 0 },
      ]);
      extractWolfSprites(wolfImg);

      enemyPoseCache.set('skeleton_knight', buildEnemySet(skelImg, true));
      enemyPoseCache.set('blood_guard', buildEnemySet(bloodImg, true));
      enemyPoseCache.set('ash_warlock', buildEnemySet(warlockImg, true));
      enemyPoseCache.set('crypt_champion', buildEnemySet(champImg, true));
    } catch (err) {
      console.warn('Falha ao carregar sprites de animais e inimigos:', err);
    }
  })();
  return unitsLoadPromise;
}

if (typeof window !== 'undefined') {
  void preloadDarkFantasyUnits();
}

export function getPixelAnimalSprites(kind: AnimalKind): AnimalSpriteTriplet | null {
  return animalSpriteCache.get(kind) || null;
}

export function getEnemySpriteDrawSource(
  archetype: EnemyArchetype | undefined,
  animName: SpriteAnimName,
  elapsedSeconds: number,
  flipX = false
): { canvas: HTMLCanvasElement; frame: SpriteFrame; flipX: boolean } | null {
  if (!archetype) return null;
  const set = enemyPoseCache.get(archetype);
  if (!set) return null;

  let frames = set.frontIdle;
  let fps = 4;
  let loop = true;

  if (animName === 'DIE') {
    frames = set.die;
    fps = 6;
    loop = false;
  } else if (animName === 'HURT' || animName === 'PAIN') {
    frames = set.hurt;
    fps = 8;
    loop = false;
  } else if (
    animName === 'ATTACK_SWORD' ||
    animName === 'ATTACK_OVERHEAD' ||
    animName === 'ATTACK_BOW' ||
    animName === 'CAST'
  ) {
    frames = set.attack;
    fps = 7;
    loop = false;
  } else if (animName === 'DEFEND') {
    frames = set.defend;
    fps = 5;
  } else if (animName === 'WALK_FORWARD') {
    frames = set.frontWalk;
    fps = 6.5;
  } else if (animName === 'WALK_BACK') {
    frames = set.backWalk;
    fps = 6.5;
  } else if (animName === 'WALK' || animName === 'RUN') {
    frames = set.sideWalk;
    fps = animName === 'RUN' ? 8.5 : 6.5;
  } else {
    frames = set.frontIdle;
    fps = 3.5;
  }

  let idx = Math.floor(elapsedSeconds * fps);
  if (loop) idx = ((idx % frames.length) + frames.length) % frames.length;
  else idx = Math.min(frames.length - 1, Math.max(0, idx));

  return {
    canvas: set.canvas,
    frame: frames[idx] || set.frontIdle[0],
    flipX,
  };
}
