export interface LessonProgress {
  completed: boolean;
  completedAt?: string;
  lastWatched?: string;
}

export interface CourseProgress {
  accessCode: string;
  studentName?: string;
  lessons: Record<string, LessonProgress>;
  overallProgress: number;
  startedAt: string;
  completedAt?: string;
}

const STORAGE_KEY = 'kaniel-course-progress';
const TOTAL_LESSONS = 5;

export function getProgress(): CourseProgress | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data) as CourseProgress;
  } catch {
    return null;
  }
}

export function initProgress(accessCode: string): CourseProgress {
  const existing = getProgress();
  if (existing) return existing;

  const progress: CourseProgress = {
    accessCode,
    lessons: {},
    overallProgress: 0,
    startedAt: new Date().toISOString(),
  };
  saveProgress(progress);
  return progress;
}

export function saveProgress(progress: CourseProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function markLessonComplete(lessonId: number): CourseProgress {
  const progress = getProgress();
  if (!progress) return initProgress('');

  progress.lessons[String(lessonId)] = {
    completed: true,
    completedAt: new Date().toISOString(),
    lastWatched: new Date().toISOString(),
  };

  const completedCount = Object.values(progress.lessons).filter(l => l.completed).length;
  progress.overallProgress = Math.round((completedCount / TOTAL_LESSONS) * 100);

  if (completedCount === TOTAL_LESSONS && !progress.completedAt) {
    progress.completedAt = new Date().toISOString();
  }

  saveProgress(progress);
  return progress;
}

export function updateLastWatched(lessonId: number): void {
  const progress = getProgress();
  if (!progress) return;

  if (!progress.lessons[String(lessonId)]) {
    progress.lessons[String(lessonId)] = {
      completed: false,
      lastWatched: new Date().toISOString(),
    };
  } else {
    progress.lessons[String(lessonId)].lastWatched = new Date().toISOString();
  }
  saveProgress(progress);
}

export function setStudentName(name: string): void {
  const progress = getProgress();
  if (!progress) return;
  progress.studentName = name;
  saveProgress(progress);
}

export function isLessonUnlocked(lessonId: number): boolean {
  if (lessonId === 1) return true;
  const progress = getProgress();
  if (!progress) return lessonId === 1;
  const prev = progress.lessons[String(lessonId - 1)];
  return prev?.completed === true;
}

export function isLessonCompleted(lessonId: number): boolean {
  const progress = getProgress();
  if (!progress) return false;
  return progress.lessons[String(lessonId)]?.completed === true;
}

export function isCourseComplete(): boolean {
  const progress = getProgress();
  if (!progress) return false;
  return progress.overallProgress === 100;
}

export function getNextLesson(): number {
  const progress = getProgress();
  if (!progress) return 1;

  for (let i = 1; i <= TOTAL_LESSONS; i++) {
    if (!progress.lessons[String(i)]?.completed) return i;
  }
  return TOTAL_LESSONS;
}

export function isAuthenticated(): boolean {
  const progress = getProgress();
  return progress !== null && progress.accessCode !== '';
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEY);
}
