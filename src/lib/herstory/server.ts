import { firebaseConfig } from '@/firebase/config';
import {
  HERSTORY_COLLECTION,
  HerStory,
  HerStoryCategory,
  HerStoryStatus,
  isSafeHttpUrl,
  isValidHerStoryCategory,
} from './types';

interface FirestoreValue {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  nullValue?: null;
  timestampValue?: string;
}

interface FirestoreDocument {
  name?: string;
  fields?: Record<string, FirestoreValue>;
}

function getString(field?: FirestoreValue): string {
  return field?.stringValue ?? '';
}

function getNumber(field?: FirestoreValue): number {
  if (field?.integerValue !== undefined) return Number(field.integerValue) || 0;
  if (field?.doubleValue !== undefined) return Number(field.doubleValue) || 0;
  return 0;
}

function getTimestamp(field?: FirestoreValue): string | null {
  return field?.timestampValue ?? null;
}

function parseFirestoreDoc(doc: FirestoreDocument): HerStory | null {
  const f = doc.fields;
  if (!f) return null;

  const docId = doc.name?.split('/').pop() || getString(f.storyId);
  const rawStatus = getString(f.status);
  const status: HerStoryStatus =
    rawStatus === 'approved' || rawStatus === 'rejected' || rawStatus === 'pending'
      ? rawStatus
      : 'pending';

  const rawCategory = getString(f.category);
  const category: HerStoryCategory = isValidHerStoryCategory(rawCategory) ? rawCategory : 'Other';
  const rawImageUrl = getString(f.imageUrl);

  return {
    storyId: getString(f.storyId) || docId,
    title: getString(f.title),
    authorName: getString(f.authorName),
    category,
    content: getString(f.content),
    excerpt: getString(f.excerpt),
    wordCount: getNumber(f.wordCount),
    imageUrl: isSafeHttpUrl(rawImageUrl) ? rawImageUrl : '',
    imageStoragePath: getString(f.imageStoragePath),
    submittedAt: getTimestamp(f.submittedAt),
    updatedAt: getTimestamp(f.updatedAt),
    publishedAt: getTimestamp(f.publishedAt),
    status,
    moderationNotes: getString(f.moderationNotes),
    consentAccepted: f.consentAccepted?.booleanValue === true,
  };
}

export function getConfiguredStorageBucket(): string {
  return (process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '').trim();
}

export function isStorageConfigured(): boolean {
  return getConfiguredStorageBucket().length > 0;
}

export async function fetchApprovedStoryByIdServer(storyId: string): Promise<HerStory | null> {
  if (!storyId || !/^[a-zA-Z0-9_-]{6,128}$/.test(storyId)) return null;

  const { projectId, apiKey } = firebaseConfig;
  if (!projectId || !apiKey) return null;

  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/(default)/documents/${HERSTORY_COLLECTION}/${encodeURIComponent(
    storyId
  )}?key=${encodeURIComponent(apiKey)}`;

  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;
    const doc = (await res.json()) as FirestoreDocument;
    const parsed = parseFirestoreDoc(doc);
    if (!parsed || parsed.status !== 'approved') return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function fetchApprovedStoriesServer(maxLimit = 60): Promise<HerStory[]> {
  const { projectId, apiKey } = firebaseConfig;
  if (!projectId || !apiKey) return [];

  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/(default)/documents:runQuery?key=${encodeURIComponent(apiKey)}`;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: HERSTORY_COLLECTION }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'status' },
              op: 'EQUAL',
              value: { stringValue: 'approved' },
            },
          },
          limit: Math.min(Math.max(1, maxLimit), 100),
        },
      }),
    });

    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{ document?: FirestoreDocument }>;
    const stories: HerStory[] = [];
    for (const row of rows) {
      if (!row.document) continue;
      const parsed = parseFirestoreDoc(row.document);
      if (parsed && parsed.status === 'approved') {
        stories.push(parsed);
      }
    }

    stories.sort((a, b) => {
      const timeA = Date.parse(a.publishedAt || a.submittedAt || '') || 0;
      const timeB = Date.parse(b.publishedAt || b.submittedAt || '') || 0;
      return timeB - timeA;
    });

    return stories;
  } catch {
    return [];
  }
}

