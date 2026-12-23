'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Award, CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, XCircle } from 'lucide-react';
import type { QuizQuestion } from '@/lib/academy/courses-types';
import { cn } from '@/lib/utils';

interface QuizPlayerProps {
  courseSlug: string;
  questions: QuizQuestion[];
  previousBestScore?: number;
  alreadyPassed?: boolean;
  onQuizComplete: (scorePercent: number, passed: boolean) => void;
}

const PASSING_SCORE = 70;

export function QuizPlayer({
  courseSlug,
  questions,
  previousBestScore,
  alreadyPassed,
  onQuizComplete,
}: QuizPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const totalQuestions = questions.length;
  const activeQuestion = questions[currentIndex];
  const progressPercent =
    totalQuestions > 0 ? Math.round(((currentIndex + 1) / totalQuestions) * 100) : 0;

  const answeredCount = questions.filter((q) => typeof selectedAnswers[q.id] === 'number').length;

  const handleSelectOption = (optionIndex: number) => {
    if (!activeQuestion || submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: optionIndex,
    }));
  };

  const handleFinishQuiz = () => {
    if (totalQuestions === 0) return;
    const correctCount = questions.reduce(
      (sum, q) => (selectedAnswers[q.id] === q.correctIndex ? sum + 1 : sum),
      0
    );
    const scorePercent = Math.round((correctCount / totalQuestions) * 100);
    const passed = scorePercent >= PASSING_SCORE;
    setSubmitted(true);
    onQuizComplete(scorePercent, passed);
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
  };

  if (totalQuestions === 0) {
    return (
      <div className="rounded-xl border border-[#E8E0D5] bg-[#FAF6EE] p-6 text-sm text-[#46514B]">
        Quiz questions are being prepared for this module.
      </div>
    );
  }

  if (submitted) {
    const correctCount = questions.reduce(
      (sum, q) => (selectedAnswers[q.id] === q.correctIndex ? sum + 1 : sum),
      0
    );
    const scorePercent = Math.round((correctCount / totalQuestions) * 100);
    const passed = scorePercent >= PASSING_SCORE;

    return (
      <div className="space-y-8">
        <div
          className={cn(
            'rounded-2xl border p-6 sm:p-8',
            passed
              ? 'border-[#B9D7C5] bg-[#F1F8F4]'
              : 'border-[#E6C7BE] bg-[#FDF6F4]'
          )}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                {passed ? (
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                ) : (
                  <XCircle className="h-6 w-6 text-[#B44A3E]" />
                )}
                <span
                  className={cn(
                    'text-sm font-semibold uppercase tracking-wider',
                    passed ? 'text-primary' : 'text-[#B44A3E]'
                  )}
                >
                  {passed ? 'Assessment Passed' : 'Passing Score Not Reached'}
                </span>
              </div>
              <h3 className="font-headline text-2xl sm:text-3xl font-bold text-[#1F2A24]">
                You scored <span className="tabular-nums">{scorePercent}%</span> ({correctCount} of{' '}
                {totalQuestions} correct)
              </h3>
              <p className="text-base text-[#46514B]">
                {passed
                  ? 'Congratulations! You have met the 70% passing threshold and unlocked your official SheCodesHerWays Academy Certificate.'
                  : 'A score of 70% or higher is required to earn your certificate. Review the explanations below and try again whenever you feel ready.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {passed ? (
                <Button asChild size="lg" className="rounded-lg bg-primary text-white hover:bg-[#44795C]">
                  <Link href={`/certificate/${courseSlug}`}>
                    <Award className="mr-2 h-4 w-4" />
                    Get Your Certificate
                  </Link>
                </Button>
              ) : (
                <Button
                  type="button"
                  size="lg"
                  onClick={handleRetake}
                  className="rounded-lg bg-primary text-white hover:bg-[#44795C]"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Retake Quiz
                </Button>
              )}
              {passed && (
                <Button type="button" variant="outline" onClick={handleRetake} className="rounded-lg">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Retake
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-headline text-xl font-bold text-[#1F2A24]">
            Question-by-Question Review
          </h4>
          {questions.map((q, idx) => {
            const chosenIndex = selectedAnswers[q.id];
            const isCorrect = chosenIndex === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-[#E8E0D5] bg-white p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-base font-semibold text-[#1F2A24]">
                    {idx + 1}. {q.question}
                  </p>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0',
                      isCorrect ? 'text-primary' : 'text-[#B44A3E]'
                    )}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" />
                        Incorrect
                      </>
                    )}
                  </span>
                </div>

                <div className="space-y-1.5 text-sm">
                  <p className="text-sm text-[#46514B]">
                    Your answer:{' '}
                    <span
                      className={cn(
                        'font-semibold',
                        isCorrect ? 'text-primary' : 'text-[#B44A3E]'
                      )}
                    >
                      {typeof chosenIndex === 'number' ? q.options[chosenIndex] : 'Not answered'}
                    </span>
                  </p>
                  {!isCorrect && (
                    <p className="text-sm text-[#284737]">
                      Correct answer: <span className="font-semibold">{q.options[q.correctIndex]}</span>
                    </p>
                  )}
                </div>

                <div className="rounded-lg border border-[#EAE4D9] bg-[#FAF6EE] px-4 py-3 text-sm leading-relaxed text-[#46514B]">
                  <span className="font-semibold text-[#1F2A24]">Explanation: </span>
                  {q.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {alreadyPassed && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#B9D7C5] bg-[#F1F8F4] px-5 py-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
            <p className="text-sm font-medium text-[#1F2A24]">
              You previously passed this assessment
              {typeof previousBestScore === 'number' ? ` (${previousBestScore}%)` : ''}. You can
              view your certificate anytime or retake the quiz below.
            </p>
          </div>
          <Button asChild size="sm" className="rounded-lg bg-primary text-white hover:bg-[#44795C] shrink-0">
            <Link href={`/certificate/${courseSlug}`}>
              <Award className="mr-1.5 h-4 w-4" />
              View Certificate
            </Link>
          </Button>
        </div>
      )}

      <div className="rounded-2xl border border-[#E8E0D5] bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#5E6B64]">
            <span>
              Question <span className="tabular-nums">{currentIndex + 1}</span> of{' '}
              <span className="tabular-nums">{totalQuestions}</span>
            </span>
            <span className="tabular-nums">Passing Score: {PASSING_SCORE}%</span>
          </div>
          <Progress value={progressPercent} className="h-2 bg-[#EBF2EE]" />
        </div>

        <div className="space-y-4">
          <h3 className="font-headline text-xl sm:text-2xl font-bold text-[#1F2A24] leading-snug">
            {activeQuestion.question}
          </h3>

          <div className="space-y-3" role="radiogroup" aria-label={activeQuestion.question}>
            {activeQuestion.options.map((option, optionIdx) => {
              const isSelected = selectedAnswers[activeQuestion.id] === optionIdx;
              return (
                <button
                  key={optionIdx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectOption(optionIdx)}
                  className={cn(
                    'flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-colors',
                    isSelected
                      ? 'border-primary bg-[#EBF2EE]/70 text-[#1F2A24]'
                      : 'border-[#E8E0D5] bg-white hover:border-[#C8D8CE] hover:bg-[#FAF6EE]/60 text-[#3B4841]'
                  )}
                >
                  <span
                    className={cn(
                      'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-bold',
                      isSelected
                        ? 'border-primary bg-primary text-white'
                        : 'border-[#B9C7BE] bg-white text-[#5E6B64]'
                    )}
                  >
                    {String.fromCharCode(65 + optionIdx)}
                  </span>
                  <span className="text-base leading-relaxed">{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E8E0D5]">
          <Button
            type="button"
            variant="outline"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            className="rounded-lg"
          >
            <ChevronLeft className="mr-1.5 h-4 w-4" />
            Back
          </Button>

          <div className="flex items-center gap-3">
            {currentIndex < totalQuestions - 1 ? (
              <Button
                type="button"
                onClick={() => setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))}
                disabled={typeof selectedAnswers[activeQuestion.id] !== 'number'}
                className="rounded-lg bg-primary text-white hover:bg-[#44795C]"
              >
                Next Question
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleFinishQuiz}
                disabled={answeredCount < totalQuestions}
                className="rounded-lg bg-primary text-white hover:bg-[#44795C]"
              >
                Finish Quiz
                <CheckCircle2 className="ml-1.5 h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
