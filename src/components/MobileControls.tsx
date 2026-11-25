import { useRef, useState, type MutableRefObject, type PointerEvent } from 'react';
import {
  ArrowUp,
  EyeOff,
  Hand,
  Moon,
  Shield,
  Sword,
  Waves,
} from 'lucide-react';
import { getClassSkills } from '../game/classSkills';
import type { PlayerState } from '../game/types';
import { SkillIcon } from './SkillIcon';

interface MobileControlsProps {
  touchMoveRef: MutableRefObject<{ forward: number; strafe: number }>;
  touchBlockRef: MutableRefObject<boolean>;
  hudPlayer: PlayerState;
  contextPrompt: string | null;
  onQuickAttack: () => void;
  onHeavyAttack: () => void;
  onUseClassSkill: (slotIndex: 0 | 1 | 2 | 3) => void;
  onUsePotion: () => void;
  onJump: () => void;
  onToggleSneakOrDive: () => void;
  onToggleWeapon: () => void;
  onRest: () => void;
  onInteract: () => void;
}

const STICK_RADIUS = 44;
const DEADZONE = 0.16;

export function MobileControls({
  touchMoveRef,
  touchBlockRef,
  hudPlayer,
  contextPrompt,
  onQuickAttack,
  onHeavyAttack,
  onUseClassSkill,
  onUsePotion,
  onJump,
  onToggleSneakOrDive,
  onToggleWeapon,
  onRest,
  onInteract,
}: MobileControlsProps) {
  const classSkills = getClassSkills(hudPlayer.classId);
  const stickPointerIdRef = useRef<number | null>(null);
  const stickCenterRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [knobOffset, setKnobOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [stickActive, setStickActive] = useState(false);

  const updateStickFromPoint = (clientX: number, clientY: number) => {
    const dx = clientX - stickCenterRef.current.x;
    const dy = clientY - stickCenterRef.current.y;
    const dist = Math.hypot(dx, dy);
    const clampedDist = Math.min(STICK_RADIUS, dist);
    const angle = Math.atan2(dy, dx);
    const kx = Math.cos(angle) * clampedDist;
    const ky = Math.sin(angle) * clampedDist;
    setKnobOffset({ x: kx, y: ky });

    const norm = clampedDist / STICK_RADIUS;
    if (norm < DEADZONE) {
      touchMoveRef.current.forward = 0;
      touchMoveRef.current.strafe = 0;
    } else {
      const scaled = (norm - DEADZONE) / (1 - DEADZONE);
      touchMoveRef.current.forward = -Math.sin(angle) * scaled;
      touchMoveRef.current.strafe = Math.cos(angle) * scaled;
    }
  };

  const resetStick = () => {
    stickPointerIdRef.current = null;
    setStickActive(false);
    setKnobOffset({ x: 0, y: 0 });
    touchMoveRef.current.forward = 0;
    touchMoveRef.current.strafe = 0;
  };

  const handleStickDown = (e: PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (stickPointerIdRef.current !== null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    stickCenterRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    stickPointerIdRef.current = e.pointerId;
    setStickActive(true);
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // Ignore InvalidStateError when pointer is synthetic or already inactive
    }
    updateStickFromPoint(e.clientX, e.clientY);
  };

  const handleStickMove = (e: PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (stickPointerIdRef.current !== e.pointerId) return;
    updateStickFromPoint(e.clientX, e.clientY);
  };

  const handleStickUp = (e: PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (stickPointerIdRef.current !== e.pointerId) return;
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore pointer capture release errors
    }
    resetStick();
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end p-2 sm:p-3 select-none touch-none">
      {/* Bottom Row: Left Utility + Virtual Analog Stick & Right Combat/Skill Thumb Cluster */}
      <div className="flex items-end justify-between gap-2">
        {/* Left Utility Strip + Analog Stick */}
        <div className="flex flex-col items-start gap-2">
          <div
            className="pointer-events-auto flex items-center gap-1"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onToggleSneakOrDive}
              className={`rpg-btn px-2 py-1.5 rounded-sm text-[11px] flex items-center gap-1 bg-[#17130f]/88 active:scale-95 ${
                hudPlayer.inWater
                  ? hudPlayer.diving
                    ? 'border-[#5ca3d6] text-[#9ecff2]'
                    : 'border-[#4a85ad]'
                  : hudPlayer.sneaking
                    ? 'border-[#73b87e] text-[#9de0a8]'
                    : ''
              }`}
              title={hudPlayer.inWater ? 'Mergulhar / Subir' : 'Modo Furtivo'}
            >
              {hudPlayer.inWater ? (
                <Waves className="w-3.5 h-3.5 text-[#5ca3d6]" />
              ) : (
                <EyeOff className="w-3.5 h-3.5 text-[#b59767]" />
              )}
              <span className="hidden sm:inline">
                {hudPlayer.inWater ? (hudPlayer.diving ? 'Subir' : 'Mergulho') : 'Furtivo'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleWeapon}
              className={`rpg-btn px-2 py-1.5 rounded-sm text-[11px] flex items-center gap-1 bg-[#17130f]/88 active:scale-95 ${
                !hudPlayer.weaponDrawn ? 'border-[#d4a359] text-[#e8b968]' : ''
              }`}
              title={hudPlayer.weaponDrawn ? 'Guardar Arma' : 'Sacar Arma'}
            >
              <Sword className="w-3.5 h-3.5 text-[#d4a359]" />
              <span>{hudPlayer.weaponDrawn ? 'Guardar' : 'Sacar'}</span>
            </button>

            <button
              type="button"
              onClick={onRest}
              className="rpg-btn px-2 py-1.5 rounded-sm text-[11px] flex items-center gap-1 bg-[#17130f]/88 active:scale-95"
              title="Descansar / Acampar 4h"
            >
              <Moon className="w-3.5 h-3.5 text-[#9cc2e3]" />
              <span className="hidden sm:inline">Descansar</span>
            </button>
          </div>

          <div
            role="application"
            aria-label="Joystick de movimento"
            onPointerDown={handleStickDown}
            onPointerMove={handleStickMove}
            onPointerUp={handleStickUp}
            onPointerCancel={handleStickUp}
            className={`pointer-events-auto relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 flex items-center justify-center touch-none transition-colors ${
              stickActive
                ? 'border-[#d4a359] bg-[#1a140e]/75'
                : 'border-[#5c4832]/85 bg-[#130f0c]/60'
            }`}
          >
            {/* Crosshair guides */}
            <div className="pointer-events-none absolute inset-3 rounded-full border border-[#3c3024]/60" />
            <div className="pointer-events-none absolute w-0.5 h-4 top-1.5 bg-[#8f7653]/50" />
            <div className="pointer-events-none absolute w-0.5 h-4 bottom-1.5 bg-[#8f7653]/50" />
            <div className="pointer-events-none absolute h-0.5 w-4 left-1.5 bg-[#8f7653]/50" />
            <div className="pointer-events-none absolute h-0.5 w-4 right-1.5 bg-[#8f7653]/50" />

            {/* Draggable Thumb Puck */}
            <div
              className={`pointer-events-none w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 shadow-lg transition-transform duration-75 flex items-center justify-center ${
                stickActive
                  ? 'border-[#f0cf6e] bg-[#8c6228]/90 scale-105'
                  : 'border-[#a37d47] bg-[#2a2016]/90'
              }`}
              style={{
                transform: `translate3d(${knobOffset.x}px, ${knobOffset.y}px, 0)`,
              }}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#e6dccb]/75" />
            </div>
          </div>
          <span className="text-[10px] text-[#b59767]/85 bg-[#0e0c0a]/70 px-1.5 py-0.5 rounded-xs hidden sm:inline">
            Arraste a tela para olhar
          </span>
        </div>

        {/* Right Skills + Combat Action Cluster */}
        <div
          className="pointer-events-auto flex flex-col items-end gap-1.5"
          onPointerDown={(e) => e.stopPropagation()}
        >
          {/* Compact Class Skill & Potion Row */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {classSkills.map((sk) => (
              <button
                key={sk.id}
                type="button"
                onClick={() => onUseClassSkill(sk.slotIndex)}
                className="rpg-btn w-9 h-9 sm:w-10 sm:h-10 rounded-sm bg-[#17130f]/88 flex flex-col items-center justify-center active:scale-95"
                title={`${sk.name} (${sk.cost} ${sk.resource === 'mp' ? 'MP' : 'Vig'})`}
              >
                <SkillIcon icon={sk.icon} className={`w-4 h-4 ${sk.colorClass}`} />
                <span
                  className={`text-[8px] font-mono-tabular leading-none mt-0.5 ${
                    sk.resource === 'mp' ? 'text-[#8ab5d9]' : 'text-[#87c29b]'
                  }`}
                >
                  {sk.cost}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={onUsePotion}
              className="rpg-btn w-9 h-9 sm:w-10 sm:h-10 rounded-sm bg-[#17130f]/88 flex flex-col items-center justify-center active:scale-95 border-[#6e3a32]"
              title="Poção de Vitalidade"
            >
              <span className="text-[11px] font-bold text-[#e27268] leading-none">HP</span>
              <span className="text-[8px] text-[#c99690] leading-none mt-0.5">Poção</span>
            </button>
          </div>

          {/* Primary Action & Combat Buttons */}
          <div className="flex items-end gap-1.5 sm:gap-2">
            {/* Interact & Jump Column */}
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={onInteract}
                className={`px-2.5 h-9 rounded-sm text-[11px] font-display font-semibold flex items-center justify-center gap-1 active:scale-95 transition-all ${
                  contextPrompt
                    ? 'rpg-btn-primary border-[#f0cf6e] shadow-[0_0_12px_rgba(212,163,89,0.45)]'
                    : 'rpg-btn bg-[#17130f]/85'
                }`}
                title="Interagir [E]"
              >
                <Hand className="w-3.5 h-3.5" />
                <span>Ação</span>
              </button>
              <button
                type="button"
                onClick={onJump}
                className="rpg-btn h-9 px-2.5 rounded-sm bg-[#17130f]/85 text-[11px] flex items-center justify-center gap-1 active:scale-95"
                title="Pular"
              >
                <ArrowUp className="w-3.5 h-3.5 text-[#d4a359]" />
                <span>Pular</span>
              </button>
            </div>

            {/* Hold-to-Block Shield */}
            <button
              type="button"
              onPointerDown={(e) => {
                e.stopPropagation();
                try {
                  e.currentTarget.setPointerCapture?.(e.pointerId);
                } catch {
                  // Ignore InvalidStateError when pointer is synthetic or already inactive
                }
                touchBlockRef.current = true;
              }}
              onPointerUp={(e) => {
                e.stopPropagation();
                try {
                  if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  }
                } catch {
                  // Ignore pointer capture release errors
                }
                touchBlockRef.current = false;
              }}
              onPointerCancel={() => {
                touchBlockRef.current = false;
              }}
              className={`rpg-btn w-12 h-12 sm:w-13 sm:h-13 rounded-full flex flex-col items-center justify-center touch-none active:scale-95 ${
                hudPlayer.blocking
                  ? 'border-[#f0cf6e] bg-[#3a2a18]/95'
                  : 'bg-[#17130f]/88 border-[#5c4832]'
              }`}
              title="Segurar para Defender"
            >
              <Shield className="w-4 h-4 text-[#d4a359]" />
              <span className="text-[9px] text-[#e6dccb] leading-none mt-0.5">Def</span>
            </button>

            {/* Heavy Attack */}
            <button
              type="button"
              onClick={onHeavyAttack}
              className="rpg-btn w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#2a1513]/90 border-[#7d352d] flex flex-col items-center justify-center active:scale-95"
              title="Golpe Pesado"
            >
              <Sword className="w-4 h-4 text-[#e06358]" />
              <span className="text-[9px] text-[#f2d0cc] leading-none mt-0.5">Forte</span>
            </button>

            {/* Primary Quick Attack */}
            <button
              type="button"
              onClick={onQuickAttack}
              className="rpg-btn-primary w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#e8b968] flex flex-col items-center justify-center shadow-lg active:scale-95"
              title="Golpe Rápido"
            >
              <Sword className="w-5 h-5 text-[#fbf5ea]" />
              <span className="text-[10px] font-display font-semibold text-[#fbf5ea] leading-none mt-0.5">
                Atacar
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
