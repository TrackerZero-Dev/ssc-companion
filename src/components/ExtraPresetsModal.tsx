import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Plus, Edit2, Trash2, Check, Zap, Layers, RotateCcw } from 'lucide-react';
import { Button } from './ui/index';

export interface ExtraPreset {
  id: string;
  name: string;
  type: 'instant' | 'delayed';
  value: number;
  interval?: number;
  limit?: number;
  isBuiltIn?: boolean;
}

const DEFAULT_PRESETS: ExtraPreset[] = [
  {
    id: 'builtin_bonus_multiplier_3',
    name: 'Bonus Multiplier (+3.0)',
    type: 'instant',
    value: 3,
    isBuiltIn: true,
  },
  {
    id: 'builtin_fresh_perk_3',
    name: 'Fresh Perk 3',
    type: 'delayed',
    value: 1,
    interval: 1.5,
    limit: 3,
    isBuiltIn: true,
  },
  {
    id: 'builtin_wei_perk_3',
    name: 'Wei Perk 3',
    type: 'delayed',
    value: 0.5,
    interval: 1.5,
    limit: 2,
    isBuiltIn: true,
  },
  {
    id: 'builtin_zara_perk_3',
    name: 'Zara Perk 3',
    type: 'delayed',
    value: 0.1,
    interval: 0.5,
    limit: 2,
    isBuiltIn: true,
  }
];

