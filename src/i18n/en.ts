import { Translations } from './types';

export const en: Translations = {
  lang: 'en',
  dir: 'ltr',
  fontFamily: 'font-inter',

  // Access page
  accessTitle: 'Your First AI Assistant',
  accessSubtitle: 'Enter your access code to get started',
  accessPlaceholder: 'Enter access code...',
  accessButton: 'Enter Course',
  accessError: 'Invalid access code. Try again.',
  accessNoCode: "Don't have an access code?",
  accessGetCode: 'Get one here',
  courseName: 'Your First AI Assistant',

  // Dashboard
  welcomeMessage: 'Welcome to the Course!',
  progressLabel: 'Overall Progress',
  progressComplete: 'Complete',
  lessonsTitle: 'Lessons',
  lessonLabel: 'Lesson',
  minutesLabel: 'min',
  lockedLabel: 'Locked',
  availableLabel: 'Available',
  completedLabel: 'Completed',
  continueLabel: 'Continue',
  startLabel: 'Start',
  reviewLabel: 'Review',

  // Lesson viewer
  markComplete: 'Mark as Complete',
  markedComplete: 'Lesson Completed!',
  previousLesson: 'Previous Lesson',
  nextLesson: 'Next Lesson',
  lessonOf: 'of',
  videoComingSoon: 'Video coming soon',
  watchLesson: 'Watch Lesson',

  // Completion
  congratsTitle: 'You Completed the Course!',
  congratsSubtitle: "Amazing work! You've taken the first step to an AI-powered life",
  certificateTitle: 'Certificate of Completion',
  certificateSubtitle: 'Your First AI Assistant',
  certificateName: 'Full Name',
  certificateDate: 'Date of Completion',
  certificateSignature: 'KANIEL TORDJMAN',
  downloadCertificate: 'Download Certificate',
  enterYourName: 'Enter your full name...',
  completedOn: 'Completed on',
  whatYouLearned: 'What You Learned',
  learnedItems: [
    'What AI is and why now is the time to start',
    'How to install and set up Claude on your computer',
    'How to talk to AI and get precise answers',
    'How to build a personal AI assistant that saves you hours daily',
    'The full roadmap for scaling up your AI assistants',
  ],
  nextStepsTitle: "What's Next?",
  joinBootcamp: 'Join the Bootcamp (4 weeks of personal guidance)',
  rateCourse: 'Rate the Course',
  shareInstagram: 'Share on Instagram',

  // Resources
  resourcesTitle: 'Resources',
  resourcesSubtitle: 'Downloadable materials for each lesson',
  downloadButton: 'Download',
  bonusLabel: 'Bonus',
  bonusTitle: '50 AI Business Prompts',
  bonusDescription: 'A collection of 50 ready-to-use prompts for business - emails, analysis, planning, marketing and more',

  // Navigation
  navDashboard: 'Dashboard',
  navResources: 'Resources',
  navLogout: 'Log Out',

  // Lessons
  lessons: [
    {
      id: 1,
      icon: '🧠',
      title: 'Why You Need an AI Assistant',
      duration: '4 min',
      durationMinutes: 4,
      description: 'Understanding the AI revolution and why now is the time',
      longDescription: "In this lesson you'll understand why AI isn't just buzz - it's a tool that's changing how people work and manage their lives. Hear my story, and see exactly what an AI assistant can do for you.",
    },
    {
      id: 2,
      icon: '💬',
      title: 'Installing Claude on Your Computer',
      duration: '7 min',
      durationMinutes: 7,
      description: 'Step-by-step setup of Claude AI on your computer',
      longDescription: "We'll install Claude two ways: through the claude.ai website for quick conversations, and through Claude Code directly on your computer - where the real magic happens. Mac and Windows, step by step.",
    },
    {
      id: 3,
      icon: '🤖',
      title: 'How to Talk to Claude & Get Precise Answers',
      duration: '6 min',
      durationMinutes: 6,
      description: "The formula for asking the right questions + the trick nobody teaches",
      longDescription: "Most people use AI like Google - and that wastes 90% of the potential. You'll learn the correct Prompting formula and the CLAUDE.md trick that turns Claude from a tool into a personal assistant that knows you.",
    },
    {
      id: 4,
      icon: '⚡',
      title: 'Build Your First Assistant',
      duration: '10 min',
      durationMinutes: 10,
      description: 'Building a working AI assistant - morning, fitness, or business',
      longDescription: "The best part. We build a working AI assistant together: Morning assistant (news + schedule + tasks), Fitness assistant (workouts + nutrition), or Business assistant (emails + tasks + organization). Pick one and we'll build it together.",
    },
    {
      id: 5,
      icon: '🚀',
      title: "What's Next - Scaling Up",
      duration: '3 min',
      durationMinutes: 3,
      description: 'The full roadmap for more assistants and an AI-powered life',
      longDescription: "Built one assistant? Great. But this is just the beginning. See the full map: personal, business, and family assistants you can build. Every assistant you add = another 30-60 minutes saved per day.",
    },
  ],

  // Resources
  resources: [
    {
      lessonId: 1,
      title: 'AI Glossary',
      description: 'All the terms you need to know - AI, LLM, Prompt, Agent and more. In plain language.',
      icon: '📖',
      filename: 'ai-glossary-en.pdf',
    },
    {
      lessonId: 2,
      title: 'Claude Installation Guide',
      description: 'Step-by-step visual guide for Mac and Windows installation. With screenshots.',
      icon: '🔧',
      filename: 'claude-install-guide-en.pdf',
    },
    {
      lessonId: 3,
      title: 'Agent Template Pack',
      description: '3 ready-made CLAUDE.md templates: Morning, Fitness, and Business assistant. Just fill in your details.',
      icon: '📦',
      filename: 'agent-templates-en.zip',
    },
    {
      lessonId: 4,
      title: 'Automation Cheat Sheet',
      description: '20 automations you can build with Claude today. With examples and precise instructions.',
      icon: '⚡',
      filename: 'automation-cheatsheet-en.pdf',
    },
    {
      lessonId: 5,
      title: 'Advanced Prompts Collection',
      description: '30 advanced prompts for daily use - business, personal, and learning.',
      icon: '🎯',
      filename: 'advanced-prompts-en.pdf',
    },
  ],
};
