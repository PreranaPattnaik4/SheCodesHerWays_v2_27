import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { CourseDetailClient } from '@/components/academy/courses/course-detail-client';
import { ACADEMY_COURSES, getCourseBySlug } from '@/lib/academy/courses-catalog';

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ACADEMY_COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) {
    return {
      title: 'Course Not Found | SheCodesHerWays Academy',
    };
  }
  return {
    title: `${course.title} | SheCodesHerWays Academy`,
    description: course.shortDescription,
    openGraph: {
      title: `${course.title} — SheCodesHerWays Academy`,
      description: course.shortDescription,
      images: [{ url: course.thumbnail, alt: course.title }],
    },
  };
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <CourseDetailClient course={course} />
      </main>
      <Footer />
    </div>
  );
}
