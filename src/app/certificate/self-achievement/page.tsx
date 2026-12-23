import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { SelfAchievementClient } from '@/components/academy/courses/self-achievement-client';

export const metadata: Metadata = {
  title: 'Self-Achievement Certificate Studio | SheCodesHerWays Academy',
  description:
    'Create, customize, save, and download a SheCodesHerWays Academy Self-Achievement Certificate for your personal milestones and learning wins.',
};

export default function SelfAchievementCertificatePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="container mx-auto px-4 py-16 text-center text-sm text-[#5E6B64]">
              Loading Self-Achievement Certificate Studio...
            </div>
          }
        >
          <SelfAchievementClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
