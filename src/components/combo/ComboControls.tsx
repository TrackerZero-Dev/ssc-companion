import React from 'react';
import { LayoutTemplate, Maximize, Download, Palette } from 'lucide-react';
import { Button } from '../ui';
import { CardTheme } from '../../lib/themes';

export interface ComboControlsProps {
  fitToScreen: boolean;
  setFitToScreen: (v: boolean) => void;
  currentTheme: CardTheme;
  openThemeModal: () => void;
  exportImage: () => void;
  isExporting: boolean;
}

export function ComboControls({
  fitToScreen,
  setFitToScreen,
  currentTheme,
  openThemeModal,
  exportImage,
  isExporting
}: ComboControlsProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between p-4 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl w-full">
      <div className="flex items-center gap-4 flex-wrap">


        <Button
          variant={fitToScreen ? "primary" : "outline"}
          onClick={() => setFitToScreen(!fitToScreen)}
          className={`px-3 ${!fitToScreen ? 'bg-[var(--theme-bg)] text-[var(--theme-muted)] hover:text-[var(--theme-fg)] border-transparent' : ''}`}
          title="Fit to Screen"
        >
          <Maximize size={16} />
        </Button>

        <Button
          variant="outline"
          onClick={openThemeModal}
          className="px-3 border-transparent bg-[var(--theme-bg)] text-[var(--theme-fg)] hover:bg-[var(--theme-bg)]/80"
        >
          <Palette size={16} className="mr-2" /> Theme: {currentTheme.name}
        </Button>
        
        <Button 
          onClick={exportImage} 
          disabled={isExporting} 
          className="px-3"
          title="Export Image"
        >
          <Download size={16} />
        </Button>
      </div>
    </div>
  );
}
