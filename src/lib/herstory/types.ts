export type HerStoryStatus = 'pending' | 'approved' | 'rejected';

export const HERSTORY_CATEGORIES = [
  'My Learning Journey',
  'My Career Story',
  'My Entrepreneur Journey',
  'My Challenges & Comeback',
  'My Achievements',
  'My Inspiration',
  'My Personal Growth',
  'Women Supporting Women',
  'Other',
] as const;

export type HerStoryCategory = (typeof HERSTORY_CATEGORIES)[number];

export interface HerStoryFilterOption {
  id: string;
  label: string;
  categories: HerStoryCategory[] | null;
}

export const HERSTORY_FILTERS: HerStoryFilterOption[] = [
  { id: 'all', label: 'All Stories', categories: null },
  { id: 'learning', label: 'Learning', categories: ['My Learning Journey'] },
  { id: 'career', label: 'Career', categories: ['My Career Story'] },
  { id: 'entrepreneurship', label: 'Entrepreneurship', categories: ['My Entrepreneur Journey'] },
  { id: 'challenges', label: 'Challenges', categories: ['My Challenges & Comeback'] },
  { id: 'achievements', label: 'Achievements', categories: ['My Achievements'] },
  { id: 'inspiration', label: 'Inspiration', categories: ['My Inspiration', 'Women Supporting Women'] },
  { id: 'growth', label: 'Personal Growth', categories: ['My Personal Growth', 'Other'] },
];

export const HERSTORY_LIMITS = {
  TITLE_MIN: 3,
  TITLE_MAX: 180,
  AUTHOR_MIN: 2,
  AUTHOR_MAX: 100,
  CONTENT_MIN_CHARS: 20,
  CONTENT_MIN_WORDS: 10,
  CONTENT_MAX_CHARS: 30000,
  CONTENT_MAX_WORDS: 3000,
  EXCERPT_MAX_CHARS: 240,
  MODERATION_NOTES_MAX: 1000,
  IMAGE_MAX_BYTES: 2 * 1024 * 1024,
  IMAGE_MAX_WIDTH: 1200,
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'] as const,
  ALLOWED_IMAGE_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.webp'] as const,
} as const;

export const HERSTORY_COLLECTION = 'herStories';
export const HERSTORY_STORAGE_PREFIX = 'herStories';
export const HERSTORY_OWNER_ADMIN_EMAIL = 'preranapattnaik4@gmail.com';

export const HERSTORY_SUCCESS_MESSAGE =
  'Thank you for sharing your story!\n\nYour voice matters, and your journey may inspire another woman. Your story has been submitted successfully and is awaiting review by our team.';

export const HERSTORY_EMPTY_MESSAGE =
  "Your story could be the beginning of someone's inspiration.\n\nBe the first to share your journey.";

export interface HerStory {
  storyId: string;
  title: string;
  authorName: string;
  category: HerStoryCategory;
  content: string;
  excerpt: string;
  wordCount: number;
  imageUrl: string;
  imageStoragePath: string;
  submittedAt: string | null;
  updatedAt: string | null;
  publishedAt: string | null;
  status: HerStoryStatus;
  moderationNotes: string;
  consentAccepted: boolean;
}

export function isValidHerStoryCategory(value: unknown): value is HerStoryCategory {
  return typeof value === 'string' && (HERSTORY_CATEGORIES as readonly string[]).includes(value);
}

export function isValidStoryId(id: string): boolean {
  return typeof id === 'string' && id.length >= 6 && id.length <= 128 && /^[a-zA-Z0-9_-]+$/.test(id);
}

export function formatStoryDate(iso: string | null | undefined): string {
  if (!iso) return 'Recently shared';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Recently shared';
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getCategoryShortLabel(category: HerStoryCategory): string {
  switch (category) {
    case 'My Learning Journey':
      return 'Learning';
    case 'My Career Story':
      return 'Career';
    case 'My Entrepreneur Journey':
      return 'Entrepreneurship';
    case 'My Challenges & Comeback':
      return 'Challenges & Comeback';
    case 'My Achievements':
      return 'Achievements';
    case 'My Inspiration':
      return 'Inspiration';
    case 'My Personal Growth':
      return 'Personal Growth';
    case 'Women Supporting Women':
      return 'Women Supporting Women';
    default:
      return 'Community Story';
  }
}

export function isSafeHttpUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
