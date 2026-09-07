import React, { useState } from 'react';
import { ComboDropdown } from './ComboDropdown';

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
  // Only allow one dropdown to be open at any time
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (id: string) => {
    setActiveDropdown(prev => (prev === id ? null : id));
  };

  const closeDropdown = () => {
    setActiveDropdown(null);
  };

  return (
    <div className="flex flex-col gap-3 p-4 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl w-full text-sm">
      <h3 className="font-bold text-base">Build Your Combo</h3>
      <div className="flex flex-col gap-3">
        {/* Top Row: Surfer & Board */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Surfer Selector */}
          <ComboDropdown
            label="Surfer"
            value={selectedSurfer}
            options={surfers}
            onChange={onSurferChange}
            placeholder="Select Surfer..."
            isOpen={activeDropdown === 'surfer'}
            onToggle={() => toggleDropdown('surfer')}
            onClose={closeDropdown}
            searchPlaceholder="Search surfers..."
          />

          {/* Board Selector */}
          <ComboDropdown
            label="Board"
            value={selectedBoard}
            options={boards}
            onChange={onBoardChange}
            placeholder="Select Board..."
            isOpen={activeDropdown === 'board'}
            onToggle={() => toggleDropdown('board')}
            onClose={closeDropdown}
            searchPlaceholder="Search boards..."
          />
        </div>

        {/* Crew Selectors */}
        {showCrew && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[0, 1, 2].map(index => (
              <ComboDropdown
                key={`crew-${index}`}
                label={`Crew ${index + 1}`}
                value={selectedCrew[index]}
                options={surfers}
                onChange={val => onCrewChange(index, val)}
                placeholder="None"
                allowNone={true}
                noneLabel="None"
                isOpen={activeDropdown === `crew-${index}`}
                onToggle={() => toggleDropdown(`crew-${index}`)}
                onClose={closeDropdown}
                searchPlaceholder="Search crew..."
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
