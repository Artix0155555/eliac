// =========================================================================
// Dark Fantasy Pixel Art Atlas Loader & Sprite Extractor
// Source: /assets/aistudio/Atlas_de_Fantasia_Sombria_em_Pixel_Art_a8cc2597.png
// =========================================================================

export const DARK_FANTASY_ATLAS_URL =
  '/assets/aistudio/Atlas_de_Fantasia_Sombria_em_Pixel_Art_a8cc2597.png';

import darkPineTreeUrl from '../assets/images/dark_pine_tree_1796016145361.jpg';
import snowPineTreeUrl from '../assets/images/snow_pine_tree_1796016146324.jpg';

export interface DarkFantasyAtlas {
  ready: boolean;
  textures: {
    wildflowerGrass: HTMLCanvasElement;
    cobblestone: HTMLCanvasElement;
    dirtTrail: HTMLCanvasElement;
    denseForestGrass: HTMLCanvasElement;
    rockyDirt: HTMLCanvasElement;
    mossyStone: HTMLCanvasElement;
  };
  props: {
    oakTree: HTMLCanvasElement;
    slenderTree: HTMLCanvasElement;
    deadTree: HTMLCanvasElement;
    pineTree: HTMLCanvasElement;
    snowPineTree: HTMLCanvasElement;
    obelisk: HTMLCanvasElement;
    smallObelisk: HTMLCanvasElement;
    crystalAltar: HTMLCanvasElement;
    ruinArch: HTMLCanvasElement;
    ruinPillar: HTMLCanvasElement;
    ruinBrokenArch: HTMLCanvasElement;
    mossyBoulders: HTMLCanvasElement;
    fallenLog: HTMLCanvasElement;
    stump: HTMLCanvasElement;
    purpleMushroom: HTMLCanvasElement;
    mushroomCluster: HTMLCanvasElement;
    lanternPost: HTMLCanvasElement;
    banner: HTMLCanvasElement;
    fence: HTMLCanvasElement;
    cart: HTMLCanvasElement;
    crate: HTMLCanvasElement;
    chest: HTMLCanvasElement;
    chestOpen: HTMLCanvasElement;
    bush: HTMLCanvasElement;
    purpleFlowerBush: HTMLCanvasElement;
    lavender: HTMLCanvasElement;
    fern: HTMLCanvasElement;
    tallGrass: HTMLCanvasElement;
  };
}

let cachedDarkFantasyAtlas: DarkFantasyAtlas | null = null;
let loadPromise: Promise<DarkFantasyAtlas> | null = null;

function loadImg(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = url;
  });
}

