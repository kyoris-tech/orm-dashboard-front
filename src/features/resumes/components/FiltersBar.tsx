'use client';

import { useState } from 'react';
import {
  GraduationCap,
  HatGlasses,
  Languages,
  Lightbulb,
  MapPin,
} from 'lucide-react';
import { SearchInput } from '@/components/ui/SearchInput';
import { FilterButton } from './FilterButton';
import { MoreFiltersMenu } from './MoreFiltersMenu';
import type { CandidateFiltersState } from '../types';

export interface FiltersBarProps {
  filters: CandidateFiltersState;
  appliedFilters: CandidateFiltersState;
  search: string;
  onFilterChange: (key: keyof CandidateFiltersState, value: string) => void;
  onApplyFilter: (key: keyof CandidateFiltersState) => void;
  onClearFilter: (key: keyof CandidateFiltersState) => void;
  onSearchChange: (value: string) => void;
}

const FILTER_CONFIGS = [
  {
    key: 'skills',
    label: 'Habilidades',
    icon: Lightbulb,
    placeholder: 'Ex: React, Design Systems',
  },
  {
    key: 'title',
    label: 'Cargo',
    icon: HatGlasses,
    placeholder: 'Ex: Desenvolvedor, Analista',
  },
  {
    key: 'degree',
    label: 'Escolaridade',
    icon: GraduationCap,
    placeholder: 'Ex: Ciência da Computação',
  },
  {
    key: 'city',
    label: 'Localidade',
    icon: MapPin,
    placeholder: 'Ex: São Paulo, Diadema',
  },
  {
    key: 'languages',
    label: 'Idiomas',
    icon: Languages,
    placeholder: 'Ex: Inglês, Espanhol',
  },
] as const;

/** Filtros menos usados ficam agrupados em "Mais filtros" para a barra não crescer. */
const MORE_FILTER_FIELDS = [
  {
    key: 'neighborhood',
    label: 'Bairro',
    placeholder: 'Ex: Centro, Vila Mariana',
  },
  {
    key: 'salaryMax',
    label: 'Pretensão salarial até',
    placeholder: 'Valor máximo em R$. Ex: 3500',
  },
  {
    key: 'availability',
    label: 'Disponibilidade',
    placeholder: 'Ex: Imediata, Noturno',
  },
  { key: 'cnh', label: 'CNH', placeholder: 'Categoria. Ex: B, D' },
] as const;

export function FiltersBar({
  filters,
  appliedFilters,
  search,
  onFilterChange,
  onApplyFilter,
  onClearFilter,
  onSearchChange,
}: FiltersBarProps) {
  const [activeFilter, setActiveFilter] = useState<
    keyof CandidateFiltersState | null
  >(null);

  return (
    <div className="flex flex-col items-center w-full gap-4 mb-6">
      <SearchInput
        value={search}
        onChange={onSearchChange}
        placeholder="Buscar: Nome, e-mail ou Cargo"
      />

      <div className="flex justify-center gap-3 flex-wrap relative z-50">
        {FILTER_CONFIGS.map(({ key, label, icon: Icon, placeholder }) => (
          <FilterButton
            key={key}
            label={label}
            icon={<Icon size={20} />}
            placeholder={placeholder}
            isActive={activeFilter === key}
            isApplied={appliedFilters[key].trim() !== ''}
            value={filters[key]}
            onClick={() =>
              setActiveFilter((current) => (current === key ? null : key))
            }
            onChange={(value) => onFilterChange(key, value)}
            onApply={() => {
              onApplyFilter(key);
              setActiveFilter(null);
            }}
            onClear={() => {
              onClearFilter(key);
              setActiveFilter(null);
            }}
            onClose={() => setActiveFilter(null)}
          />
        ))}

        <MoreFiltersMenu
          fields={MORE_FILTER_FIELDS}
          filters={filters}
          appliedFilters={appliedFilters}
          onFilterChange={onFilterChange}
          onApplyFilter={onApplyFilter}
          onClearFilter={onClearFilter}
        />
      </div>
    </div>
  );
}
