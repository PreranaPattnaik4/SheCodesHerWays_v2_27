'use client';

import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CourseThumbnailProps {
  src: string;
  alt: string;
  title: string;
  category?: string;
  className?: string;
}

export function CourseThumbnail({
  src,
  alt,
  title,
  category,
  className,
}: CourseThumbnailProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={cn(
          'relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FAF6EE] via-[#EBF2EE] to-[#DDE8E1] p-6 text-center',
          className
        )}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#C8D8CE] bg-white/90 text-primary">
          <BookOpen className="h-6 w-6" />
        </div>
        {category && (
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {category}
          </p>
        )}
        <p className="mt-1 line-clamp-2 font-headline text-base font-semibold text-[#1F2A24]">
          {title}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn('h-full w-full object-cover', className)}
    />
  );
}
