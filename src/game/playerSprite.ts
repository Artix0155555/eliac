import type {
  ArmorStyle,
  CharacterClassId,
  GameItem,
  HelmetStyle,
  NpcSpriteKind,
  PaletteVariant,
  PlayerState,
  SpriteAnimName,
  WeaponKind,
  PlayerAppearance,
} from './types';
import type { SpriteFrame } from './spriteSheet';
import { getOrCreateHeroPoseSet } from './heroSprite';

import knightSheetUrl from '../assets/images/knight_player_sheet_1795477279710.jpg';
import nightbladeSheetUrl from '../assets/images/nightblade_sprite_sheet_1795476773482.jpg';
import battlemageSheetUrl from '../assets/images/battlemage_sprite_sheet_1795476773718.jpg';
import pilgrimSheetUrl from '../assets/images/pilgrim_sprite_sheet_1795476775077.jpg';
import rangerSheetUrl from '../assets/images/ranger_sprite_sheet_1795476777024.jpg';
import templarSheetUrl from '../assets/images/templar_sprite_sheet_1795476778306.jpg';
import barbarianSheetUrl from '../assets/images/barbarian_sprite_sheet_1795476779547.jpg';

export type PlayerViewDir = 'front' | 'back' | 'side';

export interface PlayerSpriteConfig {
  classId: CharacterClassId;
  weaponKind: WeaponKind;
  weaponDrawn: boolean;
  helmetStyle: HelmetStyle | null;
  armorStyle: ArmorStyle;
  blocking: boolean;
  sneaking: boolean;
  appearance?: PlayerAppearance;
}

export function inferWeaponKind(item: GameItem | null | undefined): WeaponKind {
  if (!item) return 'sword';
  if (item.weaponKind) return item.weaponKind;
  const n = item.name.toLowerCase();
  if (n.includes('arco')) return 'bow';
  if (n.includes('cajado') || n.includes('bordão')) return 'staff';
  if (n.includes('machado')) return 'axe';
  if (n.includes('adaga') || n.includes('sabre curto') || n.includes('estilete')) return 'dagger';
  return 'sword';
}

export function inferArmorStyle(item: GameItem | null | undefined, classId: CharacterClassId): ArmorStyle {
  if (item?.armorStyle) return item.armorStyle;
  const n = (item?.name || '').toLowerCase();
  if (n.includes('manto') || n.includes('túnica') || n.includes('arcano')) return 'robe';
  if (n.includes('couro') || n.includes('gibão')) return 'leather';
  if (n.includes('placas') || n.includes('couraça') || n.includes('aço')) return 'plate';
  if (n.includes('malha') || n.includes('escamas')) return 'brigandine';
  if (classId === 'nightblade' || classId === 'ranger') return 'leather';
  if (classId === 'battlemage') return 'robe';
  if (classId === 'templar') return 'plate';
  return 'brigandine';
}

export function inferHelmetStyle(item: GameItem | null | undefined): HelmetStyle | null {
  if (!item) return null;
  if (item.helmetStyle) return item.helmetStyle;
  const n = item.name.toLowerCase();
  if (n.includes('capuz')) return 'hood';
  if (n.includes('diadema') || n.includes('coroa') || n.includes('tiara')) return 'arcane_circlet';
  if (n.includes('real') || n.includes('dourad')) return 'royal_helm';
  if (n.includes('vigília') || n.includes('cavaleiro') || n.includes('fechado') || n.includes('alado')) return 'knight_helm';
  return 'iron_helm';
}

export function buildPlayerSpriteConfig(player: PlayerState): PlayerSpriteConfig {
  return {
    classId: player.classId,
    weaponKind: inferWeaponKind(player.equippedWeapon),
    weaponDrawn: player.weaponDrawn,
    helmetStyle: inferHelmetStyle(player.equippedHelmet),
    armorStyle: inferArmorStyle(player.equippedArmor, player.classId),
    blocking: player.blocking,
    sneaking: player.sneaking,
    appearance: player.appearance,
  };
}

// =========================================================================
// Realistic Dark-Fantasy Pixel Art Class Sprite Atlas Loader & Extractor
// =========================================================================

const REF_H = 128;

interface ExtractedPoseSet {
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

const classPoseCache = new Map<CharacterClassId, ExtractedPoseSet>();
let classLoadPromise: Promise<void> | null = null;

function loadRawImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function keyOutChromaGreen(data: Uint8ClampedArray, w: number, h: number) {
  const total = w * h;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isGreenBg = (x: number, y: number) => {
    const idx = (y * w + x) * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    return g > 88 && g - Math.max(r, b) > 34;
  };

  const enqueue = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const vi = y * w + x;
    if (visited[vi] || !isGreenBg(x, y)) return;
    visited[vi] = 1;
    queue[tail++] = vi;
  };

  for (let x = 0; x < w; x++) {
    enqueue(x, 0);
    enqueue(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueue(0, y);
    enqueue(w - 1, y);
  }

  while (head < tail) {
    const vi = queue[head++];
    const x = vi % w;
    const y = (vi / w) | 0;
    data[vi * 4 + 3] = 0;
    enqueue(x + 1, y);
    enqueue(x - 1, y);
    enqueue(x, y + 1);
    enqueue(x, y - 1);
  }

  // Clean subtle JPEG green-spill fringe ONLY on pixels bordering transparent background;
  // black outlines and dark steel armor are completely untouched.
  for (let pass = 0; pass < 2; pass++) {
    const toClear: number[] = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const vi = y * w + x;
        const idx = vi * 4;
        if (data[idx + 3] === 0) continue;
        const nearClear =
          data[((y - 1) * w + x) * 4 + 3] === 0 ||
          data[((y + 1) * w + x) * 4 + 3] === 0 ||
          data[(y * w + x - 1) * 4 + 3] === 0 ||
          data[(y * w + x + 1) * 4 + 3] === 0;
        if (!nearClear) continue;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const diff = g - Math.max(r, b);
        if (diff > 20 && r < 70 && b < 70) {
          toClear.push(vi);
        } else if (diff > 4) {
          data[idx + 1] = Math.min(g, Math.round((r + b) * 0.52));
        }
      }
    }
    for (const vi of toClear) {
      data[vi * 4 + 3] = 0;
    }
  }
}

