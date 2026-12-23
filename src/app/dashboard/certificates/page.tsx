'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Award, BookOpen, CheckCircle2, Trophy } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ACADEMY_COURSES } from '@/lib/academy/courses-catalog';
import type { AcademyProgressState, SelfAchievementRecord } from '@/lib/academy/courses-types';
import {
  computeCourseCompletionPercent,
  readAcademyProgress,
  readSelfAchievements,
} from '@/lib/academy/progress-store';

export default function CertificatesPage() {
  const [progress, setProgress] = useState<AcademyProgressState | null>(null);
  const [selfAchievements, setSelfAchievements] = useState<SelfAchievementRecord[]>([]);

  useEffect(() => {
    setProgress(readAcademyProgress());
    setSelfAchievements(readSelfAchievements());
  }, []);

  const courseEntries = progress
    ? ACADEMY_COURSES.filter((course) => {
        const record = progress.courses[course.slug];
        if (!record) return false;
        const pct = computeCourseCompletionPercent(course, record);
        return Boolean(record.quizPassed || pct === 100 || record.enrolled);
      }).map((course) => {
        const record = progress.courses[course.slug];
        const pct = computeCourseCompletionPercent(course, record);
        return { course, record, pct };
      })
    : [];

  const completedCourses = courseEntries.filter(
    ({ pct, record }) => pct === 100 || Boolean(record?.quizPassed)
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1F2A24]">My Certificates</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Access your official Academy course credentials and personal Self-Achievement Certificates.
          </p>
        </div>

        <Button asChild className="rounded-lg bg-primary text-white hover:bg-[#44795C] font-semibold">
          <Link href="/certificate/self-achievement">
            <Trophy className="mr-2 h-4 w-4" />
            Create Self-Achievement Certificate
          </Link>
        </Button>
      </div>

      {/* Self-Achievement Certificates Section */}
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-[#B8893A]" />
              Self-Achievement Certificates
            </CardTitle>
            <CardDescription>
              Personal milestone awards celebrating your consistency, first projects, and independent wins.
            </CardDescription>
          </div>
          <Link
            href="/certificate/self-achievement"
            className="text-xs font-semibold text-primary hover:underline whitespace-nowrap"
          >
            Open Studio →
          </Link>
        </CardHeader>
        <CardContent>
          {selfAchievements.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#DCE6DF] bg-[#FAF6EE]/60 p-8 text-center space-y-3">
              <p className="text-sm font-medium text-[#1F2A24]">
                No saved Self-Achievement Certificates yet.
              </p>
              <p className="mx-auto max-w-md text-xs text-muted-foreground">
                Celebrate a 30-day learning streak, your first client delivery, or a business launch milestone by creating a personalized certificate.
              </p>
              <Button asChild variant="outline" size="sm" className="border-[#C8D8CE] text-[#284737]">
                <Link href="/certificate/self-achievement">
                  Create Your First Self-Achievement Certificate
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selfAchievements.map((item) => {
                const params = new URLSearchParams({
                  certId: item.certId,
                  name: item.recipientName,
                  title: item.achievementTitle,
                });
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#E8E0D5] bg-[#FCFBF8] p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <p className="text-xs font-mono text-[#5E6B64]">
                        {item.certId} · {item.milestoneCategory}
                      </p>
                      <h3 className="font-headline text-lg font-bold text-[#1F2A24]">
                        {item.achievementTitle}
                      </h3>
                      <p className="text-xs text-[#46514B]">
                        Recipient: <strong>{item.recipientName}</strong> · {item.completionDate}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#EFE9E0] pt-3">
                      <span className="text-xs text-[#5E6B64]">{item.effortLabel}</span>
                      <Link
                        href={`/certificate/self-achievement?${params.toString()}`}
                        className="inline-flex items-center text-xs font-semibold text-primary hover:underline"
                      >
                        View &amp; Download
                        <ArrowRight className="ml-1 h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Course Completion Certificates Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-6 w-6 text-primary" />
            Course Credentials &amp; Progress
          </CardTitle>
          <CardDescription>
            Official certificates earned across SheCodesHerWays Academy courses.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {courseEntries.length === 0 ? (
            <div className="text-center py-10 space-y-3 text-muted-foreground">
              <p>You haven&apos;t enrolled in any courses yet.</p>
              <Button asChild variant="outline" size="sm">
                <Link href="/courses">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Browse Academy Courses
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(completedCourses.length > 0 ? completedCourses : courseEntries).map(
                ({ course, pct, record }) => (
                  <div
                    key={course.slug}
                    className="rounded-xl border border-[#E8E0D5] bg-white p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#5E6B64]">
                        <span>{course.credentialTier}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-primary tabular-nums">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {pct}% Complete
                        </span>
                      </div>
                      <h3 className="font-headline text-lg font-bold text-[#1F2A24]">
                        {course.certificateTitle}
                      </h3>
                      <p className="text-xs text-[#46514B]">
                        Course: {course.title} · ID: {record?.certificateId || 'Pending'}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 border-t border-[#EFE9E0] pt-3 text-xs">
                      <Link
                        href={`/certificate/${course.slug}`}
                        className="font-semibold text-primary hover:underline"
                      >
                        Open Course Certificate →
                      </Link>
                      <Link
                        href={`/certificate/${course.slug}?mode=self-achievement`}
                        className="font-semibold text-[#284737] hover:text-primary hover:underline"
                      >
                        Self-Achievement Edition →
                      </Link>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
