'use client';

import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
  type Firestore,
} from 'firebase/firestore';
import { deleteObject, getStorage, ref as storageRef } from 'firebase/storage';
import { getApp, getApps } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import {
  HERSTORY_COLLECTION,
  HERSTORY_OWNER_ADMIN_EMAIL,
  HerStory,
  HerStoryCategory,
  HerStoryStatus,
  isSafeHttpUrl,
  isValidHerStoryCategory,
} from './types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
  auth?: Auth | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid,
      email: auth?.currentUser?.email,
      emailVerified: auth?.currentUser?.emailVerified,
      isAnonymous: auth?.currentUser?.isAnonymous,
      tenantId: auth?.currentUser?.tenantId,
      providerInfo:
        auth?.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function timestampToIso(value: unknown): string | null {
  if (!value) return null;
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (typeof value === 'string') return value;
  if (typeof value === 'object' && value !== null && 'seconds' in value) {
    const secs = Number((value as { seconds?: number }).seconds);
    if (Number.isFinite(secs)) return new Date(secs * 1000).toISOString();
  }
  return null;
}

function mapSnapshotDoc(id: string, data: Record<string, unknown>): HerStory {
  const rawStatus = String(data.status || 'pending');
  const status: HerStoryStatus =
    rawStatus === 'approved' || rawStatus === 'rejected' || rawStatus === 'pending'
      ? rawStatus
      : 'pending';
  const rawCategory = String(data.category || 'Other');
  const category: HerStoryCategory = isValidHerStoryCategory(rawCategory) ? rawCategory : 'Other';
  const rawImageUrl = typeof data.imageUrl === 'string' ? data.imageUrl : '';

  return {
    storyId: typeof data.storyId === 'string' && data.storyId ? data.storyId : id,
    title: typeof data.title === 'string' ? data.title : '',
    authorName: typeof data.authorName === 'string' ? data.authorName : '',
    category,
    content: typeof data.content === 'string' ? data.content : '',
    excerpt: typeof data.excerpt === 'string' ? data.excerpt : '',
    wordCount: typeof data.wordCount === 'number' ? data.wordCount : 0,
    imageUrl: isSafeHttpUrl(rawImageUrl) ? rawImageUrl : '',
    imageStoragePath: typeof data.imageStoragePath === 'string' ? data.imageStoragePath : '',
    submittedAt: timestampToIso(data.submittedAt),
    updatedAt: timestampToIso(data.updatedAt),
    publishedAt: timestampToIso(data.publishedAt),
    status,
    moderationNotes: typeof data.moderationNotes === 'string' ? data.moderationNotes : '',
    consentAccepted: data.consentAccepted === true,
  };
}

export async function fetchApprovedStoriesClient(
  firestore: Firestore,
  auth?: Auth | null,
  maxItems = 60
): Promise<HerStory[]> {
  try {
    const q = query(
      collection(firestore, HERSTORY_COLLECTION),
      where('status', '==', 'approved'),
      limit(Math.min(Math.max(1, maxItems), 100))
    );
    const snap = await getDocs(q);
    const stories = snap.docs.map((d) => mapSnapshotDoc(d.id, d.data() as Record<string, unknown>));
    stories.sort((a, b) => {
      const timeA = Date.parse(a.publishedAt || a.submittedAt || '') || 0;
      const timeB = Date.parse(b.publishedAt || b.submittedAt || '') || 0;
      return timeB - timeA;
    });
    return stories;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, HERSTORY_COLLECTION, auth);
  }
}

export async function checkIsHerStoryAdmin(
  firestore: Firestore,
  auth: Auth
): Promise<boolean> {
  const user = auth.currentUser;
  if (!user) return false;

  if (
    user.email?.toLowerCase() === HERSTORY_OWNER_ADMIN_EMAIL.toLowerCase() &&
    user.emailVerified
  ) {
    return true;
  }

  try {
    const roleDoc = await getDoc(doc(firestore, 'roles_admin', user.uid));
    return roleDoc.exists();
  } catch {
    return false;
  }
}

