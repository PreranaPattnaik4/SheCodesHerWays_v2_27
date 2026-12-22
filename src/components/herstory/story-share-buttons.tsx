'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, Copy, Linkedin, MessageCircle, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface StoryShareButtonsProps {
  storyId: string;
  title: string;
  authorName: string;
  compact?: boolean;
}

function getBaseUrl(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'https://www.shecodesherways.com';
}

export function StoryShareButtons({
  storyId,
  title,
  authorName,
  compact = false,
}: StoryShareButtonsProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const getStoryUrl = () => `${getBaseUrl()}/herstory/story/${encodeURIComponent(storyId)}`;

  const handleWhatsAppShare = () => {
    const storyUrl = getStoryUrl();
    const text = `Read "${title}" by ${authorName} on HerStory by SheCodesHerWays.\n\nEvery Woman Has a Story. Your Journey Can Inspire Another Woman.\n\n${storyUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleLinkedInShare = () => {
    const storyUrl = getStoryUrl();
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(storyUrl)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopyLink = async () => {
    const storyUrl = getStoryUrl();
    try {
      await navigator.clipboard.writeText(storyUrl);
      setCopied(true);
      toast({
        title: 'Story link copied successfully!',
        description: 'You can now paste and share this story anywhere.',
      });
      setTimeout(() => setCopied(false), 2400);
    } catch {
      toast({
        variant: 'destructive',
        title: 'Could not copy link',
        description: 'Please copy the URL directly from your browser address bar.',
      });
    }
  };

  if (compact) {
    return (
      <div className="flex items-center gap-1.5">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleWhatsAppShare}
          className="h-9 px-2.5 text-xs text-[#3F6F56] hover:bg-[#EBF2EE] hover:text-[#284737]"
          aria-label={`Share "${title}" on WhatsApp`}
        >
          <MessageCircle className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleLinkedInShare}
          className="h-9 px-2.5 text-xs text-[#3F6F56] hover:bg-[#EBF2EE] hover:text-[#284737]"
          aria-label={`Share "${title}" on LinkedIn`}
        >
          <Linkedin className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleCopyLink}
          className="h-9 px-2.5 text-xs text-[#3F6F56] hover:bg-[#EBF2EE] hover:text-[#284737]"
          aria-label={`Copy link to "${title}"`}
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="text-xs font-semibold uppercase tracking-widest text-[#6B756F] mr-1 flex items-center gap-1.5">
        <Share2 className="h-3.5 w-3.5" />
        Share
      </span>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleWhatsAppShare}
        className="h-10 rounded-lg border-[#D2DDD6] bg-white hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
      >
        <MessageCircle className="mr-1.5 h-4 w-4" />
        WhatsApp
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleLinkedInShare}
        className="h-10 rounded-lg border-[#D2DDD6] bg-white hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
      >
        <Linkedin className="mr-1.5 h-4 w-4" />
        LinkedIn
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleCopyLink}
        className="h-10 rounded-lg border-[#D2DDD6] bg-white hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
      >
        {copied ? (
          <>
            <Check className="mr-1.5 h-4 w-4 text-primary" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="mr-1.5 h-4 w-4" />
            Copy Link
          </>
        )}
      </Button>
    </div>
  );
}

export function ShareHerStoryPage() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const getPageUrl = () => `${getBaseUrl()}/herstory`;

  const handleWhatsApp = () => {
    const url = getPageUrl();
    const text = `Every Woman Has a Story. Explore and share inspiring journeys on HerStory by SheCodesHerWays: ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleLinkedIn = () => {
    const url = getPageUrl();
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getPageUrl());
      setCopied(true);
      toast({
        title: 'HerStory page link copied!',
        description: 'Invite another woman to read or share her story.',
      });
      setTimeout(() => setCopied(false), 2400);
    } catch {
      toast({
        variant: 'destructive',
        title: 'Could not copy link',
        description: 'Please copy the URL directly from your browser address bar.',
      });
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleWhatsApp}
        className="h-10 rounded-lg border-[#C8D8CE] bg-white hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
      >
        <MessageCircle className="mr-1.5 h-4 w-4" />
        Share on WhatsApp
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleLinkedIn}
        className="h-10 rounded-lg border-[#C8D8CE] bg-white hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
      >
        <Linkedin className="mr-1.5 h-4 w-4" />
        Share on LinkedIn
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleCopy}
        className="h-10 rounded-lg border-[#C8D8CE] bg-white hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
      >
        {copied ? (
          <>
            <Check className="mr-1.5 h-4 w-4 text-primary" />
            Link Copied
          </>
        ) : (
          <>
            <Copy className="mr-1.5 h-4 w-4" />
            Copy Page Link
          </>
        )}
      </Button>
    </div>
  );
}
