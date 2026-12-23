'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Download,
  ExternalLink,
  FileDown,
  Share2,
  Trophy,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Course, CourseProgressRecord } from '@/lib/academy/courses-types';
import {
  computeCourseCompletionPercent,
  ensureCertificateId,
  getCourseProgress,
  readAcademyProgress,
  saveLearnerName,
} from '@/lib/academy/progress-store';
import { cn } from '@/lib/utils';

interface CertificateClientProps {
  course: Course;
}

export function CertificateClient({ course }: CertificateClientProps) {
  const searchParams = useSearchParams();
  const certRef = useRef<HTMLDivElement | null>(null);

  const [fullName, setFullName] = useState('');
  const [certId, setCertId] = useState('');
  const [issueDate, setIssueDate] = useState<Date>(new Date());
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [progress, setProgress] = useState<CourseProgressRecord | null>(null);
  const [downloadingPng, setDownloadingPng] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [certificateMode, setCertificateMode] = useState<'course' | 'self-achievement'>('course');
  const [selfMilestoneTitle, setSelfMilestoneTitle] = useState(
    `Self-Paced Mastery in ${course.title}`
  );
  const [selfAffirmation, setSelfAffirmation] = useState(
    `In recognition of personal initiative, consistent effort, and independent growth across ${course.title}.`
  );

  const queryCertId = searchParams.get('certId');
  const queryName = searchParams.get('name');
  const queryMode = searchParams.get('mode');
  const queryMilestone = searchParams.get('milestone');

  useEffect(() => {
    const state = readAcademyProgress();
    const record = getCourseProgress(course.slug);
    setProgress(record);

    if (queryName) {
      setFullName(queryName);
    } else if (state.learnerName) {
      setFullName(state.learnerName);
    }

    if (queryMode === 'self-achievement') {
      setCertificateMode('self-achievement');
    }
    if (queryMilestone) {
      setSelfMilestoneTitle(queryMilestone);
    }

    const resolvedId = queryCertId || record?.certificateId || ensureCertificateId(course.slug);
    setCertId(resolvedId);

    if (record?.completedAt) {
      setIssueDate(new Date(record.completedAt));
    }
  }, [course.slug, queryCertId, queryName, queryMode, queryMilestone]);

  const isSelfAchievement = certificateMode === 'self-achievement';

  const verificationUrl = useMemo(() => {
    const base =
      typeof window !== 'undefined' ? window.location.origin : 'https://www.shecodesherways.com';
    const params = new URLSearchParams();
    if (certId) params.set('certId', certId);
    if (fullName.trim()) params.set('name', fullName.trim());
    if (isSelfAchievement) {
      params.set('mode', 'self-achievement');
      if (selfMilestoneTitle.trim()) {
        params.set('milestone', selfMilestoneTitle.trim());
      }
    }
    return `${base}/certificate/${course.slug}?${params.toString()}`;
  }, [course.slug, certId, fullName, isSelfAchievement, selfMilestoneTitle]);

  useEffect(() => {
    if (!certId) return;
    QRCode.toDataURL(verificationUrl, {
      width: 140,
      margin: 1,
      color: {
        dark: '#1F2A24',
        light: '#FAF6EE',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => {
        setQrDataUrl('');
      });
  }, [verificationUrl, certId]);

  const handleNameChange = (value: string) => {
    setFullName(value);
    saveLearnerName(value);
  };

  const displayRecipient = fullName.trim() || 'Your Full Name';
  const completionPercent = computeCourseCompletionPercent(course, progress);
  const formattedIssueDate = issueDate.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const fileSuffix = isSelfAchievement ? 'self-achievement-certificate' : 'certificate';

  const handleDownloadPng = async () => {
    if (!certRef.current) return;
    setDownloadingPng(true);
    try {
      const dataUrl = await toPng(certRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#FAF6EE',
      });
      const link = document.createElement('a');
      link.download = `${course.slug}-${fileSuffix}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setDownloadingPng(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!certRef.current) return;
    setDownloadingPdf(true);
    try {
      const dataUrl = await toPng(certRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#FAF6EE',
      });
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'pt',
        format: 'a4',
      });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 24;
      const availW = pageWidth - margin * 2;
      const availH = pageHeight - margin * 2;
      const certAspect = 1.414;

      let imgW = availW;
      let imgH = imgW / certAspect;
      if (imgH > availH) {
        imgH = availH;
        imgW = imgH * certAspect;
      }
      const x = (pageWidth - imgW) / 2;
      const y = (pageHeight - imgH) / 2;

      pdf.addImage(dataUrl, 'PNG', x, y, imgW, imgH);
      pdf.save(`${course.slug}-${fileSuffix}.pdf`);
    } finally {
      setDownloadingPdf(false);
    }
  };

  const activeCertificateTitle = isSelfAchievement
    ? selfMilestoneTitle.trim() || `Self-Paced Mastery in ${course.title}`
    : course.certificateTitle;

  const linkedInShareUrl = useMemo(() => {
    const params = new URLSearchParams({
      startTask: 'CERTIFICATION_NAME',
      name: activeCertificateTitle,
      organizationName: 'SheCodesHerWays Academy',
      issueYear: String(issueDate.getFullYear()),
      issueMonth: String(issueDate.getMonth() + 1),
      certUrl: verificationUrl,
      certId: certId || 'CERT-SCHW',
    });
    return `https://www.linkedin.com/profile/add?${params.toString()}`;
  }, [activeCertificateTitle, issueDate, verificationUrl, certId]);

  const firstLessonSlug = course.modules[0]?.lessons[0]?.slug;

  return (
    <div className="bg-[#FAF6EE]/50 py-10 md:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <Link
              href={`/courses/${course.slug}`}
              className="inline-flex items-center text-xs font-semibold text-primary hover:underline"
            >
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
              Back to {course.title}
            </Link>
            <h1 className="font-headline text-3xl sm:text-4xl font-bold text-[#1F2A24]">
              Your Official Certificate
            </h1>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[#DCE6DF] bg-white px-4 py-2.5 text-xs text-[#35433C]">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
            <span>
              Course progress:{' '}
              <strong className="tabular-nums text-[#1F2A24]">{completionPercent}%</strong>
              {progress?.quizPassed ? ' · Final Quiz Passed' : ''}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* Controls Panel */}
          <aside className="xl:col-span-4 rounded-2xl border border-[#E8E0D5] bg-white p-6 shadow-sm space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary">
                <Award className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Personalize &amp; Export
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#5E6B64]">
                Switch between your official course credential and a personalized Self-Achievement
                Certificate. Changes update live on the certificate preview.
              </p>
            </div>

            {/* Certificate Edition Switcher */}
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-[#5E6B64]">
                Certificate Type
              </Label>
              <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#E8E0D5] bg-[#FAF6EE] p-1">
                <button
                  type="button"
                  onClick={() => setCertificateMode('course')}
                  className={cn(
                    'rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap',
                    !isSelfAchievement
                      ? 'bg-white text-[#1F2A24] shadow-sm'
                      : 'text-[#5E6B64] hover:text-[#1F2A24]'
                  )}
                >
                  Course Credential
                </button>
                <button
                  type="button"
                  onClick={() => setCertificateMode('self-achievement')}
                  className={cn(
                    'rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap',
                    isSelfAchievement
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-[#5E6B64] hover:text-[#1F2A24]'
                  )}
                >
                  Self-Achievement
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="certificate-full-name" className="text-sm font-semibold text-[#1F2A24]">
                Recipient Full Name
              </Label>
              <Input
                id="certificate-full-name"
                value={fullName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g., Ananya Sharma"
                className="bg-white border-[#C8D8CE] text-base"
              />
            </div>

            {isSelfAchievement && (
              <div className="space-y-4 rounded-xl border border-[#DCE6DF] bg-[#F7FAF8] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#284737]">
                  <Trophy className="h-4 w-4 text-[#B8893A]" />
                  <span>Customize Self-Achievement</span>
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="self-milestone-title"
                    className="text-xs font-semibold text-[#1F2A24]"
                  >
                    Achievement Title
                  </Label>
                  <Input
                    id="self-milestone-title"
                    value={selfMilestoneTitle}
                    onChange={(e) => setSelfMilestoneTitle(e.target.value)}
                    placeholder="e.g., Self-Paced Mastery Milestone"
                    className="bg-white border-[#C8D8CE] text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="self-affirmation-note"
                    className="text-xs font-semibold text-[#1F2A24]"
                  >
                    Personal Recognition Note
                  </Label>
                  <Textarea
                    id="self-affirmation-note"
                    value={selfAffirmation}
                    onChange={(e) => setSelfAffirmation(e.target.value)}
                    rows={3}
                    className="bg-white border-[#C8D8CE] text-xs leading-relaxed resize-none"
                  />
                </div>
              </div>
            )}

            <div className="space-y-3 border-t border-[#EFE9E0] pt-5">
              <Button
                type="button"
                size="lg"
                onClick={handleDownloadPng}
                disabled={downloadingPng}
                className="w-full rounded-lg bg-primary text-white hover:bg-[#44795C] font-semibold"
              >
                <Download className="mr-2 h-4 w-4" />
                {downloadingPng ? 'Generating PNG...' : 'Download as PNG'}
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleDownloadPdf}
                disabled={downloadingPdf}
                className="w-full rounded-lg border-[#C8D8CE] text-[#284737] hover:bg-[#EBF2EE] font-semibold"
              >
                <FileDown className="mr-2 h-4 w-4" />
                {downloadingPdf ? 'Generating PDF...' : 'Download as PDF'}
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full rounded-lg border-[#0A66C2]/35 text-[#0A66C2] hover:bg-[#0A66C2]/5 font-semibold"
              >
                <a href={linkedInShareUrl} target="_blank" rel="noopener noreferrer">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share on LinkedIn
                  <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                </a>
              </Button>
            </div>

            <div className="rounded-xl border border-[#EAE4D9] bg-[#FAF6EE] p-4 space-y-1.5 text-xs text-[#46514B]">
              <p className="font-semibold text-[#1F2A24]">Credential Details</p>
              <p>
                {isSelfAchievement ? 'Achievement Title:' : 'Earned Credential:'}{' '}
                <span className="font-semibold text-[#284737]">{activeCertificateTitle}</span>
              </p>
              <p className="text-[#5E6B64]">
                {isSelfAchievement
                  ? 'Personal Growth & Self-Directed Learning Recognition'
                  : course.certificateSubtitle}
              </p>
              <p>
                Certificate ID:{' '}
                <span className="font-mono font-semibold text-[#284737]">{certId || '—'}</span>
              </p>
              <p>Issuing Organization: SheCodesHerWays Academy</p>
              <p>Issued On: {formattedIssueDate}</p>
            </div>

            <div className="border-t border-[#EFE9E0] pt-4 space-y-2">
              <Link
                href="/certificate/self-achievement"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#284737] hover:text-primary hover:underline"
              >
                <Trophy className="h-3.5 w-3.5 text-[#B8893A]" />
                Create a custom Self-Achievement Certificate →
              </Link>
              {firstLessonSlug && completionPercent < 100 && (
                <div>
                  <Link
                    href={`/learn/${course.slug}/${firstLessonSlug}`}
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Continue remaining lessons in this course →
                  </Link>
                </div>
              )}
            </div>
          </aside>

          {/* Landscape Certificate Preview */}
          <div className="xl:col-span-8">
            <div className="overflow-x-auto pb-2">
              <div
                ref={certRef}
                className="relative mx-auto w-[840px] aspect-[1.414/1] bg-[#FAF6EE] p-6 text-[#1F2A24] shadow-lg"
              >
                {/* Outer Accent Border */}
                <div className="flex h-full w-full flex-col justify-between border-[3px] border-[#3F6F56] bg-white p-2.5">
                  {/* Inner Accent Border */}
                  <div className="relative flex h-full w-full flex-col justify-between border border-[#C8A45D] bg-[#FFFDF9] px-10 py-8">
                    {/* Top Header Row */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <svg
                          width="36"
                          height="36"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          <path
                            d="M12 1.5C12 1.5 6.5 6 3 9C1 11 3 17 6 19C9 21 12 22.5 12 22.5"
                            stroke="#528F70"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12 22.5C12 22.5 17.5 21 21 18C23 16 21 10 18 8C15 6 12 1.5 12 1.5"
                            stroke="#528F70"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M3 9C3 9 7 10.5 12 12C17 13.5 21 15 21 18"
                            stroke="#528F70"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <div className="shrink-0">
                          <p className="font-headline text-lg font-bold tracking-tight text-[#1F2A24] whitespace-nowrap">
                            SheCodesHerWays Academy
                          </p>
                          <p className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#528F70] whitespace-nowrap">
                            Build Your Path · Lead Your Way
                          </p>
                        </div>
                      </div>

                      {/* Official Emblem Seal */}
                      <div className="flex flex-col items-center shrink-0">
                        <div className="rounded-full border border-[#3F6F56] bg-[#FAF6EE] p-1 shadow-sm">
                          <div className="relative h-[78px] w-[78px] overflow-hidden rounded-full border-2 border-[#C8A45D] bg-[#F6F2EA]">
                            <img
                              src="/assets/academy/certificate-art.png"
                              alt="SheCodesHerWays Academy official emblem seal"
                              referrerPolicy="no-referrer"
                              className="h-[164%] w-[164%] max-w-none -ml-[32%] -mt-[19%]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Center Certificate Content */}
                    <div className="my-auto text-center space-y-3.5">
                      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5E6B64]">
                        {isSelfAchievement
                          ? 'Certificate of Self-Achievement'
                          : course.credentialTier}
                      </p>

                      <p className="text-sm text-[#46514B]">
                        {isSelfAchievement
                          ? 'This self-achievement certificate proudly recognizes'
                          : 'This is proudly presented to'}
                      </p>

                      <div className="mx-auto max-w-xl border-b border-[#D5C9B4] px-3 pb-2">
                        <p className="font-headline text-4xl font-bold italic tracking-tight text-[#1F2A24] truncate px-1">
                          {displayRecipient}
                        </p>
                      </div>

                      <p className="text-sm text-[#46514B] max-w-xl mx-auto leading-relaxed">
                        {isSelfAchievement
                          ? selfAffirmation.trim() ||
                            `for demonstrating personal initiative, consistency, and independent growth in`
                          : 'for successfully completing all curriculum requirements and final assessment to earn the'}
                      </p>

                      <div className="space-y-1">
                        <p className="font-headline text-2xl font-bold text-[#284737] [text-wrap:balance]">
                          {activeCertificateTitle}
                        </p>
                        <p className="text-xs font-medium text-[#528F70]">
                          {isSelfAchievement
                            ? 'Personal Milestone & Self-Directed Learning Recognition'
                            : course.certificateSubtitle}
                        </p>
                      </div>

                      <p className="text-xs font-medium text-[#5E6B64]">
                        {isSelfAchievement ? 'Track:' : 'Course:'}{' '}
                        <strong className="text-[#1F2A24]">{course.title}</strong> ·{' '}
                        {course.estimatedHours} Hours ·{' '}
                        {isSelfAchievement ? 'Self-Verified Milestone' : `${course.difficulty} Level`}
                      </p>
                    </div>

                    {/* Bottom Signature, Metadata & Verification QR */}
                    <div className="flex items-end justify-between gap-6 border-t border-[#EAE4D9] pt-5">
                      <div className="space-y-1 shrink-0">
                        <p className="font-headline text-xl italic text-[#1F2A24] whitespace-nowrap pr-2">
                          SheCodesHerWays Teams
                        </p>
                        <div className="h-px w-full min-w-[220px] bg-[#B8C6BE]" />
                        <p className="text-xs font-semibold text-[#284737] whitespace-nowrap">
                          SheCodesHerWays Teams
                        </p>
                        <p className="text-[11px] text-[#5E6B64] whitespace-nowrap">
                          Course Director · SheCodesHerWays Academy
                        </p>
                      </div>

                      <div className="text-center space-y-1">
                        <p className="text-[11px] uppercase tracking-wider text-[#6B756F]">
                          {isSelfAchievement ? 'Milestone Date' : 'Completion Date'}
                        </p>
                        <p className="text-sm font-semibold text-[#1F2A24]">{formattedIssueDate}</p>
                        <p className="text-[11px] font-mono text-[#5E6B64]">
                          ID: {certId || 'CERT-SCHW'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5">
                        {qrDataUrl ? (
                          <img
                            src={qrDataUrl}
                            alt="Certificate verification QR code"
                            width={68}
                            height={68}
                            className="h-[68px] w-[68px] rounded border border-[#E8E0D5] bg-[#FAF6EE] p-1"
                          />
                        ) : (
                          <div className="flex h-[68px] w-[68px] items-center justify-center rounded border border-[#E8E0D5] bg-[#FAF6EE] text-[10px] text-[#6B756F]">
                            QR Code
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
