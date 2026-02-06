import { Translations } from './types';

export const he: Translations = {
  lang: 'he',
  dir: 'rtl',
  fontFamily: 'font-heebo',

  // Access page
  accessTitle: 'העוזר הראשון שלך',
  accessSubtitle: 'הכנס את קוד הגישה שלך כדי להתחיל',
  accessPlaceholder: 'הכנס קוד גישה...',
  accessButton: 'כניסה לקורס',
  accessError: 'קוד גישה שגוי. נסה שוב.',
  accessNoCode: 'אין לך קוד גישה?',
  accessGetCode: 'קבל אחד כאן',
  courseName: 'העוזר הראשון שלך',

  // Dashboard
  welcomeMessage: 'ברוך הבא לקורס!',
  progressLabel: 'התקדמות כוללת',
  progressComplete: 'הושלם',
  lessonsTitle: 'השיעורים',
  lessonLabel: 'שיעור',
  minutesLabel: 'דקות',
  lockedLabel: 'נעול',
  availableLabel: 'זמין',
  completedLabel: 'הושלם',
  continueLabel: 'המשך',
  startLabel: 'התחל',
  reviewLabel: 'צפה שוב',

  // Lesson viewer
  markComplete: 'סיימתי את השיעור',
  markedComplete: 'השיעור הושלם!',
  previousLesson: 'שיעור קודם',
  nextLesson: 'שיעור הבא',
  lessonOf: 'מתוך',
  videoComingSoon: 'הסרטון יעלה בקרוב',
  watchLesson: 'צפה בשיעור',

  // Completion
  congratsTitle: 'סיימת את הקורס!',
  congratsSubtitle: 'כל הכבוד! עשית את הצעד הראשון לחיים עם AI',
  certificateTitle: 'תעודת סיום',
  certificateSubtitle: 'העוזר הראשון שלך - Your First AI Assistant',
  certificateName: 'שם מלא',
  certificateDate: 'תאריך סיום',
  certificateSignature: 'KANIEL TORDJMAN',
  downloadCertificate: 'הורד תעודה',
  enterYourName: 'הכנס את שמך המלא...',
  completedOn: 'הושלם בתאריך',
  whatYouLearned: 'מה למדת',
  learnedItems: [
    'מה זה AI ולמה עכשיו הזמן להתחיל',
    'איך להתקין ולהגדיר את Claude על המחשב',
    'איך לדבר עם AI ולקבל תשובות מדויקות',
    'איך לבנות עוזר AI אישי שחוסך לך שעות ביום',
    'את המפה המלאה להרחבה ופיתוח',
  ],
  nextStepsTitle: 'מה הלאה?',
  joinBootcamp: 'הצטרף לבוטקאמפ (4 שבועות ליווי אישי)',
  rateCourse: 'דרג את הקורס',
  shareInstagram: 'שתף באינסטגרם',

  // Resources
  resourcesTitle: 'חומרי עזר',
  resourcesSubtitle: 'חומרים להורדה לכל שיעור',
  downloadButton: 'הורד',
  bonusLabel: 'בונוס',
  bonusTitle: '50 פרומפטים עסקיים ל-AI',
  bonusDescription: 'אוסף של 50 פרומפטים מוכנים לשימוש בעסק - מיילים, ניתוח, תכנון, שיווק ועוד',

  // Navigation
  navDashboard: 'לוח הקורס',
  navResources: 'חומרי עזר',
  navLogout: 'יציאה',

  // Lessons
  lessons: [
    {
      id: 1,
      icon: '🧠',
      title: 'למה אתה צריך עוזר AI',
      duration: '4 דקות',
      durationMinutes: 4,
      description: 'הבנת מהפכת ה-AI ולמה עכשיו הזמן להתחיל',
      longDescription: 'בשיעור הזה תבין למה AI זה לא רק באזז - זה כלי שמשנה את הדרך שבה אנשים עובדים ומנהלים את החיים. תשמע את הסיפור שלי, ותראה בדיוק מה עוזר AI יכול לעשות בשבילך.',
    },
    {
      id: 2,
      icon: '💬',
      title: 'התקנת Claude על המחשב',
      duration: '7 דקות',
      durationMinutes: 7,
      description: 'התקנה צעד אחרי צעד של Claude AI על המחשב שלך',
      longDescription: 'נתקין את Claude בשתי דרכים: דרך האתר claude.ai לשיחות מהירות, ודרך Claude Code ישירות על המחשב שלך - שם הקסם האמיתי קורה. Mac ו-Windows, צעד אחרי צעד.',
    },
    {
      id: 3,
      icon: '🤖',
      title: 'איך לדבר עם Claude ולקבל תשובות מדויקות',
      duration: '6 דקות',
      durationMinutes: 6,
      description: 'הנוסחה לשאילת שאלות נכונה + הטריק שאף אחד לא מלמד',
      longDescription: 'רוב האנשים משתמשים ב-AI כמו גוגל - וזה בזבוז של 90% מהפוטנציאל. תלמד את נוסחת ה-Prompting הנכונה ואת הטריק של CLAUDE.md שהופך את Claude מכלי לעוזר אישי שמכיר אותך.',
    },
    {
      id: 4,
      icon: '⚡',
      title: 'בנה את העוזר הראשון שלך',
      duration: '10 דקות',
      durationMinutes: 10,
      description: 'בניית עוזר AI עובד - בוקר, כושר, או עסקי',
      longDescription: 'החלק הכי מגניב. בונים ביחד עוזר AI שעובד: עוזר בוקר (חדשות + סדר יום + משימות), עוזר כושר (אימונים + תזונה), או עוזר עסקי (מיילים + משימות + ארגון). תבחר אחד ונבנה אותו ביחד.',
    },
    {
      id: 5,
      icon: '🚀',
      title: 'מפה לאן - הרחבה ופיתוח',
      duration: '3 דקות',
      durationMinutes: 3,
      description: 'המפה המלאה ליותר עוזרים ולחיים עם AI',
      longDescription: 'בנית עוזר אחד? מעולה. אבל זה רק ההתחלה. תראה את המפה המלאה: עוזרים אישיים, עסקיים ומשפחתיים שאפשר לבנות. כל עוזר שמוסיפים = עוד 30-60 דקות שנחסכות ביום.',
    },
  ],

  // Resources
  resources: [
    {
      lessonId: 1,
      title: 'מילון מונחי AI',
      description: 'כל המונחים שצריך להכיר - AI, LLM, Prompt, Agent ועוד. בעברית פשוטה.',
      icon: '📖',
      filename: 'ai-glossary-he.pdf',
    },
    {
      lessonId: 2,
      title: 'מדריך התקנת Claude',
      description: 'מדריך מצולם צעד-אחר-צעד להתקנה על Mac ו-Windows. עם צילומי מסך.',
      icon: '🔧',
      filename: 'claude-install-guide-he.pdf',
    },
    {
      lessonId: 3,
      title: 'חבילת תבניות עוזרים',
      description: '3 תבניות CLAUDE.md מוכנות: עוזר בוקר, עוזר כושר, עוזר עסקי. רק תמלא את הפרטים.',
      icon: '📦',
      filename: 'agent-templates-he.zip',
    },
    {
      lessonId: 4,
      title: 'צ\'יטשיט אוטומציות',
      description: '20 אוטומציות שאפשר לבנות עם Claude היום. עם דוגמאות והוראות מדויקות.',
      icon: '⚡',
      filename: 'automation-cheatsheet-he.pdf',
    },
    {
      lessonId: 5,
      title: 'אוסף פרומפטים מתקדמים',
      description: '30 פרומפטים מתקדמים לשימוש יומיומי - עסקי, אישי, ולמידה.',
      icon: '🎯',
      filename: 'advanced-prompts-he.pdf',
    },
  ],
};
