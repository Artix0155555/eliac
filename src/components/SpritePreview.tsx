import { useEffect, useRef } from 'react';
import { getEnemySpriteDrawSource } from '../game/darkFantasyUnits';
import {
  getPlayerSpriteDrawSource,
  type PlayerSpriteConfig,
  type PlayerViewDir,
} from '../game/playerSprite';
import {
  getSpriteDrawSource,
  REF_SPRITE_H,
  type SpriteAtlas,
} from '../game/spriteSheet';
import type { EnemyArchetype, NpcSpriteKind, PaletteVariant, SpriteAnimName } from '../game/types';

interface SpritePreviewProps {
  atlas: SpriteAtlas | null;
  anim: SpriteAnimName;
  spriteKind?: NpcSpriteKind;
  enemyArchetype?: EnemyArchetype;
  palette?: PaletteVariant;
  playerLook?: PlayerSpriteConfig;
  view?: PlayerViewDir;
  width?: number;
  height?: number;
  className?: string;
}

export function SpritePreview({
  atlas,
  anim,
  spriteKind = 'warrior',
  enemyArchetype,
  palette = 'gold',
  playerLook,
  view = 'front',
  width = 128,
  height = 148,
  className = '',
}: SpritePreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const startRef = useRef<number>(performance.now());
  const prevAnimRef = useRef<SpriteAnimName>(anim);

  useEffect(() => {
    if (prevAnimRef.current !== anim) {
      prevAnimRef.current = anim;
      startRef.current = performance.now();
    }
  }, [anim]);

  useEffect(() => {
    let rafId = 0;
    const renderFrame = (now: number) => {
      const canvas = canvasRef.current;
      if (canvas && (playerLook || enemyArchetype || (atlas && atlas.ready))) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = false;
          ctx.clearRect(0, 0, width, height);

          const elapsed = (now - startRef.current) / 1000;
          const enemyDraw = enemyArchetype
            ? getEnemySpriteDrawSource(enemyArchetype, anim, elapsed, false)
            : null;
          const { canvas: sheet, frame, flipX } = playerLook
            ? getPlayerSpriteDrawSource(playerLook, anim, elapsed, view)
            : enemyDraw ?? getSpriteDrawSource(atlas!, spriteKind, palette, anim, elapsed);

          const pad = 10;
          const availH = height - pad * 2;
          const availW = width - pad * 2;
          const scale = Math.min(availH / REF_SPRITE_H, availW / 104);
          const drawW = Math.round(frame.w * scale);
          const drawH = Math.round(frame.h * scale);
          const lift = Math.round(frame.baselineOffset * scale);
          const dx = Math.round((width - drawW) / 2);
          const dy = Math.round(height - pad - drawH - lift);

          // Subtle ground shadow
          ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
          ctx.beginPath();
          ctx.ellipse(
            width / 2,
            height - pad + 2,
            Math.max(14, drawW * 0.42),
            5,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();

          ctx.save();
          if (flipX) {
            ctx.translate(dx + drawW, dy);
            ctx.scale(-1, 1);
            ctx.drawImage(sheet, frame.x, frame.y, frame.w, frame.h, 0, 0, drawW, drawH);
          } else {
            ctx.drawImage(sheet, frame.x, frame.y, frame.w, frame.h, dx, dy, drawW, drawH);
          }
          ctx.restore();
        }
      }
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [atlas, anim, spriteKind, enemyArchetype, palette, playerLook, view, width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className={`pixelated block ${className}`}
    />
  );
}
