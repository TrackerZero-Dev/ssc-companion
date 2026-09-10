import React, { useEffect, useState } from 'react';
import { Star, Zap, CirclePlay, TrendingUp, User } from 'lucide-react';
import { CardTheme } from '../../lib/themes';
import { EntityDetails, fetchEntityPerks, fetchDisabledCrewPerks, DisabledCrewPerk, Perk } from '../../utils/comboApi';
import { injectFontStylesheet } from '../../lib/fonts';
import { PerkCard } from './PerkCard';

export interface ComboCardProps {
  cardRef: React.RefObject<HTMLDivElement | null>;
  autoAlign?: boolean;
  scale: number;
  theme: CardTheme;
  surfer: EntityDetails;
  board: EntityDetails;
  crew: [string, string, string];
  crewImageSrcs: [string, string, string];
  surferImageSrc: string;
  boardImageSrc: string;
  activeComboScore: { avg_rppm: number; runs: number; isCrewIndependent?: boolean };
  activeComboCoin: { avg_cpm: number; runs: number; isCrewIndependent?: boolean };
  showCrew?: boolean;
  showStats?: boolean;
  showPerks?: boolean;
  isLoadingSurfer?: boolean;
  isLoadingBoard?: boolean;
  isLoadingCrew?: [boolean, boolean, boolean];
}

