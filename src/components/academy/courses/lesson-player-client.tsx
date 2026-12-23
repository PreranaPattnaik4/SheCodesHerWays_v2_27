'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  FileQuestion,
  ListChecks,
  MessageSquare,
  PanelLeft,
  Send,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import type {
  Course,
  CourseLesson,
  CourseModule,
  CourseProgressRecord,
  LessonComment,
} from '@/lib/academy/courses-types';
import {
  addLessonComment,
  computeCourseCompletionPercent,
  enrollInCourse,
  getCourseProgress,
  readAcademyProgress,
  readLessonComments,
  recordLastVisitedLesson,
  recordQuizResult,
  setLessonCompleted,
} from '@/lib/academy/progress-store';
import { MarkdownRenderer } from './markdown-renderer';
import { QuizPlayer } from './quiz-player';
import { cn } from '@/lib/utils';

interface LessonPlayerClientProps {
  course: Course;
  currentModule: CourseModule;
  lesson: CourseLesson;
  previousLesson: CourseLesson | null;
  nextLesson: CourseLesson | null;
  isLastLesson: boolean;
  lessonIndex: number;
  totalLessons: number;
}

export function LessonPlayerClient({
  course,
  currentModule,
  lesson,
  previousLesson,
  nextLesson,
  isLastLesson,
  lessonIndex,
  totalLessons,
}: LessonPlayerClientProps) {
  const router = useRouter();
  const [progress, setProgress] = useState<CourseProgressRecord | null>(null);
  const [comments, setComments] = useState<LessonComment[]>([]);
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const existing = getCourseProgress(course.slug);
    if (!existing?.enrolled) {
      const updated = enrollInCourse(course.slug, lesson.slug);
      setProgress(updated.courses[course.slug] ?? null);
    } else {
      const updated = recordLastVisitedLesson(course.slug, lesson.slug);
      setProgress(updated.courses[course.slug] ?? null);
    }
    const fullState = readAcademyProgress();
    if (fullState.learnerName) {
      setCommentAuthor(fullState.learnerName);
    }
    setComments(readLessonComments(course.slug, lesson.slug));
  }, [course.slug, lesson.slug]);

  const completedSet = new Set(progress?.completedLessonSlugs ?? []);
  const isCurrentCompleted = completedSet.has(lesson.slug);
  const completionPercent = computeCourseCompletionPercent(course, progress);

  const handleToggleComplete = () => {
    const updated = setLessonCompleted(course, lesson.slug, !isCurrentCompleted);
    setProgress(updated.courses[course.slug] ?? null);
  };

  const handleNextLesson = () => {
    const updated = setLessonCompleted(course, lesson.slug, true);
    setProgress(updated.courses[course.slug] ?? null);
    if (nextLesson) {
      router.push(`/learn/${course.slug}/${nextLesson.slug}`);
    }
  };

  const handleFinishCourse = () => {
    const updated = setLessonCompleted(course, lesson.slug, true);
    setProgress(updated.courses[course.slug] ?? null);
    router.push(`/certificate/${course.slug}`);
  };

  const handleQuizComplete = (scorePercent: number, passed: boolean) => {
    const updated = recordQuizResult(course, lesson.slug, scorePercent, passed);
    setProgress(updated.courses[course.slug] ?? null);
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    const updated = addLessonComment(course.slug, lesson.slug, commentAuthor, commentText);
    setComments(updated);
    setCommentText('');
  };

  const curriculumSidebar = (
    <div className="space-y-3">
      <div className="border-b border-[#EAE4D9] pb-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Course Curriculum
        </p>
        <p className="mt-1 font-headline text-base font-bold text-[#1F2A24] leading-snug">
          {course.title}
        </p>
      </div>

      <Accordion
        type="multiple"
        defaultValue={course.modules.map((m) => m.id)}
        className="space-y-2"
      >
        {course.modules.map((mod) => (
          <AccordionItem
            key={mod.id}
            value={mod.id}
            className="rounded-xl border border-[#E8E0D5] bg-white px-3"
          >
            <AccordionTrigger className="py-3 text-left text-sm font-bold text-[#1F2A24] hover:no-underline">
              <span className="pr-2 leading-snug">{mod.title}</span>
            </AccordionTrigger>
            <AccordionContent className="pb-2 pt-0">
              <div className="space-y-1">
                {mod.lessons.map((item) => {
                  const isActive = item.slug === lesson.slug;
                  const isDone = completedSet.has(item.slug);
                  return (
                    <Link
                      key={item.slug}
                      href={`/learn/${course.slug}/${item.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-xs transition-colors',
                        isActive
                          ? 'bg-[#EBF2EE] font-semibold text-[#1F2A24]'
                          : 'text-[#46514B] hover:bg-[#FAF6EE]'
                      )}
                    >
                      {isDone ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary shrink-0" />
                      ) : item.type === 'quiz' ? (
                        <FileQuestion className="mt-0.5 h-4 w-4 text-[#C88A2E] shrink-0" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 text-[#9AA8A0] shrink-0" />
                      )}
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className="text-xs leading-snug">{item.title}</p>
                        <p className="text-[11px] font-normal text-[#6B756F] tabular-nums">
                          {item.type === 'quiz' ? 'Assessment · ' : ''}
                          {item.durationMinutes} min
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAF6EE]/40">
      {/* Top Progress Header Bar */}
      <div className="sticky top-16 z-30 border-b border-[#E8E0D5] bg-white/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="lg:hidden rounded-lg border-[#C8D8CE] shrink-0"
                  >
                    <PanelLeft className="h-4 w-4 mr-1.5" />
                    Lessons
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto bg-[#FAF6EE]">
                  <SheetHeader className="mb-3">
                    <SheetTitle className="sr-only">Course Curriculum</SheetTitle>
                  </SheetHeader>
                  {curriculumSidebar}
                </SheetContent>
              </Sheet>

              <div className="min-w-0">
                <Link
                  href={`/courses/${course.slug}`}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Back to Course Overview
                </Link>
                <h2 className="truncate font-headline text-base sm:text-lg font-bold text-[#1F2A24]">
                  {course.title}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-4 ml-auto">
              <div className="hidden sm:flex items-center gap-3 w-48 md:w-56">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#46514B]">
                    <span>Progress</span>
                    <span className="tabular-nums">{completionPercent}% Complete</span>
                  </div>
                  <Progress value={completionPercent} className="h-2 bg-[#EBF2EE]" />
                </div>
              </div>

              <Button
                type="button"
                variant={isCurrentCompleted ? 'outline' : 'default'}
                size="sm"
                onClick={handleToggleComplete}
                className={cn(
                  'rounded-lg font-semibold whitespace-nowrap shrink-0',
                  isCurrentCompleted
                    ? 'border-[#B9D7C5] bg-[#F1F8F4] text-primary hover:bg-[#E4F2EA]'
                    : 'bg-primary text-white hover:bg-[#44795C]'
                )}
              >
                <CheckCircle2 className="mr-1.5 h-4 w-4" />
                {isCurrentCompleted ? 'Completed' : 'Mark as Complete'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Player Split */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Curriculum Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-36 max-h-[calc(100vh-10rem)] overflow-y-auto pr-1">
            {curriculumSidebar}
          </aside>

          {/* Lesson Main Content Area */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Breadcrumbs */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#5E6B64]"
            >
              <Link href="/courses" className="hover:text-primary">
                Courses
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href={`/courses/${course.slug}`} className="hover:text-primary truncate max-w-[200px]">
                {course.title}
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-semibold text-[#1F2A24] truncate max-w-xs">
                {lesson.title}
              </span>
            </nav>

            {/* Lesson Title Card */}
            <div className="rounded-2xl border border-[#E8E0D5] bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <div className="space-y-3 border-b border-[#EFE9E0] pb-5">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#5E6B64]">
                  <span className="font-semibold uppercase tracking-wider text-primary">
                    {currentModule.title}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="h-3.5 w-3.5" />
                    {lesson.durationMinutes} min
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    Lesson {lessonIndex + 1} of {totalLessons}
                  </span>
                </div>

                <h1 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2A24] leading-tight [text-wrap:balance]">
                  {lesson.title}
                </h1>
                <p className="text-base leading-relaxed text-[#46514B]">{lesson.summary}</p>
              </div>

              {/* Overview & Discussion Tabs */}
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="bg-[#FAF6EE] border border-[#E8E0D5] p-1">
                  <TabsTrigger value="overview" className="text-xs sm:text-sm font-semibold">
                    <ListChecks className="mr-1.5 h-4 w-4" />
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="discussion" className="text-xs sm:text-sm font-semibold">
                    <MessageSquare className="mr-1.5 h-4 w-4" />
                    Discussion &amp; Comments ({comments.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="pt-6 space-y-8">
                  <MarkdownRenderer content={lesson.contentMarkdown} />

                  {lesson.expandableTopics && lesson.expandableTopics.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <h3 className="font-headline text-xl font-bold text-[#1F2A24]">
                        Deep-Dive Guides &amp; Practice Prompts
                      </h3>
                      <Accordion type="multiple" className="space-y-3">
                        {lesson.expandableTopics.map((topic, idx) => (
                          <AccordionItem
                            key={idx}
                            value={`topic-${idx}`}
                            className="rounded-xl border border-[#E8E0D5] bg-[#FAF6EE]/50 px-5"
                          >
                            <AccordionTrigger className="py-4 text-left hover:no-underline">
                              <div className="pr-3">
                                <p className="text-base font-bold text-[#1F2A24]">{topic.title}</p>
                                <p className="mt-0.5 text-xs font-normal text-[#5E6B64]">
                                  {topic.summary}
                                </p>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="pb-4 pt-1">
                              <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-[#35433C]">
                                {topic.details.map((detail, detailIdx) => (
                                  <li key={detailIdx} className="text-sm sm:text-base leading-relaxed">
                                    {detail}
                                  </li>
                                ))}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  )}

                  {lesson.type === 'quiz' && lesson.quizQuestions && (
                    <div className="pt-2">
                      <QuizPlayer
                        courseSlug={course.slug}
                        questions={lesson.quizQuestions}
                        previousBestScore={progress?.quizScore}
                        alreadyPassed={progress?.quizPassed}
                        onQuizComplete={handleQuizComplete}
                      />
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="discussion" className="pt-6 space-y-6">
                  <form
                    onSubmit={handleSubmitComment}
                    className="rounded-xl border border-[#E8E0D5] bg-[#FAF6EE]/50 p-5 space-y-4"
                  >
                    <h3 className="font-headline text-lg font-bold text-[#1F2A24]">
                      Share a reflection or question
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Input
                        value={commentAuthor}
                        onChange={(e) => setCommentAuthor(e.target.value)}
                        placeholder="Your name (optional)"
                        className="bg-white border-[#DCE3DA] text-sm"
                      />
                    </div>
                    <Textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Write a takeaway from this lesson or ask a question for your study circle..."
                      rows={3}
                      className="bg-white border-[#DCE3DA] text-sm"
                      required
                    />
                    <Button
                      type="submit"
                      size="sm"
                      className="rounded-lg bg-primary text-white hover:bg-[#44795C]"
                    >
                      <Send className="mr-1.5 h-3.5 w-3.5" />
                      Post Comment
                    </Button>
                  </form>

                  {comments.length === 0 ? (
                    <div className="rounded-xl border border-[#E8E0D5] bg-white p-6 text-center space-y-1">
                      <p className="font-semibold text-sm text-[#1F2A24]">
                        Start the lesson conversation
                      </p>
                      <p className="text-sm text-[#5E6B64]">
                        Jot down your biggest takeaway from &ldquo;{lesson.title}&rdquo; to save
                        study notes for future review.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {comments.map((comment) => (
                        <div
                          key={comment.id}
                          className="rounded-xl border border-[#E8E0D5] bg-white p-4 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs text-[#5E6B64]">
                            <span className="font-semibold text-[#1F2A24]">{comment.author}</span>
                            <span>
                              {new Date(comment.createdAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-[#35433C]">{comment.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </TabsContent>
              </Tabs>

              {/* Bottom Previous / Next Lesson Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#EFE9E0] pt-6">
                {previousLesson ? (
                  <Button asChild variant="outline" className="rounded-lg border-[#C8D8CE]">
                    <Link href={`/learn/${course.slug}/${previousLesson.slug}`}>
                      <ChevronLeft className="mr-1.5 h-4 w-4" />
                      Previous Lesson
                    </Link>
                  </Button>
                ) : (
                  <div />
                )}

                {isLastLesson ? (
                  <Button
                    type="button"
                    onClick={handleFinishCourse}
                    className="rounded-lg bg-primary text-white hover:bg-[#44795C] font-semibold"
                  >
                    <Award className="mr-2 h-4 w-4" />
                    Finish Course
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleNextLesson}
                    className="rounded-lg bg-primary text-white hover:bg-[#44795C] font-semibold"
                  >
                    Next Lesson
                    <ChevronRight className="ml-1.5 h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
