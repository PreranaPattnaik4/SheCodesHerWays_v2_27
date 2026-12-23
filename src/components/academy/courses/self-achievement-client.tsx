'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  BookmarkCheck,
  CheckCircle2,
  Download,
  FileDown,
  Plus,
  Trash2,
  Trophy,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { SelfAchievementRecord } from '@/lib/academy/courses-types';
import {
  deleteSelfAchievement,
  generateSelfAchievementId,
  readAcademyProgress,
  readSelfAchievements,
  saveLearnerName,
  saveSelfAchievement,
} from '@/lib/academy/progress-store';
import { cn } from '@/lib/utils';

interface AchievementPreset {
  id: string;
  label: string;
  title: string;
  category: string;
  effortLabel: string;
  note: string;
}

const SELF_ACHIEVEMENT_PRESETS: AchievementPreset[] = [
  {
    id: 'consistency-streak',
    label: '30-Day Learning Streak',
    title: '30-Day Self-Directed Learning & Consistency Milestone',
    category: 'Personal Growth & Discipline',
    effortLabel: '30 Consecutive Days · Self-Paced',
    note: 'Awarded in recognition of unwavering daily discipline, focus, and self-paced commitment to continuous skill building.',
  },
  {
    id: 'first-freelance-client',
    label: 'First Client Shipped',
    title: 'First Independent Client Project & Income Milestone',
    category: 'Freelancing & Remote Work',
    effortLabel: 'Client Delivery · Verified Practice',
    note: 'Honoring the courage and professionalism to pitch, build, and deliver a real-world client project with confidence.',
  },
  {
    id: 'venture-blueprint',
    label: 'Startup Blueprint Built',
    title: 'Founder Readiness & Business Blueprint Completion',
    category: 'Entrepreneur Path',
    effortLabel: 'Idea to Plan · Self-Directed',
    note: 'Recognizing the initiative to validate an original business idea, map customer needs, and design an actionable launch plan.',
  },
  {
    id: 'confidence-breakthrough',
    label: 'Confidence & Speaking',
    title: 'Spoken English & Public Speaking Breakthrough',
    category: 'Communication & Leadership',
    effortLabel: 'Voice & Presence Milestone',
    note: 'Celebrating measurable growth in spoken clarity, executive presence, and confident self-expression.',
  },
  {
    id: 'ai-builder',
    label: 'AI Prototype Built',
    title: 'Applied AI Workflow & Digital Product Builder',
    category: 'AI & Practical Tech',
    effortLabel: 'Hands-On Build · Independent Project',
    note: 'Awarded for turning curiosity into capability by designing and shipping a practical AI-powered workflow or digital tool.',
  },
  {
    id: 'financial-plan',
    label: 'Financial Independence Plan',
    title: 'Personal Finance & Business Budgeting Milestone',
    category: 'Financial Literacy',
    effortLabel: 'Wealth & Cash Flow Mastery',
    note: 'Recognizing disciplined financial planning, revenue modeling, and decisive steps toward long-term independence.',
  },
];

