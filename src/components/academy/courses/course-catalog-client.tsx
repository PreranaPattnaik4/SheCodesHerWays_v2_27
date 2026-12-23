'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Rocket,
  Search,
  SlidersHorizontal,
  Star,
  Users,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import type { AcademyProgressState, Course } from '@/lib/academy/courses-types';
import {
  ENTREPRENEUR_STAGES,
  TOTAL_ENTREPRENEUR_TOPICS,
} from '@/lib/academy/entrepreneur-topics';
import { getCourseLessonRouteForTutorial } from '@/lib/academy/courses-data-departments';
import {
  computeCourseCompletionPercent,
  readAcademyProgress,
} from '@/lib/academy/progress-store';
import { RelatedEcosystemSection } from '@/components/shared/related-ecosystem-section';
import { CourseThumbnail } from './course-thumbnail';
import { cn } from '@/lib/utils';

type SortOption = 'featured' | 'newest' | 'top-rated' | 'most-popular';

interface CourseCatalogClientProps {
  courses: Course[];
  categories: string[];
  tags: string[];
}

function renderStars(rating: number) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            'h-3.5 w-3.5',
            star <= Math.round(rating)
              ? 'fill-[#C88A2E] text-[#C88A2E]'
              : 'fill-transparent text-[#CBD5CE]'
          )}
        />
      ))}
    </div>
  );
}

