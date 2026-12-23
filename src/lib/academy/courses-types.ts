export type CourseDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type LessonType = 'lesson' | 'quiz';

export interface ExpandableTopic {
  title: string;
  summary: string;
  details: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseLesson {
  slug: string;
  title: string;
  durationMinutes: number;
  type: LessonType;
  summary: string;
  contentMarkdown: string;
  expandableTopics?: ExpandableTopic[];
  quizQuestions?: QuizQuestion[];
}

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  lessons: CourseLesson[];
}

export interface CourseInstructor {
  name: string;
  role: string;
  bio: string;
}

export interface Course {
  slug: string;
  title: string;
  certificateTitle: string;
  certificateSubtitle: string;
  credentialTier: 'Certificate of Participation' | 'Certificate of Completion' | 'Professional Certificate';
  entrepreneurStageId?: string;
  departmentId?: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  tags: string[];
  difficulty: CourseDifficulty;
  rating: number;
  reviewCount: number;
  studentCount: number;
  estimatedHours: number;
  priceLabel: string;
  featured: boolean;
  publishedAt: string;
  thumbnail: string;
  instructor: CourseInstructor;
  whatYouWillLearn: string[];
  modules: CourseModule[];
}

export interface CourseProgressRecord {
  enrolled: boolean;
  enrolledAt: string;
  completedLessonSlugs: string[];
  lastVisitedLessonSlug?: string;
  quizScore?: number;
  quizPassed?: boolean;
  completedAt?: string;
  certificateId?: string;
}

export interface AcademyProgressState {
  learnerName: string;
  courses: Record<string, CourseProgressRecord>;
}

export interface LessonComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface SelfAchievementRecord {
  id: string;
  certId: string;
  recipientName: string;
  achievementTitle: string;
  milestoneCategory: string;
  affirmationNote: string;
  effortLabel: string;
  completionDate: string;
  createdAt: string;
}