function keyOutBlackGrid(
  data: Uint8ClampedArray,
  w: number,
  h: number,
  cols: number,
  rows: number
) {
  const total = w * h;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  // Strict near-black check so dark armor/cloth/leather (RGB >= 14) is never treated as background
  const isPureBg = (x: number, y: number) => {
    const idx = (y * w + x) * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const maxC = Math.max(r, g, b);
    return maxC <= 11 && maxC - Math.min(r, g, b) <= 6;
  };

  // Require >= 2px clearance on orthogonal neighbors so flood-fill CANNOT leak through 1px black outlines
  const hasClearance = (x: number, y: number) => {
    if (!isPureBg(x, y)) return false;
    if (x > 0 && Math.max(data[(y * w + x - 1) * 4], data[(y * w + x - 1) * 4 + 1], data[(y * w + x - 1) * 4 + 2]) > 15) return false;
    if (x < w - 1 && Math.max(data[(y * w + x + 1) * 4], data[(y * w + x + 1) * 4 + 1], data[(y * w + x + 1) * 4 + 2]) > 15) return false;
    if (y > 0 && Math.max(data[((y - 1) * w + x) * 4], data[((y - 1) * w + x) * 4 + 1], data[((y - 1) * w + x) * 4 + 2]) > 15) return false;
    if (y < h - 1 && Math.max(data[((y + 1) * w + x) * 4], data[((y + 1) * w + x) * 4 + 1], data[((y + 1) * w + x) * 4 + 2]) > 15) return false;
    return true;
  };

  const enqueue = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const vi = y * w + x;
    if (visited[vi] || !hasClearance(x, y)) return;
    visited[vi] = 1;
    queue[tail++] = vi;
  };

  for (let x = 0; x < w; x++) {
    enqueue(x, 0);
    enqueue(x, h - 1);
    for (let r = 1; r < rows; r++) {
      enqueue(x, Math.round((r * h) / rows));
    }
  }
  for (let y = 0; y < h; y++) {
    enqueue(0, y);
    enqueue(w - 1, y);
    for (let c = 1; c < cols; c++) {
      enqueue(Math.round((c * w) / cols), y);
    }
  }

  while (head < tail) {
    const vi = queue[head++];
    const x = vi % w;
    const y = (vi / w) | 0;
    data[vi * 4 + 3] = 0;
    enqueue(x + 1, y);
    enqueue(x - 1, y);
    enqueue(x, y + 1);
    enqueue(x, y - 1);
  }

  // Single 1px cleanup ONLY for pure black background pixels (maxC <= 9) directly bordering transparent void;
  // preserves 100% of dark outlines and dark shadows inside the sprite!
  const edgeClear: number[] = [];
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const vi = y * w + x;
      const idx = vi * 4;
      if (data[idx + 3] === 0) continue;
      const maxC = Math.max(data[idx], data[idx + 1], data[idx + 2]);
      if (maxC > 9) continue;
      if (
        data[((y - 1) * w + x) * 4 + 3] === 0 ||
        data[((y + 1) * w + x) * 4 + 3] === 0 ||
        data[(y * w + x - 1) * 4 + 3] === 0 ||
        data[(y * w + x + 1) * 4 + 3] === 0
      ) {
        edgeClear.push(vi);
      }
    }
  }
  for (const vi of edgeClear) {
    data[vi * 4 + 3] = 0;
  }
}