function CourseCard({
  course,
  progressState,
}: {
  course: Course;
  progressState: AcademyProgressState | null;
}) {
  const record = progressState?.courses[course.slug];
  const isEnrolled = Boolean(record?.enrolled);
  const completionPercent = computeCourseCompletionPercent(course, record);
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8E0D5] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B9CFC1] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#EFE9E0] bg-[#FAF6EE]">
        <CourseThumbnail
          src={course.thumbnail}
          alt={`${course.title} course illustration`}
          title={course.title}
          category={course.category}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-md border border-[#DCE6DF] bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#284737] backdrop-blur-sm">
          {course.difficulty}
        </span>
        {isEnrolled && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-[#B9D7C5] bg-[#F1F8F4]/95 px-2.5 py-1 text-xs font-semibold text-primary">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span className="tabular-nums">{completionPercent}% Complete</span>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#5E6B64]">
          <div className="flex items-center gap-1.5">
            {renderStars(course.rating)}
            <span className="font-semibold text-[#1F2A24] tabular-nums">
              {course.rating.toFixed(1)}
            </span>
            <span className="tabular-nums text-[#6B756F]">({course.reviewCount})</span>
          </div>
          <span className="font-semibold text-primary">{course.priceLabel}</span>
        </div>

        <h3 className="mt-2.5 font-headline text-xl font-bold leading-snug text-[#1F2A24] transition-colors group-hover:text-primary [text-wrap:balance]">
          {course.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4E5A53]">
          {course.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5E6B64]">
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Users className="h-3.5 w-3.5 text-primary/80" />
            {course.studentCount.toLocaleString()} students
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Clock className="h-3.5 w-3.5 text-primary/80" />
            {course.estimatedHours} hrs
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <BookOpen className="h-3.5 w-3.5 text-primary/80" />
            {totalLessons} lessons
          </span>
        </div>

        <p className="mt-3 flex items-start gap-1.5 text-xs font-medium text-[#284737]">
          <Award className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
          <span className="line-clamp-1">{course.certificateTitle}</span>
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-[#EFE9E0] pt-3.5 text-xs text-[#5E6B64]">
            <span className="truncate font-semibold text-[#284737]">{course.category}</span>
            <span className="truncate text-right text-[#6B756F]">{course.instructor.name}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function CourseCatalogClient({
  courses,
  categories,
  tags,
}: CourseCatalogClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [progressState, setProgressState] = useState<AcademyProgressState | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [activeEntrepreneurStage, setActiveEntrepreneurStage] = useState<string>('stage-01');

  useEffect(() => {
    setProgressState(readAcademyProgress());
  }, []);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedTags([]);
    setSortBy('featured');
  };

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategories.length > 0 ||
    selectedTags.length > 0;

  const featuredCourses = useMemo(
    () => courses.filter((course) => course.featured).slice(0, 6),
    [courses]
  );

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = courses.filter((course) => {
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.certificateTitle.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.instructor.name.toLowerCase().includes(q) ||
        course.tags.some((t) => t.toLowerCase().includes(q));

      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(course.category);

      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.some((tag) => course.tags.includes(tag));

      return matchesSearch && matchesCategory && matchesTags;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      }
      if (sortBy === 'top-rated') {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return b.reviewCount - a.reviewCount;
      }
      if (sortBy === 'most-popular') {
        return b.studentCount - a.studentCount;
      }
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.rating - a.rating;
    });
  }, [courses, searchQuery, selectedCategories, selectedTags, sortBy]);

  const filterSidebarContent = (
    <div className="space-y-6">
      <div>
        <label
          htmlFor="academy-course-search"
          className="block text-xs font-semibold uppercase tracking-wider text-[#5E6B64] mb-2"
        >
          Search Courses
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B756F]" />
          <Input
            id="academy-course-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search English, Canva, freelancing..."
            className="pl-9 bg-white border-[#DCE3DA] text-sm"
          />
        </div>
      </div>

      <div className="border-t border-[#EAE4D9] pt-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5E6B64] mb-3">
          Categories
        </h3>
        <div className="space-y-2.5">
          {categories.map((cat) => {
            const checked = selectedCategories.includes(cat);
            const id = `cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
            return (
              <label
                key={cat}
                htmlFor={id}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-[#2D3A33] hover:text-primary"
              >
                <Checkbox
                  id={id}
                  checked={checked}
                  onCheckedChange={() => toggleCategory(cat)}
                />
                <span>{cat}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[#EAE4D9] pt-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5E6B64] mb-3">
          Topics &amp; Tags
        </h3>
        <div className="space-y-2.5">
          {tags.map((tag) => {
            const checked = selectedTags.includes(tag);
            const id = `tag-${tag.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
            return (
              <label
                key={tag}
                htmlFor={id}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-[#2D3A33] hover:text-primary"
              >
                <Checkbox
                  id={id}
                  checked={checked}
                  onCheckedChange={() => toggleTag(tag)}
                />
                <span>{tag}</span>
              </label>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <div className="border-t border-[#EAE4D9] pt-4">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={clearFilters}
            className="w-full rounded-lg border-[#C8D8CE] text-[#284737]"
          >
            <X className="mr-1.5 h-3.5 w-3.5" />
            Reset All Filters
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-white">
      {/* Academy Header Banner */}
      <section className="border-b border-[#E8E0D5] bg-[#FAF6EE]/70">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <GraduationCap className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                  SheCodesHerWays Academy
                </span>
              </div>
              <h1 className="font-headline text-4xl sm:text-5xl font-bold tracking-tight text-[#1F2A24] [text-wrap:balance]">
                Practical Courses &amp; Verified Certificates
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#46514B] max-w-[64ch]">
                Step-by-step skill tracks designed to build real-world communication fluency,
                personal confidence, creative design capability, and independent remote income—at
                your own pace, with official SheCodesHerWays Academy certificates.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-6 rounded-xl border border-[#E8E0D5] bg-white px-5 py-4 text-sm text-[#46514B]">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6B756F]">Certificate Courses</p>
                  <p className="font-headline text-2xl font-bold text-[#1F2A24] tabular-nums">
                    {courses.length}
                  </p>
                </div>
                <div className="h-8 w-px bg-[#E8E0D5]" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6B756F]">Entrepreneur Topics</p>
                  <p className="font-headline text-2xl font-bold text-primary tabular-nums">
                    {TOTAL_ENTREPRENEUR_TOPICS}
                  </p>
                </div>
                <div className="h-8 w-px bg-[#E8E0D5]" aria-hidden="true" />
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="text-sm font-semibold text-[#1F2A24]">
                    Free · Official Certificates
                  </span>
                </div>
              </div>
              <Link
                href="/certificate/self-achievement"
                className="inline-flex items-center gap-2 rounded-lg border border-[#DCE6DF] bg-white px-4 py-2 text-xs font-semibold text-[#284737] hover:border-primary/45 hover:text-primary transition-colors"
              >
                <Award className="h-4 w-4 text-[#B8893A]" />
                <span>Create a Self-Achievement Certificate</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 rounded-2xl border border-[#E8E0D5] bg-[#FAF6EE]/50 p-6 sticky top-24">
            <h2 className="font-headline text-lg font-bold text-[#1F2A24] mb-4">
              Filter Courses
            </h2>
            {filterSidebarContent}
          </aside>

          {/* Courses Content Column */}
          <div className="lg:col-span-9 space-y-12">
            {/* Featured Courses Row (shown when no filters active) */}
            {!hasActiveFilters && featuredCourses.length > 0 && (
              <div className="space-y-5">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <h2 className="font-headline text-2xl sm:text-3xl font-bold text-[#1F2A24]">
                      Featured &amp; Top Courses
                    </h2>
                    <p className="mt-1 text-sm text-[#5E6B64]">
                      Most popular starting tracks chosen by women in our community.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {featuredCourses.map((course) => (
                    <CourseCard
                      key={`featured-${course.slug}`}
                      course={course}
                      progressState={progressState}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* All Courses Toolbar + Grid */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E0D5] pb-4">
                <div>
                  <h2 className="font-headline text-2xl sm:text-3xl font-bold text-[#1F2A24]">
                    {hasActiveFilters ? 'Matching Courses' : 'All Certificate Courses'}
                  </h2>
                  <p className="mt-1 text-sm text-[#5E6B64] tabular-nums">
                    Showing {filteredCourses.length} of {courses.length} interactive certificate courses
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {/* Mobile Filter Sheet Trigger */}
                  <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                    <SheetTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="lg:hidden rounded-lg border-[#C8D8CE]"
                      >
                        <SlidersHorizontal className="mr-2 h-4 w-4" />
                        Filters
                        {hasActiveFilters && (
                          <span className="ml-1.5 rounded bg-primary px-1.5 py-0.5 text-[11px] font-bold text-white tabular-nums">
                            {selectedCategories.length + selectedTags.length + (searchQuery ? 1 : 0)}
                          </span>
                        )}
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80 overflow-y-auto bg-white">
                      <SheetHeader className="mb-4">
                        <SheetTitle className="font-headline text-xl">Filter Courses</SheetTitle>
                      </SheetHeader>
                      {filterSidebarContent}
                    </SheetContent>
                  </Sheet>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#6B756F] hidden sm:inline">
                      Sort
                    </span>
                    <Select
                      value={sortBy}
                      onValueChange={(value) => setSortBy(value as SortOption)}
                    >
                      <SelectTrigger className="w-44 bg-white border-[#DCE3DA] text-sm">
                        <SelectValue placeholder="Sort courses" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="featured">Featured First</SelectItem>
                        <SelectItem value="top-rated">Top Rated</SelectItem>
                        <SelectItem value="newest">Newest</SelectItem>
                        <SelectItem value="most-popular">Most Popular</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {filteredCourses.length === 0 ? (
                <div className="rounded-2xl border border-[#E8E0D5] bg-[#FAF6EE]/60 p-10 text-center space-y-4">
                  <p className="font-headline text-2xl font-bold text-[#1F2A24]">
                    No courses match those filters
                  </p>
                  <p className="mx-auto max-w-md text-sm text-[#5E6B64]">
                    Try clearing one of your selected categories or tags, or search with a
                    broader keyword.
                  </p>
                  <Button
                    type="button"
                    onClick={clearFilters}
                    className="rounded-lg bg-primary text-white hover:bg-[#44795C]"
                  >
                    Show All Courses
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredCourses.map((course) => (
                    <CourseCard
                      key={course.slug}
                      course={course}
                      progressState={progressState}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Entrepreneur Path — 38 Course Topics Across 6 Stages */}
      <section
        id="entrepreneur-path-topics"
        className="border-t border-[#E8E0D5] bg-[#FAF6EE]/45 py-14 sm:py-16 scroll-mt-24"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1280px] space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-2">
              <div className="flex items-center gap-2 text-primary">
                <Rocket className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                  Entrepreneur Path Curriculum · 6 Stages · {TOTAL_ENTREPRENEUR_TOPICS} Topics
                </span>
              </div>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-[#1F2A24]">
                Entrepreneur Path — 38 Business &amp; AI Course Topics
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#4E5A53]">
                Explore every structured topic from entrepreneurial mindset and idea validation to
                startup finance, brand identity, and AI-powered business automation. Each topic opens
                its guided tutorial and pairs with a core Academy certificate course.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="rounded-lg border-[#C8D8CE] bg-white text-[#284737] hover:bg-[#EBF2EE] shrink-0 self-start lg:self-auto"
            >
              <Link href="/entrepreneur-path">
                Open Full Entrepreneur Path
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Stage Selector Tabs */}
          <div className="flex flex-wrap gap-2">
            {ENTREPRENEUR_STAGES.map((stage) => {
              const isActive = activeEntrepreneurStage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveEntrepreneurStage(stage.id)}
                  className={cn(
                    'rounded-lg border px-3.5 py-2 text-left text-xs font-semibold transition-colors',
                    isActive
                      ? 'border-primary bg-primary text-white shadow-xs'
                      : 'border-[#DCE3DA] bg-white text-[#2D3A33] hover:border-primary/45 hover:text-primary'
                  )}
                >
                  <span className="font-mono">Stage {stage.stageNumber}</span>
                  <span className="mx-1.5 opacity-60">·</span>
                  <span>{stage.title}</span>
                  <span className="ml-1.5 opacity-80 tabular-nums">({stage.modules.length})</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setActiveEntrepreneurStage('all')}
              className={cn(
                'rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors',
                activeEntrepreneurStage === 'all'
                  ? 'border-primary bg-primary text-white shadow-xs'
                  : 'border-[#DCE3DA] bg-white text-[#2D3A33] hover:border-primary/45 hover:text-primary'
              )}
            >
              View All {TOTAL_ENTREPRENEUR_TOPICS} Topics
            </button>
          </div>

          {/* Active Stage(s) Content */}
          <div className="space-y-8">
            {ENTREPRENEUR_STAGES.filter(
              (stage) => activeEntrepreneurStage === 'all' || stage.id === activeEntrepreneurStage
            ).map((stage) => (
              <div
                key={stage.id}
                className="rounded-2xl border border-[#E8E0D5] bg-white p-6 sm:p-8 shadow-sm space-y-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-[#EFE9E0] pb-5">
                  <div className="max-w-3xl space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E6B64]">
                      <span className="font-mono font-bold uppercase tracking-wider text-primary">
                        Stage {stage.stageNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{stage.modules.length} Course Topics</span>
                      <span aria-hidden="true">·</span>
                      <span>Deliverable: {stage.deliverable}</span>
                    </div>
                    <h3 className="font-headline text-2xl sm:text-3xl font-bold text-[#1F2A24]">
                      {stage.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#4E5A53]">
                      {stage.summary}
                    </p>
                  </div>

                  <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
                    <Link
                      href={`/courses/${stage.stageCourseSlug}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-[#44795C] transition-colors"
                    >
                      <Award className="h-3.5 w-3.5" />
                      <span>Earn Stage {stage.stageNumber} Certificate Course</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <p className="text-xs font-medium text-[#284737]">
                      Credential: <span className="font-semibold">{stage.certificateTitle}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {stage.recommendedCourses.map((rc) => (
                        <Link
                          key={rc.slug}
                          href={`/courses/${rc.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE6DF] bg-[#F1F8F4] px-3 py-1.5 text-xs font-semibold text-[#284737] hover:border-primary/45 hover:text-primary transition-colors"
                        >
                          <GraduationCap className="h-3.5 w-3.5 text-primary" />
                          <span>Pair: {rc.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {stage.modules.map((mod) => (
                    <div
                      key={mod.id}
                      className="rounded-xl border border-[#E8E0D5] bg-[#FCFBF8] p-5 flex flex-col justify-between gap-4 hover:border-primary/40 hover:bg-white transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#5E6B64] mb-2">
                          <span className="font-mono font-bold text-primary tabular-nums">
                            Topic {String(mod.topicNumber).padStart(2, '0')} · {mod.tutorialId}
                          </span>
                          <span className="truncate">{mod.departmentLabel}</span>
                        </div>
                        <h4 className="font-headline text-lg font-bold text-[#1F2A24] leading-snug">
                          {mod.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4E5A53]">
                          {mod.outcome}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#EFE9E0] flex flex-wrap items-center justify-between gap-2 text-xs">
                        <Link
                          href={getCourseLessonRouteForTutorial(mod.tutorialId)}
                          className="inline-flex items-center font-semibold text-primary hover:underline"
                        >
                          Open Lesson
                          <ArrowRight className="ml-1 h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href={`/courses/${mod.companionCourseSlug}`}
                          className="font-medium text-[#46514B] hover:text-primary truncate max-w-[175px]"
                          title={`Related course: ${mod.companionCourseTitle}`}
                        >
                          Course: {mod.companionCourseTitle}
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Ecosystem Navigation Cards */}
      <RelatedEcosystemSection
        eyebrow="Explore Beyond Courses"
        title="Connected Learning Pathways Across SheCodesHerWays"
        description="Pair your certificate courses with mentored cohorts, all 10 tutorial departments, women’s lived stories, and our peer community."
        keys={[
          'entrepreneur-path',
          'learning-academy',
          'sangini-udaan',
          'knowledge-hub',
          'herstory',
          'community',
        ]}
        surface="white"
      />
    </div>
  );
}
