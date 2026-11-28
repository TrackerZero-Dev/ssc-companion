import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardHeader, CardTitle, CardContent, Input, Button, Table } from './ui/index';
import { CoinData } from '../utils/fandomApi';
import { Calculator, Coins, Copy, Code, ListPlus, Wand2, Plus, ArrowRight, ExternalLink, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

import { Image as ImageIcon } from 'lucide-react';
export function CoinTab({ data, loading, error, isDeveloper, onOpenComboCard }: { data: CoinData[], loading: boolean, error: string | null, isDeveloper: boolean, onOpenComboCard?: (combo: any) => void }) {
  const { t } = useTranslation();

  // Contributor states
  const [importStr, setImportStr] = useState('');
  const [surfer, setSurfer] = useState('');
  const [board, setBoard] = useState('');
  const [crew1, setCrew1] = useState('');
  const [crew2, setCrew2] = useState('');
  const [crew3, setCrew3] = useState('');
  const [avgCpm, setAvgCpm] = useState<number>(0);
  const [runs, setRuns] = useState<number>(0);
  const [isOutdated, setIsOutdated] = useState<boolean>(false);
  const [newDuration, setNewDuration] = useState<string>('');
  const [newCoins, setNewCoins] = useState<string>('');
  const [parseError, setParseError] = useState(false);
  const [outputCode, setOutputCode] = useState('');
  const [calcError, setCalcError] = useState('');
  
  const { addToast } = useToast();

  // Viewer states
  const [vDurationCpm, setVDurationCpm] = useState<string>('');
  const [vDurationExp, setVDurationExp] = useState<string>('');
  const [vCoins, setVCoins] = useState<string>('');
  const [vTargetCpm, setVTargetCpm] = useState<string>('');
  const [vTargetCoinsDur, setVTargetCoinsDur] = useState<string>('');
  const [vTargetCpmDur, setVTargetCpmDur] = useState<string>('');

  const parseCode = () => {
    setParseError(false);
    const cleanedStr = importStr.replace(/--\[=*\[[\s\S]*?\]=*\]/g, '').replace(/--[^\r\n]*/g, '');
    if (!cleanedStr.trim()) return;
    
    const mSurfer = cleanedStr.match(/surfer\s*=\s*"([^"]+)"/) || cleanedStr.match(/surfer\s*=\s*([^,]+)/);
    const mBoard = cleanedStr.match(/board\s*=\s*"([^"]+)"/) || cleanedStr.match(/board\s*=\s*([^,]+)/);
    const mCrew1 = cleanedStr.match(/crew1\s*=\s*"([^"]+)"/) || cleanedStr.match(/crew1\s*=\s*([^,]+)/);
    const mCrew2 = cleanedStr.match(/crew2\s*=\s*"([^"]+)"/) || cleanedStr.match(/crew2\s*=\s*([^,]+)/);
    const mCrew3 = cleanedStr.match(/crew3\s*=\s*"([^"]+)"/) || cleanedStr.match(/crew3\s*=\s*([^,]+)/);
    const mAvgCpm = cleanedStr.match(/avg_cpm\s*=\s*([\d\.]+)/);
    const mRuns = cleanedStr.match(/runs\s*=\s*([\d\.]+)/);
    const mOutdated = cleanedStr.match(/outdated\s*=\s*(true|1|"true")/i);

    if (mSurfer || mBoard || mAvgCpm || mRuns) {
      if (mSurfer) setSurfer(mSurfer[1].trim());
      if (mBoard) setBoard(mBoard[1].trim());
      if (mCrew1) setCrew1(mCrew1[1].trim()); else setCrew1('');
      if (mCrew2) setCrew2(mCrew2[1].trim()); else setCrew2('');
      if (mCrew3) setCrew3(mCrew3[1].trim()); else setCrew3('');
      if (mAvgCpm) setAvgCpm(parseInt(mAvgCpm[1], 10));
      if (mRuns) setRuns(parseInt(mRuns[1], 10));
      setIsOutdated(!!mOutdated);
      addToast("Code parsed successfully!", 'success');
    } else {
      setParseError(true);
    }
  };

  const addNewRun = () => {
    setCalcError('');
    const dur = parseFloat(newDuration) || 0;
    const coins = parseFloat(newCoins) || 0;
    if (dur <= 0) {
      setCalcError("Enter valid duration and coins.");
      return;
    }

    const curRuns = runs || 0;
    const curAvgCpm = avgCpm || 0;
    const runCpm = coins / dur;
    
    setAvgCpm(Math.floor(((curAvgCpm * curRuns) + runCpm) / (curRuns + 1)));
    setRuns(curRuns + 1);
    setNewDuration('');
    setNewCoins('');
    addToast(`Run CPM calculated: ${Math.floor(runCpm).toLocaleString('en-US')}. Averages updated!`, 'success');
  };

  useEffect(() => {
    const outdatedPart = isOutdated ? ', outdated = true' : '';
    const crew1Part = crew1 ? `, crew1 = "${crew1}"` : '';
    const crew2Part = crew2 ? `, crew2 = "${crew2}"` : '';
    const crew3Part = crew3 ? `, crew3 = "${crew3}"` : '';
    setOutputCode(`{ surfer = "${surfer}", board = "${board}"${crew1Part}${crew2Part}${crew3Part}, avg_cpm = ${avgCpm}, runs = ${runs}${outdatedPart} },`);
  }, [surfer, board, crew1, crew2, crew3, avgCpm, runs, isOutdated]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outputCode).then(() => {
      addToast("Copied to clipboard!", 'success');
    }).catch(() => {
      addToast("Failed to copy.", 'error');
    });
  };

  const headers = [
    t('table.surfer'), 
    t('table.board'), 
    t('table.crew', 'Crew'), 
    t('table.avg_cpm'), 
    t('table.runs'),
    t('table.combo_card', 'Combo Card')
  ];
  const rows = data.map(d => {
    const crewMembers = [d.crew1, d.crew2, d.crew3].filter(Boolean);
    const crewNode = crewMembers.length > 0 ? (
      <span>
        {crewMembers.map((crew, idx) => (
          <React.Fragment key={idx}>
            <a href={`https://subway-surfer-city.fandom.com/wiki/${encodeURIComponent(String(crew).trim().replace(/\s+/g, '_'))}`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--theme-accent)] hover:underline transition-colors cursor-pointer" onClick={(e) => e.stopPropagation()}>{crew}</a>{idx < crewMembers.length - 1 && ', '}
          </React.Fragment>
        ))}
      </span>
    ) : '-';
    
    return [
      d.surfer,
      d.board,
      { sortValue: crewMembers.join(', '), content: crewNode },
      <div className="inline-flex items-center gap-1.5" key={`cpm-${d.surfer}-${d.board}`}>
        <span className="font-mono text-[var(--theme-accent)]">{d.avg_cpm.toLocaleString('en-US')}</span>
        {d.outdated && (
          <div className="relative group/tooltip inline-flex items-center" onClick={(e) => e.stopPropagation()}>
            <AlertTriangle size={15} strokeWidth={2.5} className="text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300 transition-colors cursor-help" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2.5 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-50 ring-1 ring-black/10 dark:ring-white/10 text-xs font-semibold shadow-xl opacity-0 pointer-events-none group-hover/tooltip:opacity-100 transition-all scale-95 group-hover/tooltip:scale-100 z-50 origin-bottom">
              Combo stats are outdated
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-gray-100 dark:border-t-gray-900"></div>
            </div>
          </div>
        )}
      </div>,
      d.runs,
      {
        sortValue: d.surfer,
        content: (
          <div className="flex items-center justify-center">
            <button 
              onClick={(e) => { 
                e.stopPropagation(); 
                onOpenComboCard && onOpenComboCard({ surfer: d.surfer, board: d.board, crew: [d.crew1 || '', d.crew2 || '', d.crew3 || ''] }); 
              }} 
              className="p-1.5 rounded-lg bg-[var(--theme-accent)]/10 hover:bg-[var(--theme-accent)]/20 text-[var(--theme-accent)] transition-colors flex items-center justify-center" 
              title="Open in Combo Card"
            >
              <ImageIcon size={16} />
            </button>
          </div>
        )
      }
    ];
  });

  const calcViewerCpm = () => {
    const d = parseFloat(vDurationCpm) || 0;
    const c = parseFloat(vCoins) || 0;
    if (d > 0 && c > 0) return Math.floor(c / d);
    return null;
  };
  
  const calcViewerExp = () => {
    const d = parseFloat(vDurationExp) || 0;
    const target = parseFloat(vTargetCpm) || 0;
    if (d > 0 && target > 0) return Math.floor(d * target);
    return null;
  };

  const calcViewerDur = () => {
    const c = parseFloat(vTargetCoinsDur) || 0;
    const target = parseFloat(vTargetCpmDur) || 0;
    if (target > 0 && c > 0) return (c / target).toFixed(1);
    return null;
  };

  const vCpm = calcViewerCpm();
  const vExp = calcViewerExp();
  const vDur = calcViewerDur();

  return (
    <div className="space-y-6">
      
      {/* Viewer Calculators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock size={18} className="text-[var(--theme-accent)]" />
              {t('viewer.calc.coin.dur_title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label={t('viewer.calc.coin.target_coins')} type="number" min={0} value={vTargetCoinsDur} onChange={setVTargetCoinsDur} />
            <Input label={t('viewer.calc.coin.cpm')} type="number" min={0} value={vTargetCpmDur} onChange={setVTargetCpmDur} />
            {vDur !== null && (
              <div className="mt-4 p-4 bg-[var(--theme-emerald-bg)] text-[var(--theme-emerald-text)] rounded-xl border border-[var(--theme-emerald-border)] font-medium flex items-center justify-between">
                <span>{t('viewer.calc.coin.result_dur')}</span>
                <span className="font-display font-bold text-xl">{parseFloat(vDur).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mins</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Coins size={18} className="text-[var(--theme-accent)]" />
              {t('viewer.calc.coin.exp_title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label={t('viewer.calc.coin.duration')} type="number" min={0} value={vDurationExp} onChange={setVDurationExp} />
            <Input label={t('viewer.calc.coin.cpm')} type="number" min={0} value={vTargetCpm} onChange={setVTargetCpm} />
            {vExp !== null && (
              <div className="mt-4 p-4 bg-[var(--theme-blue-bg)] text-[var(--theme-blue-text)] rounded-xl border border-[var(--theme-blue-border)] font-medium flex items-center justify-between">
                <span>{t('viewer.calc.coin.result_exp')}</span>
                <span className="font-display font-bold text-xl">{vExp.toLocaleString('en-US')}</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Calculator size={18} className="text-[var(--theme-accent)]" />
              {t('viewer.calc.coin.cpm_title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label={t('viewer.calc.coin.duration')} type="number" min={0} value={vDurationCpm} onChange={setVDurationCpm} />
            <Input label={t('viewer.calc.coin.coins')} type="number" min={0} value={vCoins} onChange={setVCoins} />
            {vCpm !== null && (
              <div className="mt-4 p-4 bg-[var(--theme-emerald-bg)] text-[var(--theme-emerald-text)] rounded-xl border border-[var(--theme-emerald-border)] font-medium flex items-center justify-between">
                <span>{t('viewer.calc.coin.result_cpm')}</span>
                <span className="font-display font-bold text-xl">{vCpm.toLocaleString('en-US')}</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {isDeveloper && (
        <Card className="border-[var(--theme-accent)] shadow-[0_0_15px_rgba(var(--theme-accent-rgb),0.1)]">
          <CardHeader className="bg-[var(--theme-accent)]/5 flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Wand2 size={20} className="text-[var(--theme-accent)]" />
              {t('calc.coin.title')}
            </CardTitle>
            <a 
              href="https://subway-surfer-city.fandom.com/wiki/Module:CoinFarmingData" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center p-2 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] hover:bg-[var(--theme-border)]/50 transition-colors text-[var(--theme-fg)]" 
              title="View Module:CoinFarmingData on Fandom"
            >
              <ExternalLink size={16} />
            </a>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3 p-5 bg-[var(--theme-bg)]/50 border border-[var(--theme-border)] rounded-xl">
              <h3 className="font-display font-semibold flex items-center gap-2">
                <Code size={16} />
                {t('calc.coin.import')}
              </h3>
              <div className="flex flex-col sm:flex-row gap-3 items-end">
                <div className="flex-1 w-full">
                  <Input 
                    value={importStr} 
                    onChange={setImportStr} 
                    placeholder='{ surfer = "Lilah", board = "Cobweb", avg_cpm = 617, runs = 2 },' 
                  />
                </div>
                <Button onClick={parseCode} className="w-full sm:w-auto">
                  <ArrowRight size={16} className="mr-2" />
                  {t('calc.coin.parse')}
                </Button>
              </div>
              {parseError && <p className="text-red-500 text-sm mt-2">Could not parse properly. Check format.</p>}
            </div>

            <div className="space-y-4 p-5 bg-[var(--theme-bg)]/50 border border-[var(--theme-border)] rounded-xl">
              <h3 className="font-display font-semibold flex items-center gap-2">
                <ListPlus size={16} />
                {t('calc.coin.stats')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Surfer" value={surfer} onChange={setSurfer} placeholder="e.g. Lilah" />
                <Input label="Board" value={board} onChange={setBoard} placeholder="e.g. Cobweb" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input label="Crew 1" value={crew1} onChange={setCrew1} placeholder="e.g. Ninja One" />
                <Input label="Crew 2" value={crew2} onChange={setCrew2} placeholder="e.g. Billy" />
                <Input label="Crew 3" value={crew3} onChange={setCrew3} placeholder="e.g. Noon" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Avg CPM" type="number" min={0} value={avgCpm} onChange={(v) => setAvgCpm(Number(v))} />
                <Input label="Total Runs" type="number" min={0} value={runs} onChange={(v) => setRuns(Number(v))} />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium select-none text-[var(--theme-fg)]">
                  <input 
                    type="checkbox" 
                    checked={isOutdated} 
                    onChange={(e) => setIsOutdated(e.target.checked)} 
                    className="w-4 h-4 rounded border-[var(--theme-border)] text-[var(--theme-accent)] focus:ring-[var(--theme-accent)]"
                  />
                  <span>Mark combo as Outdated (`outdated = true`)</span>
                </label>
              </div>
            </div>

            <div className="space-y-4 p-5 bg-emerald-500/5 border border-emerald-500/30 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <Plus size={64} />
              </div>
              <h3 className="font-display font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                <Plus size={16} />
                {t('calc.coin.add_run')}
              </h3>
              <div className="flex flex-col lg:flex-row gap-4 lg:items-end relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                  <Input label={t('calc.coin.duration')} type="number" min={0} value={newDuration} onChange={setNewDuration} placeholder="e.g. 20" />
                  <Input label={t('calc.coin.coins')} type="number" min={0} value={newCoins} onChange={setNewCoins} placeholder="e.g. 12000" />
                </div>
                <div className="flex justify-center mt-2 lg:mt-0 lg:mb-[2px]">
                  <Button variant="success" onClick={addNewRun} className="w-full lg:w-auto px-6">
                    {t('calc.coin.calculate')}
                  </Button>
                </div>
              </div>
              {calcError && <p className="text-red-500 text-sm mt-2 relative z-10">{calcError}</p>}
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-semibold flex items-center gap-2 text-[var(--theme-accent)]">
                  <Code size={16} />
                  {t('calc.coin.lua')}
                </h3>
                <Button onClick={copyToClipboard} variant="ghost" className="p-2 h-auto text-[var(--theme-accent)] hover:bg-[var(--theme-accent)]/10" title={t('calc.coin.copy')}>
                  <Copy size={18} />
                </Button>
              </div>
              <div className="p-4 bg-[var(--theme-bg)] border border-[var(--theme-border)] shadow-inner text-[var(--theme-fg)] rounded-xl font-mono text-sm break-all relative">
                {outputCode}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6">
          <CardTitle>Fandom Data</CardTitle>
          <a 
            href="https://subway-surfer-city.fandom.com/wiki/Coin_Farming_Meta" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center justify-center p-2 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] hover:bg-[var(--theme-border)]/50 transition-colors text-[var(--theme-fg)]" 
            title="View Coin Farming Meta on Fandom"
          >
            <ExternalLink size={16} />
          </a>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center py-12 opacity-50">
              <div className="animate-pulse flex items-center gap-2">
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          ) : error ? (
            <p className="text-sm text-red-500 p-4 bg-red-500/10 rounded-xl border border-red-500/20">{t('table.error')}: {error}</p>
          ) : (
            <Table 
              headers={headers} 
              rows={rows} 
              onRowClick={(row) => {
                const [rSurfer, rBoard] = row;
                const rawItem = data.find(item => item.surfer === String(rSurfer) && item.board === String(rBoard));
                if (!rawItem) return;
                const rCpm = rawItem.avg_cpm;
                const rRuns = rawItem.runs;
                setVTargetCpm(String(rCpm));
                setVTargetCpmDur(String(rCpm));
                if (isDeveloper) {
                  setSurfer(String(rSurfer));
                  setBoard(String(rBoard));
                  setCrew1(rawItem.crew1 || '');
                  setCrew2(rawItem.crew2 || '');
                  setCrew3(rawItem.crew3 || '');
                  setAvgCpm(rCpm);
                  setRuns(rRuns);
                  const outdatedVal = !!rawItem.outdated;
                  setIsOutdated(outdatedVal);
                  const outdatedStr = outdatedVal ? ', outdated = true' : '';
                  const crew1Str = rawItem.crew1 ? `, crew1 = "${rawItem.crew1}"` : '';
                  const crew2Str = rawItem.crew2 ? `, crew2 = "${rawItem.crew2}"` : '';
                  const crew3Str = rawItem.crew3 ? `, crew3 = "${rawItem.crew3}"` : '';
                  setImportStr(`{ surfer = "${rSurfer}", board = "${rBoard}"${crew1Str}${crew2Str}${crew3Str}, avg_cpm = ${rCpm}, runs = ${rRuns}${outdatedStr} },`);
                }
                addToast(`Loaded stats for ${rSurfer} (${rBoard})`, 'info');
              }}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
