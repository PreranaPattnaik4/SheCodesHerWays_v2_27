'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowDown, PenLine } from 'lucide-react';

interface HerStoryHeroProps {
  onWriteStoryClick: () => void;
  onExploreCircleClick: () => void;
}

export function HerStoryHero({
  onWriteStoryClick,
  onExploreCircleClick,
}: HerStoryHeroProps) {
  return (
    <section className="relative overflow-hidden bg-white border-b border-[#E8E0D5]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              SheCodesHerWays · Community Voices
            </p>

            <div className="space-y-3">
              <h1 className="font-headline text-5xl sm:text-6xl font-semibold tracking-tight text-[#1F2A24] leading-[1.06] [text-wrap:balance]">
                HerStory
              </h1>
              <p className="font-headline text-2xl sm:text-3xl italic text-[#3F6F56] leading-snug [text-wrap:balance]">
                Every Woman Has a Story.
              </p>
            </div>

            <div className="h-px w-16 bg-primary/40" aria-hidden="true" />

            <p className="text-base sm:text-lg leading-relaxed text-[#46514B] max-w-[54ch]">
              Behind every woman is a journey filled with dreams, challenges, courage,
              learning and transformation. HerStory is a space by SheCodesHerWays where
              women can share their experiences, celebrate their achievements and inspire
              one another.
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-[#5E6B64] max-w-[54ch]">
              Your voice matters. Your experiences matter. Your story might be exactly
              what another woman needs to hear today.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <Button
                type="button"
                size="lg"
                onClick={onWriteStoryClick}
                className="rounded-lg bg-primary hover:bg-[#44795C] text-white font-semibold px-7 h-12 shadow-sm transition-colors"
              >
                <PenLine className="mr-2 h-4 w-4" />
                Write My Story
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={onExploreCircleClick}
                className="rounded-lg border-[#C8D8CE] bg-[#FAF6EE]/60 hover:bg-[#EBF2EE] text-[#284737] font-semibold px-7 h-12 transition-colors"
              >
                Explore The Story Circle
                <ArrowDown className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative mx-auto max-w-[520px]">
              <div className="overflow-hidden rounded-2xl border border-[#E8E0D5] bg-[#FAF6EE] shadow-sm">
                <Image
                  src="/assets/herstory-hero.webp"
                  alt="Illustrated collage of nine diverse women—The Musician, The Scientist, The Baker, The Writer, The Mentor, The Architect, The Botanist, The Changemaker, and The Stargazer"
                  width={960}
                  height={1051}
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="w-full h-auto block"
                />
              </div>
              <figcaption className="mt-3 text-center text-xs font-headline italic text-[#6B756F]">
                Your Story Matters. Your Journey Inspires. Together, We Rise.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
