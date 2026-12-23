'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Award, CheckCircle2, GraduationCap, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import entrepreneurHeroImg from '@/assets/images/entrepreneur_path_hero_1797586586548.jpg';
import { ENTREPRENEUR_STAGES } from '@/lib/academy/entrepreneur-topics';
import { getCourseLessonRouteForTutorial } from '@/lib/academy/courses-data-departments';
import { RelatedEcosystemSection } from '@/components/shared/related-ecosystem-section';

const STORAGE_KEY = 'schw_academy_completed_tutorials';



export default function EntrepreneurPathClient() {
  const [activeStageFilter, setActiveStageFilter] = useState<string>('all');
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCompletedIds(parsed);
      }
    } catch {
      // ignore localStorage read errors
    }
  }, []);

  const totalModules = useMemo(
    () => ENTREPRENEUR_STAGES.reduce((acc, s) => acc + s.modules.length, 0),
    []
  );

  const visibleStages = useMemo(() => {
    if (activeStageFilter === 'all') return ENTREPRENEUR_STAGES;
    return ENTREPRENEUR_STAGES.filter((s) => s.id === activeStageFilter);
  }, [activeStageFilter]);

  return (
    <div className="bg-[#FCFAF8] text-foreground">
      {/* 1. HERO SECTION */}
      <section className="border-b border-border/60 bg-gradient-to-b from-secondary/50 via-[#FCFAF8] to-[#FCFAF8]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                Entrepreneur Path – From Idea to Impact
              </p>
              <h1 className="font-headline text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-foreground leading-[1.1] max-w-2xl">
                Your Entrepreneurial Journey Starts Here.
              </h1>
              <p className="mt-4 text-lg sm:text-xl font-semibold text-primary">
                Turn Your Ideas Into Opportunities. Build, Launch and Grow Your Business.
              </p>
              <p className="mt-3 text-xl text-foreground/80 leading-relaxed max-w-xl">
                Discover your potential, develop your business idea and gain the skills to become a
                confident entrepreneur.
              </p>
              <p className="mt-3 text-lg text-muted-foreground leading-relaxed max-w-xl">
                A practical learning journey designed to help women transform their ideas into
                sustainable businesses—covering entrepreneurship fundamentals, business planning,
                financial management, branding, marketing, and AI-powered modern businesses.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground tabular-nums">
                <span>6 Progressive Stages</span>
                <span aria-hidden="true">·</span>
                <span>{totalModules} Practical Modules</span>
                <span aria-hidden="true">·</span>
                <span>Connected to AI Business Builder</span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  size="lg"
                  className="rounded-full px-7 whitespace-nowrap"
                  onClick={() => {
                    setActiveStageFilter('stage-01');
                    document
                      .getElementById('learning-modules')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full px-6 bg-white whitespace-nowrap"
                  onClick={() => {
                    setActiveStageFilter('all');
                    document
                      .getElementById('learning-modules')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  Explore Learning Modules
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[280px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-border shadow-sm bg-secondary/30">
                <Image
                  src={entrepreneurHeroImg}
                  alt="Women entrepreneurs collaborating around laptops, moodboards, and business strategy plans"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/85 mb-1">
                    6-Stage Founder Progression
                  </p>
                  <p className="font-headline text-xl sm:text-2xl font-bold">
                    Mindset · Validation · Strategy · Finance · Branding · AI Business Building
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ENTREPRENEURIAL LEARNING PATH */}
      <section id="learning-modules" className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              Structured 6-Stage Curriculum
            </p>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
              Entrepreneurial Learning Path
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground mt-2 leading-relaxed">
              Follow each stage sequentially from discovering your strengths to launching an AI-enabled venture.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-border rounded-xl self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setActiveStageFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activeStageFilter === 'all'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              All 6 Stages
            </button>
            {ENTREPRENEUR_STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageFilter(stage.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap tabular-nums ${
                  activeStageFilter === stage.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Stage {stage.stageNumber}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Progressive Stage Blocks */}
        <div className="space-y-8">
          {visibleStages.map((stage) => {
            const completedCount = stage.modules.filter((m) =>
              completedIds.includes(m.tutorialId)
            ).length;

            return (
              <div
                key={stage.id}
                id={stage.id}
                className="rounded-3xl border border-white/85 ring-1 ring-primary/15 bg-white/75 backdrop-blur-xl p-6 sm:p-8 shadow-[0_10px_34px_-6px_rgba(92,158,126,0.16),0_4px_18px_-4px_rgba(232,138,165,0.14)] scroll-mt-24"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-border/70">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-2">
                      <span className="font-mono font-bold text-primary uppercase tracking-wider">
                        Stage {stage.stageNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{stage.modules.length} Learning Modules</span>
                      {completedCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-primary tabular-nums">
                            {completedCount} completed
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-headline text-2xl sm:text-3xl font-bold text-foreground">
                      {stage.title}
                    </h3>
                    <p className="text-lg sm:text-xl text-muted-foreground mt-2 leading-relaxed">
                      {stage.summary}
                    </p>
                  </div>

                  <div className="shrink-0 md:text-right flex flex-col md:items-end gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Stage Deliverable
                    </p>
                    <p className="text-base font-semibold text-primary max-w-xs">
                      {stage.deliverable}
                    </p>
                    <Button asChild size="sm" className="rounded-full px-5 mt-1 whitespace-nowrap">
                      <Link href={`/courses/${stage.stageCourseSlug}`}>
                        <Award className="mr-1.5 h-4 w-4" />
                        Earn Stage {stage.stageNumber} Certificate
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#1F2A24]">
                    <Award className="h-3.5 w-3.5 text-primary" />
                    <span>{stage.certificateTitle}</span>
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground ml-1 mr-1">
                    Companion Skill Courses:
                  </span>
                  {stage.recommendedCourses.map((rc) => (
                    <Link
                      key={rc.slug}
                      href={`/courses/${rc.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-primary/25 bg-[#F1F8F4] px-3 py-1.5 text-xs font-semibold text-[#284737] hover:border-primary hover:text-primary transition-colors"
                    >
                      <GraduationCap className="h-3.5 w-3.5 text-primary" />
                      <span>{rc.title}</span>
                    </Link>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {stage.modules.map((mod, idx) => {
                    const isDone = completedIds.includes(mod.tutorialId);
                    return (
                      <div
                        key={mod.id}
                        className="group rounded-2xl border border-border/80 bg-white p-5 hover:border-primary/50 hover:shadow-md transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-2">
                            <span className="font-mono font-bold text-primary tabular-nums">
                              {stage.stageNumber}.{idx + 1} · {mod.tutorialId}
                            </span>
                            <span className="truncate">{mod.departmentLabel}</span>
                          </div>
                          <Link
                            href={getCourseLessonRouteForTutorial(mod.tutorialId)}
                            className="block"
                          >
                            <h4 className="font-headline text-lg font-bold text-foreground group-hover:text-primary transition-colors flex items-start justify-between gap-2">
                              <span>{mod.title}</span>
                              {isDone && (
                                <CheckCircle2
                                  className="h-4 w-4 text-primary shrink-0 mt-1"
                                  aria-label="Completed"
                                />
                              )}
                            </h4>
                          </Link>
                          <p className="text-base text-muted-foreground mt-2 leading-relaxed">
                            {mod.outcome}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <Link
                            href={getCourseLessonRouteForTutorial(mod.tutorialId)}
                            className="inline-flex items-center font-semibold text-primary hover:underline"
                          >
                            <span>Open Course Lesson</span>
                            <ArrowRight className="ml-1 h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                          <Link
                            href={`/courses/${mod.companionCourseSlug}`}
                            className="font-medium text-muted-foreground hover:text-primary truncate max-w-[180px]"
                            title={`Companion course: ${mod.companionCourseTitle}`}
                          >
                            {mod.companionCourseTitle}
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Bridge to AI Business Builder & Full Academy */}
        <div className="mt-14 rounded-3xl border border-primary/25 bg-gradient-to-br from-[#F7E8EA]/55 via-white to-[#5C9E7E]/15 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2 flex items-center gap-2">
              <Layers className="h-4 w-4" />
              Connected Academy Infrastructure
            </p>
            <h3 className="font-headline text-2xl sm:text-3xl font-bold text-foreground">
              Continue Into Certificate Courses &amp; All 10 Departments
            </h3>
            <p className="text-lg sm:text-xl text-muted-foreground mt-2 leading-relaxed">
              Pair these 38 founder topics with verified SheCodesHerWays Academy certificate courses or dive deeper into our 10-department tutorial catalogue.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button asChild size="lg" className="rounded-full px-6 whitespace-nowrap">
              <Link href="/courses">
                Browse Certificate Courses
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full bg-white whitespace-nowrap">
              <Link href="/learning-academy#ai-business-builder">View AI Business Builder</Link>
            </Button>
          </div>
        </div>
      </section>

      <RelatedEcosystemSection
        eyebrow="Connected Opportunities"
        title="Explore More Across SheCodesHerWays"
        description="Combine your business roadmap with our Academy certificates, mentored cohort programmes, community stories, and Knowledge Hub."
        keys={[
          'academy',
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
