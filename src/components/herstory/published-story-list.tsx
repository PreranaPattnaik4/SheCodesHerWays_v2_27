'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  ArchiveRestore,
  ExternalLink,
  Eye,
  Pencil,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { formatStoryDate, isSafeHttpUrl, type HerStory } from '@/lib/herstory/types';

interface PublishedStoryListProps {
  stories: HerStory[];
  mode: 'approved' | 'rejected';
  busyId: string | null;
  onView: (story: HerStory) => void;
  onEdit: (story: HerStory) => void;
  onUnpublish?: (story: HerStory) => void;
  onApprove?: (story: HerStory) => void;
  onDelete: (story: HerStory) => void;
}

export function PublishedStoryList({
  stories,
  mode,
  busyId,
  onView,
  onEdit,
  onUnpublish,
  onApprove,
  onDelete,
}: PublishedStoryListProps) {
  if (stories.length === 0) {
    return (
      <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF6EE]/60 px-6 py-12 text-center">
        <p className="font-headline text-xl font-semibold text-[#1F2A24]">
          {mode === 'approved' ? 'No published stories yet' : 'No rejected stories'}
        </p>
        <p className="mt-1 text-sm text-[#5C6962]">
          {mode === 'approved'
            ? 'Approve a pending submission to publish it in The Story Circle.'
            : 'Stories declined during moderation will appear here.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {stories.map((story) => {
        const isBusy = busyId === story.storyId;
        const hasImage = isSafeHttpUrl(story.imageUrl);
        return (
          <article
            key={story.storyId}
            className="rounded-xl border border-[#E5DDD0] bg-white p-5 sm:p-6 shadow-sm flex flex-col md:flex-row gap-5"
          >
            {hasImage && (
              <div className="relative h-28 w-full md:w-40 shrink-0 overflow-hidden rounded-lg bg-[#FAF6EE]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={story.imageUrl} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
            )}

            <div className="flex-1 min-w-0 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {story.category}
              </p>
              <h3 className="font-headline text-xl font-semibold text-[#1F2A24]">
                {story.title}
              </h3>
              <p className="text-xs text-[#6B756F]">
                By <span className="font-semibold text-[#2E3C35]">{story.authorName}</span>
                <span className="mx-1.5">·</span>
                {mode === 'approved'
                  ? `Published ${formatStoryDate(story.publishedAt || story.updatedAt)}`
                  : `Submitted ${formatStoryDate(story.submittedAt)}`}
                <span className="mx-1.5">·</span>
                {story.wordCount} words
              </p>
              {story.moderationNotes && (
                <p className="text-xs italic text-[#6E5C45]">
                  Note: {story.moderationNotes}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onView(story)}
                  disabled={isBusy}
                  className="h-9 rounded-lg border-[#D2DDD6] bg-white hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
                >
                  <Eye className="mr-1.5 h-3.5 w-3.5" />
                  View
                </Button>

                {mode === 'approved' && (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="h-9 rounded-lg border-[#D2DDD6] bg-white hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
                  >
                    <Link
                      href={`/herstory/story/${encodeURIComponent(story.storyId)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                      Open Live Page
                    </Link>
                  </Button>
                )}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onEdit(story)}
                  disabled={isBusy}
                  className="h-9 rounded-lg border-[#DDD4C7] bg-white hover:bg-[#FAF6EE] text-[#35443C] text-xs font-semibold"
                >
                  <Pencil className="mr-1.5 h-3.5 w-3.5" />
                  Edit
                </Button>

                {mode === 'approved' && onUnpublish && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onUnpublish(story)}
                    disabled={isBusy}
                    className="h-9 rounded-lg border-[#E4D1C1] bg-white hover:bg-[#FDF6F0] text-[#7D4F2D] text-xs font-semibold"
                  >
                    <ArchiveRestore className="mr-1.5 h-3.5 w-3.5" />
                    Unpublish
                  </Button>
                )}

                {mode === 'rejected' && onApprove && (
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => onApprove(story)}
                    disabled={isBusy}
                    className="h-9 rounded-lg bg-primary hover:bg-[#44795C] text-white text-xs font-semibold"
                  >
                    <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                    Approve & Publish
                  </Button>
                )}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onDelete(story)}
                  disabled={isBusy}
                  className="h-9 rounded-lg border-[#E4C9C9] bg-white hover:bg-[#FDF2F2] text-[#8E3232] text-xs font-semibold"
                >
                  <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                  Delete
                </Button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
