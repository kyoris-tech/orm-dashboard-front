'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { CandidateFiltersState } from '../types';

export interface MoreFilterField {
  key: keyof CandidateFiltersState;
  label: string;
  placeholder: string;
}

export interface MoreFiltersMenuProps {
  fields: readonly MoreFilterField[];
  filters: CandidateFiltersState;
  appliedFilters: CandidateFiltersState;
  onFilterChange: (key: keyof CandidateFiltersState, value: string) => void;
  onApplyFilter: (key: keyof CandidateFiltersState) => void;
  onClearFilter: (key: keyof CandidateFiltersState) => void;
}

export function MoreFiltersMenu({
  fields,
  filters,
  appliedFilters,
  onFilterChange,
  onApplyFilter,
  onClearFilter,
}: MoreFiltersMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const appliedCount = fields.filter(
    ({ key }) => appliedFilters[key].trim() !== '',
  ).length;
  const hasDraft = fields.some(
    ({ key }) =>
      filters[key].trim() !== '' || appliedFilters[key].trim() !== '',
  );

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen]);

  function handleApply() {
    fields.forEach(({ key }) => onApplyFilter(key));
    setIsOpen(false);
  }

  function handleClear() {
    fields.forEach(({ key }) => onClearFilter(key));
    setIsOpen(false);
  }

  return (
    <div className={cn('relative', isOpen && 'z-50')} ref={containerRef}>
      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          setIsOpen((current) => !current);
        }}
        aria-expanded={isOpen}
        className={cn(
          'flex items-center gap-[10px] px-3 py-2 text-sm border rounded-full transition-all duration-200',
          appliedCount > 0
            ? 'bg-accent text-white border-accent'
            : 'border-border text-foreground bg-transparent',
        )}
      >
        <span className="flex items-center gap-1">
          <SlidersHorizontal size={20} />
          <span className="font-semibold">
            Mais filtros{appliedCount > 0 ? ` (${appliedCount})` : ''}
          </span>
        </span>
        <ChevronDown
          size={20}
          className={appliedCount > 0 ? 'text-white' : 'text-accent'}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-72 max-w-[calc(100vw-3rem)] bg-surface border border-border rounded-lg shadow-lg p-4 z-50 flex flex-col gap-3">
          {fields.map(({ key, label, placeholder }) => (
            <label key={key} className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted">{label}</span>
              <input
                type="text"
                value={filters[key]}
                onChange={(event) => onFilterChange(key, event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    handleApply();
                  }
                }}
                placeholder={placeholder}
                className="w-full px-3 py-2 text-sm rounded-md outline-none border border-border text-foreground bg-surface-soft transition-all focus:border-accent"
              />
            </label>
          ))}

          <p className="text-xs text-muted">
            Separe vários valores por vírgula.
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleApply}
              className="flex-1 py-2 rounded-md text-sm font-semibold bg-accent text-white hover:bg-accent-dark transition-all"
            >
              Aplicar
            </button>
            <button
              type="button"
              onClick={handleClear}
              disabled={!hasDraft}
              className="flex-1 py-2 rounded-md text-sm font-semibold border border-border text-muted hover:bg-surface-soft transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Limpar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
