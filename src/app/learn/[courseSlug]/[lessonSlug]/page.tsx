import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { LessonPlayerClient } from '@/components/academy/courses/lesson-player-client';
import {
  ACADEMY_COURSES,
  getFlatLessons,
  getLessonBySlugs,
} from '@/lib/academy/courses-catalog';

interface LearnLessonPageProps {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
}

export function generateStaticParams() {
  return ACADEMY_COURSES.flatMap((course) =>
    getFlatLessons(course).map((item) => ({
      courseSlug: course.slug,
      lessonSlug: item.lesson.slug,
    }))
  );
}

export async function generateMetadata({ params }: LearnLessonPageProps): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params;
  const data = getLessonBySlugs(courseSlug, lessonSlug);
  if (!data) {
    return {
      title: 'Lesson Not Found | SheCodesHerWays Academy',
    };
  }
  return {
    title: `${data.lesson.title} · ${data.course.title} | SheCodesHerWays Academy`,
    description: data.lesson.summary,
  };
}

export default async function LearnLessonPage({ params }: LearnLessonPageProps) {
  const { courseSlug, lessonSlug } = await params;
  const data = getLessonBySlugs(courseSlug, lessonSlug);

  if (!data) {
    notFound();
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <LessonPlayerClient
          course={data.course}
          currentModule={data.module}
          lesson={data.lesson}
          previousLesson={data.previousLesson}
          nextLesson={data.nextLesson}
          isLastLesson={data.isLastLesson}
          lessonIndex={data.lessonIndex}
          totalLessons={data.totalLessons}
        />
      </main>
      <Footer />
    </div>
  );
}
