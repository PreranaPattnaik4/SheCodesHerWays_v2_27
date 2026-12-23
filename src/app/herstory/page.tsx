import type { Metadata } from 'next';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { HerStoryPageClient } from '@/components/herstory/herstory-page-client';
import { fetchApprovedStoriesServer } from '@/lib/herstory/server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'HerStory | SheCodesHerWays — Every Woman Has a Story',
  description:
    'Share your journey, celebrate your achievements, and inspire women everywhere on HerStory by SheCodesHerWays. Every Woman Has a Story.',
  openGraph: {
    title: 'HerStory — SheCodesHerWays',
    description:
      'Every Woman Has a Story. Your Journey Can Inspire Another Woman. Read and share real journeys in The Story Circle.',
    type: 'website',
    url: '/herstory',
    images: [
      {
        url: '/assets/herstory-hero.webp',
        alt: 'Illustrated collage of nine diverse women archetypes representing HerStory by SheCodesHerWays',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HerStory — SheCodesHerWays',
    description: 'Every Woman Has a Story. Read and share inspiring journeys in The Story Circle.',
    images: ['/assets/herstory-hero.webp'],
  },
};

export default async function HerStoryPage() {
  const initialStories = await fetchApprovedStoriesServer(60);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1 bg-white">
        <HerStoryPageClient initialStories={initialStories} />
      </main>
      <Footer />
    </div>
  );
}
