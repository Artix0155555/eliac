// =========================================================================
// Dark Fantasy Pixel Art Atlas Loader & Sprite Extractor
// Source: /assets/aistudio/Atlas_de_Fantasia_Sombria_em_Pixel_Art_a8cc2597.png
// =========================================================================

export const DARK_FANTASY_ATLAS_URL =
  '/assets/aistudio/Atlas_de_Fantasia_Sombria_em_Pixel_Art_a8cc2597.png';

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

function extractSolidTile(
  src: HTMLCanvasElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  targetSize = 64
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = targetSize;
  c.height = targetSize;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(src, sx, sy, sw, sh, 0, 0, targetSize, targetSize);
  return c;
}

function extractKeyedSprite(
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
  const total = sw * sh;

  // Key out background: dark shades near #0e0d13 or #13121a
  for (let i = 0; i < total; i++) {
    const idx = i * 4;
    const r = d[idx];
    const g = d[idx + 1];
    const b = d[idx + 2];
    if (r < 24 && g < 24 && b < 32 && Math.abs(r - g) < 14 && Math.abs(r - b) < 16) {
      d[idx + 3] = 0;
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return c;
}

export async function preloadDarkFantasyAtlas(): Promise<DarkFantasyAtlas> {
  if (cachedDarkFantasyAtlas) return cachedDarkFantasyAtlas;
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    try {
      const img = await loadImg(DARK_FANTASY_ATLAS_URL);
      const w = img.naturalWidth || 1536;
      const h = img.naturalHeight || 1024;

      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = w;
      srcCanvas.height = h;
      const sctx = srcCanvas.getContext('2d')!;
      sctx.drawImage(img, 0, 0);

      // Floor tiles (each 172x172 at top-left)
      const wildflowerGrass = extractSolidTile(srcCanvas, 26, 26, 172, 172, 64);
      const cobblestone = extractSolidTile(srcCanvas, 228, 26, 172, 172, 64);
      const dirtTrail = extractSolidTile(srcCanvas, 428, 26, 172, 172, 64);
      const denseForestGrass = extractSolidTile(srcCanvas, 628, 26, 172, 172, 64);
      const rockyDirt = extractSolidTile(srcCanvas, 428, 226, 172, 172, 64);
      const mossyStone = extractSolidTile(srcCanvas, 228, 226, 172, 172, 64);

      // Scenery and props (keyed out dark background)
      const oakTree = extractKeyedSprite(srcCanvas, 18, 410, 252, 335);
      const slenderTree = extractKeyedSprite(srcCanvas, 282, 414, 218, 331);
      const deadTree = extractKeyedSprite(srcCanvas, 508, 420, 192, 325);

      const obelisk = extractKeyedSprite(srcCanvas, 1045, 30, 295, 415);
      const smallObelisk = extractKeyedSprite(srcCanvas, 1365, 35, 115, 190);
      const crystalAltar = extractKeyedSprite(srcCanvas, 1390, 420, 110, 90);

      const ruinArch = extractKeyedSprite(srcCanvas, 1210, 470, 170, 165);
      const ruinPillar = extractKeyedSprite(srcCanvas, 1085, 485, 95, 110);
      const ruinBrokenArch = extractKeyedSprite(srcCanvas, 1360, 640, 135, 185);
      const mossyBoulders = extractKeyedSprite(srcCanvas, 1075, 760, 155, 85);

      const fallenLog = extractKeyedSprite(srcCanvas, 30, 860, 225, 110);
      const stump = extractKeyedSprite(srcCanvas, 280, 860, 130, 110);
      const purpleMushroom = extractKeyedSprite(srcCanvas, 420, 880, 165, 80);
      const mushroomCluster = extractKeyedSprite(srcCanvas, 675, 880, 140, 80);

      const lanternPost = extractKeyedSprite(srcCanvas, 865, 830, 90, 155);
      const banner = extractKeyedSprite(srcCanvas, 960, 830, 85, 150);
      const fence = extractKeyedSprite(srcCanvas, 1060, 880, 135, 90);
      const cart = extractKeyedSprite(srcCanvas, 1210, 865, 110, 105);
      const crate = extractKeyedSprite(srcCanvas, 1325, 905, 80, 65);
      const chest = extractKeyedSprite(srcCanvas, 1420, 885, 85, 85);

      // Render slightly opened lid variant for chest
      const chestOpen = document.createElement('canvas');
      chestOpen.width = chest.width;
      chestOpen.height = chest.height;
      const coCtx = chestOpen.getContext('2d')!;
      coCtx.drawImage(chest, 0, 0);
      coCtx.fillStyle = '#17120a';
      coCtx.fillRect(18, 22, chest.width - 36, 12);
      coCtx.fillStyle = '#e8b968';
      coCtx.fillRect(24, 26, 6, 4);
      coCtx.fillRect(36, 25, 8, 5);

      const bush = extractKeyedSprite(srcCanvas, 685, 535, 150, 110);
      const purpleFlowerBush = extractKeyedSprite(srcCanvas, 855, 540, 100, 100);
      const lavender = extractKeyedSprite(srcCanvas, 980, 620, 100, 135);
      const fern = extractKeyedSprite(srcCanvas, 470, 740, 125, 105);
      const tallGrass = extractKeyedSprite(srcCanvas, 965, 530, 90, 90);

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
