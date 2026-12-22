import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  HERSTORY_CATEGORIES,
  HERSTORY_LIMITS,
  HERSTORY_SUCCESS_MESSAGE,
} from '@/lib/herstory/types';
import {
  buildStoryExcerpt,
  countWords,
  sanitizePlainText,
  sanitizeStoryHtml,
} from '@/lib/herstory/sanitize';
import { validateImageMagicBytes } from '@/lib/herstory/image-utils';
import { checkSubmissionRateLimit, getClientIp } from '@/lib/herstory/rate-limit';
import {
  createPendingStoryServer,
  isStorageConfigured,
  uploadStoryImageServer,
} from '@/lib/herstory/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const submitSchema = z.object({
  title: z
    .string()
    .trim()
    .min(HERSTORY_LIMITS.TITLE_MIN, 'Please enter a meaningful story title (at least 3 characters).')
    .max(HERSTORY_LIMITS.TITLE_MAX, 'Story title must be 180 characters or fewer.'),
  authorName: z
    .string()
    .trim()
    .min(HERSTORY_LIMITS.AUTHOR_MIN, 'Please enter your name (at least 2 characters).')
    .max(HERSTORY_LIMITS.AUTHOR_MAX, 'Your name must be 100 characters or fewer.'),
  category: z.enum(HERSTORY_CATEGORIES, {
    errorMap: () => ({ message: 'Please select a valid story category.' }),
  }),
  content: z
    .string()
    .min(1, 'Please write your story before submitting.')
    .max(HERSTORY_LIMITS.CONTENT_MAX_CHARS + 5000, 'Your story exceeds the maximum allowed length.'),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: 'Please confirm the consent statement before submitting your story.',
    }),
  }),
  website: z.string().optional(),
});

