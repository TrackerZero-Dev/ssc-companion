import React from 'react';

export interface ComboSelectorsProps {
  surfers: string[];
  boards: string[];
  selectedSurfer: string;
  selectedBoard: string;
  selectedCrew: [string, string, string];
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
  onSurferChange,
  onBoardChange,
  onCrewChange
}: ComboSelectorsProps) {
  return (
    <div className="flex flex-col gap-3 p-4 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl w-full text-sm">
      <h3 className="font-bold text-base">Build Your Combo</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        
        {/* Surfer Selector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold opacity-80 uppercase tracking-wider">Surfer</label>
          <select 
            value={selectedSurfer}
            onChange={(e) => onSurferChange(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] focus:outline-none focus:border-[var(--theme-accent)] transition-colors appearance-none"
          >
            <option value="" disabled>Select...</option>
            {surfers.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Board Selector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold opacity-80 uppercase tracking-wider">Board</label>
          <select 
            value={selectedBoard}
            onChange={(e) => onBoardChange(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] focus:outline-none focus:border-[var(--theme-accent)] transition-colors appearance-none"
          >
            <option value="" disabled>Select...</option>
            {boards.map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        
        {/* Crew Selectors */}
        {[0, 1, 2].map(index => (
          <div key={`crew-${index}`} className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold opacity-80 uppercase tracking-wider">Crew {index + 1}</label>
            <select 
              value={selectedCrew[index]}
              onChange={(e) => onCrewChange(index, e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] focus:outline-none focus:border-[var(--theme-accent)] transition-colors appearance-none"
            >
              <option value="">None</option>
              {surfers.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        ))}

      </div>
    </div>
  );
}