export async function fetchAllStoriesForAdmin(
  firestore: Firestore,
  auth: Auth,
  maxItems = 200
): Promise<HerStory[]> {
  try {
    const q = query(
      collection(firestore, HERSTORY_COLLECTION),
      limit(Math.min(Math.max(1, maxItems), 200))
    );
    const snap = await getDocs(q);
    const stories = snap.docs.map((d) => mapSnapshotDoc(d.id, d.data() as Record<string, unknown>));
    stories.sort((a, b) => {
      const timeA = Date.parse(a.submittedAt || '') || 0;
      const timeB = Date.parse(b.submittedAt || '') || 0;
      return timeB - timeA;
    });
    return stories;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, HERSTORY_COLLECTION, auth);
  }
}

export async function approveHerStory(
  firestore: Firestore,
  auth: Auth,
  storyId: string,
  moderationNotes = ''
): Promise<void> {
  const path = `${HERSTORY_COLLECTION}/${storyId}`;
  try {
    await updateDoc(doc(firestore, HERSTORY_COLLECTION, storyId), {
      status: 'approved',
      publishedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      moderationNotes: moderationNotes.slice(0, 1000),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path, auth);
  }
}

export async function rejectHerStory(
  firestore: Firestore,
  auth: Auth,
  storyId: string,
  moderationNotes = ''
): Promise<void> {
  const path = `${HERSTORY_COLLECTION}/${storyId}`;
  try {
    await updateDoc(doc(firestore, HERSTORY_COLLECTION, storyId), {
      status: 'rejected',
      publishedAt: null,
      updatedAt: serverTimestamp(),
      moderationNotes: moderationNotes.slice(0, 1000),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path, auth);
  }
}

export async function unpublishHerStory(
  firestore: Firestore,
  auth: Auth,
  storyId: string
): Promise<void> {
  const path = `${HERSTORY_COLLECTION}/${storyId}`;
  try {
    await updateDoc(doc(firestore, HERSTORY_COLLECTION, storyId), {
      status: 'pending',
      publishedAt: null,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path, auth);
  }
}

export async function updateHerStoryContent(
  firestore: Firestore,
  auth: Auth,
  storyId: string,
  updates: {
    title: string;
    authorName: string;
    category: HerStoryCategory;
    content: string;
    excerpt: string;
    wordCount: number;
    moderationNotes: string;
  }
): Promise<void> {
  const path = `${HERSTORY_COLLECTION}/${storyId}`;
  try {
    await updateDoc(doc(firestore, HERSTORY_COLLECTION, storyId), {
      title: updates.title,
      authorName: updates.authorName,
      category: updates.category,
      content: updates.content,
      excerpt: updates.excerpt,
      wordCount: updates.wordCount,
      moderationNotes: updates.moderationNotes.slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path, auth);
  }
}

export async function deleteHerStoryAndImage(
  firestore: Firestore,
  auth: Auth,
  storyId: string,
  imageStoragePath?: string
): Promise<{ imageCleanupWarning?: string }> {
  let imageCleanupWarning: string | undefined;

  if (imageStoragePath && imageStoragePath.startsWith('herStories/')) {
    const bucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim();
    if (bucket && getApps().length > 0) {
      try {
        const storage = getStorage(getApp(), `gs://${bucket}`);
        await deleteObject(storageRef(storage, imageStoragePath));
      } catch (storageErr) {
        console.warn('Could not delete associated Storage image:', storageErr);
        imageCleanupWarning =
          'The story was deleted, but its image file could not be removed from Storage automatically.';
      }
    } else if (!bucket) {
      imageCleanupWarning =
        'The story was deleted. Remove the associated image in Firebase Storage manually if needed.';
    }
  }

  const path = `${HERSTORY_COLLECTION}/${storyId}`;
  try {
    await deleteDoc(doc(firestore, HERSTORY_COLLECTION, storyId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path, auth);
  }

  return { imageCleanupWarning };
}