function generateStoryId(): string {
  const random = crypto.randomUUID().replace(/-/g, '').slice(0, 12);
  const ts = Date.now().toString(36);
  return `hs-${ts}-${random}`;
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rate = checkSubmissionRateLimit(clientIp);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Please wait ${rate.retryAfterSeconds} seconds before submitting another story.`,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(rate.retryAfterSeconds) },
        }
      );
    }

    const contentType = request.headers.get('content-type') || '';
    let rawTitle = '';
    let rawAuthorName = '';
    let rawCategory = '';
    let rawContent = '';
    let rawConsent = false;
    let rawWebsite = '';
    let imageFile: File | null = null;

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      rawTitle = String(formData.get('title') ?? '');
      rawAuthorName = String(formData.get('authorName') ?? '');
      rawCategory = String(formData.get('category') ?? '');
      rawContent = String(formData.get('content') ?? '');
      rawConsent = String(formData.get('consentAccepted') ?? '') === 'true';
      rawWebsite = String(formData.get('website') ?? '');
      const maybeFile = formData.get('image');
      if (maybeFile && typeof maybeFile !== 'string' && maybeFile.size > 0) {
        imageFile = maybeFile;
      }
    } else if (contentType.includes('application/json')) {
      const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
      if (!body || typeof body !== 'object') {
        return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
      }
      rawTitle = typeof body.title === 'string' ? body.title : '';
      rawAuthorName = typeof body.authorName === 'string' ? body.authorName : '';
      rawCategory = typeof body.category === 'string' ? body.category : '';
      rawContent = typeof body.content === 'string' ? body.content : '';
      rawConsent = body.consentAccepted === true;
      rawWebsite = typeof body.website === 'string' ? body.website : '';
    } else {
      return NextResponse.json({ error: 'Unsupported content type.' }, { status: 415 });
    }

    if (rawWebsite.trim().length > 0) {
      return NextResponse.json({ error: 'Unable to process this submission.' }, { status: 400 });
    }

    const parsed = submitSchema.safeParse({
      title: rawTitle,
      authorName: rawAuthorName,
      category: rawCategory,
      content: rawContent,
      consentAccepted: rawConsent,
      website: rawWebsite,
    });

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || 'Please check your story details.';
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const cleanTitle = sanitizePlainText(parsed.data.title, HERSTORY_LIMITS.TITLE_MAX);
    const cleanAuthor = sanitizePlainText(parsed.data.authorName, HERSTORY_LIMITS.AUTHOR_MAX);
    const sanitizedHtml = sanitizeStoryHtml(parsed.data.content);
    const wordCount = countWords(sanitizedHtml);

    if (cleanTitle.length < HERSTORY_LIMITS.TITLE_MIN) {
      return NextResponse.json(
        { error: 'Please enter a meaningful story title (at least 3 characters).' },
        { status: 400 }
      );
    }

    if (cleanAuthor.length < HERSTORY_LIMITS.AUTHOR_MIN) {
      return NextResponse.json(
        { error: 'Please enter your name (at least 2 characters).' },
        { status: 400 }
      );
    }

    if (
      sanitizedHtml.length < HERSTORY_LIMITS.CONTENT_MIN_CHARS ||
      wordCount < HERSTORY_LIMITS.CONTENT_MIN_WORDS
    ) {
      return NextResponse.json(
        {
          error: `Please share a little more of your story (at least ${HERSTORY_LIMITS.CONTENT_MIN_WORDS} words).`,
        },
        { status: 400 }
      );
    }

    if (
      sanitizedHtml.length > HERSTORY_LIMITS.CONTENT_MAX_CHARS ||
      wordCount > HERSTORY_LIMITS.CONTENT_MAX_WORDS
    ) {
      return NextResponse.json(
        {
          error: `Your story is too long. Please keep it within ${HERSTORY_LIMITS.CONTENT_MAX_WORDS.toLocaleString()} words.`,
        },
        { status: 400 }
      );
    }

    const excerpt = buildStoryExcerpt(sanitizedHtml, 190);
    const storyId = generateStoryId();

    let imageUrl = '';
    let imageStoragePath = '';

    if (imageFile) {
      if (imageFile.size > HERSTORY_LIMITS.IMAGE_MAX_BYTES) {
        return NextResponse.json({ error: 'Photograph must be 2 MB or smaller.' }, { status: 413 });
      }

      const allowedMimes = HERSTORY_LIMITS.ALLOWED_IMAGE_TYPES as readonly string[];
      if (!allowedMimes.includes(imageFile.type)) {
        return NextResponse.json(
          { error: 'Only JPG, JPEG, PNG, and WebP photographs are allowed.' },
          { status: 400 }
        );
      }

      const bytes = new Uint8Array(await imageFile.arrayBuffer());
      const magicCheck = validateImageMagicBytes(bytes);
      if (!magicCheck.valid || !magicCheck.mimeType || !magicCheck.extension) {
        return NextResponse.json(
          { error: magicCheck.error || 'Invalid photograph file.' },
          { status: 400 }
        );
      }

      if (!isStorageConfigured()) {
        return NextResponse.json(
          {
            error:
              'Photo uploads are not enabled yet in this environment. Please remove the photo to submit your story now, or configure Firebase Storage.',
          },
          { status: 422 }
        );
      }

      const uploadRes = await uploadStoryImageServer({
        storyId,
        buffer: bytes,
        mimeType: magicCheck.mimeType,
        extension: magicCheck.extension,
      });

      if (!uploadRes.ok || !uploadRes.imageUrl || !uploadRes.imageStoragePath) {
        return NextResponse.json(
          { error: uploadRes.error || 'Failed to upload photograph.' },
          { status: 500 }
        );
      }

      imageUrl = uploadRes.imageUrl;
      imageStoragePath = uploadRes.imageStoragePath;
    }

    const saveRes = await createPendingStoryServer({
      storyId,
      title: cleanTitle,
      authorName: cleanAuthor,
      category: parsed.data.category,
      content: sanitizedHtml,
      excerpt,
      wordCount,
      imageUrl,
      imageStoragePath,
    });

    if (!saveRes.ok) {
      return NextResponse.json(
        { error: saveRes.error || 'Unable to submit your story right now.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        storyId,
        status: 'pending',
        message: HERSTORY_SUCCESS_MESSAGE,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Unexpected error in /api/herstory/submit:', err);
    return NextResponse.json(
      { error: 'An unexpected error occurred while submitting your story. Please try again.' },
      { status: 500 }
    );
  }
}
