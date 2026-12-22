import type { Metadata } from 'next';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { StoryAdminDashboard } from '@/components/herstory/story-admin-dashboard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'HerStory Moderation | SheCodesHerWays',
  robots: { index: false, follow: false },
};

export default function HerStoryAdminPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6EE]">
      <Header />
      <main className="flex-1">
        <StoryAdminDashboard />
      </main>
      <Footer />
    </div>
  );
}
