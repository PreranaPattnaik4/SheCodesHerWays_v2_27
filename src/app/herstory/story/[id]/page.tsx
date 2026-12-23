import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { StoryDetail } from '@/components/herstory/story-detail';
import { fetchApprovedStoryByIdServer } from '@/lib/herstory/server';
import { isSafeHttpUrl } from '@/lib/herstory/types';

export const dynamic = 'force-dynamic';

interface StoryPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: StoryPageProps): Promise<Metadata> {
  const { id } = await params;
  const story = await fetchApprovedStoryByIdServer(id);

  if (!story) {
    return {
      title: 'Story Not Found | HerStory — SheCodesHerWays',
      robots: { index: false, follow: false },
    };
  }

  const description =
    story.excerpt || `Read "${story.title}" by ${story.authorName} on HerStory by SheCodesHerWays.`;
  const ogImages = isSafeHttpUrl(story.imageUrl)
    ? [{ url: story.imageUrl, alt: story.title }]
    : [{ url: '/assets/herstory-hero.webp', alt: 'HerStory by SheCodesHerWays' }];

  return {
    title: `${story.title} | HerStory — SheCodesHerWays`,
    description,
    openGraph: {
      title: story.title,
      description,
      type: 'article',
      url: `/herstory/story/${encodeURIComponent(story.storyId)}`,
      authors: [story.authorName],
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: story.title,
      description,
      images: ogImages.map((img) => img.url),
    },
  };
}

export default async function HerStoryDetailPage({ params }: StoryPageProps) {
  const { id } = await params;
  const story = await fetchApprovedStoryByIdServer(id);

  if (!story || story.status !== 'approved') {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1 bg-white">
        <StoryDetail story={story} />
      </main>
      <Footer />
    </div>
  );
}
