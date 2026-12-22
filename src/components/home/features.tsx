'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  Calendar,
  FileText,
  FolderOpen,
  HeartHandshake,
  Laptop,
  Rocket,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';

const offerings = [
  {
    icon: Rocket,
    title: 'Our Program',
    point: 'Structured empowerment tracks',
    href: '/sangini-udaan',
  },
  {
    icon: BookOpen,
    title: 'Knowledge Hub',
    point: 'Academy, guides & roadmaps',
    href: '/knowledge-hub',
  },
  {
    icon: HeartHandshake,
    title: 'Mentorship',
    point: 'Guidance from real mentors',
    href: '/partner',
  },
  {
    icon: Users,
    title: 'Community',
    point: 'Supportive peer network',
    href: '/community',
  },
  {
    icon: Sparkles,
    title: 'AI Coaching',
    point: 'Personalized AI tools',
    href: '/ai-coaching',
    tag: 'Beta',
  },
  {
    icon: Bot,
    title: 'EmpowerFly Assistant',
    point: '24/7 AI guide',
    href: '/chatbot',
    tag: 'Beta',
  },
  {
    icon: Laptop,
    title: 'Workshops',
    point: 'Interactive live sessions',
    href: '/sangini-udaan',
  },
  {
    icon: FolderOpen,
    title: 'Resources',
    point: 'Templates & project kits',
    href: '/resources',
  },
  {
    icon: FileText,
    title: 'Our Blogs',
    point: 'Stories, tips & insights',
    href: '/blog',
  },
  {
    icon: Briefcase,
    title: 'Internships',
    point: 'Hands-on experience',
    href: '/internship',
    tag: 'Soon',
  },
  {
    icon: Trophy,
    title: 'Hackathons',
    point: 'Innovation challenges',
    href: '/sangini-udaan',
    tag: 'Soon',
  },
  {
    icon: Calendar,
    title: 'LIVE Events',
    point: 'Talks & community meetups',
    href: '/sangini-udaan',
    tag: 'Soon',
  },
];

export default function Features() {
  return (
    <section className="max-w-6xl mx-auto">
      <div className="text-center mb-6">
        <h2 className="font-headline text-2xl sm:text-3xl font-bold text-foreground">
          The Features You Need, The Community You Want
        </h2>
        <p className="mt-1.5 text-sm sm:text-base text-muted-foreground">
          All the tools and resources to help you learn, lead, and grow.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {offerings.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="group flex items-center gap-3 rounded-lg border border-border/70 bg-white px-3.5 py-2.5 transition-all hover:border-primary/40 hover:bg-primary/5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </span>
                  {item.tag && (
                    <span className="shrink-0 rounded border border-border/80 bg-muted px-1.5 py-0.5 text-[10px] font-medium leading-none text-muted-foreground">
                      {item.tag}
                    </span>
                  )}
                </div>
                <p className="truncate text-xs text-muted-foreground leading-snug">
                  {item.point}
                </p>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
