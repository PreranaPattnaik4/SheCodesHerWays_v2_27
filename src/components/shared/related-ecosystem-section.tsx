import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  FileText,
  GraduationCap,
  HeartHandshake,
  Library,
  Rocket,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  getEcosystemCards,
  type EcosystemLinkKey,
} from '@/lib/ecosystem-links';
import { cn } from '@/lib/utils';

interface RelatedEcosystemSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  keys: EcosystemLinkKey[];
  columns?: 2 | 3 | 4;
  className?: string;
  surface?: 'white' | 'ivory';
}

function getCardIcon(key: EcosystemLinkKey) {
  switch (key) {
    case 'academy':
    case 'course-spoken-english':
    case 'course-confidence':
    case 'course-freelancing':
    case 'course-canva':
    case 'course-content-creation':
      return GraduationCap;
    case 'entrepreneur-path':
      return Rocket;
    case 'learning-academy':
      return BookOpen;
    case 'sangini-udaan':
      return Sparkles;
    case 'knowledge-hub':
      return Library;
    case 'herstory':
      return HeartHandshake;
    case 'blog':
      return FileText;
    case 'member':
      return Award;
    case 'community':
      return Users;
    case 'about':
    default:
      return Compass;
  }
}

export function RelatedEcosystemSection({
  eyebrow = 'Connected Learning Ecosystem',
  title = 'Continue Your Journey Across SheCodesHerWays',
  description = 'Explore related courses, structured programmes, real women’s stories, and community resources built to support your next step.',
  keys,
  columns = 3,
  className,
  surface = 'ivory',
}: RelatedEcosystemSectionProps) {
  const cards = getEcosystemCards(keys);

  const gridClass =
    columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : columns === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      className={cn(
        'border-t border-[#E8E0D5] py-14 sm:py-16',
        surface === 'ivory' ? 'bg-[#FAF6EE]/65' : 'bg-white',
        className
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1280px]">
        <div className="max-w-3xl mb-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2">
            {eyebrow}
          </p>
          <h2 className="font-headline text-2xl sm:text-3xl font-bold text-[#1F2A24] [text-wrap:balance]">
            {title}
          </h2>
          <p className="mt-2.5 text-base sm:text-lg leading-relaxed text-[#4E5A53]">
            {description}
          </p>
        </div>

        <div className={cn('grid gap-5', gridClass)}>
          {cards.map((item) => {
            const Icon = getCardIcon(item.key);
            return (
              <Link
                key={item.key}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#E8E0D5] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE6DF] bg-[#F1F8F4] text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5E6B64]">
                      {item.eyebrow}
                    </span>
                  </div>

                  <h3 className="font-headline text-xl font-bold leading-snug text-[#1F2A24] transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#4E5A53]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#EFE9E0] flex items-center justify-between text-xs font-semibold text-primary">
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
