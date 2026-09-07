import React from 'react';
import { ChevronDown } from 'lucide-react';

export interface ComboSelectorsProps {
  surfers: string[];
  boards: string[];
  selectedSurfer: string;
  selectedBoard: string;
  selectedCrew: [string, string, string];
  showCrew: boolean;
  onSurferChange: (val: string) => void;
  onBoardChange: (val: string) => void;
  onCrewChange: (index: number, val: string) => void;
}

export function ComboSelectors({
  surfers,
  boards,
  selectedSurfer,
  selectedBoard,
  selectedCrew,
  showCrew,
  onSurferChange,
  onBoardChange,
  onCrewChange
}: ComboSelectorsProps) {
  return (
    <div className="flex flex-col gap-3 p-4 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl w-full text-sm">
      <h3 className="font-bold text-base">Build Your Combo</h3>
      <div className="flex flex-col gap-3">
        {/* Top Row: Surfer & Board */}
        <div className="grid grid-cols-2 gap-3">
        
        {/* Surfer Selector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold opacity-80 uppercase tracking-wider">Surfer</label>
          <div className="relative">
            <select 
              value={selectedSurfer}
              onChange={(e) => onSurferChange(e.target.value)}
              className="w-full p-2.5 pr-10 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] focus:outline-none focus:border-[var(--theme-accent)] transition-colors appearance-none"
            >
              <option value="" disabled>Select...</option>
              {surfers.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
              <ChevronDown size={16} />
            </div>
          </div>
        </div>

        {/* Board Selector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold opacity-80 uppercase tracking-wider">Board</label>
          <div className="relative">
            <select 
              value={selectedBoard}
              onChange={(e) => onBoardChange(e.target.value)}
              className="w-full p-2.5 pr-10 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] focus:outline-none focus:border-[var(--theme-accent)] transition-colors appearance-none"
            >
              <option value="" disabled>Select...</option>
              {boards.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
              <ChevronDown size={16} />
            </div>
          </div>
        </div>
        </div>
        
        {/* Crew Selectors */}
        {showCrew && (
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map(index => (
          <div key={`crew-${index}`} className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold opacity-80 uppercase tracking-wider">Crew {index + 1}</label>
            <div className="relative">
              <select 
                value={selectedCrew[index]}
                onChange={(e) => onCrewChange(index, e.target.value)}
                className="w-full p-2.5 pr-10 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] focus:outline-none focus:border-[var(--theme-accent)] transition-colors appearance-none text-ellipsis"
              >
                <option value="">None</option>
                {surfers.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                <ChevronDown size={16} />
              </div>
            </div>
          </div>
        ))}
          </div>
        )}
      </div>
    </div>
  );
}
