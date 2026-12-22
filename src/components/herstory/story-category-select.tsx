'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { HERSTORY_CATEGORIES, type HerStoryCategory } from '@/lib/herstory/types';

interface StoryCategorySelectProps {
  id?: string;
  value: HerStoryCategory | '';
  onValueChange: (value: HerStoryCategory) => void;
  disabled?: boolean;
}

export function StoryCategorySelect({
  id = 'story-category',
  value,
  onValueChange,
  disabled = false,
}: StoryCategorySelectProps) {
  return (
    <Select
      value={value}
      onValueChange={(val) => onValueChange(val as HerStoryCategory)}
      disabled={disabled}
    >
      <SelectTrigger
        id={id}
        className="h-11 rounded-lg border-[#DDD4C7] bg-white text-sm text-[#1F2A24] focus:ring-primary"
      >
        <SelectValue placeholder="Select a category for your story" />
      </SelectTrigger>
      <SelectContent className="rounded-xl border-[#DDD4C7] bg-white shadow-md">
        {HERSTORY_CATEGORIES.map((category) => (
          <SelectItem
            key={category}
            value={category}
            className="cursor-pointer rounded-md text-sm text-[#28332D] focus:bg-[#EBF2EE] focus:text-[#1F2A24]"
          >
            {category}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
