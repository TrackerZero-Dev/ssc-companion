import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardHeader, CardTitle, CardContent, Input, Button, Table } from './ui/index';
import { CoinData } from '../utils/fandomApi';
import { Calculator, Coins, Copy, Code, ListPlus, Wand2, Plus, ArrowRight, ExternalLink, Clock } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

export function CoinTab({ data, loading, error, isContributor }: { data: CoinData[], loading: boolean, error: string | null, isContributor: boolean }) {
  const { t } = useTranslation();

  // Contributor states
  const [importStr, setImportStr] = useState('');
  const [surfer, setSurfer] = useState('');
  const [board, setBoard] = useState('');
  const [avgCpm, setAvgCpm] = useState<number>(0);
  const [runs, setRuns] = useState<number>(0);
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
    if (!importStr.trim()) return;
    
    const mSurfer = importStr.match(/surfer\s*=\s*"([^"]+)"/) || importStr.match(/surfer\s*=\s*([^,]+)/);
    const mBoard = importStr.match(/board\s*=\s*"([^"]+)"/) || importStr.match(/board\s*=\s*([^,]+)/);
    const mAvgCpm = importStr.match(/avg_cpm\s*=\s*([\d\.]+)/);
    const mRuns = importStr.match(/runs\s*=\s*([\d\.]+)/);

    if (mSurfer || mBoard || mAvgCpm || mRuns) {
      if (mSurfer) setSurfer(mSurfer[1].trim());
      if (mBoard) setBoard(mBoard[1].trim());
      if (mAvgCpm) setAvgCpm(parseInt(mAvgCpm[1], 10));
      if (mRuns) setRuns(parseInt(mRuns[1], 10));
      addToast("Code parsed successfully!", 'success');
    } else {
      setParseError(true);
    }
  };

  const addNewRun = () => {
    setCalcError('');
    const dur = parseFloat(newDuration);
    const coins = parseFloat(newCoins);
    if (isNaN(dur) || isNaN(coins) || dur <= 0) {
      setCalcError("Enter valid duration and coins.");
      return;
    }

    const curRuns = runs || 0;
    const curAvgCpm = avgCpm || 0;
    const runCpm = coins / dur;
    
    setAvgCpm(Math.round(((curAvgCpm * curRuns) + runCpm) / (curRuns + 1)));
    setRuns(curRuns + 1);
    setNewDuration('');
    setNewCoins('');
    addToast(`Run CPM calculated: ${Math.round(runCpm).toLocaleString('en-US')}. Averages updated!`, 'success');
  };

  useEffect(() => {
    setOutputCode(`{ surfer = "${surfer}", board = "${board}", avg_cpm = ${avgCpm}, runs = ${runs} },`);
  }, [surfer, board, avgCpm, runs]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outputCode).then(() => {
      addToast("Copied to clipboard!", 'success');
    }).catch(() => {
      addToast("Failed to copy.", 'error');
    });
  };

  const headers = [t('table.surfer'), t('table.board'), t('table.avg_cpm'), t('table.runs')];
  const rows = data.map(d => [d.surfer, d.board, d.avg_cpm, d.runs]);

  const calcViewerCpm = () => {
    const d = parseFloat(vDurationCpm);
    const c = parseFloat(vCoins);
    if (!isNaN(d) && !isNaN(c) && d > 0) return Math.floor(c / d);
    return null;
  };
  
  const calcViewerExp = () => {
    const d = parseFloat(vDurationExp);
    const target = parseFloat(vTargetCpm);
    if (!isNaN(d) && !isNaN(target) && d > 0) return Math.floor(d * target);
    return null;
  };

  const calcViewerDur = () => {
    const c = parseFloat(vTargetCoinsDur);
    const target = parseFloat(vTargetCpmDur);
    if (!isNaN(c) && !isNaN(target) && target > 0) return (c / target).toFixed(1);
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
              <Calculator size={18} className="text-[var(--theme-accent)]" />
              {t('viewer.calc.coin.cpm_title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label={t('viewer.calc.coin.duration')} type="number" value={vDurationCpm} onChange={setVDurationCpm} />
            <Input label={t('viewer.calc.coin.coins')} type="number" value={vCoins} onChange={setVCoins} />
            {vCpm !== null && (
              <div className="mt-4 p-4 bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 rounded-xl border border-emerald-500/20 dark:border-emerald-500/30 font-medium flex items-center justify-between">
                <span>{t('viewer.calc.coin.result_cpm')}</span>
                <span className="font-display font-bold text-xl">{vCpm.toLocaleString('en-US')}</span>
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
            <Input label={t('viewer.calc.coin.duration')} type="number" value={vDurationExp} onChange={setVDurationExp} />
            <Input label={t('viewer.calc.coin.cpm')} type="number" value={vTargetCpm} onChange={setVTargetCpm} />
            {vExp !== null && (
              <div className="mt-4 p-4 bg-blue-500/10 dark:bg-blue-500/15 text-blue-800 dark:text-blue-300 rounded-xl border border-blue-500/20 dark:border-blue-500/30 font-medium flex items-center justify-between">
                <span>{t('viewer.calc.coin.result_exp')}</span>
                <span className="font-display font-bold text-xl">{vExp.toLocaleString('en-US')}</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock size={18} className="text-[var(--theme-accent)]" />
              {t('viewer.calc.coin.dur_title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label={t('viewer.calc.coin.target_coins')} type="number" value={vTargetCoinsDur} onChange={setVTargetCoinsDur} />
            <Input label={t('viewer.calc.coin.cpm')} type="number" value={vTargetCpmDur} onChange={setVTargetCpmDur} />
            {vDur !== null && (
              <div className="mt-4 p-4 bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 rounded-xl border border-emerald-500/20 dark:border-emerald-500/30 font-medium flex items-center justify-between">
                <span>{t('viewer.calc.coin.result_dur')}</span>
                <span className="font-display font-bold text-xl">{parseFloat(vDur).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mins</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {isContributor && (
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Avg CPM" type="number" value={avgCpm} onChange={(v) => setAvgCpm(Number(v))} />
                <Input label="Total Runs" type="number" value={runs} onChange={(v) => setRuns(Number(v))} />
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
                  <Input label={t('calc.coin.duration')} type="number" value={newDuration} onChange={setNewDuration} placeholder="e.g. 20" />
                  <Input label={t('calc.coin.coins')} type="number" value={newCoins} onChange={setNewCoins} placeholder="e.g. 12000" />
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
                const [rSurfer, rBoard, rCpm, rRuns] = row;
                setVTargetCpm(String(rCpm));
                setVTargetCpmDur(String(rCpm));
                if (isContributor) {
                  setSurfer(String(rSurfer));
                  setBoard(String(rBoard));
                  setAvgCpm(Number(rCpm));
                  setRuns(Number(rRuns));
                  setImportStr(`{ surfer = "${rSurfer}", board = "${rBoard}", avg_cpm = ${rCpm}, runs = ${rRuns} },`);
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
