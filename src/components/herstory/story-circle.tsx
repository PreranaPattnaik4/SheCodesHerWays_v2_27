'use client';

import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Loader2, PenLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useFirebase } from '@/firebase/provider';
import { fetchApprovedStoriesClient } from '@/lib/herstory/client';
import {
  HERSTORY_EMPTY_MESSAGE,
  HERSTORY_FILTERS,
  type HerStory,
} from '@/lib/herstory/types';
import { htmlToPlainText } from '@/lib/herstory/sanitize';
import { StoryCategoryFilter } from './story-category-filter';
import { StorySearch } from './story-search';
import { StoryCard } from './story-card';
import { ShareHerStoryPage } from './story-share-buttons';

interface StoryCircleProps {
  initialStories?: HerStory[];
  onWriteStoryClick?: () => void;
}

export function StoryCircle({
  initialStories = [],
  onWriteStoryClick,
}: StoryCircleProps) {
  const { firestore, auth } = useFirebase();
  const [stories, setStories] = useState<HerStory[]>(initialStories);
  const [loading, setLoading] = useState(initialStories.length === 0);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeFilterId, setActiveFilterId] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(initialStories.length === 0);

    fetchApprovedStoriesClient(firestore, auth, 60)
      .then((approved) => {
        if (!active) return;
        setStories(approved);
        setLoadError(null);
      })
      .catch(() => {
        if (!active) return;
        if (initialStories.length === 0) {
          setLoadError('Unable to load community stories right now. Please refresh shortly.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [firestore, auth, initialStories.length]);

  const filteredStories = useMemo(() => {
    const activeFilter = HERSTORY_FILTERS.find((f) => f.id === activeFilterId);
    const q = searchQuery.trim().toLowerCase();

    return stories.filter((story) => {
      if (story.status !== 'approved') return false;
      if (activeFilter?.categories && !activeFilter.categories.includes(story.category)) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        story.title,
        story.authorName,
        story.category,
        htmlToPlainText(story.content),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [stories, activeFilterId, searchQuery]);

  const scrollToForm = () => {
    if (onWriteStoryClick) {
      onWriteStoryClick();
      return;
    }
    document.getElementById('share-your-story')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="the-story-circle" className="scroll-mt-20 bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            THE STORY CIRCLE
          </p>
          <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-[#1F2A24] [text-wrap:balance]">
            Real Stories. Real Journeys. Real Inspiration.
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#526058]">
            A growing collection of experiences, achievements, lessons and journeys
            shared by women in our community.
          </p>
        </div>

        <div className="space-y-5 mb-12">
          <StorySearch value={searchQuery} onChange={setSearchQuery} />
          <StoryCategoryFilter activeFilterId={activeFilterId} onChange={setActiveFilterId} />
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 text-[#526058]">
            <Loader2 className="h-7 w-7 animate-spin text-primary" />
            <p className="mt-3 text-sm">Gathering stories from The Story Circle...</p>
          </div>
        )}

        {!loading && loadError && stories.length === 0 && (
          <div className="rounded-2xl border border-[#E5DDD0] bg-[#FAF6EE] px-6 py-12 text-center max-w-xl mx-auto space-y-3">
            <p className="font-headline text-xl font-semibold text-[#1F2A24]">
              Story Circle temporarily unavailable
            </p>
            <p className="text-sm text-[#526058] leading-relaxed">{loadError}</p>
          </div>
        )}

        {!loading && !loadError && stories.length === 0 && (
          <div className="rounded-2xl border border-[#E5DDD0] bg-[#FAF6EE] px-6 py-16 text-center max-w-2xl mx-auto space-y-5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#E2D9CB] text-primary">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="space-y-2">
              {HERSTORY_EMPTY_MESSAGE.split('\n\n').map((line, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? 'font-headline text-2xl sm:text-3xl font-semibold text-[#1F2A24] [text-wrap:balance]'
                      : 'text-base text-[#526058]'
                  }
                >
                  {line}
                </p>
              ))}
            </div>
            <div className="pt-2">
              <Button
                type="button"
                size="lg"
                onClick={scrollToForm}
                className="rounded-lg bg-primary hover:bg-[#44795C] text-white font-semibold px-7 h-12"
              >
                <PenLine className="mr-2 h-4 w-4" />
                Write My Story
              </Button>
            </div>
          </div>
        )}

        {!loading && stories.length > 0 && filteredStories.length === 0 && (
          <div className="rounded-2xl border border-[#E5DDD0] bg-[#FAF6EE]/60 px-6 py-12 text-center max-w-xl mx-auto space-y-4">
            <p className="font-headline text-xl font-semibold text-[#1F2A24]">
              No matching stories found
            </p>
            <p className="text-sm text-[#526058]">
              Try a different keyword or switch back to All Stories.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setActiveFilterId('all');
                setSearchQuery('');
              }}
              className="rounded-lg border-[#C8D8CE] bg-white hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
            >
              Reset Filters
            </Button>
          </div>
        )}

        {!loading && filteredStories.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredStories.map((story) => (
              <StoryCard key={story.storyId} story={story} />
            ))}
          </div>
        )}

        <div className="mt-20 border-t border-[#E8E0D5] pt-12 text-center space-y-5">
          <p className="font-headline text-2xl sm:text-3xl italic text-[#284737] [text-wrap:balance]">
            &ldquo;Your Story Matters. Your Journey Inspires. Together, We Rise.&rdquo;
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B756F]">
            Share HerStory With Another Woman
          </p>
          <ShareHerStoryPage />
        </div>
      </div>
    </section>
  );
}