function findCellBounds(
  data: Uint8ClampedArray,
  imgW: number,
  x0: number,
  y0: number,
  cw: number,
  ch: number
): { x: number; y: number; w: number; h: number } | null {
  let minX = x0 + cw;
  let minY = y0 + ch;
  let maxX = x0 - 1;
  let maxY = y0 - 1;

  for (let y = y0; y < y0 + ch; y++) {
    for (let x = x0; x < x0 + cw; x++) {
      if (data[(y * imgW + x) * 4 + 3] > 25) {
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

function normalizeBoxesToCanvas(
  srcCanvas: HTMLCanvasElement,
  boxes: ({ x: number; y: number; w: number; h: number } | null)[],
  cols: number,
  rows: number,
  standingRefIndices: number[]
): { canvas: HTMLCanvasElement; frames: (SpriteFrame | null)[] } {
  const heights = standingRefIndices
    .map((idx) => boxes[idx]?.h ?? 0)
    .filter((v) => v > 20)
    .sort((a, b) => a - b);
  const standRefH = heights.length > 0 ? heights[Math.floor(heights.length / 2)] : Math.round(srcCanvas.height / rows);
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
    const fitScale = Math.min(scale, (slotW - 6) / Math.max(1, box.w), (slotH - 6) / Math.max(1, box.h));
    const targetW = Math.max(16, Math.round(box.w * fitScale));
    const targetH = Math.max(16, Math.round(box.h * fitScale));
    const dx = col * slotW + Math.floor((slotW - targetW) / 2);
    const dy = (row + 1) * slotH - targetH - 4;
    octx.drawImage(srcCanvas, box.x, box.y, box.w, box.h, dx, dy, targetW, targetH);
    return { x: dx, y: dy, w: targetW, h: targetH, baselineOffset: 0 };
  });

  return { canvas: outCanvas, frames };
}

function extractGridAtlas(
  img: HTMLImageElement,
  cols: number,
  rows: number,
  standingRefIndices: number[]
): { canvas: HTMLCanvasElement; frames: (SpriteFrame | null)[] } {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const sctx = srcCanvas.getContext('2d')!;
  sctx.drawImage(img, 0, 0);

  const imgData = sctx.getImageData(0, 0, w, h);
  keyOutBlackGrid(imgData.data, w, h, cols, rows);
  sctx.putImageData(imgData, 0, 0);

  const boxes: ({ x: number; y: number; w: number; h: number } | null)[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx0 = Math.round((c * w) / cols);
      const cy0 = Math.round((r * h) / rows);
      const cx1 = Math.round(((c + 1) * w) / cols);
      const cy1 = Math.round(((r + 1) * h) / rows);
      boxes.push(findCellBounds(imgData.data, w, cx0, cy0, cx1 - cx0, cy1 - cy0));
    }
  }

  return normalizeBoxesToCanvas(srcCanvas, boxes, cols, rows, standingRefIndices);
}

function extractChromaRowIslandAtlas(
  img: HTMLImageElement,
  standingRefIndices: number[]
): { canvas: HTMLCanvasElement; frames: SpriteFrame[] } {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const sctx = srcCanvas.getContext('2d')!;
  sctx.drawImage(img, 0, 0);

  const imgData = sctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  keyOutChromaGreen(d, w, h);
  sctx.putImageData(imgData, 0, 0);

  // Detect horizontal row bands cleanly by scanning opaque pixel counts per scanline
  const rowHasPx = new Uint8Array(h);
  for (let y = 0; y < h; y++) {
    let cnt = 0;
    for (let x = 0; x < w; x++) {
      if (d[(y * w + x) * 4 + 3] > 25) cnt++;
    }
    rowHasPx[y] = cnt > 4 ? 1 : 0;
  }

  const rowBands: { y0: number; y1: number }[] = [];
  let inBand = false;
  let bStart = 0;
  for (let y = 0; y < h; y++) {
    if (rowHasPx[y] && !inBand) {
      inBand = true;
      bStart = y;
    } else if (!rowHasPx[y] && inBand) {
      if (y - bStart > 20) rowBands.push({ y0: bStart, y1: y - 1 });
      inBand = false;
    }
  }
  if (inBand && h - bStart > 20) rowBands.push({ y0: bStart, y1: h - 1 });

  // Inside each row band, detect horizontally separated sprite islands
  const boxes: { x: number; y: number; w: number; h: number }[] = [];
  for (const band of rowBands) {
    const colHasPx = new Uint8Array(w);
    for (let x = 0; x < w; x++) {
      let cnt = 0;
      for (let y = band.y0; y <= band.y1; y++) {
        if (d[(y * w + x) * 4 + 3] > 25) cnt++;
      }
      colHasPx[x] = cnt > 2 ? 1 : 0;
    }

    let inCol = false;
    let cStart = 0;
    let emptyRun = 0;
    for (let x = 0; x < w; x++) {
      if (colHasPx[x]) {
        if (!inCol) {
          inCol = true;
          cStart = x;
        }
        emptyRun = 0;
      } else if (inCol) {
        emptyRun++;
        if (emptyRun >= 8) {
          const endX = x - emptyRun;
          if (endX - cStart > 16) {
            const box = findCellBounds(d, w, cStart, band.y0, endX - cStart + 1, band.y1 - band.y0 + 1);
            if (box) boxes.push(box);
          }
          inCol = false;
          emptyRun = 0;
        }
      }
    }
    if (inCol && w - 1 - cStart > 16) {
      const box = findCellBounds(d, w, cStart, band.y0, w - cStart, band.y1 - band.y0 + 1);
      if (box) boxes.push(box);
    }
  }

  const cols = 5;
  const rows = Math.max(1, Math.ceil(boxes.length / cols));
  const norm = normalizeBoxesToCanvas(srcCanvas, boxes, cols, rows, standingRefIndices);
  return {
    canvas: norm.canvas,
    frames: norm.frames.filter((f): f is SpriteFrame => f !== null),
  };
}

function buildFourByThreeSet(img: HTMLImageElement): ExtractedPoseSet {
  // Indices 0,1,2,4,5,6 are upright standing/walking poses
  const { canvas, frames } = extractGridAtlas(img, 4, 3, [0, 1, 2, 4, 5, 6]);
  const pick = (idxs: number[], fallback = 0): SpriteFrame[] => {
    const res = idxs.map((i) => frames[i]).filter((f): f is SpriteFrame => f !== null);
    if (res.length > 0) return res;
    const fb = frames[fallback] || frames.find((f): f is SpriteFrame => f !== null)!;
    return [fb];
  };

  return {
    canvas,
    frontIdle: pick([0]),
    frontWalk: pick([1, 0]),
    frontAttack: pick([3, 8]),
    backIdle: pick([4]),
    backWalk: pick([5, 4, 6, 4]),
    sideIdle: pick([2]),
    sideWalk: pick([2, 7]),
    sideAttack: pick([3, 8]),
    sneak: pick([9]),
    defend: pick([9]),
    hurt: pick([10]),
    die: pick([11]),
  };
}

function buildKnightNewSet(img: HTMLImageElement): ExtractedPoseSet {
  // Brand-new 5/5/4 Knight sheet on #00FF00 chroma-key green:
  // Row 0 (0..4): 0=front idle, 1=front walk, 2=side upright stride, 3=slash right, 4=slash left
  // Row 1 (5..9): 5=back idle, 6=back walk 1, 7=back walk 2, 8=side run right, 9=side sneak right
  // Row 2 (10..13): 10=side lunge attack, 11=shield defend, 12=hurt recoil, 13=fallen die
  const { canvas, frames } = extractChromaRowIslandAtlas(img, [0, 1, 5, 6, 7]);
  const pick = (idxs: number[]): SpriteFrame[] => {
    const res = idxs.map((i) => frames[i]).filter((f): f is SpriteFrame => Boolean(f));
    return res.length > 0 ? res : [frames[0]];
  };

  return {
    canvas,
    frontIdle: pick([0]),
    frontWalk: pick([1, 0]),
    frontAttack: pick([3, 4]),
    backIdle: pick([5]),
    backWalk: pick([6, 5, 7, 5]),
    sideIdle: pick([2]),
    sideWalk: pick([2, 8]),
    sideAttack: pick([10, 3]),
    sneak: pick([9]),
    defend: pick([11]),
    hurt: pick([12]),
    die: pick([13]),
  };
}

export async function preloadPlayerClassSheets(): Promise<void> {
  if (classLoadPromise) return classLoadPromise;
  classLoadPromise = (async () => {
    const entries: [CharacterClassId, string][] = [
      ['knight', knightSheetUrl],
      ['nightblade', nightbladeSheetUrl],
      ['battlemage', battlemageSheetUrl],
      ['pilgrim', pilgrimSheetUrl],
      ['ranger', rangerSheetUrl],
      ['templar', templarSheetUrl],
      ['barbarian', barbarianSheetUrl],
    ];
    await Promise.all(
      entries.map(async ([classId, url]) => {
        try {
          const img = await loadRawImage(url);
          const poseSet =
            classId === 'knight' ? buildKnightNewSet(img) : buildFourByThreeSet(img);
          classPoseCache.set(classId, poseSet);
        } catch (err) {
          console.warn(`Falha ao carregar spritesheet da classe ${classId}:`, err);
        }
      })
    );
  })();
  return classLoadPromise;
}

// Kick off eager background loading on client immediately
if (typeof window !== 'undefined') {
  void preloadPlayerClassSheets();
}

function selectPoseFromSet(
  set: ExtractedPoseSet,
  animName: SpriteAnimName,
  elapsed: number,
  view: PlayerViewDir,
  flipX: boolean,
  config: PlayerSpriteConfig
): { canvas: HTMLCanvasElement; frame: SpriteFrame; flipX: boolean } {
  let frames = set.frontIdle;
  let fps = 4;
  let loop = true;
  const isAttack =
    animName === 'ATTACK_SWORD' ||
    animName === 'ATTACK_OVERHEAD' ||
    animName === 'ATTACK_BOW' ||
    animName === 'CAST';
  const isWalk =
    animName === 'WALK' ||
    animName === 'WALK_FORWARD' ||
    animName === 'WALK_BACK' ||
    animName === 'RUN';

  if (animName === 'DIE') {
    frames = set.die;
    fps = 6;
    loop = false;
  } else if (animName === 'HURT' || animName === 'PAIN') {
    frames = set.hurt;
    fps = 8;
    loop = false;
  } else if (animName === 'SNEAK' || animName === 'PICK_UP' || config.sneaking) {
    frames = set.sneak;
    fps = 5;
  } else if (animName === 'DEFEND' || config.blocking) {
    frames = view === 'back' ? set.backIdle : set.defend;
    fps = 5;
  } else if (isAttack) {
    // Attack animations: unarmed punch strike when weapon is sheathed, or directional slashes
    if (!config.weaponDrawn) {
      frames = set.sneak.length > 0 ? set.sneak : set.frontIdle;
      fps = 8;
      loop = false;
    } else {
      if (view === 'front') {
        frames = set.frontAttack;
      } else if (view === 'side') {
        frames = set.sideAttack;
      } else {
        frames = set.frontAttack.length > 1 ? set.frontAttack : set.sideAttack;
      }
      fps = 7;
      loop = false;
    }
  } else if (view === 'back') {
    if (isWalk || animName === 'JUMP') {
      frames = set.backWalk;
      fps = animName === 'RUN' ? 9 : 6.5;
    } else {
      frames = set.backIdle;
      fps = 3;
    }
  } else if (view === 'side') {
    if (isWalk || animName === 'JUMP') {
      frames = set.sideWalk;
      fps = animName === 'RUN' ? 9 : 6.5;
    } else if (animName === 'TURN_LEFT' || animName === 'TURN_RIGHT') {
      frames = [set.sideIdle[0], set.sideWalk[set.sideWalk.length - 1] ?? set.sideIdle[0]];
      fps = 4;
    } else if (animName === 'TALK' || animName === 'CHEER' || animName === 'SHOUT') {
      frames = [set.sideIdle[0], set.sideWalk[0] ?? set.sideIdle[0]];
      fps = 3.5;
    } else {
      frames = set.sideIdle;
      fps = 3;
    }
  } else {
    // Front view
    if (isWalk || animName === 'JUMP') {
      frames = set.frontWalk;
      fps = animName === 'RUN' ? 9 : 6;
    } else if (animName === 'TALK' || animName === 'CHEER' || animName === 'SHOUT') {
      frames = [set.frontIdle[0], set.frontWalk[0] ?? set.frontIdle[0]];
      fps = 3.5;
    } else {
      frames = set.frontIdle;
      fps = 3.5;
    }
  }

  let idx = Math.floor(elapsed * fps);
  if (loop) idx = ((idx % frames.length) + frames.length) % frames.length;
  else idx = Math.min(frames.length - 1, Math.max(0, idx));

  return {
    canvas: set.canvas,
    frame: frames[idx] || set.frontIdle[0],
    flipX,
  };
}

// =========================================================================
// Fallback Shaded Pixel Renderer & NPC Back-Views (96x128 1:1)
// =========================================================================

const CANVAS_W = 96;
const CANVAS_H = 128;

const FULL_FRAME: SpriteFrame = {
  x: 0,
  y: 0,
  w: CANVAS_W,
  h: CANVAS_H,
  baselineOffset: 0,
};

type RGB = readonly [number, number, number];
type MaterialKind = 'cloth' | 'leather' | 'mail' | 'plate' | 'fur' | 'skin' | 'hair' | 'wood' | 'gold' | 'flat';

function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : v | 0;
}