export function ComboCard({
  cardRef,
  autoAlign = true,
  scale,
  theme,
  surfer,
  board,
  crew,
  crewImageSrcs,
  surferImageSrc,
  boardImageSrc,
  activeComboScore,
  activeComboCoin,
  showCrew = true,
  showStats = true,
  showPerks = true,
  isLoadingSurfer = false,
  isLoadingBoard = false,
  isLoadingCrew = [false, false, false]
}: ComboCardProps) {
  const [hoveredCrewIndex, setHoveredCrewIndex] = useState<number | null>(null);
  const [crewPerksMap, setCrewPerksMap] = useState<Record<string, { perks: Perk[]; loading: boolean }>>({});
  const [disabledCrewPerks, setDisabledCrewPerks] = useState<DisabledCrewPerk[]>([]);

  useEffect(() => {
    if (theme.fontUrl) {
      injectFontStylesheet(theme.fontUrl);
    }
  }, [theme.fontUrl]);

  useEffect(() => {
    fetchDisabledCrewPerks()
      .then(data => setDisabledCrewPerks(data))
      .catch(err => console.warn('Could not load disabled crew perks:', err));
  }, []);

  const handleCrewHover = async (index: number, crewName: string) => {
    setHoveredCrewIndex(index);
    if (!crewName || crewName === 'Empty Slot') return;

    if (!crewPerksMap[crewName] || crewPerksMap[crewName].perks.length === 0) {
      setCrewPerksMap(prev => ({
        ...prev,
        [crewName]: { perks: [], loading: true }
      }));

      try {
        const perks = await fetchEntityPerks(crewName);
        setCrewPerksMap(prev => ({
          ...prev,
          [crewName]: { perks, loading: false }
        }));
      } catch {
        setCrewPerksMap(prev => ({
          ...prev,
          [crewName]: { perks: [], loading: false }
        }));
      }
    }
  };

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        width: showPerks ? 800 : 450,
        transition: 'transform 0.2s ease-out'
      }}
    >
      <div 
        ref={cardRef}
        className="relative overflow-hidden shadow-2xl rounded-[2rem] flex flex-col shrink-0 origin-top select-none"
        style={{
          background: theme.background,
          color: theme.color,
          width: showPerks ? '800px' : '450px',
          minWidth: showPerks ? '800px' : '450px',
          minHeight: showPerks ? '600px' : '480px',
          fontFamily: theme.fontFamily || 'inherit',
        }}
      >
        {/* Card Header / Title */}
        <div className="p-8 pb-4 flex justify-between items-start z-10">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Combo Profile</p>
            <h2 className="text-3xl font-bold tracking-tight leading-tight" style={{ fontFamily: 'inherit' }}>
              {surfer.name || '???'} & {board.name || '???'}
            </h2>
          </div>
        </div>

        <div className={`p-8 flex-1 grid gap-8 z-10 ${showPerks ? 'grid-cols-2' : 'grid-cols-1'} ${autoAlign ? 'items-center' : 'items-stretch'}`}>
          
          {/* Left Column (Images & Stats) */}
          <div className={`flex flex-col gap-6 ${autoAlign ? 'justify-center' : 'justify-start'}`}>
            <div 
              className="flex justify-center items-center p-6 rounded-3xl backdrop-blur-md border h-64 shrink-0"
              style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
            >
              <div className="h-48 aspect-[7/9] flex items-center justify-center shrink-0">
                {isLoadingSurfer ? (
                  <div className="animate-pulse w-full h-full"><div className="w-full h-full rounded-xl" style={{ backgroundColor: theme.color, opacity: 0.1 }} /></div>
                ) : surferImageSrc ? (
                  <img 
                    src={surferImageSrc} 
                    alt={surfer.name} 
                    className="w-full h-full object-contain p-0.5 drop-shadow-xl z-20"
                    referrerPolicy="no-referrer"
                    onError={(e) => console.error("Surfer image load error:", e)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center opacity-30 gap-2 text-sm font-bold uppercase tracking-widest text-center">
                    <User size={32} /> No Surfer
                  </div>
                )}
              </div>
              <div className="mx-2 text-3xl font-light opacity-50 shrink-0">+</div>
              <div className="h-40 aspect-square flex items-center justify-center shrink-0">
                {isLoadingBoard ? (
                  <div className="animate-pulse w-full h-full"><div className="w-full h-full rounded-xl" style={{ backgroundColor: theme.color, opacity: 0.1 }} /></div>
                ) : boardImageSrc ? (
                  <img 
                    src={boardImageSrc} 
                    alt={board.name} 
                    className="w-full h-full object-contain p-0.5 drop-shadow-xl z-20"
                    referrerPolicy="no-referrer"
                    onError={(e) => console.error("Board image load error:", e)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center opacity-30 gap-2 text-sm font-bold uppercase tracking-widest text-center">
                    <Zap size={32} /> No Board
                  </div>
                )}
              </div>
            </div>

            {/* Crew Portraits */}
            {showCrew && (
              <div className="grid grid-cols-3 gap-4">
                {[0, 1, 2].map((i) => {
                  const memberName = crew[i];
                  const isHovered = hoveredCrewIndex === i;
                  const crewData = memberName ? crewPerksMap[memberName] : undefined;

                  return (
                    <div 
                      key={i} 
                      onMouseEnter={() => handleCrewHover(i, memberName)}
                      onMouseLeave={() => setHoveredCrewIndex(null)}
                      onClick={() => handleCrewHover(i, memberName)}
                      className="relative group cursor-pointer flex flex-col items-center justify-center p-3 rounded-3xl backdrop-blur-md border h-32 shrink-0 transition-all duration-200 hover:border-amber-400/60 hover:shadow-lg hover:-translate-y-0.5" 
                      style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                    >
                      <div className="w-16 h-16 rounded-2xl overflow-hidden mb-2 bg-black/10 dark:bg-white/10 flex items-center justify-center border border-black/5 shadow-inner">
                        {isLoadingCrew[i] ? (
                          <div className="animate-pulse w-full h-full"><div className="w-full h-full" style={{ backgroundColor: theme.color, opacity: 0.1 }} /></div>
                        ) : crewImageSrcs[i] ? (
                          <img 
                            src={crewImageSrcs[i]} 
                            alt={memberName} 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <User size={24} className="opacity-20" />
                        )}
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider opacity-80 text-center leading-tight truncate max-w-full px-1" style={{ fontFamily: 'inherit' }}>
                        {memberName || 'Empty Slot'}
                      </span>

                      {/* Hover / Tap Perk Modal */}
                      {isHovered && memberName && memberName !== 'Empty Slot' && (
                        <div 
                          className={`absolute mb-3 w-80 z-[100] animate-in fade-in zoom-in-95 duration-200 pointer-events-none rounded-3xl shadow-2xl overflow-visible ${
                            i === 0 
                              ? 'bottom-full left-0 origin-bottom-left' 
                              : i === 2 
                                ? 'bottom-full right-0 origin-bottom-right' 
                                : 'bottom-full left-1/2 -translate-x-1/2 origin-bottom'
                          }`}
                        >
                          <PerkCard 
                            entityName={memberName} 
                            perks={crewData?.perks || []} 
                            isLoading={crewData?.loading} 
                            theme={theme} 
                            iconType="crew" 
                            isPopover={true}
                            disabledPerkNames={
                              disabledCrewPerks
                                .filter(d => {
                                  const normD = d.surfer.toLowerCase().replace(/[\s_-]+/g, '');
                                  const normM = memberName.toLowerCase().replace(/[\s_-]+/g, '');
                                  return normD === normM;
                                })
                                .map(d => d.perkName)
                            }
                            className="shadow-2xl border-2 ring-1 ring-black/10 dark:ring-white/10 rounded-3xl"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Stats */}
            {showStats && (
              <div className="grid grid-cols-2 gap-3.5 w-full">
                {/* Score Stat Box */}
                <div 
                  className="px-3 py-3.5 rounded-3xl backdrop-blur-md border flex flex-col items-center justify-center text-center min-w-0 overflow-hidden"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <TrendingUp size={22} className="mb-1.5 opacity-80 shrink-0" />
                  <p 
                    className={`font-bold tracking-tight whitespace-nowrap leading-none mb-1 ${
                      (activeComboScore.avg_rppm ? activeComboScore.avg_rppm.toLocaleString().length : 1) > 7 
                        ? 'text-lg' 
                        : (activeComboScore.avg_rppm ? activeComboScore.avg_rppm.toLocaleString().length : 1) > 5 
                          ? 'text-xl' 
                          : 'text-2xl'
                    }`} 
                    style={{ fontFamily: 'inherit' }}
                  >
                    {activeComboScore.avg_rppm ? activeComboScore.avg_rppm.toLocaleString() : '?'}
                  </p>
                  <p className="text-[11px] uppercase tracking-wider font-semibold opacity-80 whitespace-nowrap leading-tight">
                    Avg RPPM
                  </p>
                  {activeComboScore.runs > 0 && (
                    <p className="text-[10px] mt-1 opacity-60 whitespace-nowrap leading-tight">
                      Based on {activeComboScore.runs} run{activeComboScore.runs === 1 ? '' : 's'}
                    </p>
                  )}
                  {activeComboScore.isCrewIndependent && activeComboScore.avg_rppm > 0 && (
                    <span 
                      className="mt-1.5 px-2 py-0.5 rounded-full text-[8.5px] font-semibold tracking-normal uppercase opacity-80 border whitespace-nowrap max-w-full truncate leading-tight"
                      style={{ borderColor: theme.borderColor }}
                    >
                      Crew Independent
                    </span>
                  )}
                </div>

                {/* Coin Stat Box */}
                <div 
                  className="px-3 py-3.5 rounded-3xl backdrop-blur-md border flex flex-col items-center justify-center text-center min-w-0 overflow-hidden"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <CirclePlay size={22} className="mb-1.5 opacity-80 shrink-0" />
                  <p 
                    className={`font-bold tracking-tight whitespace-nowrap leading-none mb-1 ${
                      (activeComboCoin.avg_cpm ? activeComboCoin.avg_cpm.toLocaleString().length : 1) > 7 
                        ? 'text-lg' 
                        : (activeComboCoin.avg_cpm ? activeComboCoin.avg_cpm.toLocaleString().length : 1) > 5 
                          ? 'text-xl' 
                          : 'text-2xl'
                    }`} 
                    style={{ fontFamily: 'inherit' }}
                  >
                    {activeComboCoin.avg_cpm ? activeComboCoin.avg_cpm.toLocaleString() : '?'}
                  </p>
                  <p className="text-[11px] uppercase tracking-wider font-semibold opacity-80 whitespace-nowrap leading-tight">
                    Avg CPM
                  </p>
                  {activeComboCoin.runs > 0 && (
                    <p className="text-[10px] mt-1 opacity-60 whitespace-nowrap leading-tight">
                      Based on {activeComboCoin.runs} run{activeComboCoin.runs === 1 ? '' : 's'}
                    </p>
                  )}
                  {activeComboCoin.isCrewIndependent && activeComboCoin.avg_cpm > 0 && (
                    <span 
                      className="mt-1.5 px-2 py-0.5 rounded-full text-[8.5px] font-semibold tracking-normal uppercase opacity-80 border whitespace-nowrap max-w-full truncate leading-tight"
                      style={{ borderColor: theme.borderColor }}
                    >
                      Crew Independent
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Column (Perks) */}
          {showPerks && (
            <div className={`flex flex-col gap-4 ${!autoAlign ? "h-full" : ""}`}>
              <PerkCard 
                entityName={surfer.name} 
                perks={surfer.perks} 
                isLoading={isLoadingSurfer} 
                theme={theme} 
                iconType="surfer" 
                className={!autoAlign ? "grow" : ""}
              />
              <PerkCard 
                entityName={board.name} 
                perks={board.perks} 
                isLoading={isLoadingBoard} 
                theme={theme} 
                iconType="board" 
                className={!autoAlign ? "grow" : ""}
              />
            </div>
          )}
        </div>

        <div className="px-8 pb-8 pt-2 flex justify-between items-center opacity-70 z-10">
          <span className="text-xs font-bold tracking-widest uppercase">SSC Companion</span>
          <span className="text-[10px]">Fandom Wiki</span>
        </div>
        
      </div>
    </div>
  );
}

