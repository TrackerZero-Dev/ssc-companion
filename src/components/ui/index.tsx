import React, { useState } from 'react';
import { ArrowUpDown, Search, ChevronLeft, ChevronRight, ArrowUp, ArrowDown, Plus, Minus } from 'lucide-react';
import { motion } from 'motion/react';

export function Card({ children, className = '', id }: { children: React.ReactNode, className?: string, id?: string, key?: React.Key | string | number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden ${className}`}
      id={id}
    >
      {children}
    </motion.div>
  );
}

export function CardHeader({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return <div className={`px-6 py-5 border-b border-[var(--theme-border)]/50 ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return <h2 className={`font-display text-xl font-semibold tracking-tight ${className}`}>{children}</h2>;
}

export function CardContent({ children, className = '', id }: { children: React.ReactNode, className?: string, id?: string, key?: React.Key | string | number }) {
  return <div className={`p-6 ${className}`} id={id}>{children}</div>;
}

export function Button({ children, onClick, className = '', variant = 'primary', title, disabled }: { children: React.ReactNode, onClick?: () => void, className?: string, variant?: 'primary' | 'success' | 'outline' | 'ghost', title?: string, disabled?: boolean }) {
  const baseStyle = "inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--theme-bg)] focus:ring-[var(--theme-accent)] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    primary: "bg-[var(--theme-accent)] text-white shadow-sm hover:opacity-90 hover:shadow-md",
    success: "bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 hover:shadow-md",
    outline: "border border-[var(--theme-border)] bg-transparent hover:bg-[var(--theme-border)]/30 text-[var(--theme-fg)]",
    ghost: "bg-transparent text-[var(--theme-fg)] hover:bg-[var(--theme-bg)]/50 border-transparent"
  };
  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`} title={title} disabled={disabled}>
      {children}
    </button>
  );
}

export function Input({ value, onChange, placeholder, type = "text", label, min, max }: { value: string | number, onChange: (val: string) => void, placeholder?: string, type?: string, label?: string, min?: number | string, max?: number | string }) {
  const formatNumberWithCommas = (val: string): string => {
    if (!val) return '';
    const parts = val.split('.');
    const integerPart = parts[0];
    
    let formattedInteger = integerPart;
    if (integerPart !== '') {
      const parsedInt = parseInt(integerPart, 10);
      if (!isNaN(parsedInt)) {
        formattedInteger = parsedInt.toLocaleString('en-US');
        if (integerPart.startsWith('0') && integerPart.length > 1) {
          formattedInteger = integerPart;
        }
      }
    }
    
    if (parts.length > 1) {
      return formattedInteger + '.' + parts.slice(1).join('');
    }
    return formattedInteger;
  };

  const handleIncrement = () => {
    let num = parseFloat(String(value).replace(/,/g, '')) || 0;
    num += 1;
    if (max !== undefined) {
      const numMax = typeof max === 'string' ? parseFloat(max) : max;
      if (num > numMax) num = numMax;
    }
    onChange(String(num));
  };
  const handleDecrement = () => {
    let num = parseFloat(String(value).replace(/,/g, '')) || 0;
    num -= 1;
    if (min !== undefined) {
      const numMin = typeof min === 'string' ? parseFloat(min) : min;
      if (num < numMin) num = numMin;
    }
    onChange(String(num));
  };

  const isNumeric = type === 'number';
  const displayValue = isNumeric ? formatNumberWithCommas(String(value)) : String(value);

  const handleBlur = () => {
    if (isNumeric) {
      if (String(value) === '') {
        if (min !== undefined) {
          onChange(String(min));
        }
        return;
      }
      let numVal = parseFloat(String(value).replace(/,/g, ''));
      if (!isNaN(numVal)) {
        let changed = false;
        if (min !== undefined) {
          const numMin = typeof min === 'string' ? parseFloat(min) : min;
          if (numVal < numMin) {
            numVal = numMin;
            changed = true;
          }
        }
        if (max !== undefined) {
          const numMax = typeof max === 'string' ? parseFloat(max) : max;
          if (numVal > numMax) {
            numVal = numMax;
            changed = true;
          }
        }
        if (changed) {
          onChange(String(numVal));
        }
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isNumeric) {
      const target = e.target;
      const originalValue = target.value;
      const originalCursorPos = target.selectionStart || 0;

      // Strip all commas to get the raw clean value
      const rawVal = originalValue.replace(/,/g, '');
      const cleanVal = rawVal.replace(/[^0-9.]/g, '');
      
      // Only allow one decimal point
      const parts = cleanVal.split('.');
      const finalVal = parts.length > 2 ? parts[0] + '.' + parts.slice(1).join('') : cleanVal;

      onChange(finalVal);

      // Schedule cursor restoration right after React updates the DOM
      requestAnimationFrame(() => {
        if (!target) return;
        const formattedNew = formatNumberWithCommas(finalVal);
        
        // Find where the cursor should be based on digits count before cursor
        const unformattedValueBeforeCursor = originalValue.slice(0, originalCursorPos).replace(/,/g, '');
        const digitsBeforeCursor = unformattedValueBeforeCursor.replace(/[^0-9.]/g, '').length;

        let newCursorPos = 0;
        let digitsCount = 0;
        for (let i = 0; i < formattedNew.length; i++) {
          if (digitsCount === digitsBeforeCursor) {
            break;
          }
          if (formattedNew[i] !== ',') {
            digitsCount++;
          }
          newCursorPos = i + 1;
        }

        target.setSelectionRange(newCursorPos, newCursorPos);
      });
    } else {
      onChange(e.target.value);
    }
  };

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-sm font-medium text-[var(--theme-muted)]">{label}</label>}
      <div className="relative flex items-center">
        {isNumeric && (
          <button
            onClick={handleDecrement}
            className="absolute left-2 w-7 h-7 flex items-center justify-center rounded-lg bg-[var(--theme-card)] border border-[var(--theme-border)] text-[var(--theme-muted)] hover:text-[var(--theme-fg)] hover:border-[var(--theme-accent)]/50 transition-colors z-10"
            type="button"
          >
            <Minus size={14} />
          </button>
        )}
        <input 
          type="text"
          inputMode={isNumeric ? "numeric" : "text"}
          value={displayValue}
          onChange={handleInputChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          className={`w-full px-4 py-2.5 border border-[var(--theme-border)] rounded-xl bg-[var(--theme-bg)]/50 font-mono text-sm focus:outline-none focus:border-[var(--theme-accent)] focus:ring-1 focus:ring-[var(--theme-accent)] transition-all placeholder:text-[var(--theme-muted)]/50 ${isNumeric ? 'px-11 text-center' : ''}`}
        />
        {isNumeric && (
          <button
            onClick={handleIncrement}
            className="absolute right-2 w-7 h-7 flex items-center justify-center rounded-lg bg-[var(--theme-card)] border border-[var(--theme-border)] text-[var(--theme-muted)] hover:text-[var(--theme-fg)] hover:border-[var(--theme-accent)]/50 transition-colors z-10"
            type="button"
          >
            <Plus size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

export function Table({ headers, rows, onRowClick }: { headers: string[], rows: (React.ReactNode | string | number | { sortValue: any, content: React.ReactNode })[][], onRowClick?: (row: any[]) => void }) {
  const [sortCol, setSortCol] = useState<number | null>(null);
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleSort = (colIndex: number) => {
    if (sortCol === colIndex) {
      if (sortAsc) {
        setSortAsc(false);
      } else {
        setSortCol(null);
        setSortAsc(true);
      }
    } else {
      setSortCol(colIndex);
      setSortAsc(true);
    }
  };

  const getCellString = (cell: any): string => {
    if (cell === null || cell === undefined) return '';
    if (typeof cell === 'object' && cell !== null) {
      if ('sortValue' in cell) {
        return String(cell.sortValue ?? '');
      }
      if ('content' in cell) {
        return getCellString((cell as any).content);
      }
    }
    if (typeof cell === 'string' || typeof cell === 'number' || typeof cell === 'boolean') {
      return String(cell);
    }
    if (React.isValidElement(cell)) {
      const props = (cell as React.ReactElement).props;
      if (props && props.children) {
        if (Array.isArray(props.children)) {
          return props.children.map(getCellString).join(' ');
        }
        return getCellString(props.children);
      }
    }
    return '';
  };

  const getCellContent = (cell: any): React.ReactNode => {
    if (cell === null || cell === undefined) return null;
    if (typeof cell === 'object' && cell !== null && 'content' in cell) {
      return (cell as any).content;
    }
    return cell;
  };

  const filteredRows = rows.filter(row => 
    row.some(cell => getCellString(cell).toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const sortedRows = [...filteredRows].sort((a, b) => {
    if (sortCol === null) return 0;
    const aVal = a[sortCol];
    const bVal = b[sortCol];
    
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortAsc ? aVal - bVal : bVal - aVal;
    }
    
    let aStr = getCellString(aVal);
    let bStr = getCellString(bVal);

    const parseNum = (str) => {
      const match = str.replace(/,/g, '').match(/^-?\d+(\.\d+)?/);
      if (match) {
        return parseFloat(match[0]);
      }
      return null;
    };
    
    const aNum = parseNum(aStr);
    const bNum = parseNum(bStr);

    if (aNum !== null && bNum !== null) {
      return sortAsc ? aNum - bNum : bNum - aNum;
    }

    aStr = aStr.toLowerCase();
    bStr = bStr.toLowerCase();
    
    if (aStr < bStr) return sortAsc ? -1 : 1;
    if (aStr > bStr) return sortAsc ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedRows.length / itemsPerPage) || 1;
  const paginatedRows = sortedRows.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative max-w-sm w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-[var(--theme-muted)]" />
          </div>
          <input 
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search combos, surfers, boards..."
            className="w-full pl-10 pr-4 py-2 border border-[var(--theme-border)] rounded-xl bg-[var(--theme-bg)]/50 text-sm focus:outline-none focus:border-[var(--theme-accent)] focus:ring-1 focus:ring-[var(--theme-accent)] transition-all placeholder:text-[var(--theme-muted)]/50"
          />
        </div>

        {/* Mobile Quick Sort Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs md:hidden">
          <span className="text-[var(--theme-muted)] font-medium shrink-0">Sort:</span>
          {headers.slice(0, 5).map((h, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSort(i)}
              className={`px-2.5 py-1 rounded-lg font-medium shrink-0 transition-all flex items-center gap-1 border ${
                sortCol === i
                  ? 'bg-[var(--theme-accent)] text-white border-[var(--theme-accent)] shadow-sm'
                  : 'bg-[var(--theme-card)] border-[var(--theme-border)] text-[var(--theme-muted)] hover:text-[var(--theme-fg)]'
              }`}
            >
              {h}
              {sortCol === i && (
                sortAsc ? <ArrowUp size={12} /> : <ArrowDown size={12} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Card List View (md:hidden) */}
      <div className="md:hidden space-y-3">
        {paginatedRows.length > 0 ? (
          paginatedRows.map((row, i) => {
            const rank = (currentPage - 1) * itemsPerPage + i + 1;
            const surferStr = getCellString(row[0]);
            const boardStr = getCellString(row[1]);
            const crewNode = getCellContent(row[2]);
            const metricNode = getCellContent(row[3]);
            const runsStr = getCellString(row[4]);
            const comboActionNode = getCellContent(row[5]);

            return (
              <div
                key={i}
                onClick={() => onRowClick && onRowClick(row)}
                className={`p-4 rounded-xl border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 transition-all bg-[var(--theme-card)] relative ${
                  onRowClick ? 'cursor-pointer active:scale-[0.99]' : ''
                }`}
              >
                {/* Top bar: Rank Badge + Surfer & Board names + Action button */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap min-w-0">
                    <span className="px-2 py-0.5 rounded-md text-xs font-bold shrink-0 bg-[var(--theme-bg)] border border-[var(--theme-border)] text-[var(--theme-muted)]">
                      #{rank}
                    </span>

                    <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                      <a
                        href={`https://subway-surfer-city.fandom.com/wiki/${encodeURIComponent(surferStr.trim().replace(/\s+/g, '_'))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="font-bold text-sm text-[var(--theme-fg)] hover:text-[var(--theme-accent)] transition-colors"
                      >
                        {surferStr}
                      </a>
                      <span className="text-[var(--theme-muted)] text-xs font-medium">+</span>
                      <a
                        href={`https://subway-surfer-city.fandom.com/wiki/${encodeURIComponent(boardStr.trim().replace(/\s+/g, '_'))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="font-semibold text-xs text-[var(--theme-accent)] hover:underline"
                      >
                        {boardStr}
                      </a>
                    </div>
                  </div>

                  {/* Combo card action button */}
                  {comboActionNode && (
                    <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
                      {comboActionNode}
                    </div>
                  )}
                </div>

                {/* Middle: Crew chips if present */}
                {crewNode && (
                  <div className="mt-2.5 pt-2 border-t border-[var(--theme-border)]/40 flex items-center gap-2 flex-wrap text-xs">
                    <span className="text-[var(--theme-muted)] font-medium shrink-0">{headers[2] || 'Crew'}:</span>
                    <div className="flex items-center gap-1 flex-wrap">
                      {crewNode}
                    </div>
                  </div>
                )}

                {/* Bottom Stat Bar: High-contrast metric pill and Runs count */}
                <div className="mt-2.5 pt-2 border-t border-[var(--theme-border)]/40 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[var(--theme-muted)]">{headers[3] || 'Rate'}:</span>
                    <div className="px-2.5 py-1 rounded-lg bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 text-[var(--theme-accent)] font-mono font-bold text-sm">
                      {metricNode}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-[var(--theme-muted)] text-xs font-medium">
                    <span className="font-mono font-semibold text-[var(--theme-fg)]">{runsStr}</span>
                    <span>{headers[4]?.toLowerCase() || 'runs'}</span>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-8 text-center text-sm text-[var(--theme-muted)] bg-[var(--theme-card)] rounded-xl border border-[var(--theme-border)]">
            No results found
          </div>
        )}
      </div>

      {/* Desktop Table View (hidden md:block) */}
      <div className="hidden md:block overflow-x-auto w-full rounded-xl border border-[var(--theme-border)] bg-[var(--theme-card)]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="w-12 px-3 py-3 border-b border-[var(--theme-border)] bg-[var(--theme-bg)]/50 text-xs font-semibold text-[var(--theme-muted)] text-center">
                #
              </th>
              {headers.map((h, i) => (
                <th 
                  key={i} 
                  className="px-4 py-3 border-b border-[var(--theme-border)] bg-[var(--theme-bg)]/50 text-xs font-semibold text-[var(--theme-muted)] uppercase tracking-wider cursor-pointer hover:bg-[var(--theme-border)]/30 transition-colors select-none group"
                  onClick={() => handleSort(i)}
                >
                  <div className="flex items-center gap-2">
                    {h}
                    <span className="flex items-center justify-center w-4 h-4 rounded group-hover:bg-[var(--theme-border)]/50 transition-colors">
                      {sortCol === i ? (
                        sortAsc ? <ArrowUp size={14} className="text-[var(--theme-accent)]" /> : <ArrowDown size={14} className="text-[var(--theme-accent)]" />
                      ) : (
                        <ArrowUpDown size={14} className="opacity-30 group-hover:opacity-100" />
                      )}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--theme-border)]">
            {paginatedRows.length > 0 ? (
              paginatedRows.map((row, i) => {
                const rank = (currentPage - 1) * itemsPerPage + i + 1;
                return (
                  <tr 
                    key={i} 
                    className={`hover:bg-[var(--theme-bg)]/50 transition-colors group ${onRowClick ? 'cursor-pointer' : ''}`}
                    onClick={() => onRowClick && onRowClick(row)}
                  >
                    <td className="px-3 py-3 text-center">
                      <span className="text-[11px] font-bold text-[var(--theme-muted)]">
                        #{rank}
                      </span>
                    </td>
                    {row.map((cell, j) => (
                      <td key={j} className="px-4 py-3 text-sm font-medium">
                        {React.isValidElement(cell) ? (
                          cell
                        ) : typeof cell === 'object' && cell !== null && 'content' in cell ? (
                          (cell as any).content
                        ) : typeof cell === 'number' ? (
                          <span className="font-mono">
                            {cell.toLocaleString('en-US')}
                          </span>
                        ) : (j === 0 || j === 1) && typeof cell === 'string' && cell.trim() ? (
                          <a
                            href={`https://subway-surfer-city.fandom.com/wiki/${encodeURIComponent(String(cell).trim().replace(/\s+/g, '_'))}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="hover:underline text-[var(--theme-fg)] hover:text-[var(--theme-accent)]"
                          >
                            {cell}
                          </a>
                        ) : (
                          String(cell)
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={headers.length + 1} className="px-4 py-8 text-center text-[var(--theme-muted)] text-sm">
                  No results found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="flex items-center justify-between px-2 pt-1">
        <span className="text-sm text-[var(--theme-muted)]">
          Showing {Math.min((currentPage - 1) * itemsPerPage + 1, sortedRows.length)} to {Math.min(currentPage * itemsPerPage, sortedRows.length)} of {sortedRows.length} entries
        </span>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            className="!px-3 !py-1.5 min-w-[36px]"
          >
            <ChevronLeft size={16} />
          </Button>
          <span className="text-sm font-medium px-2">
            Page {currentPage} of {totalPages}
          </span>
          <Button 
            variant="outline" 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            className="!px-3 !py-1.5 min-w-[36px]"
          >
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
