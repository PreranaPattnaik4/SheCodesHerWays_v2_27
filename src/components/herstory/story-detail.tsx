'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StoryShareButtons } from './story-share-buttons';
import { RelatedEcosystemSection } from '@/components/shared/related-ecosystem-section';
import { sanitizeStoryHtml } from '@/lib/herstory/sanitize';
import { formatStoryDate, isSafeHttpUrl, type HerStory } from '@/lib/herstory/types';

interface StoryDetailProps {
  story: HerStory;
}

export function StoryDetail({ story }: StoryDetailProps) {
  const safeContent = sanitizeStoryHtml(story.content);
  const hasImage = isSafeHttpUrl(story.imageUrl);
  const displayDate = formatStoryDate(story.publishedAt || story.submittedAt);

  return (
    <>
      <article className="bg-white py-12 md:py-18">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="mb-8">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="h-9 px-0 text-sm font-semibold text-primary hover:bg-transparent hover:text-[#3A6850]"
            >
              <Link href="/herstory#the-story-circle">
                <ArrowLeft className="mr-1.5 h-4 w-4" />
                Back to The Story Circle
              </Link>
            </Button>
          </div>

          <header className="space-y-4 border-b border-[#E8E0D5] pb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {story.category}
            </p>
            <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.14] text-[#1F2A24] [text-wrap:balance]">
              {story.title}
            </h1>
            <p className="text-sm text-[#5C6962]">
              By <span className="font-semibold text-[#1F2A24]">{story.authorName}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              {displayDate}
              {story.wordCount > 0 && (
                <>
                  <span className="mx-2" aria-hidden="true">·</span>
                  {Math.max(1, Math.round(story.wordCount / 200))} min read
                </>
              )}
            </p>
          </header>

          {hasImage && (
            <figure className="my-8 overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#FAF6EE]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={story.imageUrl}
                alt={`Cover photograph for ${story.title}`}
                className="w-full max-h-[520px] object-cover"
              />
            </figure>
          )}

          <div
            className="mt-8 text-base sm:text-lg leading-[1.85] text-[#28332D] [&_p]:my-5 [&_p]:text-base [&_p]:sm:text-lg [&_p]:leading-[1.85] [&_h2]:font-headline [&_h2]:text-2xl [&_h2]:sm:text-3xl [&_h2]:font-semibold [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-[#1F2A24] [&_h3]:font-headline [&_h3]:text-xl [&_h3]:sm:text-2xl [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-[#1F2A24] [&_ul]:my-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-2 [&_li]:text-base [&_li]:sm:text-lg [&_li]:leading-[1.75] [&_strong]:font-bold [&_strong]:text-[#1F2A24]"
            dangerouslySetInnerHTML={{ __html: safeContent }}
          />

          <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-[#E8E0D5] pt-8">
            <StoryShareButtons
              storyId={story.storyId}
              title={story.title}
              authorName={story.authorName}
            />
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-10 rounded-lg border-[#C8D8CE] bg-[#FAF6EE] hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
            >
              <Link href="/herstory#share-your-story">Share Your Story</Link>
            </Button>
          </div>
        </div>
      </article>

      <RelatedEcosystemSection
        eyebrow="Continue Growing"
        title="Explore Learning Opportunities Inspired by HerStory"
        description="Build your skills, join a mentored cohort, or connect with women walking a similar path."
        keys={[
          'academy',
          'entrepreneur-path',
          'sangini-udaan',
          'community',
        ]}
        columns={2}
      />
    </>
  );
}
