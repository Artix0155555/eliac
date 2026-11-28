import React, { useMemo } from 'react';
import type { CharacterClassId, HelmetStyle, PlayerAppearance } from '../game/types';

interface FacePortraitProps {
  classId: CharacterClassId;
  appearance?: PlayerAppearance;
  helmetStyle?: HelmetStyle | null;
  size?: number;
  className?: string;
}

export const FacePortrait: React.FC<FacePortraitProps> = ({
  classId,
  appearance = { hairStyle: 'curto', hairColor: 'castanho', skinTone: 'claro' },
  helmetStyle,
  size = 56,
  className = '',
}) => {
  const svgContent = useMemo(() => {
    // Skin Tone Ramps
    const skinRamps: Record<PlayerAppearance['skinTone'], { base: string; shadow: string; hi: string }> = {
      claro: { base: '#ecc8a6', shadow: '#c49673', hi: '#f9ded0' },
      bronzeado: { base: '#c99163', shadow: '#9a643b', hi: '#deaa7f' },
      palido: { base: '#f0ded4', shadow: '#cbb3a6', hi: '#ffffff' },
      escuro: { base: '#6e4528', shadow: '#4d2b14', hi: '#8c5936' },
    };

    // Hair Color Ramps
    const hairRamps: Record<PlayerAppearance['hairColor'], { base: string; shadow: string; hi: string }> = {
      castanho: { base: '#5c3822', shadow: '#3b2011', hi: '#7d5236' },
      preto: { base: '#221c1a', shadow: '#110d0c', hi: '#3e3633' },
      loiro: { base: '#d8b056', shadow: '#a6802e', hi: '#f0cf78' },
      ruivo: { base: '#a8421c', shadow: '#76280d', hi: '#cc5c2f' },
      grisalho: { base: '#9ea6ad', shadow: '#6e767e', hi: '#c7d0d8' },
    };

    const skin = skinRamps[appearance.skinTone] || skinRamps.claro;
    const hair = hairRamps[appearance.hairColor] || hairRamps.castanho;

    const hasClosedHelmet =
      helmetStyle === 'knight_helm' ||
      (helmetStyle === 'iron_helm' && classId === 'knight');

    const hasCirclet = helmetStyle === 'arcane_circlet';
    const hasHood = helmetStyle === 'hood' || classId === 'nightblade';

    return (
      <svg
        viewBox="0 0 32 32"
        width={size}
        height={size}
        className={`pixelated ${className}`}
        style={{ shapeRendering: 'crispEdges' }}
      >
        {/* Background vignette */}
        <rect width="32" height="32" fill="#0f0c0a" />
        <rect x="1" y="1" width="30" height="30" fill="#1b1612" />

        {/* Shoulders / Armor Collar */}
        <rect x="6" y="25" width="20" height="7" fill="#2d2218" />
        {classId === 'knight' || classId === 'templar' ? (
          <>
            <rect x="7" y="24" width="18" height="8" fill="#586370" />
            <rect x="9" y="24" width="14" height="4" fill="#758291" />
            <rect x="15" y="24" width="2" height="8" fill="#d4a359" />
          </>
        ) : classId === 'battlemage' ? (
          <>
            <rect x="7" y="24" width="18" height="8" fill="#302642" />
            <rect x="10" y="24" width="12" height="3" fill="#6a4c8c" />
            <rect x="14" y="26" width="4" height="2" fill="#e8b968" />
          </>
        ) : (
          <>
            <rect x="8" y="24" width="16" height="8" fill="#4d3522" />
            <rect x="11" y="24" width="10" height="4" fill="#694b32" />
          </>
        )}

        {/* Neck */}
        <rect x="12" y="20" width="8" height="5" fill={skin.shadow} />
        <rect x="13" y="20" width="6" height="4" fill={skin.base} />

        {hasClosedHelmet ? (
          // Closed Knight Helmet
          <>
            <rect x="8" y="7" width="16" height="15" fill="#47525e" />
            <rect x="9" y="6" width="14" height="16" fill="#617080" />
            <rect x="10" y="7" width="12" height="4" fill="#8091a3" />
            {/* Eye Slit */}
            <rect x="10" y="13" width="12" height="2" fill="#14181c" />
            <rect x="11" y="13" width="10" height="1" fill="#090a0d" />
            {/* Nose Guard & Cheek ridge */}
            <rect x="15" y="11" width="2" height="7" fill="#8091a3" />
            <rect x="11" y="17" width="10" height="1" fill="#38424d" />
            {/* Brass trim / rivets */}
            <rect x="15" y="6" width="2" height="3" fill="#d4a359" />
            <rect x="10" y="19" width="1" height="1" fill="#d4a359" />
            <rect x="21" y="19" width="1" height="1" fill="#d4a359" />
          </>
        ) : (
          // Face & Features
          <>
            {/* Hair Back */}
            {appearance.hairStyle === 'longo' && (
              <rect x="8" y="9" width="16" height="14" fill={hair.shadow} />
            )}
            {appearance.hairStyle === 'tranca' && (
              <>
                <rect x="8" y="9" width="16" height="12" fill={hair.shadow} />
                <rect x="7" y="16" width="3" height="8" fill={hair.base} />
              </>
            )}

            {/* Head Base */}
            <rect x="10" y="9" width="12" height="12" fill={skin.base} />
            <rect x="11" y="8" width="10" height="14" fill={skin.base} />
            {/* Shadow beneath chin */}
            <rect x="12" y="21" width="8" height="1" fill={skin.shadow} />
            <rect x="10" y="13" width="2" height="5" fill={skin.shadow} />

            {/* Eyes & Brows */}
            <rect x="12" y="12" width="3" height="1" fill={hair.shadow} />
            <rect x="17" y="12" width="3" height="1" fill={hair.shadow} />
            <rect x="12" y="14" width="2" height="2" fill="#f8f4ec" />
            <rect x="18" y="14" width="2" height="2" fill="#f8f4ec" />
            <rect x="13" y="14" width="1" height="2" fill="#2d3748" />
            <rect x="19" y="14" width="1" height="2" fill="#2d3748" />

            {/* Nose & Mouth */}
            <rect x="15" y="15" width="2" height="3" fill={skin.shadow} />
            <rect x="14" y="19" width="4" height="1" fill="#8c5847" />

            {/* Hair Style Top / Front */}
            {appearance.hairStyle !== 'rapado' && (
              <>
                <rect x="9" y="7" width="14" height="4" fill={hair.base} />
                <rect x="10" y="6" width="12" height="3" fill={hair.hi} />
                <rect x="9" y="8" width="3" height="5" fill={hair.base} />
                <rect x="20" y="8" width="3" height="5" fill={hair.base} />
                {appearance.hairStyle === 'curto' && (
                  <rect x="13" y="9" width="5" height="2" fill={hair.hi} />
                )}
                {appearance.hairStyle === 'longo' && (
                  <>
                    <rect x="8" y="10" width="3" height="9" fill={hair.base} />
                    <rect x="21" y="10" width="3" height="9" fill={hair.base} />
                  </>
                )}
              </>
            )}

            {/* Circlet Accessory */}
            {hasCirclet && (
              <>
                <rect x="10" y="9" width="12" height="1" fill="#e8b968" />
                <rect x="15" y="8" width="2" height="2" fill="#75d4f0" />
              </>
            )}

            {/* Rogue Hood */}
            {hasHood && (
              <>
                <rect x="8" y="6" width="16" height="3" fill="#241d2e" />
                <rect x="8" y="8" width="3" height="12" fill="#241d2e" />
                <rect x="21" y="8" width="3" height="12" fill="#241d2e" />
                <rect x="9" y="5" width="14" height="2" fill="#352a42" />
              </>
            )}
          </>
        )}

        {/* Vintage Frame Border */}
        <rect x="0" y="0" width="32" height="1" fill="#755b3c" />
        <rect x="0" y="31" width="32" height="1" fill="#755b3c" />
        <rect x="0" y="0" width="1" height="32" fill="#755b3c" />
        <rect x="31" y="0" width="1" height="32" fill="#755b3c" />
        {/* Corner Rivets */}
        <rect x="1" y="1" width="1" height="1" fill="#e8b968" />
        <rect x="30" y="1" width="1" height="1" fill="#e8b968" />
        <rect x="1" y="30" width="1" height="1" fill="#e8b968" />
        <rect x="30" y="30" width="1" height="1" fill="#e8b968" />
      </svg>
    );
  }, [classId, appearance, helmetStyle, size, className]);

  return <>{svgContent}</>;
};
