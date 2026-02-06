export type Lang = 'he' | 'en' | 'es';

export interface LessonContent {
  id: number;
  icon: string;
  title: string;
  duration: string;
  durationMinutes: number;
  description: string;
  longDescription: string;
}

export interface ResourceItem {
  lessonId: number;
  title: string;
  description: string;
  icon: string;
  filename: string;
}

export interface Translations {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  fontFamily: string;

  // Access page
  accessTitle: string;
  accessSubtitle: string;
  accessPlaceholder: string;
  accessButton: string;
  accessError: string;
  accessNoCode: string;
  accessGetCode: string;
  courseName: string;

  // Dashboard
  welcomeMessage: string;
  progressLabel: string;
  progressComplete: string;
  lessonsTitle: string;
  lessonLabel: string;
  minutesLabel: string;
  lockedLabel: string;
  availableLabel: string;
  completedLabel: string;
  continueLabel: string;
  startLabel: string;
  reviewLabel: string;

  // Lesson viewer
  markComplete: string;
  markedComplete: string;
  previousLesson: string;
  nextLesson: string;
  lessonOf: string;
  videoComingSoon: string;
  watchLesson: string;

  // Completion page
  congratsTitle: string;
  congratsSubtitle: string;
  certificateTitle: string;
  certificateSubtitle: string;
  certificateName: string;
  certificateDate: string;
  certificateSignature: string;
  downloadCertificate: string;
  enterYourName: string;
  completedOn: string;
  whatYouLearned: string;
  learnedItems: string[];
  nextStepsTitle: string;
  joinBootcamp: string;
  rateCourse: string;
  shareInstagram: string;

  // Resources page
  resourcesTitle: string;
  resourcesSubtitle: string;
  downloadButton: string;
  bonusLabel: string;
  bonusTitle: string;
  bonusDescription: string;

  // Navigation
  navDashboard: string;
  navResources: string;
  navLogout: string;

  // Lessons data
  lessons: LessonContent[];

  // Resources data
  resources: ResourceItem[];
}
