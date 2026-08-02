import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardHeader, CardTitle, CardContent, Input } from './ui';
import { Coins, CirclePlay, TrendingUp, Plus, Minus, Calculator, Copy } from 'lucide-react';

const surferUpgrades = [
  { level: 2, coins: 500, tokens: 1 },
  { level: 3, coins: 1000, tokens: 2 },
  { level: 4, coins: 1500, tokens: 3 },
  { level: 5, coins: 2500, tokens: 4 },
  { level: 6, coins: 4000, tokens: 8 },
  { level: 7, coins: 8000, tokens: 12 },
  { level: 8, coins: 10000, tokens: 30 },
  { level: 9, coins: 20000, tokens: 140 },
  { level: 10, coins: 25000, tokens: 200 },
  { level: 11, coins: 30000, tokens: 400 },
  { level: 12, coins: 38000, tokens: 600 },
  { level: 13, coins: 45000, tokens: 800 },
  { level: 14, coins: 50000, tokens: 1100 },
  { level: 15, coins: 58000, tokens: 1300 },
  { level: 16, coins: 65000, tokens: 1500 },
  { level: 17, coins: 75000, tokens: 1700 },
  { level: 18, coins: 85000, tokens: 1900 },
  { level: 19, coins: 90000, tokens: 2100 },
  { level: 20, coins: 100000, tokens: 2500 },
];

const boardUpgrades = [
  { level: 2, coins: 1000, tokens: 1 },
  { level: 3, coins: 2000, tokens: 2 },
  { level: 4, coins: 2500, tokens: 3 },
  { level: 5, coins: 4000, tokens: 4 },
  { level: 6, coins: 5500, tokens: 10 },
  { level: 7, coins: 8000, tokens: 20 },
  { level: 8, coins: 10000, tokens: 30 },
  { level: 9, coins: 15000, tokens: 40 },
  { level: 10, coins: 20000, tokens: 60 },
  { level: 11, coins: 30000, tokens: 80 },
  { level: 12, coins: 40000, tokens: 130 },
  { level: 13, coins: 55000, tokens: 180 },
  { level: 14, coins: 65000, tokens: 220 },
  { level: 15, coins: 75000, tokens: 270 },
  { level: 16, coins: 90000, tokens: 320 },
  { level: 17, coins: 95000, tokens: 380 },
  { level: 18, coins: 100000, tokens: 420 },
  { level: 19, coins: 105000, tokens: 450 },
  { level: 20, coins: 111000, tokens: 500 },
];

