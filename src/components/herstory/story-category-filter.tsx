'use client';

import { HERSTORY_FILTERS } from '@/lib/herstory/types';
import { cn } from '@/lib/utils';

interface StoryCategoryFilterProps {
  activeFilterId: string;
  onChange: (filterId: string) => void;
}

export function StoryCategoryFilter({
  activeFilterId,
  onChange,
}: StoryCategoryFilterProps) {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2"
      role="tablist"
      aria-label="Filter stories by category"
    >
      {HERSTORY_FILTERS.map((filter) => {
        const isActive = activeFilterId === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(filter.id)}
            className={cn(
              'h-10 rounded-lg border px-4 text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              isActive
                ? 'border-primary bg-primary text-white shadow-sm'
                : 'border-[#DDD4C7] bg-white text-[#3F4D46] hover:border-primary/60 hover:bg-[#EBF2EE]'
            )}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