function hashPx(x: number, y: number, seed = 17): number {
  let h = Math.imul(x + 374761393, 668265263) ^ Math.imul(y + 1274126177, 2246822519) ^ Math.imul(seed, 3266489917);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

interface ColorRamp {
  shadow: RGB;
  dark: RGB;
  mid: RGB;
  light: RGB;
  hi: RGB;
}

function makeRamp(base: RGB, warmShift = 0): ColorRamp {
  const [r, g, b] = base;
  return {
    shadow: [clampByte(r * 0.34), clampByte(g * 0.32), clampByte(b * 0.35)],
    dark: [clampByte(r * 0.62), clampByte(g * 0.6), clampByte(b * 0.63)],
    mid: [r, g, b],
    light: [
      clampByte(r * 1.24 + 12 + warmShift),
      clampByte(g * 1.22 + 10 + warmShift * 0.5),
      clampByte(b * 1.18 + 8),
    ],
    hi: [
      clampByte(r * 1.46 + 28 + warmShift),
      clampByte(g * 1.44 + 24 + warmShift * 0.6),
      clampByte(b * 1.38 + 20),
    ],
  };
}

function sampleRamp(ramp: ColorRamp, t: number): RGB {
  const c = t < 0 ? 0 : t > 1 ? 1 : t;
  const stops = [ramp.shadow, ramp.dark, ramp.mid, ramp.light, ramp.hi];
  const scaled = c * 4;
  const i = Math.min(3, Math.floor(scaled));
  const f = scaled - i;
  const a = stops[i];
  const b = stops[i + 1];
  return [
    clampByte(a[0] + (b[0] - a[0]) * f),
    clampByte(a[1] + (b[1] - a[1]) * f),
    clampByte(a[2] + (b[2] - a[2]) * f),
  ];
}

class PixelArtBuffer {
  readonly data = new Uint8ClampedArray(CANVAS_W * CANVAS_H * 4);

  setRaw(x: number, y: number, col: RGB, alpha = 255) {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= CANVAS_W || iy >= CANVAS_H) return;
    const idx = (iy * CANVAS_W + ix) * 4;
    this.data[idx] = col[0];
    this.data[idx + 1] = col[1];
    this.data[idx + 2] = col[2];
    this.data[idx + 3] = alpha;
  }

  shadePixel(x: number, y: number, ramp: ColorRamp, light: number, mat: MaterialKind) {
    let l = light;
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (mat === 'cloth') {
      const weave = ((ix + iy) & 1) === 0 ? 0.03 : -0.02;
      l += weave + (hashPx(ix, iy, 11) - 0.5) * 0.07;
    } else if (mat === 'leather') {
      l += (hashPx(ix, iy, 23) - 0.5) * 0.11;
    } else if (mat === 'plate') {
      if (l > 0.72) l += 0.16;
      else if (l < 0.3) l -= 0.08;
      l += (hashPx(ix, iy, 41) - 0.5) * 0.04;
    } else if (mat === 'fur') {
      l += Math.sin(ix * 1.4 + hashPx(ix >> 1, iy >> 1, 53) * 4) * 0.12 + (hashPx(ix, iy, 59) - 0.5) * 0.16;
    } else if (mat === 'hair') {
      l += Math.sin(ix * 1.9 + iy * 0.18) * 0.11 + (hashPx(ix, iy, 67) - 0.5) * 0.08;
    } else if (mat === 'gold') {
      if (l > 0.65) l += 0.22;
      l += (hashPx(ix, iy, 79) - 0.5) * 0.05;
    }
    this.setRaw(ix, iy, sampleRamp(ramp, l));
  }

  fillOval(
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    ramp: ColorRamp,
    mat: MaterialKind = 'cloth',
    lightBias = 0.52
  ) {
    const x0 = Math.floor(cx - rx - 1);
    const x1 = Math.ceil(cx + rx + 1);
    const y0 = Math.floor(cy - ry - 1);
    const y1 = Math.ceil(cy + ry + 1);
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const nx = (x - cx) / Math.max(0.5, rx);
        const ny = (y - cy) / Math.max(0.5, ry);
        const d2 = nx * nx + ny * ny;
        if (d2 <= 1.0) {
          const nz = Math.sqrt(Math.max(0, 1 - d2));
          const dot = -nx * 0.42 - ny * 0.45 + nz * 0.55;
          const light = lightBias + dot * 0.52 - (d2 > 0.78 ? 0.16 : 0);
          this.shadePixel(x, y, ramp, light, mat);
        }
      }
    }
  }

  fillCapsule(
    x0: number,
    y0: number,
    r0: number,
    x1: number,
    y1: number,
    r1: number,
    ramp: ColorRamp,
    mat: MaterialKind = 'cloth',
    lightOffset = 0
  ) {
    const pad = Math.ceil(Math.max(r0, r1)) + 2;
    const minX = Math.floor(Math.min(x0, x1) - pad);
    const maxX = Math.ceil(Math.max(x0, x1) + pad);
    const minY = Math.floor(Math.min(y0, y1) - pad);
    const maxY = Math.ceil(Math.max(y0, y1) + pad);
    const vx = x1 - x0;
    const vy = y1 - y0;
    const lenSq = vx * vx + vy * vy || 1;
    const len = Math.sqrt(lenSq);
    const pxN = -vy / len;
    const pyN = vx / len;

    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const wx = x - x0;
        const wy = y - y0;
        const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / lenSq));
        const cx = x0 + vx * t;
        const cy = y0 + vy * t;
        const r = r0 + (r1 - r0) * t;
        const dx = x - cx;
        const dy = y - cy;
        const dist = Math.hypot(dx, dy);
        if (dist <= r) {
          const across = (dx * pxN + dy * pyN) / Math.max(0.5, r);
          const radial = dist / Math.max(0.5, r);
          const nz = Math.sqrt(Math.max(0, 1 - radial * radial));
          const light = 0.5 + lightOffset - across * 0.28 + nz * 0.26 - radial * 0.14;
          this.shadePixel(x, y, ramp, light, mat);
        }
      }
    }
  }

  fillClothTrapezoid(
    topY: number,
    botY: number,
    topHalfW: number,
    botHalfW: number,
    cx: number,
    ramp: ColorRamp,
    mat: MaterialKind = 'cloth',
    foldCount = 4
  ) {
    const yStart = Math.round(topY);
    const yEnd = Math.round(botY);
    const h = Math.max(1, yEnd - yStart);
    for (let y = yStart; y <= yEnd; y++) {
      const ty = (y - yStart) / h;
      const halfW = topHalfW + (botHalfW - topHalfW) * ty;
      const xStart = Math.round(cx - halfW);
      const xEnd = Math.round(cx + halfW);
      for (let x = xStart; x <= xEnd; x++) {
        const nx = (x - cx) / Math.max(1, halfW);
        const fold = Math.sin(nx * Math.PI * foldCount + ty * 1.4) * 0.13 * (0.4 + ty * 0.6);
        const cyl = Math.sqrt(Math.max(0, 1 - nx * nx * 0.72));
        const rimDark = Math.abs(nx) > 0.85 ? -0.18 : 0;
        const light = 0.34 + cyl * 0.34 - nx * 0.16 + fold + rimDark;
        this.shadePixel(x, y, ramp, light, mat);
      }
    }
  }

  drawLine(x0: number, y0: number, x1: number, y1: number, width: number, ramp: ColorRamp, mat: MaterialKind = 'wood') {
    this.fillCapsule(x0, y0, width * 0.5, x1, y1, width * 0.5, ramp, mat);
  }

  applyCrispOutline(outlineCol: RGB = [20, 15, 12]) {
    const copy = new Uint8ClampedArray(this.data);
    for (let y = 0; y < CANVAS_H; y++) {
      for (let x = 0; x < CANVAS_W; x++) {
        const idx = (y * CANVAS_W + x) * 4;
        if (copy[idx + 3] > 20) continue;
        if (
          (x > 0 && copy[(y * CANVAS_W + (x - 1)) * 4 + 3] > 20) ||
          (x < CANVAS_W - 1 && copy[(y * CANVAS_W + (x + 1)) * 4 + 3] > 20) ||
          (y > 0 && copy[((y - 1) * CANVAS_W + x) * 4 + 3] > 20) ||
          (y < CANVAS_H - 1 && copy[((y + 1) * CANVAS_W + x) * 4 + 3] > 20)
        ) {
          this.data[idx] = outlineCol[0];
          this.data[idx + 1] = outlineCol[1];
          this.data[idx + 2] = outlineCol[2];
          this.data[idx + 3] = 255;
        }
      }
    }
  }

  toCanvas(): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;
    const ctx = canvas.getContext('2d')!;
    ctx.putImageData(new ImageData(this.data, CANVAS_W, CANVAS_H), 0, 0);
    return canvas;
  }
}

