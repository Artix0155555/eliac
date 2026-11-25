import skillVfxUrl from '../assets/images/skill_vfx_sheet_1795477280285.jpg';
import elementalVfxUrl from '../assets/images/elemental_vfx_sheet_1795477281101.jpg';
import type { SpriteFrame } from './spriteSheet';
import type { WorldVfxKind } from './types';

export type VfxSpriteKey =
  | 'fire_proj'
  | 'fire_burst'
  | 'slash'
  | 'heavy_slash'
  | 'holy'
  | 'frost_proj'
  | 'frost_burst'
  | 'shockwave'
  | 'shadow_proj'
  | 'shadow_burst';

interface ExtractedVfxSheet {
  canvas: HTMLCanvasElement;
  rows: SpriteFrame[][];
}

let skillVfxSheet: ExtractedVfxSheet | null = null;
let elementalVfxSheet: ExtractedVfxSheet | null = null;
let vfxLoadPromise: Promise<void> | null = null;

function loadRawImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function extractBlackGlowGrid(img: HTMLImageElement, cols: number, rows: number): ExtractedVfxSheet {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const sctx = srcCanvas.getContext('2d')!;
  sctx.drawImage(img, 0, 0);

  const imgData = sctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  // Luminance-to-alpha conversion so pure #000000 becomes 100% transparent
  // while glowing sparks, flames, ice shards, and slash arcs stay crisp and vibrant.
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const maxC = Math.max(r, g, b);
    if (maxC <= 14) {
      d[i + 3] = 0;
    } else {
      const lum = (maxC * 0.72 + ((r + g + b) / 3) * 0.28);
      const alpha = Math.min(255, Math.max(0, Math.round(((lum - 12) / 118) * 255)));
      d[i + 3] = alpha;
      // Gently un-premultiply darker edge pixels so they don't carry black halo
      if (maxC < 120 && alpha > 0) {
        const boost = Math.min(2.1, 145 / Math.max(16, maxC));
        d[i] = Math.min(255, Math.round(r * boost));
        d[i + 1] = Math.min(255, Math.round(g * boost));
        d[i + 2] = Math.min(255, Math.round(b * boost));
      }
    }
  }
  sctx.putImageData(imgData, 0, 0);

  const slotW = 148;
  const slotH = 148;
  const outCanvas = document.createElement('canvas');
  outCanvas.width = cols * slotW;
  outCanvas.height = rows * slotH;
  const octx = outCanvas.getContext('2d')!;
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'medium';

  const rowFrames: SpriteFrame[][] = [];

  for (let r = 0; r < rows; r++) {
    const rowArr: SpriteFrame[] = [];
    const cy0 = Math.round((r * h) / rows);
    const cy1 = Math.round(((r + 1) * h) / rows);
    for (let c = 0; c < cols; c++) {
      const cx0 = Math.round((c * w) / cols);
      const cx1 = Math.round(((c + 1) * w) / cols);

      let minX = cx1;
      let minY = cy1;
      let maxX = cx0 - 1;
      let maxY = cy0 - 1;
      for (let y = cy0; y < cy1; y++) {
        for (let x = cx0; x < cx1; x++) {
          if (d[(y * w + x) * 4 + 3] > 20) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (maxX >= minX && maxY >= minY) {
        const bw = maxX - minX + 1;
        const bh = maxY - minY + 1;
        const scale = Math.min((slotW - 12) / bw, (slotH - 12) / bh);
        const tw = Math.max(12, Math.round(bw * scale));
        const th = Math.max(12, Math.round(bh * scale));
        const dx = c * slotW + Math.floor((slotW - tw) / 2);
        const dy = r * slotH + Math.floor((slotH - th) / 2);
        octx.drawImage(srcCanvas, minX, minY, bw, bh, dx, dy, tw, th);
        rowArr.push({ x: dx, y: dy, w: tw, h: th, baselineOffset: 0 });
      }
    }
    rowFrames.push(rowArr);
  }

  return { canvas: outCanvas, rows: rowFrames };
}

export async function preloadVfxSheets(): Promise<void> {
  if (vfxLoadPromise) return vfxLoadPromise;
  vfxLoadPromise = (async () => {
    try {
      const [sImg, eImg] = await Promise.all([
        loadRawImage(skillVfxUrl),
        loadRawImage(elementalVfxUrl),
      ]);
      skillVfxSheet = extractBlackGlowGrid(sImg, 4, 3);
      elementalVfxSheet = extractBlackGlowGrid(eImg, 4, 3);
    } catch (err) {
      console.warn('Falha ao carregar spritesheets de efeitos:', err);
    }
  })();
  return vfxLoadPromise;
}

if (typeof window !== 'undefined') {
  void preloadVfxSheets();
}

export function getVfxDrawSource(
  kind: VfxSpriteKey | WorldVfxKind,
  progress01: number
): { canvas: HTMLCanvasElement; frame: SpriteFrame } | null {
  const p = Math.max(0, Math.min(0.999, progress01));

  const pick = (sheet: ExtractedVfxSheet | null, row: number, indices: number[]) => {
    if (!sheet) return null;
    const rFrames = sheet.rows[row];
    if (!rFrames || rFrames.length === 0) return null;
    const fIdx = indices[Math.min(indices.length - 1, Math.floor(p * indices.length))];
    const frame = rFrames[Math.min(rFrames.length - 1, fIdx)];
    return frame ? { canvas: sheet.canvas, frame } : null;
  };

  switch (kind) {
    case 'fire_proj':
      return pick(skillVfxSheet, 0, [0, 1]);
    case 'fire_burst':
      return pick(skillVfxSheet, 0, [2, 2, 3]);
    case 'slash':
      return pick(skillVfxSheet, 1, [0, 3]);
    case 'heavy_slash':
      return pick(skillVfxSheet, 1, [1, 2, 3]);
    case 'holy':
      return pick(skillVfxSheet, 2, [0, 1, 2, 3]);
    case 'frost_proj':
      return pick(elementalVfxSheet, 0, [0, 1]);
    case 'frost_burst':
      return pick(elementalVfxSheet, 0, [2, 2, 3]);
    case 'shockwave':
      return pick(elementalVfxSheet, 1, [0, 1, 2, 3]);
    case 'shadow_proj':
      return pick(elementalVfxSheet, 2, [0, 1]);
    case 'shadow_burst':
      return pick(elementalVfxSheet, 2, [2, 2, 3]);
    default:
      return null;
  }
}
