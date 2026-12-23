'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  FileQuestion,
  GraduationCap,
  PlayCircle,
  Star,
  User,
  Users,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import type { Course, CourseProgressRecord } from '@/lib/academy/courses-types';
import {
  computeCourseCompletionPercent,
  enrollInCourse,
  getCourseProgress,
} from '@/lib/academy/progress-store';
import { CourseThumbnail } from './course-thumbnail';
import { cn } from '@/lib/utils';

interface CourseDetailClientProps {
  course: Course;
}

export function CourseDetailClient({ course }: CourseDetailClientProps) {
  const router = useRouter();
  const [progress, setProgress] = useState<CourseProgressRecord | null>(null);

  const firstLessonSlug = course.modules[0]?.lessons[0]?.slug ?? '';
  const totalLessons = course.modules.reduce((sum, mod) => sum + mod.lessons.length, 0);

  useEffect(() => {
    setProgress(getCourseProgress(course.slug));
  }, [course.slug]);

  const isEnrolled = Boolean(progress?.enrolled);
  const completedSet = new Set(progress?.completedLessonSlugs ?? []);
  const completionPercent = computeCourseCompletionPercent(course, progress);

  const resumeLessonSlug = (() => {
    if (!isEnrolled) return firstLessonSlug;
    if (progress?.lastVisitedLessonSlug) {
      return progress.lastVisitedLessonSlug;
    }
    for (const mod of course.modules) {
      for (const lesson of mod.lessons) {
        if (!completedSet.has(lesson.slug)) {
          return lesson.slug;
        }
      }
    }
    return firstLessonSlug;
  })();

  const handleEnrollOrContinue = () => {
    if (!isEnrolled) {
      const updated = enrollInCourse(course.slug, firstLessonSlug);
      setProgress(updated.courses[course.slug] ?? null);
      if (firstLessonSlug) {
        router.push(`/learn/${course.slug}/${firstLessonSlug}`);
      }
      return;
    }
    if (resumeLessonSlug) {
      router.push(`/learn/${course.slug}/${resumeLessonSlug}`);
    }
  };

  return (
    <div className="bg-white">
      {/* Top Breadcrumb & Editorial Header */}
      <section className="border-b border-[#E8E0D5] bg-[#FAF6EE]/70">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#5E6B64]"
          >
            <Link href="/courses" className="hover:text-primary transition-colors">
              SheCodesHerWays Academy
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span>{course.category}</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#1F2A24] truncate max-w-xs sm:max-w-md">
              {course.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left 2/3 Main Course Content */}
            <div className="lg:col-span-8 space-y-10">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-sm text-[#5E6B64]">
                  <span className="font-semibold uppercase tracking-wider text-primary text-xs">
                    {course.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-0.5" aria-label={`Rated ${course.rating} out of 5`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={cn(
                            'h-4 w-4',
                            star <= Math.round(course.rating)
                              ? 'fill-[#C88A2E] text-[#C88A2E]'
                              : 'fill-transparent text-[#CBD5CE]'
                          )}
                        />
                      ))}
                    </div>
                    <span className="font-semibold text-[#1F2A24] tabular-nums">
                      {course.rating.toFixed(1)}
                    </span>
                    <span className="tabular-nums">({course.reviewCount} reviews)</span>
                  </div>
                  <span aria-hidden="true">·</span>
                  <span>{course.difficulty}</span>
                </div>

                <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1F2A24] leading-[1.12] [text-wrap:balance]">
                  {course.title}
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[#46514B] max-w-[66ch]">
                  {course.fullDescription}
                </p>

                <div className="flex items-center gap-3 pt-1">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE6DF] bg-white text-primary">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1F2A24]">{course.instructor.name}</p>
                    <p className="text-xs text-[#5E6B64]">{course.instructor.role}</p>
                  </div>
                </div>
              </div>

              {/* What You'll Learn 2-Column Checkmark Grid */}
              <div className="rounded-2xl border border-[#E8E0D5] bg-white p-6 sm:p-8 shadow-sm">
                <h2 className="font-headline text-2xl font-bold text-[#1F2A24] mb-5">
                  What You&apos;ll Learn
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                  {course.whatYouWillLearn.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EBF2EE] text-primary">
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      </span>
                      <p className="text-sm sm:text-base leading-relaxed text-[#35433C]">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course Syllabus Expandable Accordions */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-headline text-2xl font-bold text-[#1F2A24]">
                    Course Syllabus
                  </h2>
                  <p className="text-sm text-[#5E6B64] tabular-nums">
                    {course.modules.length} modules · {totalLessons} lessons · {course.estimatedHours}{' '}
                    hours total
                  </p>
                </div>

                <Accordion
                  type="multiple"
                  defaultValue={course.modules.map((m) => m.id)}
                  className="space-y-3"
                >
                  {course.modules.map((mod) => (
                    <AccordionItem
                      key={mod.id}
                      value={mod.id}
                      className="overflow-hidden rounded-xl border border-[#E8E0D5] bg-white px-5"
                    >
                      <AccordionTrigger className="py-4 text-left hover:no-underline">
                        <div className="pr-3 space-y-1">
                          <p className="font-headline text-lg font-bold text-[#1F2A24]">
                            {mod.title}
                          </p>
                          <p className="text-xs font-normal text-[#5E6B64]">
                            {mod.description} ·{' '}
                            <span className="tabular-nums">{mod.lessons.length} lessons</span>
                          </p>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 pt-1">
                        <div className="divide-y divide-[#EFE9E0] border-t border-[#EFE9E0]">
                          {mod.lessons.map((lesson) => {
                            const isCompleted = completedSet.has(lesson.slug);
                            return (
                              <Link
                                key={lesson.slug}
                                href={`/learn/${course.slug}/${lesson.slug}`}
                                onClick={() => {
                                  if (!isEnrolled) {
                                    enrollInCourse(course.slug, lesson.slug);
                                  }
                                }}
                                className="flex items-center justify-between gap-4 py-3 text-sm transition-colors hover:text-primary"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  {isCompleted ? (
                                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                                  ) : lesson.type === 'quiz' ? (
                                    <FileQuestion className="h-4 w-4 text-[#C88A2E] shrink-0" />
                                  ) : (
                                    <Circle className="h-4 w-4 text-[#9AA8A0] shrink-0" />
                                  )}
                                  <span className="truncate font-medium text-[#2D3A33]">
                                    {lesson.title}
                                  </span>
                                </div>
                                <span className="text-xs text-[#6B756F] whitespace-nowrap shrink-0 tabular-nums">
                                  {lesson.type === 'quiz' ? 'Quiz · ' : ''}
                                  {lesson.durationMinutes} min
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Instructor Bio */}
              <div className="rounded-2xl border border-[#E8E0D5] bg-white p-6 sm:p-8 shadow-sm space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Course Instructor
                </p>
                <h3 className="font-headline text-2xl font-bold text-[#1F2A24]">
                  {course.instructor.name}
                </h3>
                <p className="text-sm font-medium text-[#5E6B64]">{course.instructor.role}</p>
                <p className="text-base leading-relaxed text-[#46514B]">{course.instructor.bio}</p>
              </div>
            </div>

            {/* Right 1/3 Sticky Enrollment Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-2xl border border-[#E8E0D5] bg-white shadow-md">
                <div className="relative aspect-[4/3] w-full border-b border-[#EFE9E0] bg-[#FAF6EE]">
                  <CourseThumbnail
                    src={course.thumbnail}
                    alt={`${course.title} preview`}
                    title={course.title}
                    category={course.category}
                  />
                </div>

                <div className="p-6 space-y-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#6B756F]">
                        Course Access
                      </p>
                      <p className="font-headline text-3xl font-bold text-[#1F2A24]">
                        {course.priceLabel}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-primary">
                      Open Self-Paced Access
                    </span>
                  </div>

                  {isEnrolled && (
                    <div className="rounded-xl border border-[#DCE6DF] bg-[#FAF6EE] p-3.5 space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#284737]">
                        <span>Your Progress</span>
                        <span className="tabular-nums">{completionPercent}% Complete</span>
                      </div>
                      <Progress value={completionPercent} className="h-2 bg-[#DCE6DF]" />
                    </div>
                  )}

                  <Button
                    type="button"
                    size="lg"
                    onClick={handleEnrollOrContinue}
                    className="w-full h-12 rounded-lg bg-primary text-white hover:bg-[#44795C] font-semibold text-base"
                  >
                    {isEnrolled ? (
                      <>
                        <PlayCircle className="mr-2 h-5 w-5" />
                        Continue Learning
                      </>
                    ) : (
                      <>
                        <GraduationCap className="mr-2 h-5 w-5" />
                        Enroll Now
                      </>
                    )}
                  </Button>

                  {isEnrolled && (progress?.quizPassed || completionPercent === 100) && (
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="w-full rounded-lg border-[#C8D8CE] text-[#284737]"
                    >
                      <Link href={`/certificate/${course.slug}`}>
                        <Award className="mr-2 h-4 w-4" />
                        View Your Certificate
                      </Link>
                    </Button>
                  )}

                  <div className="space-y-3 border-t border-[#EFE9E0] pt-4 text-sm text-[#35433C]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5E6B64]">
                      Course Highlights
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-[#5E6B64]">
                        <Clock className="h-4 w-4 text-primary" />
                        Estimated duration
                      </span>
                      <span className="font-semibold tabular-nums">
                        {course.estimatedHours} hours
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-[#5E6B64]">
                        <BookOpen className="h-4 w-4 text-primary" />
                        Skill level
                      </span>
                      <span className="font-semibold">{course.difficulty}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-[#5E6B64]">
                        <Users className="h-4 w-4 text-primary" />
                        Enrolled learners
                      </span>
                      <span className="font-semibold tabular-nums">
                        {course.studentCount.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-[#5E6B64]">
                        <Award className="h-4 w-4 text-primary" />
                        Credential
                      </span>
                      <span className="font-semibold text-primary">
                        Certificate of completion
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-[#EFE9E0] pt-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5E6B64]">
                      Topics Covered
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#46514B]">
                      {course.tags.map((tag, idx) => (
                        <React.Fragment key={tag}>
                          {idx > 0 && (
                            <span aria-hidden="true" className="text-[#9AA8A0]">
                              ·
                            </span>
                          )}
                          <span className="font-medium">{tag}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
