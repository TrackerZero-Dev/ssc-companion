import React, { useState, useMemo, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui';
import { combos, surfers, boards, ItemInsight, ComboInsight } from '../data/insights';
import { Info, Zap, ChevronDown, ChevronUp, Star, CirclePlay, TrendingUp, Search, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toPng } from 'html-to-image';

export function CombosPage() {
  const [expandedInsight, setExpandedInsight] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'combos' | 'surfers' | 'boards'>('combos');
  const [comboTypeFilter, setComboTypeFilter] = useState<'All' | 'Scoring' | 'Coin Farming' | 'Fun'>('All');
  const [shareItem, setShareItem] = useState<{ type: 'combo' | 'surfer' | 'board', id: string, name: string } | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  useEffect(() => {
    if (shareItem && !isGeneratingImage) {
      setIsGeneratingImage(true);
      setTimeout(async () => {
        const el = document.getElementById('share-capture-area');
        if (!el) {
          setIsGeneratingImage(false);
          return;
        }
        try {
          const dataUrl = await toPng(el, { cacheBust: true, backgroundColor: getComputedStyle(document.body).getPropertyValue('--theme-card') || '#ffffff' });
          const link = document.createElement('a');
          link.download = `${shareItem.name.replace(/\s+/g, '-').toLowerCase()}-card.png`;
          link.href = dataUrl;
          link.click();
        } catch (err) {
          console.error('Failed to generate image', err);
        } finally {
          setShareItem(null);
          setIsGeneratingImage(false);
        }
      }, 150);
    }
  }, [shareItem, isGeneratingImage]);

  const toggleInsight = (id: string) => {
    setExpandedInsight(expandedInsight === id ? null : id);
  };

  const shareCard = (e: React.MouseEvent, type: 'combo' | 'surfer' | 'board', id: string, name: string) => {
    e.stopPropagation();
    setShareItem({ type, id, name });
  };

  const filteredCombos = useMemo(() => {
    return combos.filter(c => {
      const s = surfers[c.surferId];
      const b = boards[c.boardId];
      const term = searchQuery.toLowerCase();
      
      const matchesSearch = s?.name.toLowerCase().includes(term) || b?.name.toLowerCase().includes(term) || c.type.toLowerCase().includes(term);
      const matchesType = comboTypeFilter === 'All' || c.type === comboTypeFilter;
      
      return matchesSearch && matchesType;
    });
  }, [searchQuery, comboTypeFilter]);

  const filteredSurfers = useMemo(() => {
    return Object.values(surfers).filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  const filteredBoards = useMemo(() => {
    return Object.values(boards).filter(b => b.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  const renderSurfer = (surfer: ItemInsight) => (
    <div className="flex-1 space-y-4">
      <div className="flex items-center gap-2 border-b border-[var(--theme-border)]/50 pb-2 pr-10">
        <div className="w-8 h-8 rounded-lg bg-[var(--theme-accent)]/10 flex items-center justify-center text-[var(--theme-accent)]">
          <Star size={18} />
        </div>
        <div>
          <div className="text-sm font-bold">{surfer.name}</div>
          <div className="text-[10px] text-[var(--theme-muted)] uppercase tracking-wider">{surfer.tagline}</div>
        </div>
      </div>
      
      <p className="text-xs text-[var(--theme-muted)] leading-relaxed">{surfer.description}</p>
      
      <div className="space-y-3">
        {surfer.perks.map((perk, idx) => (
          <div key={idx} className="bg-[var(--theme-card)] p-3 rounded-lg border border-[var(--theme-border)]/30">
            <div className="text-xs font-bold mb-1 flex justify-between items-center">
              <span>{perk.name}</span>
            </div>
            <p className="text-xs text-[var(--theme-muted)] leading-snug">{perk.description}</p>
            {perk.progression && (
              <div className="mt-2 text-[10px] font-mono text-[var(--theme-accent)] bg-[var(--theme-accent)]/5 px-2 py-1 rounded inline-block">
                {perk.progression}
              </div>
            )}
          </div>
        ))}
      </div>

      {surfer.tips.length > 0 && (
        <div className="pt-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-muted)] mb-2 flex items-center gap-1">
            <Info size={14} /> Surfer Tips
          </div>
          <ul className="list-disc list-inside text-xs text-[var(--theme-muted)] space-y-1">
            {surfer.tips.map((tip, idx) => (
              <li key={idx} className="leading-snug">{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const renderBoard = (board: ItemInsight) => (
    <div className="flex-1 space-y-4">
      <div className="flex items-center gap-2 border-b border-[var(--theme-border)]/50 pb-2 pr-10">
        <div className="w-8 h-8 rounded-lg bg-[var(--theme-accent)]/10 flex items-center justify-center text-[var(--theme-accent)]">
          <Zap size={18} />
        </div>
        <div>
          <div className="text-sm font-bold">{board.name}</div>
          <div className="text-[10px] text-[var(--theme-muted)] uppercase tracking-wider">{board.tagline}</div>
        </div>
      </div>
      
      <p className="text-xs text-[var(--theme-muted)] leading-relaxed">{board.description}</p>
      
      <div className="space-y-3">
        {board.perks.map((perk, idx) => (
          <div key={idx} className="bg-[var(--theme-card)] p-3 rounded-lg border border-[var(--theme-border)]/30">
            <div className="text-xs font-bold mb-1 flex justify-between items-center">
              <span>{perk.name}</span>
            </div>
            <p className="text-xs text-[var(--theme-muted)] leading-snug">{perk.description}</p>
            {perk.progression && (
              <div className="mt-2 text-[10px] font-mono text-[var(--theme-accent)] bg-[var(--theme-accent)]/5 px-2 py-1 rounded inline-block">
                {perk.progression}
              </div>
            )}
          </div>
        ))}
      </div>

      {board.tips.length > 0 && (
        <div className="pt-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-muted)] mb-2 flex items-center gap-1">
            <Info size={14} /> Board Tips
          </div>
          <ul className="list-disc list-inside text-xs text-[var(--theme-muted)] space-y-1">
            {board.tips.map((tip, idx) => (
              <li key={idx} className="leading-snug">{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const renderShareCombo = (combo: ComboInsight) => {
    const surfer = surfers[combo.surferId];
    const board = boards[combo.boardId];
    if (!surfer || !board) return null;
  
    return (
      <div className="flex flex-col gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
              combo.type === 'Scoring' 
                ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                : combo.type === 'Coin Farming'
                ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                : 'bg-purple-500/10 text-purple-500 border border-purple-500/20'
            }`}>
              {combo.tier}
            </span>
            {combo.stats?.avg_rppm && (
              <span className="flex items-center gap-1 text-xs font-semibold text-[var(--theme-muted)] bg-[var(--theme-border)]/30 px-2 py-1 rounded-md">
                <TrendingUp size={12} /> {combo.stats.avg_rppm.toLocaleString()} RPPM
              </span>
            )}
            {combo.stats?.avg_cpm && (
              <span className="flex items-center gap-1 text-xs font-semibold text-[var(--theme-muted)] bg-[var(--theme-border)]/30 px-2 py-1 rounded-md">
                <CirclePlay size={12} /> {combo.stats.avg_cpm.toLocaleString()} CPM
              </span>
            )}
          </div>
          <h3 className="text-2xl font-display font-bold tracking-tight mb-2 text-[var(--theme-fg)]">
            {surfer.name} + {board.name}
          </h3>
          <p className="text-sm text-[var(--theme-muted)] leading-relaxed">
            {combo.synergy}
          </p>
        </div>
  
        <div className="flex flex-col sm:flex-row gap-6 border-t border-[var(--theme-border)]/50 pt-6">
          {renderSurfer(surfer)}
          {renderBoard(board)}
        </div>
        
        <div className="mt-4 pt-4 border-t border-[var(--theme-border)]/30 flex justify-between items-center text-[10px] font-semibold text-[var(--theme-muted)] uppercase tracking-wider">
          <span>SSC COMPANION</span>
          <span>Combo Insight</span>
        </div>
      </div>
    );
  };

  const renderShareItem = (type: 'surfer' | 'board', item: ItemInsight) => {
    return (
      <div className="flex flex-col gap-6">
        {type === 'surfer' ? renderSurfer(item) : renderBoard(item)}
        
        <div className="mt-2 pt-4 border-t border-[var(--theme-border)]/30 flex justify-between items-center text-[10px] font-semibold text-[var(--theme-muted)] uppercase tracking-wider">
          <span>SSC COMPANION</span>
          <span>{type === 'surfer' ? 'Surfer Stats' : 'Board Stats'}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center max-w-2xl mx-auto mb-4">
        <h2 className="text-3xl font-display font-bold tracking-tight mb-3">Combo Insights</h2>
        <p className="text-[var(--theme-muted)] leading-relaxed">
          Detailed strategies and top-tier combinations to maximize your performance, curated from community data.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 sticky top-16 z-10 bg-[var(--theme-bg)] pb-2 pt-2 -mt-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--theme-muted)]" size={18} />
          <input
            type="text"
            placeholder="Search surfers, boards, or combo types..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl text-sm focus:outline-none focus:border-[var(--theme-accent)] transition-colors"
          />
        </div>

        {activeTab === 'combos' && (
          <div className="relative min-w-[140px] shrink-0">
            <select
              value={comboTypeFilter}
              onChange={(e) => setComboTypeFilter(e.target.value as any)}
              className="w-full appearance-none bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl px-4 py-3 text-sm text-[var(--theme-fg)] font-semibold focus:outline-none focus:border-[var(--theme-accent)] transition-colors cursor-pointer"
            >
              <option value="All">All Types</option>
              <option value="Scoring">Scoring</option>
              <option value="Coin Farming">Coin Farming</option>
              <option value="Fun">Fun</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--theme-muted)] pointer-events-none" size={16} />
          </div>
        )}
      </div>

      <div className="flex bg-[var(--theme-border)]/20 p-1 rounded-xl mb-4">
        <button
            onClick={() => setActiveTab('combos')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${activeTab === 'combos' ? 'bg-[var(--theme-bg)] text-[var(--theme-fg)] shadow-sm' : 'text-[var(--theme-muted)] hover:text-[var(--theme-fg)]'}`}
          >
            Combos
          </button>
          <button
            onClick={() => setActiveTab('surfers')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${activeTab === 'surfers' ? 'bg-[var(--theme-bg)] text-[var(--theme-fg)] shadow-sm' : 'text-[var(--theme-muted)] hover:text-[var(--theme-fg)]'}`}
          >
            Surfers
          </button>
          <button
            onClick={() => setActiveTab('boards')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${activeTab === 'boards' ? 'bg-[var(--theme-bg)] text-[var(--theme-fg)] shadow-sm' : 'text-[var(--theme-muted)] hover:text-[var(--theme-fg)]'}`}
          >
            Boards
          </button>
        </div>

      <div className="flex flex-col gap-6">
        {activeTab === 'combos' && filteredCombos.map(combo => {
          const surfer = surfers[combo.surferId];
          const board = boards[combo.boardId];
          const isExpanded = expandedInsight === combo.id;

          if (!surfer || !board) return null;

          return (
            <Card key={combo.id} className="overflow-hidden border border-[var(--theme-border)] shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <div 
                  id={`card-${combo.id}`}
                  className="p-5 sm:p-6 bg-gradient-to-br from-[var(--theme-card)] to-[var(--theme-bg)] cursor-pointer relative"
                  onClick={() => toggleInsight(combo.id)}
                >
                  <button
                    onClick={(e) => shareCard(e, 'combo', combo.id, `${surfer.name} ${board.name} Combo`)}
                    className="absolute top-5 right-5 p-2 rounded-full bg-[var(--theme-border)]/30 text-[var(--theme-muted)] hover:text-[var(--theme-fg)] hover:bg-[var(--theme-border)]/60 transition-colors z-10"
                    title="Share as Image"
                  >
                    <Share2 size={16} />
                  </button>
                  <div className="flex flex-col sm:flex-row gap-4 justify-between items-start mb-4 pr-10">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                          combo.type === 'Scoring' 
                            ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                            : combo.type === 'Coin Farming'
                            ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                            : 'bg-purple-500/10 text-purple-500 border border-purple-500/20'
                        }`}>
                          {combo.tier}
                        </span>
                        {combo.stats?.avg_rppm && (
                          <span className="flex items-center gap-1 text-xs font-semibold text-[var(--theme-muted)] bg-[var(--theme-border)]/30 px-2 py-1 rounded-md">
                            <TrendingUp size={12} /> {combo.stats.avg_rppm.toLocaleString()} RPPM
                          </span>
                        )}
                        {combo.stats?.avg_cpm && (
                          <span className="flex items-center gap-1 text-xs font-semibold text-[var(--theme-muted)] bg-[var(--theme-border)]/30 px-2 py-1 rounded-md">
                            <CirclePlay size={12} /> {combo.stats.avg_cpm.toLocaleString()} CPM
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl font-display font-bold tracking-tight mb-1 text-[var(--theme-fg)]">
                        {surfer.name} + {board.name}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-[var(--theme-muted)] leading-relaxed mb-5">
                    {combo.synergy}
                  </p>

                  <button
                    className="flex items-center gap-2 text-sm font-semibold text-[var(--theme-accent)] hover:text-[var(--theme-fg)] transition-colors w-full justify-center sm:justify-start"
                  >
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    {isExpanded ? 'Hide Details' : 'View Deep Dive'}
                  </button>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 sm:p-6 border-t border-[var(--theme-border)]/50 bg-[var(--theme-bg)] flex flex-col sm:flex-row gap-6">
                        {renderSurfer(surfer)}
                        {renderBoard(board)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          );
        })}

        {activeTab === 'surfers' && filteredSurfers.map(surfer => (
          <Card key={surfer.id} className="overflow-hidden border border-[var(--theme-border)] shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5 sm:p-6 bg-[var(--theme-card)] relative" id={`card-surfer-${surfer.id}`}>
              <button
                onClick={(e) => shareCard(e, 'surfer', surfer.id, `${surfer.name} Stats`)}
                className="absolute top-5 right-5 p-2 rounded-full bg-[var(--theme-border)]/30 text-[var(--theme-muted)] hover:text-[var(--theme-fg)] hover:bg-[var(--theme-border)]/60 transition-colors z-10"
                title="Share as Image"
              >
                <Share2 size={16} />
              </button>
              {renderSurfer(surfer)}
            </CardContent>
          </Card>
        ))}

        {activeTab === 'boards' && filteredBoards.map(board => (
          <Card key={board.id} className="overflow-hidden border border-[var(--theme-border)] shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5 sm:p-6 bg-[var(--theme-card)] relative" id={`card-board-${board.id}`}>
              <button
                onClick={(e) => shareCard(e, 'board', board.id, `${board.name} Stats`)}
                className="absolute top-5 right-5 p-2 rounded-full bg-[var(--theme-border)]/30 text-[var(--theme-muted)] hover:text-[var(--theme-fg)] hover:bg-[var(--theme-border)]/60 transition-colors z-10"
                title="Share as Image"
              >
                <Share2 size={16} />
              </button>
              {renderBoard(board)}
            </CardContent>
          </Card>
        ))}

        {((activeTab === 'combos' && filteredCombos.length === 0) || 
          (activeTab === 'surfers' && filteredSurfers.length === 0) || 
          (activeTab === 'boards' && filteredBoards.length === 0)) && (
          <div className="text-center py-10 text-[var(--theme-muted)]">
            No results found for "{searchQuery}".
          </div>
        )}
      </div>

      {shareItem && (
        <div className="fixed top-[-9999px] left-[-9999px] opacity-0 pointer-events-none">
          <div 
            id="share-capture-area" 
            className="bg-gradient-to-br from-[var(--theme-card)] to-[var(--theme-bg)] w-[600px] flex items-center justify-center p-8"
          >
            <div className="w-full">
              {shareItem.type === 'combo' && renderShareCombo(combos.find(c => c.id === shareItem.id)!)}
              {shareItem.type === 'surfer' && renderShareItem('surfer', surfers[shareItem.id]!)}
              {shareItem.type === 'board' && renderShareItem('board', boards[shareItem.id]!)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
