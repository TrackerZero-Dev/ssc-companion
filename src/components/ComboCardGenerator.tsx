import React, { useState, useEffect, useRef, useMemo } from 'react';
import { toPng } from 'html-to-image';
import { ScoreData, CoinData } from '../utils/fandomApi';
import { fetchComboRegistry, fetchEntityPerks, RegistryEntity, ComboRegistry, EntityDetails } from '../utils/comboApi';
import { fetchBase64Image } from '../utils/imageUtils';
import { useToast } from '../contexts/ToastContext';
import { PREMIUM_THEMES, CardTheme } from '../lib/themes';

import { ComboCard } from './combo/ComboCard';
import { ComboControls } from './combo/ComboControls';
import { ComboSelectors } from './combo/ComboSelectors';
import { ThemeModal } from './combo/ThemeModal';

export function ComboCardGenerator({ scoreData, coinData }: { scoreData: ScoreData[], coinData: CoinData[] }) {
  const { addToast } = useToast();

  // Registry state
  const [registry, setRegistry] = useState<ComboRegistry>({ surfers: [], boards: [] });
  const [isRegistryLoaded, setIsRegistryLoaded] = useState(false);

  const availableSurfers = useMemo(() => registry.surfers.map(s => s.name), [registry]);
  const availableBoards = useMemo(() => registry.boards.map(b => b.name), [registry]);

  useEffect(() => {
    fetchComboRegistry().then(reg => {
      setRegistry(reg);
      setIsRegistryLoaded(true);
      if (reg.surfers.length > 0 && selectedSurferName === 'Jake') setSelectedSurferName(reg.surfers[0].name);
      if (reg.boards.length > 0 && selectedBoardName === 'Trasher') setSelectedBoardName(reg.boards[0].name);
    });
  }, []);

  // UI States
  const [version, setVersion] = useState<'minimal' | 'detailed'>('minimal');
  const [fitToScreen, setFitToScreen] = useState(true);
  const [scale, setScale] = useState(1);
  const [cardHeight, setCardHeight] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  // Theme States
  const [selectedThemeId, setSelectedThemeId] = useState<string>('light');
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [customTheme, setCustomTheme] = useState<CardTheme>({
    id: 'custom', name: 'Custom Theme', background: '#ffffff', cardBg: 'rgba(0,0,0,0.05)', borderColor: 'rgba(0,0,0,0.1)', color: '#000000', fontFamily: 'inherit', isCustom: true
  });

  const currentTheme = selectedThemeId === 'custom' 
    ? customTheme 
    : PREMIUM_THEMES.find(t => t.id === selectedThemeId) || PREMIUM_THEMES[0];

  // Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Combo Selection
  const [selectedSurferName, setSelectedSurferName] = useState<string>('Jake'); // Default placeholder
  const [selectedBoardName, setSelectedBoardName] = useState<string>('Trasher'); // Default placeholder
  const [selectedCrew, setSelectedCrew] = useState<[string, string, string]>(['', '', '']);
  const [crewImageSrcs, setCrewImageSrcs] = useState<[string, string, string]>(['', '', '']);
  
  // These objects hold the fetched details (perks, image URLs)
  const [surferDetails, setSurferDetails] = useState<EntityDetails>({ name: 'Jake', image: '', perks: [] });
  const [boardDetails, setBoardDetails] = useState<EntityDetails>({ name: 'Trasher', image: '', perks: [] });

  // Base64 Images for export capability
  const [surferImageSrc, setSurferImageSrc] = useState<string>('');
  const [boardImageSrc, setBoardImageSrc] = useState<string>('');

  // 1. Fetch Entity Details from Wiki when selection changes
  useEffect(() => {
    let active = true;
    if (selectedSurferName && isRegistryLoaded) {
      const surferReg = registry.surfers.find(s => s.name === selectedSurferName);
      if (surferReg) {
        const imageUrl = `https://subway-surfer-city.fandom.com/wiki/Special:FilePath/${encodeURIComponent(surferReg.image)}`;
        setSurferDetails(prev => ({ ...prev, name: surferReg.name, image: imageUrl }));
        fetchEntityPerks(surferReg.name).then(perks => {
          if (active) setSurferDetails({ name: surferReg.name, image: imageUrl, perks });
        });
      }
    }
    return () => { active = false; };
  }, [selectedSurferName, isRegistryLoaded, registry]);

  useEffect(() => {
    let active = true;
    if (selectedBoardName && isRegistryLoaded) {
      const boardReg = registry.boards.find(b => b.name === selectedBoardName);
      if (boardReg) {
        const imageUrl = `https://subway-surfer-city.fandom.com/wiki/Special:FilePath/${encodeURIComponent(boardReg.image)}`;
        setBoardDetails(prev => ({ ...prev, name: boardReg.name, image: imageUrl }));
        fetchEntityPerks(boardReg.name).then(perks => {
          if (active) setBoardDetails({ name: boardReg.name, image: imageUrl, perks });
        });
      }
    }
    return () => { active = false; };
  }, [selectedBoardName, isRegistryLoaded, registry]);

  // 2. Fetch Base64 Images when details change
  useEffect(() => {
    let active = true;
    if (surferDetails.image) {
      fetchBase64Image(surferDetails.image).then(base64 => {
        if (active) setSurferImageSrc(base64);
      });
    }
    return () => { active = false; };
  }, [surferDetails.image]);

  useEffect(() => {
    let active = true;
    if (boardDetails.image) {
      fetchBase64Image(boardDetails.image).then(base64 => {
        if (active) setBoardImageSrc(base64);
      });
    }
    return () => { active = false; };
  }, [boardDetails.image]);

  useEffect(() => {
    let active = true;
    const fetchCrewImages = async () => {
      const newSrcs: [string, string, string] = ['', '', ''];
      for (let i = 0; i < 3; i++) {
        const crewName = selectedCrew[i];
        if (crewName && isRegistryLoaded) {
          const surferReg = registry.surfers.find(s => s.name === crewName);
          if (surferReg && surferReg.portrait) {
            const imageUrl = `https://subway-surfer-city.fandom.com/wiki/Special:FilePath/${encodeURIComponent(surferReg.portrait)}`;
            newSrcs[i] = await fetchBase64Image(imageUrl);
          }
        }
      }
      if (active) setCrewImageSrcs(newSrcs);
    };
    fetchCrewImages();
    return () => { active = false; };
  }, [selectedCrew, isRegistryLoaded, registry]);

  // 3. Find stats dynamically from our local data
  const activeComboScore = useMemo(() => {
    const match = scoreData.find(s => {
      if (s.surfer !== selectedSurferName || s.board !== selectedBoardName) return false;
      const dataCrew = [s.crew1, s.crew2, s.crew3].filter(Boolean);
      const selCrew = selectedCrew.filter(Boolean);
      if (dataCrew.length !== selCrew.length) return false;
      return selCrew.every(c => dataCrew.includes(c));
    }) || scoreData.find(s => s.surfer === selectedSurferName && s.board === selectedBoardName);
    return match ? { avg_rppm: match.avg_rppm, runs: match.runs } : { avg_rppm: 0, runs: 0 };
  }, [scoreData, selectedSurferName, selectedBoardName, selectedCrew]);

  const activeComboCoin = useMemo(() => {
    const match = coinData.find(s => {
      if (s.surfer !== selectedSurferName || s.board !== selectedBoardName) return false;
      const dataCrew = [s.crew1, s.crew2, s.crew3].filter(Boolean);
      const selCrew = selectedCrew.filter(Boolean);
      if (dataCrew.length !== selCrew.length) return false;
      return selCrew.every(c => dataCrew.includes(c));
    }) || coinData.find(s => s.surfer === selectedSurferName && s.board === selectedBoardName);
    return match ? { avg_cpm: match.avg_cpm, runs: match.runs } : { avg_cpm: 0, runs: 0 };
  }, [coinData, selectedSurferName, selectedBoardName, selectedCrew]);

  // Layout Observers
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      const { width } = entries[0].contentRect;
      const targetWidth = version === 'detailed' ? 800 : 450;
      if (fitToScreen) {
        setScale(Math.min(1, width / (targetWidth + 32))); 
      } else {
        setScale(1);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [version, fitToScreen]);

  useEffect(() => {
    if (!cardRef.current) return;
    const observer = new ResizeObserver((entries) => {
      setCardHeight(entries[0].contentRect.height);
    });
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [version, surferDetails, boardDetails]);

  // Export Logic
  const exportImage = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    
    const originalScale = scale;
    if (fitToScreen) {
      setScale(1);
      await new Promise(resolve => setTimeout(resolve, 150));
    }

    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        quality: 1,
        style: { transform: 'scale(1)', transformOrigin: 'top left' }
      });
      
      const link = document.createElement('a');
      link.download = `${selectedSurferName}_${selectedBoardName}_Combo.png`;
      link.href = dataUrl;
      link.click();
      
      addToast('Image exported successfully!', 'success');
    } catch (err) {
      console.error('Failed to export image', err);
      addToast('Failed to export image. Check console for details.', 'error');
    } finally {
      setIsExporting(false);
      if (fitToScreen) {
        setScale(originalScale);
      }
    }
  };

  return (
    <div ref={containerRef} className="flex flex-col gap-6 w-full animate-in fade-in duration-500">
      
      <ComboSelectors 
        surfers={availableSurfers}
        boards={availableBoards}
        selectedSurfer={selectedSurferName}
        selectedBoard={selectedBoardName}
        selectedCrew={selectedCrew}
        onSurferChange={setSelectedSurferName}
        onBoardChange={setSelectedBoardName}
        onCrewChange={(index, val) => {
          const newCrew = [...selectedCrew] as [string, string, string];
          newCrew[index] = val;
          setSelectedCrew(newCrew);
        }}
      />

      <ComboControls 
        version={version}
        setVersion={setVersion}
        fitToScreen={fitToScreen}
        setFitToScreen={setFitToScreen}
        currentTheme={currentTheme}
        openThemeModal={() => setIsThemeModalOpen(true)}
        exportImage={exportImage}
        isExporting={isExporting}
      />

      <div className="w-full pb-8 overflow-x-auto">
        <div 
          className="transition-all duration-300 mx-auto"
          style={{ 
            height: cardHeight ? cardHeight * scale : 'auto',
            width: (version === 'detailed' ? 800 : 450) * scale
          }}
        >
          <ComboCard 
            cardRef={cardRef}
            scale={scale}
            version={version}
            theme={currentTheme}
            surfer={surferDetails}
            board={boardDetails}
            crew={selectedCrew}
            crewImageSrcs={crewImageSrcs}
            surferImageSrc={surferImageSrc}
            boardImageSrc={boardImageSrc}
            activeComboScore={activeComboScore}
            activeComboCoin={activeComboCoin}
          />
        </div>
      </div>

      <ThemeModal 
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        selectedThemeId={selectedThemeId}
        onSelectThemeId={setSelectedThemeId}
        customTheme={customTheme}
        setCustomTheme={setCustomTheme}
      />

    </div>
  );
}
