import type {
  AcademyProgressState,
  Course,
  CourseProgressRecord,
  LessonComment,
  SelfAchievementRecord,
} from './courses-types';

const PROGRESS_STORAGE_KEY = 'schw_academy_progress_v1';
const COMMENTS_STORAGE_KEY = 'schw_academy_comments_v1';
const SELF_ACHIEVEMENT_STORAGE_KEY = 'schw_academy_self_achievements_v1';

const DEFAULT_STATE: AcademyProgressState = {
  learnerName: '',
  courses: {},
};

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function generateCertificateId(courseSlug: string): string {
  const hashSource = `${courseSlug}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  let hash = 0;
  for (let i = 0; i < hashSource.length; i += 1) {
    hash = (hash * 31 + hashSource.charCodeAt(i)) >>> 0;
  }
  const partA = hash.toString(36).toUpperCase().padStart(4, '0').slice(0, 4);
  const rand = Math.floor(1000 + Math.random() * 9000);
  const partB = `${partA.slice(0, 2)}${rand}`.slice(0, 4);
  return `CERT-${partA}-${partB}`;
}

export function readAcademyProgress(): AcademyProgressState {
  if (!isBrowser()) return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AcademyProgressState>;
    return {
      learnerName: typeof parsed.learnerName === 'string' ? parsed.learnerName : '',
      courses: parsed.courses && typeof parsed.courses === 'object' ? parsed.courses : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function writeAcademyProgress(state: AcademyProgressState): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function getCourseProgress(courseSlug: string): CourseProgressRecord | null {
  const state = readAcademyProgress();
  return state.courses[courseSlug] ?? null;
}

export function enrollInCourse(courseSlug: string, firstLessonSlug?: string): AcademyProgressState {
  const state = readAcademyProgress();
  const existing = state.courses[courseSlug];
  if (existing?.enrolled) {
    return state;
  }
  const nextRecord: CourseProgressRecord = {
    enrolled: true,
    enrolledAt: new Date().toISOString(),
    completedLessonSlugs: existing?.completedLessonSlugs ?? [],
    lastVisitedLessonSlug: existing?.lastVisitedLessonSlug ?? firstLessonSlug,
    certificateId: existing?.certificateId ?? generateCertificateId(courseSlug),
    quizPassed: existing?.quizPassed,
    quizScore: existing?.quizScore,
    completedAt: existing?.completedAt,
  };
  const next: AcademyProgressState = {
    ...state,
    courses: {
      ...state.courses,
      [courseSlug]: nextRecord,
    },
  };
  writeAcademyProgress(next);
  return next;
}

export function setLessonCompleted(
  course: Course,
  lessonSlug: string,
  completed: boolean
): AcademyProgressState {
  const state = readAcademyProgress();
  const existing = state.courses[course.slug] ?? {
    enrolled: true,
    enrolledAt: new Date().toISOString(),
    completedLessonSlugs: [],
    certificateId: generateCertificateId(course.slug),
  };

  const currentSet = new Set(existing.completedLessonSlugs);
  if (completed) {
    currentSet.add(lessonSlug);
  } else {
    currentSet.delete(lessonSlug);
  }

  const allLessonSlugs = course.modules.flatMap((m) => m.lessons.map((l) => l.slug));
  const allCompleted =
    allLessonSlugs.length > 0 && allLessonSlugs.every((slug) => currentSet.has(slug));

  const nextRecord: CourseProgressRecord = {
    ...existing,
    enrolled: true,
    completedLessonSlugs: Array.from(currentSet),
    lastVisitedLessonSlug: lessonSlug,
    certificateId: existing.certificateId ?? generateCertificateId(course.slug),
    completedAt: allCompleted ? existing.completedAt ?? new Date().toISOString() : existing.completedAt,
  };

  const next: AcademyProgressState = {
    ...state,
    courses: {
      ...state.courses,
      [course.slug]: nextRecord,
    },
  };
  writeAcademyProgress(next);
  return next;
}

export function recordLastVisitedLesson(courseSlug: string, lessonSlug: string): AcademyProgressState {
  const state = readAcademyProgress();
  const existing = state.courses[courseSlug];
  if (!existing) {
    return state;
  }
  const next: AcademyProgressState = {
    ...state,
    courses: {
      ...state.courses,
      [courseSlug]: {
        ...existing,
        lastVisitedLessonSlug: lessonSlug,
      },
    },
  };
  writeAcademyProgress(next);
  return next;
}

export function recordQuizResult(
  course: Course,
  quizLessonSlug: string,
  scorePercent: number,
  passed: boolean
): AcademyProgressState {
  const state = readAcademyProgress();
  const existing = state.courses[course.slug] ?? {
    enrolled: true,
    enrolledAt: new Date().toISOString(),
    completedLessonSlugs: [],
    certificateId: generateCertificateId(course.slug),
  };

  const completedSet = new Set(existing.completedLessonSlugs);
  if (passed) {
    completedSet.add(quizLessonSlug);
  }

  const nextRecord: CourseProgressRecord = {
    ...existing,
    enrolled: true,
    completedLessonSlugs: Array.from(completedSet),
    quizScore: scorePercent,
    quizPassed: passed || Boolean(existing.quizPassed),
    completedAt: passed ? existing.completedAt ?? new Date().toISOString() : existing.completedAt,
    certificateId: existing.certificateId ?? generateCertificateId(course.slug),
  };

  const next: AcademyProgressState = {
    ...state,
    courses: {
      ...state.courses,
      [course.slug]: nextRecord,
    },
  };
  writeAcademyProgress(next);
  return next;
}

export function saveLearnerName(name: string): AcademyProgressState {
  const state = readAcademyProgress();
  const next: AcademyProgressState = {
    ...state,
    learnerName: name,
  };
  writeAcademyProgress(next);
  return next;
}

export function ensureCertificateId(courseSlug: string): string {
  const state = readAcademyProgress();
  const existing = state.courses[courseSlug];
  if (existing?.certificateId) {
    return existing.certificateId;
  }
  const certId = generateCertificateId(courseSlug);
  const next: AcademyProgressState = {
    ...state,
    courses: {
      ...state.courses,
      [courseSlug]: {
        enrolled: existing?.enrolled ?? true,
        enrolledAt: existing?.enrolledAt ?? new Date().toISOString(),
        completedLessonSlugs: existing?.completedLessonSlugs ?? [],
        lastVisitedLessonSlug: existing?.lastVisitedLessonSlug,
        quizScore: existing?.quizScore,
        quizPassed: existing?.quizPassed,
        completedAt: existing?.completedAt ?? new Date().toISOString(),
        certificateId: certId,
      },
    },
  };
  writeAcademyProgress(next);
  return certId;
}

export function computeCourseCompletionPercent(
  course: Course,
  record?: CourseProgressRecord | null
): number {
  const total = course.modules.reduce((sum, mod) => sum + mod.lessons.length, 0);
  if (total === 0 || !record) return 0;
  const completedCount = record.completedLessonSlugs.length;
  return Math.min(100, Math.round((completedCount / total) * 100));
}

export function readLessonComments(courseSlug: string, lessonSlug: string): LessonComment[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(COMMENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Record<string, LessonComment[]>;
    const key = `${courseSlug}::${lessonSlug}`;
    return Array.isArray(parsed[key]) ? parsed[key] : [];
  } catch {
    return [];
  }
}

export function addLessonComment(
  courseSlug: string,
  lessonSlug: string,
  author: string,
  text: string
): LessonComment[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(COMMENTS_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, LessonComment[]>) : {};
    const key = `${courseSlug}::${lessonSlug}`;
    const existing = Array.isArray(parsed[key]) ? parsed[key] : [];
    const nextComment: LessonComment = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      author: author.trim() || 'Community Learner',
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };
    const updated = [nextComment, ...existing];
    parsed[key] = updated;
    window.localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(parsed));
    return updated;
  } catch {
    return [];
  }
}

export function generateSelfAchievementId(): string {
  const hashSource = `self-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  let hash = 0;
  for (let i = 0; i < hashSource.length; i += 1) {
    hash = (hash * 31 + hashSource.charCodeAt(i)) >>> 0;
  }
  const partA = hash.toString(36).toUpperCase().padStart(4, '0').slice(0, 4);
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SELF-${partA}-${rand}`;
}

export function readSelfAchievements(): SelfAchievementRecord[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(SELF_ACHIEVEMENT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SelfAchievementRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveSelfAchievement(
  record: Omit<SelfAchievementRecord, 'id' | 'createdAt' | 'certId'> & {
    id?: string;
    certId?: string;
  }
): SelfAchievementRecord[] {
  if (!isBrowser()) return [];
  try {
    const existing = readSelfAchievements();
    const targetId = record.id ?? `sa-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const targetCertId = record.certId || generateSelfAchievementId();
    const nowIso = new Date().toISOString();
    const normalized: SelfAchievementRecord = {
      id: targetId,
      certId: targetCertId,
      recipientName: record.recipientName.trim() || 'Your Full Name',
      achievementTitle: record.achievementTitle.trim() || 'Personal Learning Milestone',
      milestoneCategory: record.milestoneCategory.trim() || 'Self-Directed Growth',
      affirmationNote:
        record.affirmationNote.trim() ||
        'Awarded in recognition of dedication, consistency, and independent skill-building.',
      effortLabel: record.effortLabel.trim() || 'Self-Paced Milestone',
      completionDate: record.completionDate || nowIso.slice(0, 10),
      createdAt: nowIso,
    };
    const filtered = existing.filter((item) => item.id !== targetId);
    const updated = [normalized, ...filtered];
    window.localStorage.setItem(SELF_ACHIEVEMENT_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function deleteSelfAchievement(id: string): SelfAchievementRecord[] {
  if (!isBrowser()) return [];
  try {
    const existing = readSelfAchievements();
    const updated = existing.filter((item) => item.id !== id);
    window.localStorage.setItem(SELF_ACHIEVEMENT_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}
