import React from 'react';
import { Maximize, Download, Palette, AlignCenter } from 'lucide-react';
import { Button } from '../ui';
import { CardTheme } from '../../lib/themes';

export interface ComboControlsProps {
  fitToScreen: boolean;
  setFitToScreen: (v: boolean) => void;
  autoAlign: boolean;
  setAutoAlign: (v: boolean) => void;
  currentTheme: CardTheme;
  openThemeModal: () => void;
  exportImage: () => void;
  isExporting: boolean;
}

export function ComboControls({
  fitToScreen,
  setFitToScreen,
  autoAlign,
  setAutoAlign,
  currentTheme,
  openThemeModal,
  exportImage,
  isExporting
}: ComboControlsProps) {
  return (
    <div className="flex flex-col gap-3 p-4 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl w-full">
      {/* First Row: Theme */}
      <div className="flex items-center">
        <Button
          variant="outline"
          onClick={openThemeModal}
          className="w-full justify-start px-4 py-2 border-[var(--theme-border)] bg-[var(--theme-bg)] text-[var(--theme-fg)] hover:bg-[var(--theme-bg)]/80"
        >
          <Palette size={16} className="mr-2" /> Theme: {currentTheme.name}
        </Button>
      </div>
      
      {/* Second Row: Auto Align, Fit to screen & Download */}
      <div className="flex items-center gap-3">
        <Button
          variant={autoAlign ? "primary" : "outline"}
          onClick={() => setAutoAlign(!autoAlign)}
          className={`flex-1 px-3 ${!autoAlign ? 'bg-[var(--theme-bg)] text-[var(--theme-muted)] hover:text-[var(--theme-fg)] border-[var(--theme-border)]' : ''}`}
          title="Auto Align Content"
        >
          <AlignCenter size={20} />
        </Button>

        <Button
          variant={fitToScreen ? "primary" : "outline"}
          onClick={() => setFitToScreen(!fitToScreen)}
          className={`flex-1 px-3 ${!fitToScreen ? 'bg-[var(--theme-bg)] text-[var(--theme-muted)] hover:text-[var(--theme-fg)] border-[var(--theme-border)]' : ''}`}
          title="Fit to Screen"
        >
          <Maximize size={20} />
        </Button>
        
        <Button 
          onClick={exportImage} 
          disabled={isExporting} 
          className="flex-1 px-3"
          title="Export Image"
        >
          <Download size={20} />
        </Button>
      </div>
    </div>
  );
}
