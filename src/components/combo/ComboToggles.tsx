import React from 'react';

export interface ComboTogglesProps {
  showCrew: boolean;
  setShowCrew: (val: boolean) => void;
  showStats: boolean;
  setShowStats: (val: boolean) => void;
  showPerks: boolean;
  setShowPerks: (val: boolean) => void;
}

export function ComboToggles({
  showCrew,
  setShowCrew,
  showStats,
  setShowStats,
  showPerks,
  setShowPerks
}: ComboTogglesProps) {
  const Toggle = ({ label, checked, onChange }: { label: string, checked: boolean, onChange: (v: boolean) => void }) => (
    <label className="flex items-center gap-2 cursor-pointer group">
      <div className="relative">
        <input 
          type="checkbox" 
          className="sr-only" 
          checked={checked} 
          onChange={(e) => onChange(e.target.checked)} 
        />
        <div className={`block w-10 h-6 rounded-full transition-colors ${checked ? 'bg-black dark:bg-white' : 'bg-black/20 dark:bg-white/20'}`}></div>
        <div className={`absolute left-1 top-1 bg-white dark:bg-black w-4 h-4 rounded-full transition-transform ${checked ? 'translate-x-4' : ''}`}></div>
      </div>
      <span className="text-sm font-semibold opacity-80 group-hover:opacity-100 transition-opacity">
        {label}
      </span>
    </label>
  );

  return (
    <div className="flex flex-col gap-3 p-4 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl w-full">
      <h3 className="font-bold text-base">Display Options</h3>
      <div className="flex flex-wrap gap-6">
        <Toggle label="Crew Members" checked={showCrew} onChange={setShowCrew} />
        <Toggle label="Stats Box" checked={showStats} onChange={setShowStats} />
        <Toggle label="Perks List" checked={showPerks} onChange={setShowPerks} />
      </div>
    </div>
  );
}