export function SelfAchievementClient() {
  const searchParams = useSearchParams();
  const certRef = useRef<HTMLDivElement | null>(null);

  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [certId, setCertId] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [achievementTitle, setAchievementTitle] = useState(SELF_ACHIEVEMENT_PRESETS[0].title);
  const [milestoneCategory, setMilestoneCategory] = useState(SELF_ACHIEVEMENT_PRESETS[0].category);
  const [effortLabel, setEffortLabel] = useState(SELF_ACHIEVEMENT_PRESETS[0].effortLabel);
  const [affirmationNote, setAffirmationNote] = useState(SELF_ACHIEVEMENT_PRESETS[0].note);
  const [completionDate, setCompletionDate] = useState(() => new Date().toISOString().slice(0, 10));

  const [savedList, setSavedList] = useState<SelfAchievementRecord[]>([]);
  const [justSaved, setJustSaved] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [downloadingPng, setDownloadingPng] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const queryCertId = searchParams.get('certId');
  const queryName = searchParams.get('name');
  const queryTitle = searchParams.get('title');

  useEffect(() => {
    const progress = readAcademyProgress();
    const existing = readSelfAchievements();
    setSavedList(existing);

    if (queryName) {
      setRecipientName(queryName);
    } else if (progress.learnerName) {
      setRecipientName(progress.learnerName);
    }

    if (queryTitle) {
      setAchievementTitle(queryTitle);
    }

    setCertId(queryCertId || generateSelfAchievementId());
  }, [queryCertId, queryName, queryTitle]);

  const verificationUrl = useMemo(() => {
    const base =
      typeof window !== 'undefined' ? window.location.origin : 'https://www.shecodesherways.com';
    const params = new URLSearchParams();
    if (certId) params.set('certId', certId);
    if (recipientName.trim()) params.set('name', recipientName.trim());
    if (achievementTitle.trim()) params.set('title', achievementTitle.trim());
    return `${base}/certificate/self-achievement?${params.toString()}`;
  }, [certId, recipientName, achievementTitle]);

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
      .catch(() => setQrDataUrl(''));
  }, [verificationUrl, certId]);

  const handleNameChange = (value: string) => {
    setRecipientName(value);
    saveLearnerName(value);
  };

  const applyPreset = (preset: AchievementPreset) => {
    setAchievementTitle(preset.title);
    setMilestoneCategory(preset.category);
    setEffortLabel(preset.effortLabel);
    setAffirmationNote(preset.note);
    setJustSaved(false);
  };

  const handleSaveAchievement = () => {
    const nextList = saveSelfAchievement({
      id: editingId,
      certId: certId || generateSelfAchievementId(),
      recipientName: recipientName.trim() || 'Your Full Name',
      achievementTitle,
      milestoneCategory,
      affirmationNote,
      effortLabel,
      completionDate,
    });
    setSavedList(nextList);
    if (nextList[0]) {
      setEditingId(nextList[0].id);
      setCertId(nextList[0].certId);
    }
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2600);
  };

  const handleCreateNew = () => {
    setEditingId(undefined);
    setCertId(generateSelfAchievementId());
    setJustSaved(false);
  };

  const handleLoadSaved = (item: SelfAchievementRecord) => {
    setEditingId(item.id);
    setCertId(item.certId);
    setRecipientName(item.recipientName);
    setAchievementTitle(item.achievementTitle);
    setMilestoneCategory(item.milestoneCategory);
    setAffirmationNote(item.affirmationNote);
    setEffortLabel(item.effortLabel);
    setCompletionDate(item.completionDate);
    setJustSaved(false);
  };

  const handleDeleteSaved = (id: string) => {
    const next = deleteSelfAchievement(id);
    setSavedList(next);
    if (editingId === id) {
      setEditingId(undefined);
      setCertId(generateSelfAchievementId());
    }
  };

  const formattedDate = useMemo(() => {
    const parsed = completionDate ? new Date(`${completionDate}T12:00:00`) : new Date();
    if (Number.isNaN(parsed.getTime())) {
      return new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });
    }
    return parsed.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }, [completionDate]);

  const safeSlug = useMemo(() => {
    const clean = achievementTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 48);
    return clean || 'self-achievement';
  }, [achievementTitle]);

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
      link.download = `${safeSlug}-self-achievement-certificate.png`;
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
      pdf.save(`${safeSlug}-self-achievement-certificate.pdf`);
    } finally {
      setDownloadingPdf(false);
    }
  };

  const displayRecipient = recipientName.trim() || 'Your Full Name';
  const displayTitle = achievementTitle.trim() || 'Personal Learning Milestone';

  return (
    <div className="bg-[#FAF6EE]/50 py-10 md:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <Link
              href="/courses"
              className="inline-flex items-center text-xs font-semibold text-primary hover:underline"
            >
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
              Back to Academy Courses
            </Link>
            <h1 className="font-headline text-3xl sm:text-4xl font-bold text-[#1F2A24]">
              Self-Achievement Certificate Studio
            </h1>
            <p className="text-sm text-[#5E6B64]">
              Celebrate personal milestones, learning streaks, first projects, and self-directed wins.
            </p>
          </div>

          <Link
            href="/dashboard/certificates"
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE6DF] bg-white px-4 py-2.5 text-xs font-semibold text-[#284737] hover:border-primary/45 hover:text-primary transition-colors"
          >
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
            <span>View My Certificates ({savedList.length} saved)</span>
          </Link>
        </div>

        {/* Preset Quick-Fill Row */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5E6B64]">
            Quick-Fill Milestone Templates
          </p>
          <div className="flex flex-wrap gap-2">
            {SELF_ACHIEVEMENT_PRESETS.map((preset) => {
              const active = achievementTitle === preset.title;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className={cn(
                    'rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap',
                    active
                      ? 'border-primary bg-primary text-white shadow-xs'
                      : 'border-[#DCE3DA] bg-white text-[#2D3A33] hover:border-primary/45 hover:text-primary'
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Builder Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* Controls Panel */}
          <aside className="xl:col-span-4 rounded-2xl border border-[#E8E0D5] bg-white p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-primary">
                <Trophy className="h-5 w-5 text-[#B8893A]" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Self-Achievement Details
                </span>
              </div>
              {editingId && (
                <button
                  type="button"
                  onClick={handleCreateNew}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" />
                  New
                </button>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="sa-recipient-name" className="text-sm font-semibold text-[#1F2A24]">
                Recipient Full Name
              </Label>
              <Input
                id="sa-recipient-name"
                value={recipientName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g., Ananya Sharma"
                className="bg-white border-[#C8D8CE] text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sa-title" className="text-sm font-semibold text-[#1F2A24]">
                Achievement Title
              </Label>
              <Input
                id="sa-title"
                value={achievementTitle}
                onChange={(e) => setAchievementTitle(e.target.value)}
                placeholder="e.g., 30-Day Daily Learning Streak"
                className="bg-white border-[#C8D8CE] text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="sa-category" className="text-xs font-semibold text-[#1F2A24]">
                  Category
                </Label>
                <Input
                  id="sa-category"
                  value={milestoneCategory}
                  onChange={(e) => setMilestoneCategory(e.target.value)}
                  placeholder="Personal Growth"
                  className="bg-white border-[#C8D8CE] text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sa-date" className="text-xs font-semibold text-[#1F2A24]">
                  Milestone Date
                </Label>
                <Input
                  id="sa-date"
                  type="date"
                  value={completionDate}
                  onChange={(e) => setCompletionDate(e.target.value)}
                  className="bg-white border-[#C8D8CE] text-xs"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="sa-effort" className="text-xs font-semibold text-[#1F2A24]">
                Effort / Duration Label
              </Label>
              <Input
                id="sa-effort"
                value={effortLabel}
                onChange={(e) => setEffortLabel(e.target.value)}
                placeholder="e.g., 30 Days · Self-Paced"
                className="bg-white border-[#C8D8CE] text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="sa-note" className="text-xs font-semibold text-[#1F2A24]">
                Personal Recognition Statement
              </Label>
              <Textarea
                id="sa-note"
                value={affirmationNote}
                onChange={(e) => setAffirmationNote(e.target.value)}
                rows={3}
                className="bg-white border-[#C8D8CE] text-xs leading-relaxed resize-none"
              />
            </div>

            <div className="space-y-2.5 border-t border-[#EFE9E0] pt-5">
              <Button
                type="button"
                size="lg"
                onClick={handleSaveAchievement}
                className="w-full rounded-lg bg-[#284737] text-white hover:bg-[#1F372B] font-semibold"
              >
                <BookmarkCheck className="mr-2 h-4 w-4" />
                {justSaved ? 'Saved to My Certificates' : 'Save Self-Achievement'}
              </Button>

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
            </div>
          </aside>

          {/* Landscape Self-Achievement Certificate Preview */}
          <div className="xl:col-span-8 space-y-6">
            <div className="overflow-x-auto pb-2">
              <div
                ref={certRef}
                className="relative mx-auto w-[840px] aspect-[1.414/1] bg-[#FAF6EE] p-6 text-[#1F2A24] shadow-lg"
              >
                {/* Outer Accent Border */}
                <div className="flex h-full w-full flex-col justify-between border-[3px] border-[#3F6F56] bg-white p-2.5">
                  {/* Inner Gold Border */}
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
                        Certificate of Self-Achievement
                      </p>

                      <p className="text-sm text-[#46514B]">
                        This self-achievement certificate proudly honors
                      </p>

                      <div className="mx-auto max-w-xl border-b border-[#D5C9B4] px-3 pb-2">
                        <p className="font-headline text-4xl font-bold italic tracking-tight text-[#1F2A24] truncate px-1">
                          {displayRecipient}
                        </p>
                      </div>

                      <p className="text-sm text-[#46514B] max-w-xl mx-auto leading-relaxed">
                        {affirmationNote.trim() ||
                          'Awarded in recognition of personal discipline, initiative, and self-directed growth.'}
                      </p>

                      <div className="space-y-1">
                        <p className="font-headline text-2xl font-bold text-[#284737] [text-wrap:balance]">
                          {displayTitle}
                        </p>
                        <p className="text-xs font-medium text-[#528F70]">
                          {milestoneCategory.trim() || 'Self-Directed Growth'} · Personal Milestone Recognition
                        </p>
                      </div>

                      <p className="text-xs font-medium text-[#5E6B64]">
                        {effortLabel.trim() || 'Self-Paced Milestone'} · Self-Verified Growth · SheCodesHerWays Community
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
                          Mentorship &amp; Community · SheCodesHerWays Academy
                        </p>
                      </div>

                      <div className="text-center space-y-1">
                        <p className="text-[11px] uppercase tracking-wider text-[#6B756F]">
                          Achievement Date
                        </p>
                        <p className="text-sm font-semibold text-[#1F2A24]">{formattedDate}</p>
                        <p className="text-[11px] font-mono text-[#5E6B64]">
                          ID: {certId || 'SELF-SCHW'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5">
                        {qrDataUrl ? (
                          <img
                            src={qrDataUrl}
                            alt="Self-achievement certificate verification QR code"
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

            {/* Saved Self-Achievement Certificates */}
            {savedList.length > 0 && (
              <div className="rounded-2xl border border-[#E8E0D5] bg-white p-6 space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-[#EFE9E0] pb-3">
                  <div>
                    <h2 className="font-headline text-xl font-bold text-[#1F2A24]">
                      Your Saved Self-Achievement Certificates
                    </h2>
                    <p className="text-xs text-[#5E6B64]">
                      Click any milestone to reload it into the editor or export a fresh PNG/PDF.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {savedList.map((item) => (
                    <div
                      key={item.id}
                      className={cn(
                        'rounded-xl border p-4 flex flex-col justify-between gap-3 transition-colors',
                        editingId === item.id
                          ? 'border-primary bg-[#F4FAF6]'
                          : 'border-[#E8E0D5] bg-[#FCFBF8]'
                      )}
                    >
                      <div className="space-y-1">
                        <p className="text-[11px] font-mono text-[#5E6B64]">
                          {item.certId} · {item.milestoneCategory}
                        </p>
                        <h3 className="font-headline text-base font-bold text-[#1F2A24] leading-snug">
                          {item.achievementTitle}
                        </h3>
                        <p className="text-xs text-[#46514B]">
                          Honoring <strong>{item.recipientName}</strong> · {item.completionDate}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFE9E0]">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleLoadSaved(item)}
                          className="h-8 text-xs border-[#C8D8CE] text-[#284737]"
                        >
                          Open in Editor
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteSaved(item.id)}
                          aria-label={`Delete ${item.achievementTitle}`}
                          className="h-8 px-2 text-xs text-[#7B4B4B] hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