export function ExtraPresetsModal({
  isOpen,
  onClose,
  onApplyPreset,
}: {
  isOpen: boolean;
  onClose: () => void;
  onApplyPreset: (preset: ExtraPreset) => void;
}) {
  const [customPresets, setCustomPresets] = useState<ExtraPreset[]>(() => {
    try {
      const saved = localStorage.getItem('farming_app_saved_extra_presets');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse saved presets:', e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('farming_app_saved_extra_presets', JSON.stringify(customPresets));
    } catch (e) {
      console.error('Failed to save presets:', e);
    }
  }, [customPresets]);

  // Form state for creating or editing preset
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [type, setType] = useState<'instant' | 'delayed'>('instant');
  const [value, setValue] = useState('1.0');
  const [interval, setInterval] = useState('0.5');
  const [limit, setLimit] = useState('2');

  const handleOpenAddForm = () => {
    setIsEditing(true);
    setEditingId(null);
    setName('');
    setType('instant');
    setValue('1.0');
    setInterval('0.5');
    setLimit('2');
  };

  const handleOpenEditForm = (preset: ExtraPreset) => {
    setIsEditing(true);
    setEditingId(preset.id);
    setName(preset.name);
    setType(preset.type);
    setValue(String(preset.value));
    setInterval(String(preset.interval ?? '0.5'));
    setLimit(String(preset.limit ?? '2'));
  };

  const handleSavePreset = () => {
    const val = parseFloat(value) || 0;
    if (val <= 0) return;

    const presetName = name.trim() || (type === 'instant' ? `Bonus +${val}` : `Step +${val} per ${interval}m`);

    if (editingId) {
      // Update existing custom preset
      setCustomPresets(prev =>
        prev.map(p =>
          p.id === editingId
            ? {
                ...p,
                name: presetName,
                type,
                value: val,
                interval: type === 'delayed' ? (parseFloat(interval) || 0.5) : undefined,
                limit: type === 'delayed' ? (parseInt(limit, 10) || 1) : undefined,
              }
            : p
        )
      );
    } else {
      // Add new custom preset
      const newPreset: ExtraPreset = {
        id: 'preset_' + Date.now().toString() + Math.random().toString(36).substring(2, 5),
        name: presetName,
        type,
        value: val,
        interval: type === 'delayed' ? (parseFloat(interval) || 0.5) : undefined,
        limit: type === 'delayed' ? (parseInt(limit, 10) || 1) : undefined,
      };
      setCustomPresets(prev => [...prev, newPreset]);
    }

    setIsEditing(false);
  };

  const handleDeletePreset = (id: string) => {
    setCustomPresets(prev => prev.filter(p => p.id !== id));
  };

  const allPresets = [...DEFAULT_PRESETS, ...customPresets];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-lg max-h-[85vh] bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl shadow-2xl z-[101] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-[var(--theme-border)]/50 bg-[var(--theme-bg)]/30 shrink-0">
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <Sparkles size={20} className="text-amber-500" />
                Multiplier Presets
              </h2>
              <button
                onClick={onClose}
                className="p-2 -mr-2 text-[var(--theme-muted)] hover:text-[var(--theme-fg)] hover:bg-[var(--theme-bg)] rounded-xl transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-4 flex-1">
              {!isEditing ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[var(--theme-muted)]">
                      Select a preset to apply to your current run, or manage your custom saved presets.
                    </p>
                    <button
                      onClick={handleOpenAddForm}
                      className="text-xs px-3 py-1.5 rounded-lg bg-[var(--theme-accent)] text-white hover:opacity-90 font-medium transition-opacity flex items-center gap-1 shrink-0 ml-2"
                    >
                      <Plus size={14} />
                      New Preset
                    </button>
                  </div>

                  {/* Preset Cards List */}
                  <div className="space-y-2.5">
                    {allPresets.map(preset => (
                      <div
                        key={preset.id}
                        className="p-3 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/50 transition-all flex items-center justify-between gap-3 group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`p-2 rounded-xl shrink-0 ${preset.type === 'instant' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'}`}>
                            {preset.type === 'instant' ? <Zap size={18} /> : <Layers size={18} />}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold text-sm truncate">{preset.name}</h4>
                              {preset.isBuiltIn && (
                                <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[var(--theme-accent)]/10 text-[var(--theme-accent)] font-medium">
                                  Default
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[var(--theme-muted)]">
                              {preset.type === 'instant'
                                ? `+${preset.value} Instant Multiplier`
                                : `+${preset.value} every ${preset.interval}m (Max ${preset.limit}x)`}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {!preset.isBuiltIn && (
                            <>
                              <button
                                onClick={() => handleOpenEditForm(preset)}
                                className="p-1.5 text-[var(--theme-muted)] hover:text-[var(--theme-fg)] hover:bg-[var(--theme-card)] rounded-lg transition-colors"
                                title="Edit Preset"
                              >
                                <Edit2 size={15} />
                              </button>
                              <button
                                onClick={() => handleDeletePreset(preset.id)}
                                className="p-1.5 text-[var(--theme-muted)] hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                title="Delete Preset"
                              >
                                <Trash2 size={15} />
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => {
                              onApplyPreset(preset);
                              onClose();
                            }}
                            className="px-3 py-1.5 text-xs rounded-lg bg-[var(--theme-accent)]/10 hover:bg-[var(--theme-accent)] text-[var(--theme-accent)] hover:text-white font-semibold transition-all flex items-center gap-1"
                          >
                            <Check size={14} />
                            Apply
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* Edit / Add Preset Form */
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[var(--theme-border)] pb-2">
                    <h3 className="font-semibold text-sm">
                      {editingId ? 'Edit Custom Preset' : 'Create Custom Preset'}
                    </h3>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="text-xs text-[var(--theme-muted)] hover:text-[var(--theme-fg)]"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">
                        Preset Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Mega Booster"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-xl focus:outline-none focus:border-[var(--theme-accent)] text-[var(--theme-fg)]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">
                          Timing Mode
                        </label>
                        <select
                          value={type}
                          onChange={e => setType(e.target.value as 'instant' | 'delayed')}
                          className="w-full px-3 py-2 text-xs bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-xl focus:outline-none focus:border-[var(--theme-accent)] text-[var(--theme-fg)]"
                        >
                          <option value="instant">Instant (Start of run)</option>
                          <option value="delayed">Step / Delayed (+x per y time)</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">
                          Multiplier Value
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          value={value}
                          onChange={e => setValue(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-xl focus:outline-none focus:border-[var(--theme-accent)] text-[var(--theme-fg)]"
                        />
                      </div>
                    </div>

                    {type === 'delayed' && (
                      <div className="grid grid-cols-2 gap-3 bg-[var(--theme-bg)]/50 p-3 rounded-xl border border-[var(--theme-border)]/50">
                        <div>
                          <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">
                            Interval (Minutes)
                          </label>
                          <input
                            type="number"
                            step="0.1"
                            min="0.1"
                            placeholder="0.5"
                            value={interval}
                            onChange={e => setInterval(e.target.value)}
                            className="w-full px-3 py-1.5 text-xs bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg focus:outline-none focus:border-[var(--theme-accent)] text-[var(--theme-fg)]"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">
                            Max Steps / Count
                          </label>
                          <input
                            type="number"
                            min="1"
                            placeholder="2"
                            value={limit}
                            onChange={e => setLimit(e.target.value)}
                            className="w-full px-3 py-1.5 text-xs bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg focus:outline-none focus:border-[var(--theme-accent)] text-[var(--theme-fg)]"
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-end gap-2 pt-2">
                      <Button onClick={() => setIsEditing(false)} variant="outline" className="py-2 text-xs">
                        Cancel
                      </Button>
                      <Button onClick={handleSavePreset} className="py-2 text-xs px-5">
                        Save Preset
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