export async function createPendingStoryServer(params: {
  storyId: string;
  title: string;
  authorName: string;
  category: HerStoryCategory;
  content: string;
  excerpt: string;
  wordCount: number;
  imageUrl: string;
  imageStoragePath: string;
}): Promise<{ ok: boolean; error?: string }> {
  const { projectId, apiKey } = firebaseConfig;
  if (!projectId || !apiKey) {
    return { ok: false, error: 'Database configuration is unavailable.' };
  }

  const documentPath = `projects/${projectId}/databases/(default)/documents/${HERSTORY_COLLECTION}/${params.storyId}`;
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/(default)/documents:commit?key=${encodeURIComponent(apiKey)}`;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        writes: [
          {
            update: {
              name: documentPath,
              fields: {
                storyId: { stringValue: params.storyId },
                title: { stringValue: params.title },
                authorName: { stringValue: params.authorName },
                category: { stringValue: params.category },
                content: { stringValue: params.content },
                excerpt: { stringValue: params.excerpt },
                wordCount: { integerValue: String(params.wordCount) },
                imageUrl: { stringValue: params.imageUrl },
                imageStoragePath: { stringValue: params.imageStoragePath },
                publishedAt: { nullValue: null },
                status: { stringValue: 'pending' },
                moderationNotes: { stringValue: '' },
                consentAccepted: { booleanValue: true },
              },
            },
            updateTransforms: [
              { fieldPath: 'submittedAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
            currentDocument: { exists: false },
          },
        ],
      }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      console.error('HerStory Firestore REST create failed:', res.status, text);
      if (res.status === 403) {
        return {
          ok: false,
          error:
            'Story submission is awaiting Firestore security rule deployment. Please contact the site administrator.',
        };
      }
      return {
        ok: false,
        error: 'We could not save your story right now. Please try again in a moment.',
      };
    }

    return { ok: true };
  } catch (err) {
    console.error('HerStory Firestore REST network error:', err);
    return {
      ok: false,
      error: 'Unable to reach the story archive right now. Please try again.',
    };
  }
}

export async function uploadStoryImageServer(params: {
  storyId: string;
  buffer: Uint8Array;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  extension: 'jpg' | 'png' | 'webp';
}): Promise<{ ok: boolean; imageUrl?: string; imageStoragePath?: string; error?: string }> {
  const bucket = getConfiguredStorageBucket();
  if (!bucket) {
    return {
      ok: false,
      error:
        'Photo uploads are not enabled yet in this environment (Firebase Storage bucket is not configured). You can still submit your story without a photo.',
    };
  }

  const fileId = crypto.randomUUID();
  const storagePath = `${HERSTORY_COLLECTION}/${params.storyId}/${fileId}.${params.extension}`;
  const uploadUrl = `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(
    bucket
  )}/o?uploadType=media&name=${encodeURIComponent(storagePath)}`;

  try {
    const res = await fetch(uploadUrl, {
      method: 'POST',
      headers: {
        'Content-Type': params.mimeType,
        'Cache-Control': 'public, max-age=31536000',
      },
      body: Buffer.from(params.buffer),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      console.error('HerStory Storage upload failed:', res.status, text);
      return {
        ok: false,
        error:
          'We could not upload your photograph right now. You can remove the photo and submit your text story instead.',
      };
    }

    const data = (await res.json()) as { downloadTokens?: string; name?: string };
    const token = data.downloadTokens?.split(',')[0];
    const encodedPath = encodeURIComponent(data.name || storagePath);
    const imageUrl = token
      ? `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(
          bucket
        )}/o/${encodedPath}?alt=media&token=${encodeURIComponent(token)}`
      : `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(
          bucket
        )}/o/${encodedPath}?alt=media`;

    return {
      ok: true,
      imageUrl,
      imageStoragePath: data.name || storagePath,
    };
  } catch (err) {
    console.error('HerStory Storage network error:', err);
    return {
      ok: false,
      error: 'Network error while uploading your photograph. Please try again.',
    };
  }
}
