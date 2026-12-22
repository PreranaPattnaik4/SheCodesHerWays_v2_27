'use client';

import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';

interface StorySearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function StorySearch({ value, onChange }: StorySearchProps) {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B756F]"
        aria-hidden="true"
      />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search stories, women and experiences..."
        aria-label="Search stories, women and experiences"
        className="h-11 rounded-lg border-[#DDD4C7] bg-white pl-10 pr-10 text-sm text-[#1F2A24] placeholder:text-[#8E9691] focus-visible:ring-primary"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#6B756F] hover:bg-[#EBF2EE] hover:text-[#1F2A24]"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