export function UpgradeTab() {
  const { t } = useTranslation();

  type UpgradeItem = {
    id: string;
    current: string;
    target: string;
    currentTokens: string;
    quantity?: string;
  };

  const [surfers, setSurfers] = useState<UpgradeItem[]>([{ id: '1', current: '1', target: '20', currentTokens: '0', quantity: '1' }]);
  const [boards, setBoards] = useState<UpgradeItem[]>([{ id: '1', current: '1', target: '20', currentTokens: '0', quantity: '1' }]);

  const calculateCost = (item: UpgradeItem, data: { level: number; coins: number; tokens: number }[]) => {
    const current = item.current === '' ? 1 : parseInt(item.current) || 1;
    const target = item.target === '' ? 1 : parseInt(item.target) || 1;
    const currentTokens = item.currentTokens === '' ? 0 : parseInt(item.currentTokens) || 0;
    const quantity = item.quantity === undefined || item.quantity === '' ? 1 : parseInt(item.quantity) || 1;

    let coins = 0;
    let tokens = 0;

    if (current >= target || current < 1 || target > 20) {
      return { coins: 0, tokens: 0, neededTokens: 0 };
    }

    for (let i = current + 1; i <= target; i++) {
      const upgrade = data.find(u => u.level === i);
      if (upgrade) {
        coins += upgrade.coins;
        tokens += upgrade.tokens;
      }
    }

    const neededTokens = Math.max(0, tokens - currentTokens);

    return { 
      coins: coins * quantity, 
      tokens: tokens * quantity, 
      neededTokens: neededTokens * quantity
    };
  };

  const addSurfer = () => {
    setSurfers([...surfers, { id: Math.random().toString(36).substr(2, 9), current: '1', target: '20', currentTokens: '0', quantity: '1' }]);
  };

  const removeSurfer = (id: string) => {
    setSurfers(surfers.filter(s => s.id !== id));
  };

  const updateSurfer = (id: string, field: keyof UpgradeItem, value: string) => {
    setSurfers(surfers.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const duplicateSurfer = (surfer: UpgradeItem) => {
    setSurfers([...surfers, { ...surfer, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const addBoard = () => {
    setBoards([...boards, { id: Math.random().toString(36).substr(2, 9), current: '1', target: '20', currentTokens: '0', quantity: '1' }]);
  };

  const removeBoard = (id: string) => {
    setBoards(boards.filter(b => b.id !== id));
  };

  const updateBoard = (id: string, field: keyof UpgradeItem, value: string) => {
    setBoards(boards.map(b => b.id === id ? { ...b, [field]: value } : b));
  };

  const duplicateBoard = (board: UpgradeItem) => {
    setBoards([...boards, { ...board, id: Math.random().toString(36).substr(2, 9) }]);
  };

  let grandTotalCoins = 0;
  let grandTotalSurferTokens = 0;
  let grandTotalBoardTokens = 0;

  let totalSurferCoins = 0;
  let currentSurferIndex = 1;
  let totalSurferCount = 0;
  const surferResults = surfers.map(s => {
    const res = calculateCost(s, surferUpgrades);
    grandTotalCoins += res.coins;
    totalSurferCoins += res.coins;
    grandTotalSurferTokens += res.neededTokens;

    const qty = s.quantity === '' ? 1 : parseInt(s.quantity || '1') || 1;
    const startIndex = currentSurferIndex;
    const endIndex = currentSurferIndex + qty - 1;
    currentSurferIndex += qty;
    totalSurferCount += qty;
    const indexLabel = qty > 1 ? `${startIndex}-${endIndex}` : `${startIndex}`;

    return { ...s, ...res, indexLabel };
  });

  let totalBoardCoins = 0;
  let currentBoardIndex = 1;
  let totalBoardCount = 0;
  const boardResults = boards.map(b => {
    const res = calculateCost(b, boardUpgrades);
    grandTotalCoins += res.coins;
    totalBoardCoins += res.coins;
    grandTotalBoardTokens += res.neededTokens;

    const qty = b.quantity === '' ? 1 : parseInt(b.quantity || '1') || 1;
    const startIndex = currentBoardIndex;
    const endIndex = currentBoardIndex + qty - 1;
    currentBoardIndex += qty;
    totalBoardCount += qty;
    const indexLabel = qty > 1 ? `${startIndex}-${endIndex}` : `${startIndex}`;

    return { ...b, ...res, indexLabel };
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp size={18} className="text-[var(--theme-accent)]" />
              {t('upgrade.surfer.title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {surferResults.length === 0 ? (
              <div className="p-6 text-center bg-[var(--theme-bg)] rounded-xl border border-dashed border-[var(--theme-border)] space-y-3">
                <p className="text-sm text-[var(--theme-muted)]">No surfer upgrade targets added.</p>
                <button
                  onClick={addSurfer}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--theme-accent)] text-white hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
                >
                  <Plus size={14} /> {t('upgrade.add_surfer')}
                </button>
              </div>
            ) : (
              <>
                {surferResults.map((surfer, index) => (
                  <div key={surfer.id} className="p-4 bg-[var(--theme-bg)] rounded-xl border border-[var(--theme-border)]/50 relative">
                    <div className="absolute top-2 right-2 flex gap-1">
                      <button
                        onClick={() => duplicateSurfer(surfer)}
                        className="p-1 text-[var(--theme-muted)] hover:text-[var(--theme-fg)] hover:bg-[var(--theme-border)]/50 rounded-md transition-colors"
                        title="Duplicate"
                      >
                        <Copy size={16} />
                      </button>
                      <button
                        onClick={() => removeSurfer(surfer.id)}
                        className="p-1 text-red-500 hover:bg-red-500/10 rounded-md transition-colors"
                        title={t('upgrade.remove')}
                      >
                        <Minus size={16} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 mb-3 pr-16">
                      <div className="text-xs font-semibold text-[var(--theme-muted)] uppercase tracking-wider">Surfer {surfer.indexLabel}</div>
                      <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[var(--theme-border)]/20 border border-[var(--theme-border)]/50 rounded-md">
                        <span className="text-[10px] text-[var(--theme-muted)] font-bold">×</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={surfer.quantity ?? '1'}
                          onChange={(e) => updateSurfer(surfer.id, 'quantity', e.target.value)}
                          onBlur={(e) => {
                            if (!e.target.value || parseInt(e.target.value) < 1) {
                              updateSurfer(surfer.id, 'quantity', '1');
                            }
                          }}
                          onFocus={(e) => e.target.select()}
                          className="w-5 bg-transparent text-xs font-semibold text-[var(--theme-fg)] focus:outline-none text-center p-0"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <Input label={t('upgrade.current_level')} type="number" min={1} max={20} value={surfer.current} onChange={(val) => updateSurfer(surfer.id, 'current', val as string)} />
                      <Input label={t('upgrade.target_level')} type="number" min={1} max={20} value={surfer.target} onChange={(val) => updateSurfer(surfer.id, 'target', val as string)} />
                    </div>
                    <Input label={t('upgrade.current_tokens')} type="number" min={0} value={surfer.currentTokens} onChange={(val) => updateSurfer(surfer.id, 'currentTokens', val as string)} />
                    
                    {(surfer.coins > 0 || surfer.tokens > 0) && (
                      <div className="mt-4 space-y-2 text-sm">
                        <div className="flex justify-between items-center text-[var(--theme-fg)]">
                          <span>{t('upgrade.total_coins')}:</span>
                          <span className="font-semibold">{surfer.coins.toLocaleString('en-US')}</span>
                        </div>
                        <div className="flex justify-between items-center text-[var(--theme-fg)]">
                          <span>{t('upgrade.tokens_needed')}:</span>
                          <span className="font-semibold">{surfer.neededTokens.toLocaleString('en-US')}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-[var(--theme-muted)]">
                    {totalSurferCount} {totalSurferCount === 1 ? 'surfer' : 'surfers'} configured
                  </span>
                  <button
                    onClick={addSurfer}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--theme-accent)]/10 text-[var(--theme-accent)] border border-[var(--theme-accent)]/30 hover:bg-[var(--theme-accent)]/20 transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <Plus size={14} /> {t('upgrade.add_surfer')}
                  </button>
                </div>
              </>
            )}

            {surfers.length > 1 && (
              <div className="mt-4 p-4 bg-[var(--theme-bg)] rounded-xl border border-[var(--theme-border)]/50 space-y-2">
                <div className="text-xs font-semibold text-[var(--theme-muted)] uppercase tracking-wider mb-2">Total for Surfers</div>
                <div className="flex justify-between items-center text-[var(--theme-fg)]">
                  <span>{t('upgrade.total_coins')}:</span>
                  <span className="font-semibold text-[var(--theme-emerald-text)]">{totalSurferCoins.toLocaleString('en-US')}</span>
                </div>
                <div className="flex justify-between items-center text-[var(--theme-fg)]">
                  <span>{t('upgrade.tokens_needed')}:</span>
                  <span className="font-semibold text-[var(--theme-blue-text)]">{grandTotalSurferTokens.toLocaleString('en-US')}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp size={18} className="text-[var(--theme-accent)]" />
              {t('upgrade.board.title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {boardResults.length === 0 ? (
              <div className="p-6 text-center bg-[var(--theme-bg)] rounded-xl border border-dashed border-[var(--theme-border)] space-y-3">
                <p className="text-sm text-[var(--theme-muted)]">No board upgrade targets added.</p>
                <button
                  onClick={addBoard}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--theme-accent)] text-white hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
                >
                  <Plus size={14} /> {t('upgrade.add_board')}
                </button>
              </div>
            ) : (
              <>
                {boardResults.map((board, index) => (
                  <div key={board.id} className="p-4 bg-[var(--theme-bg)] rounded-xl border border-[var(--theme-border)]/50 relative">
                    <div className="absolute top-2 right-2 flex gap-1">
                      <button
                        onClick={() => duplicateBoard(board)}
                        className="p-1 text-[var(--theme-muted)] hover:text-[var(--theme-fg)] hover:bg-[var(--theme-border)]/50 rounded-md transition-colors"
                        title="Duplicate"
                      >
                        <Copy size={16} />
                      </button>
                      <button
                        onClick={() => removeBoard(board.id)}
                        className="p-1 text-red-500 hover:bg-red-500/10 rounded-md transition-colors"
                        title={t('upgrade.remove')}
                      >
                        <Minus size={16} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 mb-3 pr-16">
                      <div className="text-xs font-semibold text-[var(--theme-muted)] uppercase tracking-wider">Board {board.indexLabel}</div>
                      <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[var(--theme-border)]/20 border border-[var(--theme-border)]/50 rounded-md">
                        <span className="text-[10px] text-[var(--theme-muted)] font-bold">×</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={board.quantity ?? '1'}
                          onChange={(e) => updateBoard(board.id, 'quantity', e.target.value)}
                          onBlur={(e) => {
                            if (!e.target.value || parseInt(e.target.value) < 1) {
                              updateBoard(board.id, 'quantity', '1');
                            }
                          }}
                          onFocus={(e) => e.target.select()}
                          className="w-5 bg-transparent text-xs font-semibold text-[var(--theme-fg)] focus:outline-none text-center p-0"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <Input label={t('upgrade.current_level')} type="number" min={1} max={20} value={board.current} onChange={(val) => updateBoard(board.id, 'current', val as string)} />
                      <Input label={t('upgrade.target_level')} type="number" min={1} max={20} value={board.target} onChange={(val) => updateBoard(board.id, 'target', val as string)} />
                    </div>
                    <Input label={t('upgrade.current_tokens')} type="number" min={0} value={board.currentTokens} onChange={(val) => updateBoard(board.id, 'currentTokens', val as string)} />
                    
                    {(board.coins > 0 || board.tokens > 0) && (
                      <div className="mt-4 space-y-2 text-sm">
                        <div className="flex justify-between items-center text-[var(--theme-fg)]">
                          <span>{t('upgrade.total_coins')}:</span>
                          <span className="font-semibold">{board.coins.toLocaleString('en-US')}</span>
                        </div>
                        <div className="flex justify-between items-center text-[var(--theme-fg)]">
                          <span>{t('upgrade.tokens_needed')}:</span>
                          <span className="font-semibold">{board.neededTokens.toLocaleString('en-US')}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-[var(--theme-muted)]">
                    {totalBoardCount} {totalBoardCount === 1 ? 'board' : 'boards'} configured
                  </span>
                  <button
                    onClick={addBoard}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--theme-accent)]/10 text-[var(--theme-accent)] border border-[var(--theme-accent)]/30 hover:bg-[var(--theme-accent)]/20 transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <Plus size={14} /> {t('upgrade.add_board')}
                  </button>
                </div>
              </>
            )}

            {boards.length > 1 && (
              <div className="mt-4 p-4 bg-[var(--theme-bg)] rounded-xl border border-[var(--theme-border)]/50 space-y-2">
                <div className="text-xs font-semibold text-[var(--theme-muted)] uppercase tracking-wider mb-2">Total for Boards</div>
                <div className="flex justify-between items-center text-[var(--theme-fg)]">
                  <span>{t('upgrade.total_coins')}:</span>
                  <span className="font-semibold text-[var(--theme-emerald-text)]">{totalBoardCoins.toLocaleString('en-US')}</span>
                </div>
                <div className="flex justify-between items-center text-[var(--theme-fg)]">
                  <span>{t('upgrade.tokens_needed')}:</span>
                  <span className="font-semibold text-[var(--theme-purple-text)]">{grandTotalBoardTokens.toLocaleString('en-US')}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="bg-[var(--theme-card)] border-2 border-[var(--theme-accent)]/20 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
          <TrendingUp size={120} />
        </div>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2 text-[var(--theme-accent)]">
            <Calculator size={22} />
            {t('upgrade.grand_total')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 bg-[var(--theme-emerald-bg)] text-[var(--theme-emerald-text)] rounded-2xl border border-[var(--theme-emerald-border)] flex flex-col items-center justify-center text-center shadow-sm">
              <span className="text-sm font-medium mb-1 opacity-80 uppercase tracking-wider">{t('upgrade.total_coins')}</span>
              <span className="font-display font-bold text-3xl flex items-center gap-2">
                {grandTotalCoins.toLocaleString('en-US')} <Coins size={24} className="opacity-90" />
              </span>
            </div>
            <div className="p-5 bg-[var(--theme-blue-bg)] text-[var(--theme-blue-text)] rounded-2xl border border-[var(--theme-blue-border)] flex flex-col items-center justify-center text-center shadow-sm">
              <span className="text-sm font-medium mb-1 opacity-80 uppercase tracking-wider">{t('upgrade.total_surfer_tokens')}</span>
              <span className="font-display font-bold text-3xl flex items-center gap-2">
                {grandTotalSurferTokens.toLocaleString('en-US')} <CirclePlay size={24} className="opacity-90" />
              </span>
            </div>
            <div className="p-5 bg-[var(--theme-purple-bg)] text-[var(--theme-purple-text)] rounded-2xl border border-[var(--theme-purple-border)] flex flex-col items-center justify-center text-center shadow-sm">
              <span className="text-sm font-medium mb-1 opacity-80 uppercase tracking-wider">{t('upgrade.total_board_tokens')}</span>
              <span className="font-display font-bold text-3xl flex items-center gap-2">
                {grandTotalBoardTokens.toLocaleString('en-US')} <CirclePlay size={24} className="opacity-90" />
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
