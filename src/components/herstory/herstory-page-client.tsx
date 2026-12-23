'use client';

import { HerStoryHero } from './herstory-hero';
import { StorySubmissionForm } from './story-submission-form';
import { StoryCircle } from './story-circle';
import { RelatedEcosystemSection } from '@/components/shared/related-ecosystem-section';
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
      <RelatedEcosystemSection
        eyebrow="Turn Inspiration Into Action"
        title="Build Your Next Chapter With SheCodesHerWays"
        description="Explore self-paced certificate courses, our 38-topic Entrepreneur Path, Sangini Udaan cohorts, and supportive peer spaces."
        keys={[
          'academy',
          'entrepreneur-path',
          'sangini-udaan',
          'course-confidence',
          'member',
          'community',
        ]}
      />
    </>
  );
}
