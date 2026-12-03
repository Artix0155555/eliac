import type { PlayerAppearance, PlayerGender, PlayerRace } from './types';
import compactPortraitsData from './compactPortraits.json';

export const MEDIEVAL_PORTRAIT_SHEET_URL =
  '/assets/aistudio/Folha_de_sprites_de_rostos_medievais_ba1f7da3.png';

export interface PortraitBox {
  id: number;
  row: number;
  col: number;
  cat: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export const PORTRAIT_BOXES: PortraitBox[] = compactPortraitsData as PortraitBox[];

export interface PortraitCategoryGroup {
  id: string;
  label: string;
  desc: string;
  portraitIds: number[];
}

export const PORTRAIT_CATEGORIES: PortraitCategoryGroup[] = [
  {
    id: 'male_human',
    label: 'Homens Humanos',
    desc: 'Cavaleiros, nobres, mercenários e combatentes',
    portraitIds: PORTRAIT_BOXES.filter((p) => p.row === 0 || p.row === 1).map((p) => p.id),
  },
  {
    id: 'female_human',
    label: 'Mulheres Humanas',
    desc: 'Guerreiras, donzelas nobres, arqueiras e ladinas',
    portraitIds: PORTRAIT_BOXES.filter((p) => p.row === 2 || p.row === 3).map((p) => p.id),
  },
  {
    id: 'elves',
    label: 'Elfos',
    desc: 'Altos elfos e batedores silvestres de feições finas e orelhas pontudas',
    portraitIds: PORTRAIT_BOXES.filter((p) => p.row === 4 || p.row === 5).map((p) => p.id),
  },
  {
    id: 'dark_elves',
    label: 'Dark Elfos (Dunmer)',
    desc: 'Cinzento ashen, olhos rubros e místicos das sombras de Morrowind e Iliac',
    portraitIds: PORTRAIT_BOXES.filter((p) => p.row === 6 || p.row === 7 || p.row === 8).map(
      (p) => p.id
    ),
  },
  {
    id: 'veterans_special',
    label: 'Veteranos & Conjuradores',
    desc: 'Monges arcanos, feiticeiros encapuzados e campeões calejados',
    portraitIds: PORTRAIT_BOXES.filter((p) => p.row === 9 || p.row === 10).map((p) => p.id),
  },
];

/**
 * Returns a recommended default portrait ID matching appearance
 */
export function getDefaultPortraitForAppearance(appearance?: PlayerAppearance): number {
  if (appearance?.portraitId !== undefined && appearance.portraitId >= 0 && appearance.portraitId < PORTRAIT_BOXES.length) {
    return appearance.portraitId;
  }
  const race = appearance?.race || 'humano';
  const gender = appearance?.gender || 'homem';

  if (race === 'dark_elf') {
    return gender === 'mulher' ? 104 : 102;
  }
  if (race === 'elfo') {
    return gender === 'mulher' ? 86 : 69;
  }
  // Humano
  return gender === 'mulher' ? 35 : 1;
}

/**
 * Returns filtered portrait IDs tailored to the player's gender & race
 */
export function getFilteredPortraitIds(
  gender: PlayerGender = 'homem',
  race: PlayerRace = 'humano'
): number[] {
  if (race === 'dark_elf') {
    // Rows 6, 7, 8
    const ids = PORTRAIT_BOXES.filter((p) => p.row === 6 || p.row === 7 || p.row === 8).map(
      (p) => p.id
    );
    return ids;
  }
  if (race === 'elfo') {
    // Rows 4, 5
    const ids = PORTRAIT_BOXES.filter((p) => p.row === 4 || p.row === 5).map((p) => p.id);
    return ids;
  }
  if (gender === 'mulher') {
    // Rows 2, 3
    const ids = PORTRAIT_BOXES.filter((p) => p.row === 2 || p.row === 3).map((p) => p.id);
    return ids;
  }
  // Homem humano: Rows 0, 1 + row 9
  const ids = PORTRAIT_BOXES.filter((p) => p.row === 0 || p.row === 1 || p.row === 9).map(
    (p) => p.id
  );
  return ids;
}

// =========================================================================
// Image Loader & Caching
// =========================================================================

let sheetImg: HTMLImageElement | null = null;
let sheetLoadingPromise: Promise<HTMLImageElement | null> | null = null;
const portraitCanvasCache = new Map<string, HTMLCanvasElement>();
const listeners: (() => void)[] = [];

export function subscribePortraitSheet(callback: () => void): () => void {
  listeners.push(callback);
  return () => {
    const idx = listeners.indexOf(callback);
    if (idx !== -1) listeners.splice(idx, 1);
  };
}

export function preloadPortraitSheet(): Promise<HTMLImageElement | null> {
  if (sheetImg) return Promise.resolve(sheetImg);
  if (sheetLoadingPromise) return sheetLoadingPromise;

  sheetLoadingPromise = new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      sheetImg = img;
      portraitCanvasCache.clear();
      listeners.forEach((cb) => {
        try {
          cb();
        } catch (e) {
          console.error(e);
        }
      });
      resolve(img);
    };
    img.onerror = (err) => {
      console.warn('Falha ao carregar folha de rostos medievais:', err);
      resolve(null);
    };
    img.src = MEDIEVAL_PORTRAIT_SHEET_URL;
  });

  return sheetLoadingPromise;
}

if (typeof window !== 'undefined') {
  void preloadPortraitSheet();
}

/**
 * Returns an offscreen canvas rendering the specified portrait crisp & scaled to targetSize
 */
export function getPortraitCanvas(
  portraitId: number,
  targetSize = 64
): HTMLCanvasElement | null {
  if (!sheetImg) {
    void preloadPortraitSheet();
    return null;
  }

  const box = PORTRAIT_BOXES[portraitId] || PORTRAIT_BOXES[0];
  const cacheKey = `${box.id}_${targetSize}`;
  const cached = portraitCanvasCache.get(cacheKey);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = targetSize;
  canvas.height = targetSize;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.imageSmoothingEnabled = false;

  // Background dark tone to avoid hard contrast gaps
  ctx.fillStyle = '#14100c';
  ctx.fillRect(0, 0, targetSize, targetSize);

  // Center crop inside square
  const aspect = box.w / box.h;
  let dw = targetSize;
  let dh = targetSize;
  if (aspect > 1) {
    dh = targetSize / aspect;
  } else {
    dw = targetSize * aspect;
  }
  const dx = Math.round((targetSize - dw) / 2);
  const dy = Math.round((targetSize - dh) / 2);

  ctx.drawImage(sheetImg, box.x, box.y, box.w, box.h, dx, dy, dw, dh);

  portraitCanvasCache.set(cacheKey, canvas);
  return canvas;
}