const SKIN_RAMP = makeRamp([198, 144, 108], 10);
const STEEL_RAMP = makeRamp([136, 145, 158]);
const DARK_IRON_RAMP = makeRamp([74, 80, 90]);
const GOLD_RAMP = makeRamp([198, 152, 64], 14);
const LEATHER_RAMP = makeRamp([104, 68, 42], 6);
const DARK_LEATHER_RAMP = makeRamp([68, 46, 30]);

const PALETTE_RAMPS: Record<PaletteVariant, ColorRamp> = {
  gold: makeRamp([146, 114, 58], 8),
  crimson: makeRamp([142, 48, 44]),
  cobalt: makeRamp([56, 86, 134]),
  emerald: makeRamp([56, 108, 66]),
  violet: makeRamp([96, 62, 122]),
  bone: makeRamp([138, 132, 118]),
};

export function getPlayerSpriteDrawSource(
  config: PlayerSpriteConfig,
  animName: SpriteAnimName,
  elapsedSeconds: number,
  view: PlayerViewDir,
  flipX = false
): { canvas: HTMLCanvasElement; frame: SpriteFrame; flipX: boolean } {
  // If player appearance is provided and character is unhelmeted (or wearing circlet), render the custom hero pixel art!
  if (config.appearance && (!config.helmetStyle || config.helmetStyle === 'arcane_circlet')) {
    const heroPoseSet = getOrCreateHeroPoseSet(config.appearance, config.classId, config.helmetStyle);
    return selectPoseFromSet(heroPoseSet, animName, elapsedSeconds, view, flipX, config);
  }

  const poseSet = classPoseCache.get(config.classId);
  if (poseSet) {
    return selectPoseFromSet(poseSet, animName, elapsedSeconds, view, flipX, config);
  }

  // Fallback silhouette while async sheet finishes initial decode
  const buf = new PixelArtBuffer();
  const cx = 48;
  const ramp = PALETTE_RAMPS.gold;
  buf.fillCapsule(cx - 6, 70, 5.2, cx - 7, 118, 4.0, DARK_LEATHER_RAMP, 'leather');
  buf.fillCapsule(cx + 6, 70, 5.2, cx + 7, 118, 4.0, DARK_LEATHER_RAMP, 'leather');
  buf.fillClothTrapezoid(34, 72, 13, 12, cx, ramp, 'cloth', 4);
  buf.fillOval(cx, 20, 6.5, 8.2, SKIN_RAMP, 'skin', 0.54);
  buf.applyCrispOutline();
  return { canvas: buf.toCanvas(), frame: FULL_FRAME, flipX };
}