function extractSeamlessFloorTile(
  src: HTMLCanvasElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  targetSize = 64
): HTMLCanvasElement {
  // Inset safely by 12 pixels inside the tile boundary to avoid surrounding dark borders
  const inset = 12;
  const isx = sx + inset;
  const isy = sy + inset;
  const isw = Math.max(16, sw - inset * 2);
  const ish = Math.max(16, sh - inset * 2);

  const c = document.createElement('canvas');
  c.width = targetSize;
  c.height = targetSize;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(src, isx, isy, isw, ish, 0, 0, targetSize, targetSize);

  // Cross-fade outer borders to make the tile 100% seamlessly wrapable
  const imgData = ctx.getImageData(0, 0, targetSize, targetSize);
  const d = imgData.data;
  const borderW = 8;

  // Horizontal seamless wrap blend
  for (let y = 0; y < targetSize; y++) {
    for (let b = 0; b < borderW; b++) {
      const alpha = (borderW - b) / (borderW * 2);
      const lIdx = (y * targetSize + b) * 4;
      const rIdx = (y * targetSize + (targetSize - 1 - b)) * 4;

      const avgR = (d[lIdx] + d[rIdx]) * 0.5;
      const avgG = (d[lIdx + 1] + d[rIdx + 1]) * 0.5;
      const avgB = (d[lIdx + 2] + d[rIdx + 2]) * 0.5;

      d[lIdx] = Math.round(d[lIdx] * (1 - alpha) + avgR * alpha);
      d[lIdx + 1] = Math.round(d[lIdx + 1] * (1 - alpha) + avgG * alpha);
      d[lIdx + 2] = Math.round(d[lIdx + 2] * (1 - alpha) + avgB * alpha);

      d[rIdx] = Math.round(d[rIdx] * (1 - alpha) + avgR * alpha);
      d[rIdx + 1] = Math.round(d[rIdx + 1] * (1 - alpha) + avgG * alpha);
      d[rIdx + 2] = Math.round(d[rIdx + 2] * (1 - alpha) + avgB * alpha);
    }
  }

  // Vertical seamless wrap blend
  for (let x = 0; x < targetSize; x++) {
    for (let b = 0; b < borderW; b++) {
      const alpha = (borderW - b) / (borderW * 2);
      const tIdx = (b * targetSize + x) * 4;
      const bIdx = ((targetSize - 1 - b) * targetSize + x) * 4;

      const avgR = (d[tIdx] + d[bIdx]) * 0.5;
      const avgG = (d[tIdx + 1] + d[bIdx + 1]) * 0.5;
      const avgB = (d[tIdx + 2] + d[bIdx + 2]) * 0.5;

      d[tIdx] = Math.round(d[tIdx] * (1 - alpha) + avgR * alpha);
      d[tIdx + 1] = Math.round(d[tIdx + 1] * (1 - alpha) + avgG * alpha);
      d[tIdx + 2] = Math.round(d[tIdx + 2] * (1 - alpha) + avgB * alpha);

      d[bIdx] = Math.round(d[bIdx] * (1 - alpha) + avgR * alpha);
      d[bIdx + 1] = Math.round(d[bIdx + 1] * (1 - alpha) + avgG * alpha);
      d[bIdx + 2] = Math.round(d[bIdx + 2] * (1 - alpha) + avgB * alpha);
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return c;
}

function trimTransparentBounds(src: HTMLCanvasElement): HTMLCanvasElement {
  const w = src.width;
  const h = src.height;
  const ctx = src.getContext('2d')!;
  const d = ctx.getImageData(0, 0, w, h).data;
  let minX = w;
  let minY = h;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (d[(y * w + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) return src;
  if (minX === 0 && minY === 0 && maxX === w - 1 && maxY === h - 1) return src;
  const cw = maxX - minX + 1;
  const ch = maxY - minY + 1;
  const out = document.createElement('canvas');
  out.width = cw;
  out.height = ch;
  const octx = out.getContext('2d')!;
  octx.imageSmoothingEnabled = false;
  octx.drawImage(src, minX, minY, cw, ch, 0, 0, cw, ch);
  return out;
}

/**
 * Smart prop cutout using Breadth-First-Search (BFS) flood fill exclusively from the outer borders.
 * Marks `visited` at enqueue time so queue memory can never overflow and leave dark rectangles behind sprites.
 */
function extractSmartProp(
  src: HTMLCanvasElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = sw;
  c.height = sh;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(src, sx, sy, sw, sh, 0, 0, sw, sh);

  const imgData = ctx.getImageData(0, 0, sw, sh);
  const d = imgData.data;

  const isBackground = (r: number, g: number, b: number) => {
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    return lum < 30 && r < 29 && g < 31 && b < 42;
  };

  const visited = new Uint8Array(sw * sh);
  const queue = new Int32Array(sw * sh);
  let qHead = 0;
  let qTail = 0;

  const enqueue = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= sw || y >= sh) return;
    const idx = y * sw + x;
    if (visited[idx]) return;
    const p = idx * 4;
    if (!isBackground(d[p], d[p + 1], d[p + 2])) return;
    visited[idx] = 1;
    queue[qTail++] = idx;
  };

  for (let x = 0; x < sw; x++) {
    enqueue(x, 0);
    enqueue(x, sh - 1);
  }
  for (let y = 1; y < sh - 1; y++) {
    enqueue(0, y);
    enqueue(sw - 1, y);
  }

  while (qHead < qTail) {
    const idx = queue[qHead++];
    const x = idx % sw;
    const y = (idx / sw) | 0;
    d[idx * 4 + 3] = 0;

    enqueue(x - 1, y);
    enqueue(x + 1, y);
    enqueue(x, y - 1);
    enqueue(x, y + 1);
  }

  // Defringe edge halo: clean transition pixels right at the edge of transparent areas
  for (let y = 1; y < sh - 1; y++) {
    for (let x = 1; x < sw - 1; x++) {
      const idx = y * sw + x;
      const p = idx * 4;
      if (d[p + 3] === 0) continue;

      const neighborTransparent =
        d[(idx - 1) * 4 + 3] === 0 ||
        d[(idx + 1) * 4 + 3] === 0 ||
        d[(idx - sw) * 4 + 3] === 0 ||
        d[(idx + sw) * 4 + 3] === 0;

      if (neighborTransparent) {
        const r = d[p];
        const g = d[p + 1];
        const b = d[p + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        if (lum < 34 && r < 30 && g < 32 && b < 46) {
          d[p + 3] = 0;
        }
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return trimTransparentBounds(c);
}

function extractStandaloneDarkSprite(img: HTMLImageElement, maxTargetH = 340): HTMLCanvasElement {
  const sw = img.naturalWidth;
  const sh = img.naturalHeight;
  const c = document.createElement('canvas');
  c.width = sw;
  c.height = sh;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, 0, 0);

  const imgData = ctx.getImageData(0, 0, sw, sh);
  const d = imgData.data;

  // Sample corner background color to accurately key out JPEG-encoded dark slate background
  const bgR = d[8];
  const bgG = d[9];
  const bgB = d[10];

  const isBg = (r: number, g: number, b: number) => {
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    return (
      (lum < 34 &&
        Math.abs(r - bgR) <= 16 &&
        Math.abs(g - bgG) <= 16 &&
        Math.abs(b - bgB) <= 18) ||
      (lum < 22 && r < 22 && g < 24 && b < 34)
    );
  };

  const visited = new Uint8Array(sw * sh);
  const queue = new Int32Array(sw * sh);
  let qHead = 0;
  let qTail = 0;

  const enqueue = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= sw || y >= sh) return;
    const idx = y * sw + x;
    if (visited[idx]) return;
    const p = idx * 4;
    if (!isBg(d[p], d[p + 1], d[p + 2])) return;
    visited[idx] = 1;
    queue[qTail++] = idx;
  };

  for (let x = 0; x < sw; x++) {
    enqueue(x, 0);
    enqueue(x, sh - 1);
  }
  for (let y = 1; y < sh - 1; y++) {
    enqueue(0, y);
    enqueue(sw - 1, y);
  }

  while (qHead < qTail) {
    const idx = queue[qHead++];
    const x = idx % sw;
    const y = (idx / sw) | 0;
    d[idx * 4 + 3] = 0;
    enqueue(x - 1, y);
    enqueue(x + 1, y);
    enqueue(x, y - 1);
    enqueue(x, y + 1);
  }

  // Clean 1px JPEG dark halo on outer edge only
  for (let y = 1; y < sh - 1; y++) {
    for (let x = 1; x < sw - 1; x++) {
      const idx = y * sw + x;
      const p = idx * 4;
      if (d[p + 3] === 0) continue;
      const nearClear =
        d[(idx - 1) * 4 + 3] === 0 ||
        d[(idx + 1) * 4 + 3] === 0 ||
        d[(idx - sw) * 4 + 3] === 0 ||
        d[(idx + sw) * 4 + 3] === 0;
      if (!nearClear) continue;
      const lum = 0.299 * d[p] + 0.587 * d[p + 1] + 0.114 * d[p + 2];
      if (lum < 34 && Math.abs(d[p] - bgR) <= 18 && Math.abs(d[p + 2] - bgB) <= 20) {
        d[p + 3] = 0;
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);

  // Tightly crop transparent padding so roots rest directly on floorLine
  let minX = sw;
  let minY = sh;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      if (d[(y * sw + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) return c;

  const cw = maxX - minX + 1;
  const ch = maxY - minY + 1;
  const scale = ch > maxTargetH ? maxTargetH / ch : 1;
  const out = document.createElement('canvas');
  out.width = Math.max(16, Math.round(cw * scale));
  out.height = Math.max(16, Math.round(ch * scale));
  const octx = out.getContext('2d')!;
  octx.imageSmoothingEnabled = false;
  octx.drawImage(c, minX, minY, cw, ch, 0, 0, out.width, out.height);
  return out;
}

export async function preloadDarkFantasyAtlas(): Promise<DarkFantasyAtlas> {
  if (cachedDarkFantasyAtlas) return cachedDarkFantasyAtlas;
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    try {
      const [img, pineImg, snowPineImg] = await Promise.all([
        loadImg(DARK_FANTASY_ATLAS_URL),
        loadImg(darkPineTreeUrl),
        loadImg(snowPineTreeUrl),
      ]);
      const w = img.naturalWidth || 1536;
      const h = img.naturalHeight || 1024;

      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = w;
      srcCanvas.height = h;
      const sctx = srcCanvas.getContext('2d')!;
      sctx.drawImage(img, 0, 0);

      const pineTree = extractStandaloneDarkSprite(pineImg, 340);
      const snowPineTree = extractStandaloneDarkSprite(snowPineImg, 340);

      // Floor tiles: extracted with safe insets and seamless 64x64 wrap blending
      const wildflowerGrass = extractSeamlessFloorTile(srcCanvas, 26, 26, 172, 172, 64);
      const cobblestone = extractSeamlessFloorTile(srcCanvas, 228, 26, 172, 172, 64);
      const dirtTrail = extractSeamlessFloorTile(srcCanvas, 428, 26, 172, 172, 64);
      const denseForestGrass = extractSeamlessFloorTile(srcCanvas, 628, 26, 172, 172, 64);
      const rockyDirt = extractSeamlessFloorTile(srcCanvas, 428, 226, 172, 172, 64);
      const mossyStone = extractSeamlessFloorTile(srcCanvas, 228, 226, 172, 172, 64);

      // Scenery and props: exact measured atlas coordinates with overflow-proof border flood-fill
      const oakTree = extractSmartProp(srcCanvas, 18, 410, 260, 380);
      const slenderTree = extractSmartProp(srcCanvas, 284, 410, 224, 348);
      const deadTree = extractSmartProp(srcCanvas, 500, 418, 190, 338);

      // Obelisk tip accurately starts at y = 32 with zero dark aura
      const obelisk = extractSmartProp(srcCanvas, 1045, 32, 295, 413);
      const smallObelisk = extractSmartProp(srcCanvas, 1365, 35, 115, 190);
      const crystalAltar = extractSmartProp(srcCanvas, 1390, 420, 110, 90);

      const ruinArch = extractSmartProp(srcCanvas, 1205, 487, 191, 164);
      const ruinPillar = extractSmartProp(srcCanvas, 1123, 598, 71, 123);
      const ruinBrokenArch = extractSmartProp(srcCanvas, 1366, 695, 146, 164);
      const mossyBoulders = extractSmartProp(srcCanvas, 1076, 785, 156, 90);

      const fallenLog = extractSmartProp(srcCanvas, 22, 890, 246, 105);
      const stump = extractSmartProp(srcCanvas, 282, 886, 132, 104);
      const purpleMushroom = extractSmartProp(srcCanvas, 429, 909, 58, 76);
      const mushroomCluster = extractSmartProp(srcCanvas, 600, 920, 60, 57);

      const lanternPost = extractSmartProp(srcCanvas, 855, 859, 112, 155);
      const banner = extractSmartProp(srcCanvas, 970, 853, 68, 148);
      const fence = extractSmartProp(srcCanvas, 1064, 906, 135, 88);
      const cart = extractSmartProp(srcCanvas, 1224, 890, 107, 107);
      const crate = extractSmartProp(srcCanvas, 1336, 931, 77, 66);
      const chest = extractSmartProp(srcCanvas, 1432, 909, 80, 80);

      // Render slightly opened lid variant for chest
      const chestOpen = document.createElement('canvas');
      chestOpen.width = chest.width;
      chestOpen.height = chest.height;
      const coCtx = chestOpen.getContext('2d')!;
      coCtx.drawImage(chest, 0, 0);
      coCtx.fillStyle = '#17120a';
      coCtx.fillRect(14, 18, chest.width - 28, 10);
      coCtx.fillStyle = '#e8b968';
      coCtx.fillRect(20, 21, 6, 4);
      coCtx.fillRect(32, 20, 8, 5);

      const bush = extractSmartProp(srcCanvas, 691, 550, 142, 107);
      const purpleFlowerBush = extractSmartProp(srcCanvas, 862, 551, 97, 94);
      const lavender = extractSmartProp(srcCanvas, 998, 636, 87, 139);
      const fern = extractSmartProp(srcCanvas, 487, 772, 101, 76);
      const tallGrass = extractSmartProp(srcCanvas, 978, 543, 92, 78);

      cachedDarkFantasyAtlas = {
        ready: true,
        textures: {
          wildflowerGrass,
          cobblestone,
          dirtTrail,
          denseForestGrass,
          rockyDirt,
          mossyStone,
        },
        props: {
          oakTree,
          slenderTree,
          deadTree,
          pineTree,
          snowPineTree,
          obelisk,
          smallObelisk,
          crystalAltar,
          ruinArch,
          ruinPillar,
          ruinBrokenArch,
          mossyBoulders,
          fallenLog,
          stump,
          purpleMushroom,
          mushroomCluster,
          lanternPost,
          banner,
          fence,
          cart,
          crate,
          chest,
          chestOpen,
          bush,
          purpleFlowerBush,
          lavender,
          fern,
          tallGrass,
        },
      };
      return cachedDarkFantasyAtlas;
    } catch (err) {
      console.warn('Falha ao carregar Atlas de Fantasia Sombria:', err);
      // Fallback empty atlas
      const empty = document.createElement('canvas');
      empty.width = 32;
      empty.height = 32;
      cachedDarkFantasyAtlas = {
        ready: false,
        textures: {
          wildflowerGrass: empty,
          cobblestone: empty,
          dirtTrail: empty,
          denseForestGrass: empty,
          rockyDirt: empty,
          mossyStone: empty,
        },
        props: {
          oakTree: empty,
          slenderTree: empty,
          deadTree: empty,
          pineTree: empty,
          snowPineTree: empty,
          obelisk: empty,
          smallObelisk: empty,
          crystalAltar: empty,
          ruinArch: empty,
          ruinPillar: empty,
          ruinBrokenArch: empty,
          mossyBoulders: empty,
          fallenLog: empty,
          stump: empty,
          purpleMushroom: empty,
          mushroomCluster: empty,
          lanternPost: empty,
          banner: empty,
          fence: empty,
          cart: empty,
          crate: empty,
          chest: empty,
          chestOpen: empty,
          bush: empty,
          purpleFlowerBush: empty,
          lavender: empty,
          fern: empty,
          tallGrass: empty,
        },
      };
      return cachedDarkFantasyAtlas;
    }
  })();

  return loadPromise;
}

export function getDarkFantasyAtlas(): DarkFantasyAtlas | null {
  return cachedDarkFantasyAtlas;
}

const uint32Cache = new Map<keyof DarkFantasyAtlas['textures'], Uint32Array>();

export function getDarkFantasyTextureUint32(
  name: keyof DarkFantasyAtlas['textures']
): Uint32Array | null {
  if (uint32Cache.has(name)) return uint32Cache.get(name)!;
  if (!cachedDarkFantasyAtlas?.ready) return null;

  const canvas = cachedDarkFantasyAtlas.textures[name];
  if (!canvas) return null;

  const ctx = canvas.getContext('2d')!;
  const imgData = ctx.getImageData(0, 0, 64, 64);
  const u32 = new Uint32Array(imgData.data.buffer);
  uint32Cache.set(name, u32);
  return u32;
}

// Automatically start preload on client
if (typeof window !== 'undefined') {
  void preloadDarkFantasyAtlas();
}
