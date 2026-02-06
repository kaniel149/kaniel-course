import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ChevronLeft, ChevronRight, Check, Lock, Play } from 'lucide-react';
import { useLang } from '../../hooks/useLang';
import {
  getProgress,
  isAuthenticated,
  isLessonUnlocked,
  isLessonCompleted,
  isCourseComplete,
  getNextLesson,
} from '../../utils/progress';
import { ProgressBar } from '../ui/ProgressBar';
import { LessonStatusBadge } from '../ui/LessonStatusBadge';
import { LessonContent } from '../../i18n/types';

export function DashboardPage() {
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const progress = getProgress();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate(`/${lang}/login`, { replace: true });
    }
  }, [lang, navigate]);

  if (!progress) return null;

  const totalMinutes = t.lessons.reduce((sum, l) => sum + l.durationMinutes, 0);
  const completedMinutes = t.lessons
    .filter((l) => isLessonCompleted(l.id))
    .reduce((sum, l) => sum + l.durationMinutes, 0);
  const isRtl = t.dir === 'rtl';
  const Chevron = isRtl ? ChevronLeft : ChevronRight;

  const getLessonStatus = (lesson: LessonContent): 'locked' | 'available' | 'completed' => {
    if (isLessonCompleted(lesson.id)) return 'completed';
    if (isLessonUnlocked(lesson.id)) return 'available';
    return 'locked';
  };

  const handleLessonClick = (lesson: LessonContent) => {
    const status = getLessonStatus(lesson);
    if (status === 'locked') return;
    navigate(`/${lang}/lesson/${lesson.id}`);
  };

  return (
    <div className="min-h-screen bg-brand-bg" dir={t.dir}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Welcome header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className={`text-2xl sm:text-3xl font-bold mb-2 ${t.fontFamily}`}>
            {t.welcomeMessage}
          </h1>
          <p className={`text-brand-muted ${t.fontFamily}`}>
            {completedMinutes}/{totalMinutes} {t.minutesLabel}
          </p>
        </motion.div>

        {/* Progress card */}
        <motion.div
          className="glass-card p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <ProgressBar
            progress={progress.overallProgress}
            label={t.progressLabel}
            size="lg"
          />

          {isCourseComplete() && (
            <motion.button
              onClick={() => navigate(`/${lang}/complete`)}
              className={`mt-4 w-full py-3 rounded-xl bg-brand-success/10 text-brand-success font-semibold text-sm hover:bg-brand-success/20 transition-colors ${t.fontFamily}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {t.congratsTitle} &rarr;
            </motion.button>
          )}
        </motion.div>

        {/* Lessons list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className={`text-xl font-bold mb-4 ${t.fontFamily}`}>
            {t.lessonsTitle}
          </h2>

          <div className="space-y-3">
            {t.lessons.map((lesson, index) => {
              const status = getLessonStatus(lesson);
              const isLocked = status === 'locked';
              const isCompleted = status === 'completed';
              const isAvailable = status === 'available';
              const isNext = lesson.id === getNextLesson() && !isCourseComplete();

              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <button
                    onClick={() => handleLessonClick(lesson)}
                    disabled={isLocked}
                    className={`w-full text-start glass-card p-5 sm:p-6 transition-all duration-200 group ${
                      isLocked
                        ? 'opacity-50 cursor-not-allowed'
                        : 'hover:border-brand-accent/30 cursor-pointer'
                    } ${
                      isNext ? 'border-brand-accent/40 accent-glow' : ''
                    } ${
                      isCompleted ? 'border-brand-success/20' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Lesson number & icon */}
                      <div
                        className={`flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center text-xl sm:text-2xl ${
                          isCompleted
                            ? 'bg-brand-success/15'
                            : isLocked
                            ? 'bg-brand-card'
                            : 'bg-brand-accent/10'
                        }`}
                      >
                        {isCompleted ? (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              type: 'spring',
                              stiffness: 500,
                              damping: 15,
                            }}
                          >
                            <Check className="text-brand-success" size={24} strokeWidth={3} />
                          </motion.div>
                        ) : isLocked ? (
                          <Lock className="text-brand-muted" size={20} />
                        ) : (
                          <span>{lesson.icon}</span>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3 mb-1">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-brand-muted text-xs font-medium">
                              {t.lessonLabel} {lesson.id}
                            </span>
                            <LessonStatusBadge
                              status={status}
                              labels={{
                                locked: t.lockedLabel,
                                available: t.availableLabel,
                                completed: t.completedLabel,
                              }}
                            />
                          </div>
                          <div className="flex items-center gap-1 text-brand-muted text-xs flex-shrink-0">
                            <Clock size={12} />
                            {lesson.duration}
                          </div>
                        </div>

                        <h3
                          className={`font-semibold text-base sm:text-lg mb-1 truncate ${
                            isLocked ? 'text-brand-muted' : 'text-brand-text'
                          } ${t.fontFamily}`}
                        >
                          {lesson.title}
                        </h3>

                        <p
                          className={`text-sm text-brand-muted line-clamp-2 ${t.fontFamily}`}
                        >
                          {lesson.description}
                        </p>

                        {/* Action hint */}
                        {!isLocked && (
                          <div
                            className={`mt-3 flex items-center gap-1.5 text-xs font-semibold ${
                              isCompleted
                                ? 'text-brand-muted'
                                : 'text-brand-accent'
                            } group-hover:gap-2.5 transition-all`}
                          >
                            {isCompleted ? (
                              <>
                                <Play size={12} />
                                {t.reviewLabel}
                              </>
                            ) : (
                              <>
                                <Play size={12} fill="currentColor" />
                                {isAvailable && isNext
                                  ? t.continueLabel
                                  : t.startLabel}
                              </>
                            )}
                            <Chevron size={14} />
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
