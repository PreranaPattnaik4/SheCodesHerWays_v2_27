'use client';

import { HerStoryHero } from './herstory-hero';
import { StorySubmissionForm } from './story-submission-form';
import { StoryCircle } from './story-circle';
import type { HerStory } from '@/lib/herstory/types';

interface HerStoryPageClientProps {
  initialStories: HerStory[];
}

export function HerStoryPageClient({ initialStories }: HerStoryPageClientProps) {
  const scrollToForm = () => {
    document.getElementById('share-your-story')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCircle = () => {
    document.getElementById('the-story-circle')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <HerStoryHero
        onWriteStoryClick={scrollToForm}
        onExploreCircleClick={scrollToCircle}
      />
      <StorySubmissionForm sectionId="share-your-story" />
      <StoryCircle
        initialStories={initialStories}
        onWriteStoryClick={scrollToForm}
      />
    </>
  );
}