// =========================================================================
// Back-View ("de costas") Sprites for Existing NPCs when walking away
// =========================================================================

const npcBackCache = new Map<string, HTMLCanvasElement>();

export function getNpcBackSpriteSource(
  spriteKind: NpcSpriteKind,
  palette: PaletteVariant,
  animName: SpriteAnimName,
  elapsedSeconds: number
): { canvas: HTMLCanvasElement; frame: SpriteFrame; flipX: boolean } {

  const frame = Math.floor(elapsedSeconds * 7) % 4;
  const key = `npc_back_hd|${spriteKind}|${palette}|${animName}|${frame}`;
  let canvas = npcBackCache.get(key);
  if (canvas) {
    return { canvas, frame: FULL_FRAME, flipX: false };
  }
  if (npcBackCache.size > 200) npcBackCache.clear();

  const buf = new PixelArtBuffer();
  const accRamp = PALETTE_RAMPS[palette] || PALETTE_RAMPS.gold;
  const cx = 48;
  const isWalking =
    animName === 'WALK' ||
    animName === 'WALK_FORWARD' ||
    animName === 'WALK_BACK' ||
    animName === 'RUN';
  const lLift = isWalking && frame % 4 === 0 ? -4 : isWalking && frame % 4 === 2 ? 1 : 0;
  const rLift = isWalking && frame % 4 === 2 ? -4 : isWalking && frame % 4 === 0 ? 1 : 0;
  const bob = isWalking && frame % 2 === 0 ? -2 : 0;

  const headY = 20 + bob;
  const shoulderY = headY + 14;
  const waistY = shoulderY + 23;
  const hipY = waistY + 7;
  const kneeY = hipY + 19;
  const footY = 119;

  if (spriteKind === 'warrior') {
    buf.fillCapsule(cx - 6, hipY, 5.2, cx - 7, kneeY + lLift, 4.4, DARK_IRON_RAMP, 'plate', -0.05);
    buf.fillCapsule(cx - 7, kneeY + lLift, 4.3, cx - 7.5, footY + lLift, 3.8, DARK_LEATHER_RAMP, 'leather');
    buf.fillCapsule(cx + 6, hipY, 5.2, cx + 7, kneeY + rLift, 4.4, DARK_IRON_RAMP, 'plate', 0.05);
    buf.fillCapsule(cx + 7, kneeY + rLift, 4.3, cx + 7.5, footY + rLift, 3.8, DARK_LEATHER_RAMP, 'leather');

    buf.fillClothTrapezoid(shoulderY, waistY + 16, 13.5, 17, cx, accRamp, 'cloth', 5);
    buf.fillOval(cx - 12, shoulderY + 2, 4.8, 3.8, STEEL_RAMP, 'plate', 0.56);
    buf.fillOval(cx + 12, shoulderY + 2, 4.8, 3.8, STEEL_RAMP, 'plate', 0.58);
    buf.fillCapsule(cx - 13, shoulderY + 3, 3.6, cx - 16, shoulderY + 24 + lLift * 0.8, 2.7, STEEL_RAMP, 'plate');
    buf.fillCapsule(cx + 13, shoulderY + 3, 3.6, cx + 16, shoulderY + 24 + rLift * 0.8, 2.7, STEEL_RAMP, 'plate');
    buf.fillOval(cx, headY - 1, 7.2, 8.2, STEEL_RAMP, 'plate', 0.55);
    buf.fillOval(cx, headY - 9, 2.2, 3.8, accRamp, 'fur', 0.58);
  } else if (spriteKind === 'peasant_woman' || spriteKind === 'noble_woman') {
    const isNoble = spriteKind === 'noble_woman';
    buf.fillOval(cx - 6, footY - 2 + lLift, 3.8, 2.6, DARK_LEATHER_RAMP, 'leather', 0.44);
    buf.fillOval(cx + 6, footY - 2 + rLift, 3.8, 2.6, DARK_LEATHER_RAMP, 'leather', 0.48);

    buf.fillClothTrapezoid(waistY, footY - 4, 11.5, 16.5, cx, accRamp, 'cloth', 6);
    if (!isNoble) {
      buf.drawLine(cx - 8, waistY + 1, cx + 8, waistY + 1, 2.8, makeRamp([204, 194, 172]), 'cloth');
      buf.fillOval(cx, waistY + 2, 3.4, 2.2, makeRamp([204, 194, 172]), 'cloth', 0.6);
      buf.drawLine(cx - 1.5, waistY + 3, cx - 3, waistY + 12, 1.8, makeRamp([190, 180, 158]), 'cloth');
      buf.drawLine(cx + 1.5, waistY + 3, cx + 3, waistY + 12, 1.8, makeRamp([190, 180, 158]), 'cloth');
    } else {
      buf.drawLine(cx - 10, waistY + 1, cx + 10, waistY + 1, 2.6, GOLD_RAMP, 'gold');
    }

    const bodiceRamp = isNoble ? accRamp : makeRamp([202, 192, 172]);
    buf.fillClothTrapezoid(shoulderY, waistY, 11.5, 10, cx, bodiceRamp, 'cloth', 4);
    buf.fillClothTrapezoid(shoulderY + 1, shoulderY + 11, 12.2, 11, cx, accRamp, 'cloth', 4);

    buf.fillCapsule(cx - 11.5, shoulderY + 3, 3.0, cx - 14.5, shoulderY + 22 + lLift * 0.8, 2.3, bodiceRamp, 'cloth');
    buf.fillCapsule(cx + 11.5, shoulderY + 3, 3.0, cx + 14.5, shoulderY + 22 + rLift * 0.8, 2.3, bodiceRamp, 'cloth');
    buf.fillOval(cx - 14.5, shoulderY + 24 + lLift * 0.8, 2.2, 2.4, SKIN_RAMP, 'skin', 0.52);
    buf.fillOval(cx + 14.5, shoulderY + 24 + rLift * 0.8, 2.2, 2.4, SKIN_RAMP, 'skin', 0.56);

    const wHair = isNoble ? makeRamp([74, 44, 30]) : makeRamp([112, 68, 40]);
    buf.fillCapsule(cx, headY + 6, 2.8, cx, headY + 12, 3.2, SKIN_RAMP, 'skin');
    buf.fillOval(cx, headY - 1, 6.6, 7.6, wHair, 'hair', 0.52);
    buf.fillOval(cx, headY + 2, 4.2, 3.8, wHair, 'hair', 0.44);
    buf.fillOval(cx, headY + 1, 1.8, 1.8, isNoble ? GOLD_RAMP : makeRamp([216, 206, 184]), 'cloth', 0.7);
  } else {
    const isElder = spriteKind === 'townsfolk_elder';
    const tunicRamp = isElder ? accRamp : makeRamp([96, 102, 48]);
    const pantsRamp = isElder ? makeRamp([58, 58, 54]) : makeRamp([94, 72, 54]);
    const hairRamp = isElder ? makeRamp([172, 178, 184]) : makeRamp([82, 54, 34]);

    buf.fillCapsule(cx - 6, hipY, 5.2, cx - 7, kneeY + lLift, 4.3, pantsRamp, 'cloth', -0.04);
    buf.fillCapsule(cx - 7, kneeY + lLift, 4.1, cx - 7.5, footY + lLift, 3.6, LEATHER_RAMP, 'leather');
    buf.fillCapsule(cx + 6, hipY, 5.2, cx + 7, kneeY + rLift, 4.3, pantsRamp, 'cloth', 0.04);
    buf.fillCapsule(cx + 7, kneeY + rLift, 4.1, cx + 7.5, footY + rLift, 3.6, LEATHER_RAMP, 'leather');

    buf.fillClothTrapezoid(shoulderY, waistY, 12.8, 11.0, cx, tunicRamp, 'cloth', 4);
    buf.fillClothTrapezoid(waistY, waistY + (isElder ? 22 : 14), 11.0, 12.8, cx, tunicRamp, 'cloth', 5);
    buf.drawLine(cx - 10.5, waistY, cx + 10.5, waistY, 2.8, DARK_LEATHER_RAMP, 'leather');
    if (isElder) {
      buf.drawLine(cx - 8, shoulderY + 1, cx + 9, waistY + 4, 2.4, LEATHER_RAMP, 'leather');
    }

    buf.fillCapsule(cx - 12.5, shoulderY + 3, 3.5, cx - 15.5, shoulderY + 23 + lLift * 0.8, 2.6, tunicRamp, 'cloth');
    buf.fillCapsule(cx + 12.5, shoulderY + 3, 3.5, cx + 15.5, shoulderY + 23 + rLift * 0.8, 2.6, tunicRamp, 'cloth');
    buf.fillOval(cx - 15.5, shoulderY + 25 + lLift * 0.8, 2.4, 2.6, SKIN_RAMP, 'skin', 0.52);
    buf.fillOval(cx + 15.5, shoulderY + 25 + rLift * 0.8, 2.4, 2.6, SKIN_RAMP, 'skin', 0.56);

    buf.fillCapsule(cx, headY + 6, 3.0, cx, headY + 12, 3.6, SKIN_RAMP, 'skin');
    buf.fillOval(cx - 6.2, headY + 1, 1.3, 2.0, SKIN_RAMP, 'skin', 0.36);
    buf.fillOval(cx + 6.2, headY + 1, 1.3, 2.0, SKIN_RAMP, 'skin', 0.42);
    buf.fillOval(cx, headY - 0.5, 6.8, 8.0, hairRamp, 'hair', 0.54);
  }

  buf.applyCrispOutline();
  canvas = buf.toCanvas();
  npcBackCache.set(key, canvas);
  return { canvas, frame: FULL_FRAME, flipX: false };
}
