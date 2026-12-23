import type { Course, CourseLesson, CourseModule } from './courses-types';
import { COURSES_PART_1 } from './courses-data-1';
import { COURSES_PART_2 } from './courses-data-2';
import { COURSES_STAGES } from './courses-data-stages';
import { COURSES_DEPARTMENTS } from './courses-data-departments';

export const ACADEMY_COURSES: Course[] = [
  ...COURSES_PART_1,
  ...COURSES_PART_2,
  ...COURSES_STAGES,
  ...COURSES_DEPARTMENTS,
];

export function getCourseBySlug(slug: string): Course | undefined {
  return ACADEMY_COURSES.find((course) => course.slug === slug);
}

export function getAllCategories(): string[] {
  return Array.from(new Set(ACADEMY_COURSES.map((course) => course.category)));
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  ACADEMY_COURSES.forEach((course) => {
    course.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags);
}

export function getFlatLessons(course: Course): Array<{
  module: CourseModule;
  lesson: CourseLesson;
  index: number;
}> {
  const items: Array<{ module: CourseModule; lesson: CourseLesson; index: number }> = [];
  let idx = 0;
  for (const mod of course.modules) {
    for (const lesson of mod.lessons) {
      items.push({ module: mod, lesson, index: idx });
      idx += 1;
    }
  }
  return items;
}

export function getLessonBySlugs(
  courseSlug: string,
  lessonSlug: string
): {
  course: Course;
  module: CourseModule;
  lesson: CourseLesson;
  previousLesson: CourseLesson | null;
  nextLesson: CourseLesson | null;
  isLastLesson: boolean;
  lessonIndex: number;
  totalLessons: number;
} | null {
  const course = getCourseBySlug(courseSlug);
  if (!course) return null;

  const flat = getFlatLessons(course);
  const currentIdx = flat.findIndex((item) => item.lesson.slug === lessonSlug);
  if (currentIdx === -1) return null;

  const current = flat[currentIdx];
  return {
    course,
    module: current.module,
    lesson: current.lesson,
    previousLesson: currentIdx > 0 ? flat[currentIdx - 1].lesson : null,
    nextLesson: currentIdx < flat.length - 1 ? flat[currentIdx + 1].lesson : null,
    isLastLesson: currentIdx === flat.length - 1,
    lessonIndex: currentIdx,
    totalLessons: flat.length,
  };
}
