import {
  Axe,
  Compass,
  Crosshair,
  EyeOff,
  Flame,
  Heart,
  Leaf,
  Megaphone,
  Shield,
  Snowflake,
  Sparkles,
  Sun,
  Sword,
  Wind,
  Zap,
} from 'lucide-react';
import type { ClassSkillIcon } from '../game/classSkills';

interface SkillIconProps {
  icon: ClassSkillIcon;
  className?: string;
}

export function SkillIcon({ icon, className = 'w-4 h-4' }: SkillIconProps) {
  switch (icon) {
    case 'charge':
    case 'axe_cleave':
    case 'judgment':
    case 'shadow_dagger':
      return <Sword className={className} />;
    case 'shield_bash':
    case 'aegis':
    case 'arcane_shield':
      return <Shield className={className} />;
    case 'holy_vow':
    case 'traveler_prayer':
    case 'divine_heal':
      return <Heart className={className} />;
    case 'shadow_step':
    case 'wind_dash':
      return <Wind className={className} />;
    case 'veil':
      return <EyeOff className={className} />;
    case 'umbral_burst':
    case 'storm':
    case 'seismic_slam':
    case 'thorn_trap':
      return <Zap className={className} />;
    case 'fire':
      return <Flame className={className} />;
    case 'frost':
      return <Snowflake className={className} />;
    case 'solar_bolt':
    case 'solar_lance':
    case 'divine_wrath':
      return <Sun className={className} />;
    case 'fortune_seal':
      return <Compass className={className} />;
    case 'pierce_arrow':
    case 'arrow_volley':
      return <Crosshair className={className} />;
    case 'forest_herbs':
      return <Leaf className={className} />;
    case 'axe_throw':
      return <Axe className={className} />;
    case 'war_cry':
      return <Megaphone className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}
