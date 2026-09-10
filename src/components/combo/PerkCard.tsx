import React from 'react';
import { Star, Zap, User, Ban } from 'lucide-react';
import { CardTheme } from '../../lib/themes';
import { Perk } from '../../utils/comboApi';

export interface PerkCardProps {
  entityName: string;
  perks: Perk[];
  isLoading?: boolean;
  theme: CardTheme;
  iconType?: 'surfer' | 'board' | 'crew';
  titleSuffix?: string;
  className?: string;
  isPopover?: boolean;
  disabledPerkNames?: string[];
}

export function PerkCard({
  entityName,
  perks,
  isLoading = false,
  theme,
  iconType = 'surfer',
  titleSuffix = "'s Perks",
  className = '',
  isPopover = false,
  disabledPerkNames = []
}: PerkCardProps) {
  const renderIcon = () => {
    switch (iconType) {
      case 'board':
        return <Zap size={20} className="shrink-0" />;
      case 'crew':
        return <User size={20} className="shrink-0" />;
      case 'surfer':
      default:
        return <Star size={20} className="shrink-0" />;
    }
  };

  // Approach A: Mathematical Alpha Blend to produce an exact 100% opaque composite color
  const getSolidBg = () => {
    if (!isPopover) return theme.cardBg;

    // Helper: Parse any color string (hex, rgb, rgba) into [r, g, b, a]
    const parseColor = (colorStr: string): [number, number, number, number] => {
      if (!colorStr) return [20, 20, 20, 1];
      const s = colorStr.trim();

      if (s.startsWith('#')) {
        const hex = s.slice(1);
        if (hex.length === 3) {
          return [
            parseInt(hex[0] + hex[0], 16),
            parseInt(hex[1] + hex[1], 16),
            parseInt(hex[2] + hex[2], 16),
            1
          ];
        }
        if (hex.length === 6) {
          return [
            parseInt(hex.slice(0, 2), 16),
            parseInt(hex.slice(2, 4), 16),
            parseInt(hex.slice(4, 6), 16),
            1
          ];
        }
        if (hex.length === 8) {
          return [
            parseInt(hex.slice(0, 2), 16),
            parseInt(hex.slice(2, 4), 16),
            parseInt(hex.slice(4, 6), 16),
            parseInt(hex.slice(6, 8), 16) / 255
          ];
        }
      }

      const rgbaMatch = s.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (rgbaMatch) {
        return [
          parseInt(rgbaMatch[1], 10),
          parseInt(rgbaMatch[2], 10),
          parseInt(rgbaMatch[3], 10),
          rgbaMatch[4] !== undefined ? parseFloat(rgbaMatch[4]) : 1
        ];
      }

      return [20, 20, 20, 1];
    };

    // Extract substrate base RGB from theme.background (handles gradients or solid hex)
    const extractBaseRgb = (bg: string, isLightFallback: boolean): [number, number, number] => {
      if (!bg) return isLightFallback ? [243, 244, 246] : [15, 23, 42];

      if (bg.includes('gradient')) {
        const hexMatches = bg.match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}/g);
        if (hexMatches && hexMatches.length > 0) {
          let totalR = 0, totalG = 0, totalB = 0;
          hexMatches.forEach(h => {
            const [r, g, b] = parseColor(h);
            totalR += r;
            totalG += g;
            totalB += b;
          });
          return [
            Math.round(totalR / hexMatches.length),
            Math.round(totalG / hexMatches.length),
            Math.round(totalB / hexMatches.length)
          ];
        }
        const rgbMatches = bg.match(/rgba?\([^)]+\)/g);
        if (rgbMatches && rgbMatches.length > 0) {
          const [r, g, b] = parseColor(rgbMatches[0]);
          return [r, g, b];
        }
      }

      const [r, g, b] = parseColor(bg);
      return [r, g, b];
    };

    const [cr, cg, cb, alpha] = parseColor(theme.cardBg);

    // If cardBg is already fully opaque, return directly as solid RGB
    if (alpha >= 0.99) {
      return `rgb(${cr}, ${cg}, ${cb})`;
    }

    const isLightText = theme.color.toLowerCase() === '#ffffff' || theme.color.toLowerCase() === '#fff' || theme.color.startsWith('rgb(255') || theme.color.includes('255, 255');
    const [br, bg, bb] = extractBaseRgb(theme.background, !isLightText);

    // Alpha blend formula: C_result = (C_card * alpha) + (C_base * (1 - alpha))
    const resR = Math.min(255, Math.max(0, Math.round((cr * alpha) + (br * (1 - alpha)))));
    const resG = Math.min(255, Math.max(0, Math.round((cg * alpha) + (bg * (1 - alpha)))));
    const resB = Math.min(255, Math.max(0, Math.round((cb * alpha) + (bb * (1 - alpha)))));

    return `rgb(${resR}, ${resG}, ${resB})`;
  };

  const backgroundColor = getSolidBg();

  return (
    <div 
      className={`p-5 rounded-3xl border flex flex-col gap-3 ${
        isPopover 
          ? 'shadow-2xl overflow-hidden' 
          : 'backdrop-blur-md'
      } ${className}`}
      style={{ backgroundColor, borderColor: theme.borderColor, color: theme.color }}
    >
      <h3 className="font-bold text-xl flex items-center gap-2 leading-tight" style={{ fontFamily: 'inherit' }}>
        {renderIcon()} 
        <span className="truncate">{entityName || '???'}{titleSuffix}</span>
      </h3>
      <div className="flex flex-col gap-4">
        {isLoading ? (
          <div className="animate-pulse flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <div className="h-4 rounded w-1/3" style={{ backgroundColor: theme.color, opacity: 0.1 }} />
              <div className="h-3 rounded w-full" style={{ backgroundColor: theme.color, opacity: 0.1 }} />
              <div className="h-3 rounded w-5/6" style={{ backgroundColor: theme.color, opacity: 0.1 }} />
            </div>
            <div className="flex flex-col gap-2">
              <div className="h-4 rounded w-1/4" style={{ backgroundColor: theme.color, opacity: 0.1 }} />
              <div className="h-3 rounded w-full" style={{ backgroundColor: theme.color, opacity: 0.1 }} />
              <div className="h-3 rounded w-4/6" style={{ backgroundColor: theme.color, opacity: 0.1 }} />
            </div>
          </div>
        ) : perks && perks.length > 0 ? (
          perks.map((perk, i) => {
            const normP = perk.name.toLowerCase().replace(/[\s_-]+/g, '');
            const isDisabled = isPopover && disabledPerkNames.some(
              dp => dp.toLowerCase().replace(/[\s_-]+/g, '') === normP
            );

            return (
              <div 
                key={i} 
                className={`flex flex-col gap-1 border-l-2 pl-3 transition-all duration-300 ${
                  isDisabled ? 'opacity-65' : ''
                }`} 
                style={{ borderColor: isDisabled ? '#ef4444' : theme.color }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-bold text-sm leading-tight ${isDisabled ? 'line-through decoration-red-500/70' : ''}`}>
                    {perk.name}
                  </span>
                  {isDisabled && (
                    <span 
                      className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-red-500/15 text-red-500 border border-red-500/30 whitespace-nowrap shrink-0"
                      title="Disabled from randomized pool in Crew Perks"
                    >
                      <Ban size={10} className="stroke-[2.5]" />
                      Disabled
                    </span>
                  )}
                </div>
                <span className="text-xs opacity-90 leading-relaxed">{perk.description}</span>
                {perk.levels && perk.levels.length > 0 && (
                  <span className="text-[10px] uppercase font-bold tracking-wider mt-1 opacity-80">
                    Max {perk.statLabel || 'Value'}: {perk.levels[perk.levels.length - 1]}
                  </span>
                )}
              </div>
            );
          })
        ) : (
          <span className="text-sm opacity-60 italic">No perks found.</span>
        )}
      </div>
    </div>
  );
}
