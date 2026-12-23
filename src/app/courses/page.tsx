import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { CourseCatalogClient } from '@/components/academy/courses/course-catalog-client';
import {
  ACADEMY_COURSES,
  getAllCategories,
  getAllTags,
} from '@/lib/academy/courses-catalog';

export const metadata: Metadata = {
  title: 'SheCodesHerWays Academy — Courses & Certificates',
  description:
    'Explore self-paced courses and earn verified certificates in Spoken English, Confidence Building & Personality Development, Freelancing & Remote Careers, Canva Basics, and Content Creation.',
};

export default function CoursesPage() {
  const categories = getAllCategories();
  const tags = getAllTags();

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <CourseCatalogClient
          courses={ACADEMY_COURSES}
          categories={categories}
          tags={tags}
        />
      </main>
      <Footer />
    </div>
  );
}
