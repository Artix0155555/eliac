import { useEffect, useRef, useState } from 'react';
import { Compass, Globe2, LocateFixed, X, ZoomIn, ZoomOut } from 'lucide-react';
import {
  getKingdomAtWorld,
  KINGDOM_DEFS,
  sampleInfiniteTerrainHeight,
} from '../game/kingdoms';
import type {
  DiscoveredLocation,
  DungeonFloor,
  KingdomId,
  PlayerState,
  Quest,
} from '../game/types';

interface AutomapModalProps {
  floor: DungeonFloor;
  player: PlayerState;
  revealedSecrets: { x: number; y: number; label: string }[];
  discoveredLocations?: DiscoveredLocation[];
  quests?: Quest[];
  worldSeed?: number;
  onFastTravel?: (loc: DiscoveredLocation) => void;
  onClose: () => void;
}

const MAP_W = 560;
const MAP_H = 310;

const KINGDOM_BADGE_COLORS: Record<KingdomId, string> = {
  daggerford: '#e8b968',
  wayrest: '#7cb5ec',
  wrothgar: '#d8e3ed',
  alikr: '#f0b85c',
  glenumbra: '#7bc48a',
  dragontail: '#e27268',
};

export function AutomapModal({
  floor,
  player,
  revealedSecrets,
  discoveredLocations = [],
  quests = [],
  worldSeed = 77421,
  onFastTravel,
  onClose,
}: AutomapModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1.35); // tiles per pixel
  const [centerCoord, setCenterCoord] = useState<{ x: number; y: number }>({
    x: player.x,
    y: player.y,
  });
  const [selectedLoc, setSelectedLoc] = useState<DiscoveredLocation | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = ctx.createImageData(MAP_W, MAP_H);
    const data = img.data;
    const halfW = MAP_W / 2;
    const halfH = MAP_H / 2;

    // Sample terrain + kingdoms at 2x2 pixel resolution for instant rendering
    for (let py = 0; py < MAP_H; py += 2) {
      const wy = centerCoord.y + (py - halfH) * zoomScale;
      for (let px = 0; px < MAP_W; px += 2) {
        const wx = centerCoord.x + (px - halfW) * zoomScale;

        let r = 34;
        let g = 48;
        let b = 30;

        // Daggerford heartland plaza check
        if (wx >= 10 && wx <= 54 && wy >= 10 && wy <= 54) {
          r = 68;
          g = 56;
          b = 42;
        } else {
          const kingdom = getKingdomAtWorld(worldSeed, wx, wy);
          const { biome, h } = sampleInfiniteTerrainHeight(worldSeed, wx, wy, kingdom);

          if (biome === 'water') {
            r = 26;
            g = 68;
            b = 98;
          } else if (biome === 'mountain') {
            const shade = Math.min(255, Math.floor(82 + h * 18));
            r = shade;
            g = shade - 4;
            b = shade - 8;
          } else if (biome === 'hills') {
            r = 76;
            g = 78;
            b = 52;
          } else if (biome === 'forest') {
            r = 36;
            g = 64;
            b = 38;
          } else if (biome === 'desert') {
            r = 166;
            g = 128;
            b = 70;
          } else if (biome === 'tundra') {
            r = 148;
            g = 162;
            b = 176;
          } else if (biome === 'swamp') {
            r = 42;
            g = 66;
            b = 52;
          } else if (biome === 'volcanic') {
            r = 68;
            g = 40;
            b = 36;
          } else {
            r = 56;
            g = 76;
            b = 42;
          }

          // World-spanning cardinal highways
          const onNSRoad = Math.abs(wx - (32.5 + Math.sin(wy * 0.06) * 4.5)) < 1.8;
          const onEWRoad = Math.abs(wy - (32.5 + Math.cos(wx * 0.06) * 4.5)) < 1.8;
          if ((onNSRoad || onEWRoad) && biome !== 'water') {
            r = Math.min(225, r + 48);
            g = Math.min(200, g + 38);
            b = Math.min(165, b + 22);
          }

          // Subtle kingdom border detection
          const kRight = getKingdomAtWorld(worldSeed, wx + zoomScale * 2, wy);
          const kDown = getKingdomAtWorld(worldSeed, wx, wy + zoomScale * 2);
          if (kRight !== kingdom || kDown !== kingdom) {
            r = Math.max(12, Math.floor(r * 0.45));
            g = Math.max(12, Math.floor(g * 0.45));
            b = Math.max(12, Math.floor(b * 0.45));
          }
        }

        // Subtle parchment vignette near edges
        const edgeDist = Math.max(
          Math.abs(px - halfW) / halfW,
          Math.abs(py - halfH) / halfH
        );
        if (edgeDist > 0.85) {
          const fade = 1 - (edgeDist - 0.85) * 2.2;
          r = Math.max(10, Math.floor(r * fade));
          g = Math.max(9, Math.floor(g * fade));
          b = Math.max(8, Math.floor(b * fade));
        }

        for (let oy = 0; oy < 2; oy++) {
          for (let ox = 0; ox < 2; ox++) {
            const idx = ((py + oy) * MAP_W + (px + ox)) * 4;
            data[idx] = r;
            data[idx + 1] = g;
            data[idx + 2] = b;
            data[idx + 3] = 255;
          }
        }
      }
    }
    ctx.putImageData(img, 0, 0);

    // Subtle cartographic grid lines
    ctx.strokeStyle = 'rgba(212, 163, 89, 0.08)';
    ctx.lineWidth = 1;
    for (let gx = 64; gx < MAP_W; gx += 64) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, MAP_H);
      ctx.stroke();
    }
    for (let gy = 64; gy < MAP_H; gy += 64) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(MAP_W, gy);
      ctx.stroke();
    }

    const toScreenX = (wx: number) => halfW + (wx - centerCoord.x) / zoomScale;
    const toScreenY = (wy: number) => halfH + (wy - centerCoord.y) / zoomScale;

    // Sample visible kingdoms & label each unique kingdom once near its screen centroid
    const kingdomAccum: Partial<
      Record<KingdomId, { sumX: number; sumY: number; count: number }>
    > = {};
    for (let sy = 28; sy < MAP_H - 20; sy += 36) {
      for (let sx = 40; sx < MAP_W - 40; sx += 48) {
        const wx = centerCoord.x + (sx - halfW) * zoomScale;
        const wy = centerCoord.y + (sy - halfH) * zoomScale;
        const k = getKingdomAtWorld(worldSeed, wx, wy);
        if (!kingdomAccum[k]) kingdomAccum[k] = { sumX: 0, sumY: 0, count: 0 };
        kingdomAccum[k]!.sumX += sx;
        kingdomAccum[k]!.sumY += sy;
        kingdomAccum[k]!.count += 1;
      }
    }

    ctx.font = 'bold 11px Cinzel, Georgia, serif';
    ctx.textAlign = 'center';
    (Object.keys(kingdomAccum) as KingdomId[]).forEach((kId) => {
      const acc = kingdomAccum[kId];
      if (!acc || acc.count < 2) return;
      const lx = acc.sumX / acc.count;
      const ly = acc.sumY / acc.count;
      const label = KINGDOM_DEFS[kId].name.toUpperCase();
      ctx.fillStyle = 'rgba(10, 8, 6, 0.72)';
      ctx.fillText(label, lx + 1, ly + 1);
      ctx.fillStyle = KINGDOM_BADGE_COLORS[kId];
      ctx.fillText(label, lx, ly);
    });

    // Plot revealed secrets
    for (const sec of revealedSecrets) {
      const sx = toScreenX(sec.x);
      const sy = toScreenY(sec.y);
      if (sx < 0 || sx > MAP_W || sy < 0 || sy > MAP_H) continue;
      ctx.fillStyle = '#f0cf6e';
      ctx.beginPath();
      ctx.arc(sx, sy, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Plot active quest markers
    for (const q of quests) {
      if (q.status !== 'active' || q.targetX === undefined || q.targetY === undefined) continue;
      const sx = toScreenX(q.targetX);
      const sy = toScreenY(q.targetY);
      if (sx < 6 || sx > MAP_W - 6 || sy < 6 || sy > MAP_H - 6) continue;
      ctx.strokeStyle = '#ffdf7a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(sx, sy, 7, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Plot discovered locations (Cities, Temples, Ruins, Dungeons)
    for (const loc of discoveredLocations) {
      const sx = toScreenX(loc.x);
      const sy = toScreenY(loc.y);
      if (sx < -10 || sx > MAP_W + 10 || sy < -10 || sy > MAP_H + 10) continue;

      const isSelected = selectedLoc?.id === loc.id;
      ctx.save();
      ctx.translate(sx, sy);

      if (loc.kind === 'city') {
        ctx.fillStyle = '#e8b968';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        ctx.fillRect(-5, -5, 10, 10);
        ctx.strokeRect(-5, -5, 10, 10);
      } else if (loc.kind === 'temple') {
        ctx.fillStyle = '#fbf5ea';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(6, 0);
        ctx.lineTo(0, 6);
        ctx.lineTo(-6, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (loc.kind === 'ruins') {
        ctx.fillStyle = '#a89a84';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(5.5, 4.5);
        ctx.lineTo(-5.5, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = '#d9534f';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      if (isSelected) {
        ctx.strokeStyle = '#fbf5ea';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.font = '10px Lora, Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
      ctx.fillText(loc.name, 1, -8);
      ctx.fillStyle = '#f2e7d5';
      ctx.fillText(loc.name, 0, -9);
      ctx.restore();
    }

    // Plot Player Marker & Facing Arrow
    const px = toScreenX(player.x);
    const py = toScreenY(player.y);
    if (px >= 0 && px <= MAP_W && py >= 0 && py <= MAP_H) {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(player.angle);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#0e0b08';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-5, -5);
      ctx.lineTo(-2.5, 0);
      ctx.lineTo(-5, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }, [centerCoord, discoveredLocations, player.angle, player.x, player.y, quests, revealedSecrets, selectedLoc, worldSeed, zoomScale]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * MAP_W;
    const clickY = ((e.clientY - rect.top) / rect.height) * MAP_H;
    const halfW = MAP_W / 2;
    const halfH = MAP_H / 2;

    let clickedLoc: DiscoveredLocation | null = null;
    let bestD = 16;
    for (const loc of discoveredLocations) {
      const sx = halfW + (loc.x - centerCoord.x) / zoomScale;
      const sy = halfH + (loc.y - centerCoord.y) / zoomScale;
      const d = Math.hypot(clickX - sx, clickY - sy);
      if (d < bestD) {
        bestD = d;
        clickedLoc = loc;
      }
    }
    if (clickedLoc) {
      setSelectedLoc(clickedLoc);
      setCenterCoord({ x: clickedLoc.x, y: clickedLoc.y });
    } else {
      const wx = centerCoord.x + (clickX - halfW) * zoomScale;
      const wy = centerCoord.y + (clickY - halfH) * zoomScale;
      setCenterCoord({ x: wx, y: wy });
    }
  };

  return (
    <div className="fixed inset-0 z-40 bg-black/80 flex items-center justify-center p-3 sm:p-4">
      <div className="rpg-panel rounded-md max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#34291f] bg-[#14100d]">
          <div className="flex items-center gap-2.5 min-w-0">
            <Globe2 className="w-5 h-5 text-[#d4a359] shrink-0" />
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-semibold text-[#f2e7d5] truncate">
                Mapa do Mundo · Baía de Iliac
              </h2>
              <p className="text-[11px] text-[#8f806b] font-mono-tabular truncate">
                {KINGDOM_DEFS[player.kingdomId ?? 'daggerford'].name} · Posição ({Math.floor(player.x)},{' '}
                {Math.floor(player.y)})
                {floor.depth > 0 ? ` · Subsolo: ${floor.name}` : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rpg-btn p-2 rounded-sm cursor-pointer shrink-0"
            aria-label="Fechar mapa do mundo"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Map Body */}
        <div className="p-4 flex flex-col gap-3 bg-[#0d0b09] overflow-y-auto">
          {/* Controls Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoomScale((z) => Math.max(0.55, Number((z * 0.65).toFixed(2))))}
                className="rpg-btn px-2.5 py-1 rounded-sm flex items-center gap-1 cursor-pointer"
                title="Aproximar mapa"
              >
                <ZoomIn className="w-3.5 h-3.5 text-[#d4a359]" />
                <span>Aproximar</span>
              </button>
              <button
                type="button"
                onClick={() => setZoomScale((z) => Math.min(3.5, Number((z * 1.45).toFixed(2))))}
                className="rpg-btn px-2.5 py-1 rounded-sm flex items-center gap-1 cursor-pointer"
                title="Afastar mapa"
              >
                <ZoomOut className="w-3.5 h-3.5 text-[#d4a359]" />
                <span>Afastar</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCenterCoord({ x: player.x, y: player.y });
                  setSelectedLoc(null);
                }}
                className="rpg-btn px-2.5 py-1 rounded-sm flex items-center gap-1 cursor-pointer"
              >
                <LocateFixed className="w-3.5 h-3.5 text-[#d4a359]" />
                <span>Centralizar</span>
              </button>
            </div>

            {selectedLoc && onFastTravel && (
              <div className="flex items-center gap-2 bg-[#16120e] border border-[#c5954b]/60 rounded-sm px-2.5 py-1">
                <span className="text-[#f2e7d5] font-medium">{selectedLoc.name}</span>
                <button
                  type="button"
                  disabled={floor.depth > 0}
                  onClick={() => onFastTravel(selectedLoc)}
                  className="rpg-btn-primary px-2 py-0.5 text-[11px] rounded-xs cursor-pointer disabled:opacity-40"
                >
                  Viajar
                </button>
              </div>
            )}
          </div>

          {/* Interactive Canvas Map */}
          <div className="relative rounded-sm border-2 border-[#4d3d2c] bg-[#0a0806] overflow-hidden shadow-inner">
            <canvas
              ref={canvasRef}
              width={MAP_W}
              height={MAP_H}
              onClick={handleCanvasClick}
              className="w-full h-auto block cursor-crosshair"
              title="Clique para mover o foco do mapa ou selecionar um local descoberto"
            />
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-[#a5967f]">
            <span className="text-[#fbf5ea]">Seta Branca: Você</span>
            <span className="text-[#e8b968]">Quadrado: Cidade</span>
            <span className="text-[#fbf5ea]">Losango: Templo</span>
            <span className="text-[#b5a792]">Triângulo: Ruínas</span>
            <span className="text-[#d9534f]">Círculo: Masmorra</span>
            <span className="text-[#ffdf7a]">Anel: Missão Ativa</span>
          </div>

          {/* Fast Travel Directory */}
          {discoveredLocations.length > 0 && onFastTravel && (
            <div className="w-full border-t border-[#2b2219] pt-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-display text-xs text-[#b59767] flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#d4a359]" />
                  Viagem Rápida (Locais Descobertos: {discoveredLocations.length})
                </span>
                {floor.depth > 0 && (
                  <span className="text-[11px] text-[#e07b72]">
                    Saia da masmorra para viajar pelo mapa
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-36 overflow-y-auto pr-1">
                {discoveredLocations.map((loc) => {
                  const kName = KINGDOM_DEFS[loc.kingdomId]?.name || 'Baía de Iliac';
                  const kindLabel =
                    loc.kind === 'city'
                      ? 'Cidade'
                      : loc.kind === 'temple'
                        ? 'Templo'
                        : loc.kind === 'ruins'
                          ? 'Ruínas'
                          : 'Masmorra';
                  return (
                    <div
                      key={loc.id}
                      className="rpg-subpanel p-2 rounded-sm flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#f2e7d5] truncate">
                          {loc.name}
                        </div>
                        <div className="text-[10px] text-[#8f806b] truncate">
                          {kindLabel} · {kName}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={floor.depth > 0}
                        onClick={() => onFastTravel(loc)}
                        className="rpg-btn px-2 py-1 text-[11px] rounded-sm shrink-0 cursor-pointer disabled:opacity-40"
                      >
                        Viajar
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
