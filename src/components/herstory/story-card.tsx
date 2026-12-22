'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StoryShareButtons } from './story-share-buttons';
import {
  formatStoryDate,
  getCategoryShortLabel,
  isSafeHttpUrl,
  type HerStory,
} from '@/lib/herstory/types';

interface StoryCardProps {
  story: HerStory;
}

export function StoryCard({ story }: StoryCardProps) {
  const hasImage = isSafeHttpUrl(story.imageUrl);
  const displayDate = formatStoryDate(story.publishedAt || story.submittedAt);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-sm transition-shadow hover:shadow-md">
      {hasImage && (
        <Link
          href={`/herstory/story/${encodeURIComponent(story.storyId)}`}
          className="block overflow-hidden bg-[#FAF6EE]"
        >
          <div className="relative aspect-[16/10] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={story.imageUrl}
              alt={`Cover photograph for ${story.title}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </Link>
      )}

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          {getCategoryShortLabel(story.category)}
        </p>

        <h3 className="mt-2.5 font-headline text-xl sm:text-2xl font-semibold leading-snug text-[#1F2A24] [text-wrap:balance]">
          <Link
            href={`/herstory/story/${encodeURIComponent(story.storyId)}`}
            className="transition-colors hover:text-primary"
          >
            {story.title}
          </Link>
        </h3>

        <p className="mt-2 text-xs text-[#6B756F]">
          By <span className="font-semibold text-[#3C4A42]">{story.authorName}</span>
          <span className="mx-1.5" aria-hidden="true">·</span>
          {displayDate}
        </p>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-[#4C5A52]">
          {story.excerpt}
        </p>

        <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#EFE8DD] pt-4">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="h-9 px-0 text-sm font-semibold text-primary hover:bg-transparent hover:text-[#3A6850]"
          >
            <Link href={`/herstory/story/${encodeURIComponent(story.storyId)}`}>
              Read Story
              <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>

          <StoryShareButtons
            storyId={story.storyId}
            title={story.title}
            authorName={story.authorName}
            compact
          />
        </div>
      </div>
    </article>
  );
}
