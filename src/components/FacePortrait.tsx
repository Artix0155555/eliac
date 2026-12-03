import React, { useEffect, useRef, useState } from 'react';
import type {
  CharacterClassId,
  HelmetStyle,
  PlayerAppearance,
} from '../game/types';
import {
  getDefaultPortraitForAppearance,
  getPortraitCanvas,
  subscribePortraitSheet,
} from '../game/facePortraits';

interface FacePortraitProps {
  classId?: CharacterClassId;
  appearance?: PlayerAppearance;
  helmetStyle?: HelmetStyle | null;
  portraitId?: number;
  size?: number;
  className?: string;
  showHelmet?: boolean;
}

export const FacePortrait: React.FC<FacePortraitProps> = ({
  appearance = {
    gender: 'homem',
    race: 'humano',
    hairStyle: 'curto',
    hairColor: 'castanho',
    skinTone: 'claro',
    eyeColor: 'castanho',
  },
  portraitId,
  size = 56,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [, setSheetReadyTick] = useState(0);

  const effectivePortraitId =
    portraitId !== undefined
      ? portraitId
      : getDefaultPortraitForAppearance(appearance);

  useEffect(() => {
    const unsubscribe = subscribePortraitSheet(() => {
      setSheetReadyTick((t) => t + 1);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, size, size);

    // Background vignette
    ctx.fillStyle = '#0f0c0a';
    ctx.fillRect(0, 0, size, size);

    const pCanvas = getPortraitCanvas(effectivePortraitId, size);
    if (pCanvas) {
      ctx.drawImage(pCanvas, 0, 0, size, size);
    } else {
      // Temporary loading indicator or silhouette
      ctx.fillStyle = '#1e1814';
      ctx.fillRect(2, 2, size - 4, size - 4);
      ctx.fillStyle = '#6e5a42';
      ctx.beginPath();
      ctx.arc(size / 2, size * 0.42, size * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(size / 2, size * 0.95, size * 0.38, 0, Math.PI * 2);
      ctx.fill();
    }

    // Vintage ornate gold/brass border
    ctx.strokeStyle = '#755b3c';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, size - 1, size - 1);

    // Corner rivets
    ctx.fillStyle = '#e8b968';
    ctx.fillRect(1, 1, 2, 2);
    ctx.fillRect(size - 3, 1, 2, 2);
    ctx.fillRect(1, size - 3, 2, 2);
    ctx.fillRect(size - 3, size - 3, 2, 2);
  }, [effectivePortraitId, size]);

  return (
    <div
      className={`relative inline-block select-none overflow-hidden rounded-sm shadow-[0_2px_8px_rgba(0,0,0,0.6)] ${className}`}
      style={{ width: size, height: size }}
    >
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className="pixelated block w-full h-full"
      />
    </div>
  );
};
