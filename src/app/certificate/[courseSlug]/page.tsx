import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { CertificateClient } from '@/components/academy/courses/certificate-client';
import { ACADEMY_COURSES, getCourseBySlug } from '@/lib/academy/courses-catalog';

interface CertificatePageProps {
  params: Promise<{ courseSlug: string }>;
}

export function generateStaticParams() {
  return ACADEMY_COURSES.map((course) => ({ courseSlug: course.slug }));
}

export async function generateMetadata({ params }: CertificatePageProps): Promise<Metadata> {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);
  if (!course) {
    return {
      title: 'Certificate Not Found | SheCodesHerWays Academy',
    };
  }
  return {
    title: `Certificate: ${course.title} | SheCodesHerWays Academy`,
    description: `Download and verify your SheCodesHerWays Academy Certificate of Completion for ${course.title}.`,
  };
}

export default async function CertificatePage({ params }: CertificatePageProps) {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);

  if (!course) {
    notFound();
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="container mx-auto px-4 py-16 text-center text-sm text-[#5E6B64]">
              Loading certificate preview...
            </div>
          }
        >
          <CertificateClient course={course} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
