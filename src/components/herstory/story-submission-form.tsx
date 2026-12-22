'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  CheckCircle2,
  Eraser,
  Loader2,
  Redo2,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { StoryCategorySelect } from './story-category-select';
import { StoryEditor, type StoryEditorHandle } from './story-editor';
import {
  StoryImageUploader,
  type SelectedStoryImage,
} from './story-image-uploader';
import {
  HERSTORY_LIMITS,
  HERSTORY_SUCCESS_MESSAGE,
  type HerStoryCategory,
} from '@/lib/herstory/types';
import { countWords, htmlToPlainText } from '@/lib/herstory/sanitize';

type ConfirmAction = 'cancel' | 'delete' | 'erase' | null;

interface StorySubmissionFormProps {
  sectionId?: string;
}

export function StorySubmissionForm({
  sectionId = 'share-your-story',
}: StorySubmissionFormProps) {
  const editorRef = useRef<StoryEditorHandle>(null);

  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [category, setCategory] = useState<HerStoryCategory | ''>('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<SelectedStoryImage | null>(null);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [website, setWebsite] = useState('');

  const [canRedo, setCanRedo] = useState(false);
  const [photoUploadsEnabled, setPhotoUploadsEnabled] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [sessionClosed, setSessionClosed] = useState(false);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/herstory/config', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { photoUploadsEnabled?: boolean } | null) => {
        if (active && data && typeof data.photoUploadsEnabled === 'boolean') {
          setPhotoUploadsEnabled(data.photoUploadsEnabled);
        }
      })
      .catch(() => {
        if (active) setPhotoUploadsEnabled(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const hasUnsavedContent = Boolean(
    title.trim() ||
      authorName.trim() ||
      category ||
      htmlToPlainText(content).trim() ||
      image
  );

  const resetAllFields = () => {
    if (image?.previewUrl) URL.revokeObjectURL(image.previewUrl);
    setTitle('');
    setAuthorName('');
    setCategory('');
    setContent('');
    editorRef.current?.clear();
    setImage(null);
    setConsentAccepted(false);
    setError(null);
  };

  const handleConfirmProceed = () => {
    if (confirmAction === 'delete') {
      setContent('');
      editorRef.current?.clear();
      setError(null);
    } else if (confirmAction === 'erase') {
      resetAllFields();
    } else if (confirmAction === 'cancel') {
      resetAllFields();
      setSessionClosed(true);
    }
    setConfirmAction(null);
  };

  const handleCancelClick = () => {
    if (hasUnsavedContent) setConfirmAction('cancel');
    else setSessionClosed(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    const trimmedTitle = title.trim();
    const trimmedName = authorName.trim();
    const wordCount = countWords(content);

    if (trimmedTitle.length < HERSTORY_LIMITS.TITLE_MIN) {
      setError('Please give your story a meaningful title (at least 3 characters).');
      return;
    }
    if (trimmedName.length < HERSTORY_LIMITS.AUTHOR_MIN) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!category) {
      setError('Please select a category that best fits your story.');
      return;
    }
    if (wordCount < HERSTORY_LIMITS.CONTENT_MIN_WORDS) {
      setError(
        `Please share at least ${HERSTORY_LIMITS.CONTENT_MIN_WORDS} words so readers can connect with your journey.`
      );
      return;
    }
    if (wordCount > HERSTORY_LIMITS.CONTENT_MAX_WORDS) {
      setError(
        `Your story exceeds ${HERSTORY_LIMITS.CONTENT_MAX_WORDS.toLocaleString()} words. Please shorten it slightly.`
      );
      return;
    }
    if (!consentAccepted) {
      setError('Please confirm the consent checkbox before submitting your story.');
      return;
    }

    setSubmitting(true);
    try {
      let response: Response;

      if (image) {
        const formData = new FormData();
        formData.append('title', trimmedTitle);
        formData.append('authorName', trimmedName);
        formData.append('category', category);
        formData.append('content', content);
        formData.append('consentAccepted', 'true');
        formData.append('website', website);
        formData.append('image', image.file, image.file.name);

        response = await fetch('/api/herstory/submit', {
          method: 'POST',
          body: formData,
        });
      } else {
        response = await fetch('/api/herstory/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: trimmedTitle,
            authorName: trimmedName,
            category,
            content,
            consentAccepted: true,
            website,
          }),
        });
      }

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(
          data.error ||
            'We could not submit your story right now. Your draft is still saved below—please try again.'
        );
        return;
      }

      resetAllFields();
      setSubmittedMessage(data.message || HERSTORY_SUCCESS_MESSAGE);
    } catch {
      setError(
        'A network issue interrupted your submission. Your draft is preserved—please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDialogCopy = {
    cancel: {
      title: 'Exit this writing session?',
      description:
        'You have unsaved content in your story editor. Exiting now will discard your current session without submitting it.',
      confirmLabel: 'Exit Without Submitting',
    },
    delete: {
      title: 'Clear your current story draft?',
      description:
        'This will permanently clear the text inside your story editor while keeping your title, name, category, and selected photo.',
      confirmLabel: 'Delete Draft',
    },
    erase: {
      title: 'Erase everything in this form?',
      description:
        'This will clear the title, your name, category, story editor, selected photo, and consent selection. This action cannot be undone.',
      confirmLabel: 'Erase All',
    },
  };

  return (
    <section
      id={sectionId}
      className="scroll-mt-20 bg-[#FAF6EE] border-b border-[#E8E0D5] py-16 md:py-22"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-10 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Share Your Story
          </p>
          <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-[#1F2A24] [text-wrap:balance]">
            Your Journey Can Inspire Another Woman
          </h2>
          <p className="text-sm sm:text-base text-[#526058] max-w-2xl mx-auto leading-relaxed">
            No login or account needed. Every story is carefully reviewed by the
            SheCodesHerWays team before being published in The Story Circle.
          </p>
        </div>

        {submittedMessage ? (
          <div className="rounded-2xl border border-[#C6D8CC] bg-white p-8 sm:p-12 text-center shadow-sm space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EBF2EE] text-primary">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div className="space-y-3 max-w-xl mx-auto">
              {submittedMessage.split('\n\n').map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-headline text-2xl sm:text-3xl font-semibold text-[#1F2A24]'
                      : 'text-base leading-relaxed text-[#4C5A52]'
                  }
                >
                  {para}
                </p>
              ))}
            </div>
            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
              <Button
                type="button"
                onClick={() => setSubmittedMessage(null)}
                className="rounded-lg bg-primary hover:bg-[#44795C] text-white font-semibold px-6 h-11"
              >
                Share Another Story
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  const circle = document.getElementById('the-story-circle');
                  circle?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-lg border-[#C8D8CE] bg-white hover:bg-[#EBF2EE] text-[#284737] font-semibold px-6 h-11"
              >
                Explore The Story Circle
              </Button>
            </div>
          </div>
        ) : sessionClosed ? (
          <div className="rounded-2xl border border-[#E2D9CB] bg-white p-8 sm:p-10 text-center shadow-sm space-y-4">
            <p className="font-headline text-2xl font-semibold text-[#1F2A24]">
              Ready whenever you are
            </p>
            <p className="text-sm sm:text-base text-[#526058] max-w-lg mx-auto leading-relaxed">
              Your editing session was closed without submitting. Whenever you feel ready
              to share your journey, open the story editor below.
            </p>
            <div className="pt-2">
              <Button
                type="button"
                onClick={() => setSessionClosed(false)}
                className="rounded-lg bg-primary hover:bg-[#44795C] text-white font-semibold px-6 h-11"
              >
                Open Story Editor
              </Button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#E2D9CB] bg-white p-6 sm:p-9 md:p-10 shadow-sm space-y-7"
          >
            <div className="hidden" aria-hidden="true">
              <label htmlFor="herstory-website">Leave this field empty</label>
              <input
                id="herstory-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="story-title" className="text-sm font-semibold text-[#1F2A24]">
                Story Title <span className="text-[#8E3232]">*</span>
              </Label>
              <Input
                id="story-title"
                type="text"
                required
                maxLength={HERSTORY_LIMITS.TITLE_MAX}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={submitting}
                placeholder="Give your story a meaningful title."
                className="h-11 rounded-lg border-[#DDD4C7] bg-white text-sm text-[#1F2A24] placeholder:text-[#929A95] focus-visible:ring-primary"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="story-author-name" className="text-sm font-semibold text-[#1F2A24]">
                  Your Name <span className="text-[#8E3232]">*</span>
                </Label>
                <Input
                  id="story-author-name"
                  type="text"
                  required
                  maxLength={HERSTORY_LIMITS.AUTHOR_MAX}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  disabled={submitting}
                  placeholder="Enter your name."
                  className="h-11 rounded-lg border-[#DDD4C7] bg-white text-sm text-[#1F2A24] placeholder:text-[#929A95] focus-visible:ring-primary"
                />
                <p className="text-xs text-[#6B756F]">
                  Displayed publicly as the author once your story is approved.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="story-category" className="text-sm font-semibold text-[#1F2A24]">
                  Story Category <span className="text-[#8E3232]">*</span>
                </Label>
                <StoryCategorySelect
                  id="story-category"
                  value={category}
                  onValueChange={setCategory}
                  disabled={submitting}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <Label className="text-sm font-semibold text-[#1F2A24]">
                  Your Story <span className="text-[#8E3232]">*</span>
                </Label>
                <span className="text-xs text-[#6B756F]">
                  Long-form article · 2,000–3,000 words maximum
                </span>
              </div>
              <StoryEditor
                ref={editorRef}
                value={content}
                onChange={setContent}
                disabled={submitting}
                onHistoryChange={({ canRedo: nextRedo }) => setCanRedo(nextRedo)}
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold text-[#1F2A24]">
                Upload a Photo <span className="font-normal text-[#6B756F]">(Optional)</span>
              </Label>
              <StoryImageUploader
                value={image}
                onChange={setImage}
                disabled={submitting}
                photoUploadsEnabled={photoUploadsEnabled}
              />
            </div>

            <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF6EE]/70 p-4 sm:p-5 space-y-3">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="story-consent"
                  checked={consentAccepted}
                  onCheckedChange={(checked) => setConsentAccepted(checked === true)}
                  disabled={submitting}
                  className="mt-0.5 border-[#92A699] data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <Label
                  htmlFor="story-consent"
                  className="text-xs sm:text-sm leading-relaxed text-[#39453E] font-normal cursor-pointer"
                >
                  I confirm this story is mine to share, contains no confidential or
                  sensitive personal details, and may be reviewed, edited for clarity,
                  published under my entered name, and shared publicly on
                  SheCodesHerWays. I understand submissions are not anonymous by default
                  and may be declined during review. Read our{' '}
                  <Link
                    href="/privacy"
                    className="font-semibold text-primary underline underline-offset-2 hover:text-[#3A6850]"
                  >
                    Privacy Policy
                  </Link>
                  . To request corrections or removal after submission, reach us via{' '}
                  <Link
                    href="/contact"
                    className="font-semibold text-primary underline underline-offset-2 hover:text-[#3A6850]"
                  >
                    Contact Us
                  </Link>
                  .
                </Label>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-[#E5C1C1] bg-[#FDF2F2] px-4 py-3 text-sm text-[#8E2A2A]"
              >
                {error}
              </div>
            )}

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-[#EAE2D6]">
              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="rounded-lg bg-primary hover:bg-[#44795C] text-white font-semibold px-7 h-12 shadow-sm order-1"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting Story...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Submit Story
                  </>
                )}
              </Button>

              <div className="flex flex-wrap items-center gap-2 order-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => editorRef.current?.redo()}
                  disabled={submitting || !canRedo}
                  className="h-10 rounded-lg border-[#D2DDD6] bg-white hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
                >
                  <Redo2 className="mr-1.5 h-3.5 w-3.5" />
                  Redo
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancelClick}
                  disabled={submitting}
                  className="h-10 rounded-lg border-[#DDD4C7] bg-white hover:bg-[#FAF6EE] text-[#4C5A52] text-xs font-semibold"
                >
                  <X className="mr-1.5 h-3.5 w-3.5" />
                  Cancel
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setConfirmAction('delete')}
                  disabled={submitting || !htmlToPlainText(content).trim()}
                  className="h-10 rounded-lg border-[#E4D1C1] bg-white hover:bg-[#FDF6F0] text-[#7D4F2D] text-xs font-semibold"
                >
                  <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                  Delete
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setConfirmAction('erase')}
                  disabled={submitting || !hasUnsavedContent}
                  className="h-10 rounded-lg border-[#E4C9C9] bg-white hover:bg-[#FDF2F2] text-[#8E3232] text-xs font-semibold"
                >
                  <Eraser className="mr-1.5 h-3.5 w-3.5" />
                  Erase All
                </Button>
              </div>
            </div>
          </form>
        )}
      </div>

      <AlertDialog
        open={confirmAction !== null}
        onOpenChange={(open) => {
          if (!open) setConfirmAction(null);
        }}
      >
        <AlertDialogContent className="rounded-xl border-[#E2D9CB] bg-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-headline text-xl text-[#1F2A24]">
              {confirmAction ? confirmDialogCopy[confirmAction].title : ''}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm text-[#526058] leading-relaxed">
              {confirmAction ? confirmDialogCopy[confirmAction].description : ''}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-lg border-[#DDD4C7]">
              Keep Writing
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmProceed}
              className="rounded-lg bg-[#8E3232] hover:bg-[#752828] text-white"
            >
              {confirmAction ? confirmDialogCopy[confirmAction].confirmLabel : 'Confirm'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
