import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Clock,
  ChevronLeft,
  ChevronRight,
  Check,
  CheckCircle2,
  Lock,
  Menu,
  X,
} from 'lucide-react';
import { useLang } from '../../hooks/useLang';
import {
  isAuthenticated,
  isLessonUnlocked,
  isLessonCompleted,
  markLessonComplete,
  updateLastWatched,
  isCourseComplete,
} from '../../utils/progress';
import { Button } from '../ui/Button';
import { Confetti } from '../ui/Confetti';

export function LessonPage() {
  const { lang, t } = useLang();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const lessonId = parseInt(id || '1', 10);
  const [completed, setCompleted] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const lesson = t.lessons.find((l) => l.id === lessonId);
  const isRtl = t.dir === 'rtl';

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate(`/${lang}/login`, { replace: true });
      return;
    }

    if (!lesson || !isLessonUnlocked(lessonId)) {
      navigate(`/${lang}/dashboard`, { replace: true });
      return;
    }

    setCompleted(isLessonCompleted(lessonId));
    updateLastWatched(lessonId);
    setJustCompleted(false);
    window.scrollTo(0, 0);
  }, [lessonId, lang, navigate, lesson]);

  if (!lesson) return null;

  const handleMarkComplete = () => {
    if (completed) return;
    markLessonComplete(lessonId);
    setCompleted(true);
    setJustCompleted(true);

    // Navigate to completion or next lesson after a delay
    setTimeout(() => {
      if (isCourseComplete()) {
        navigate(`/${lang}/complete`);
      }
    }, 1500);
  };

  const prevLesson = lessonId > 1 ? t.lessons.find((l) => l.id === lessonId - 1) : null;
  const nextLesson = lessonId < 5 ? t.lessons.find((l) => l.id === lessonId + 1) : null;
  const nextIsUnlocked = nextLesson ? isLessonUnlocked(nextLesson.id) || completed : false;

  return (
    <div className="min-h-screen bg-brand-bg" dir={t.dir}>
      <Confetti active={justCompleted} />

      <div className="flex max-w-7xl mx-auto">
        {/* Main content */}
        <div className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Mobile sidebar toggle */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden mb-4 flex items-center gap-2 text-brand-muted hover:text-brand-text text-sm"
          >
            <Menu size={18} />
            <span className={t.fontFamily}>{t.lessonsTitle}</span>
          </button>

          {/* Video player area */}
          <motion.div
            className="w-full aspect-video rounded-2xl overflow-hidden video-placeholder border border-brand-border/30 mb-6 relative group"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Video placeholder content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-brand-accent/20 flex items-center justify-center mb-4 group-hover:bg-brand-accent/30 transition-colors cursor-pointer">
                <Play
                  size={36}
                  className={`text-brand-accent ${isRtl ? '' : 'ml-1'}`}
                  fill="currentColor"
                />
              </div>
              <p className={`text-brand-muted text-sm ${t.fontFamily}`}>
                {t.videoComingSoon}
              </p>
              <p className="text-brand-muted/50 text-xs mt-1">
                {lesson.duration}
              </p>
            </div>

            {/* Lesson number badge */}
            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-brand-bg/80 backdrop-blur-sm text-xs font-semibold text-brand-muted border border-brand-border/30">
              {t.lessonLabel} {lesson.id} {t.lessonOf} {t.lessons.length}
            </div>
          </motion.div>

          {/* Lesson info */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{lesson.icon}</span>
              <div className="flex items-center gap-2 text-brand-muted text-sm">
                <Clock size={14} />
                {lesson.duration}
              </div>
            </div>
            <h1 className={`text-2xl sm:text-3xl font-bold mb-3 ${t.fontFamily}`}>
              {lesson.title}
            </h1>
            <p className={`text-brand-muted text-base leading-relaxed ${t.fontFamily}`}>
              {lesson.longDescription}
            </p>
          </motion.div>

          {/* Mark complete button */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {completed ? (
                <motion.div
                  key="completed"
                  className={`flex items-center gap-3 py-4 px-6 rounded-xl bg-brand-success/10 border border-brand-success/20 ${t.fontFamily}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    className="animate-check-pop"
                    initial={justCompleted ? { scale: 0 } : {}}
                    animate={{ scale: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 500,
                      damping: 15,
                    }}
                  >
                    <CheckCircle2
                      className="text-brand-success"
                      size={24}
                      strokeWidth={2.5}
                    />
                  </motion.div>
                  <span className="text-brand-success font-semibold">
                    {t.markedComplete}
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="mark"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Button
                    onClick={handleMarkComplete}
                    variant="primary"
                    size="lg"
                    fullWidth
                    icon={<Check size={20} strokeWidth={3} />}
                    className={`animate-pulse-glow ${t.fontFamily}`}
                  >
                    {t.markComplete}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Navigation */}
          <motion.div
            className="flex items-center justify-between gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {prevLesson ? (
              <Button
                onClick={() => navigate(`/${lang}/lesson/${prevLesson.id}`)}
                variant="ghost"
                size="sm"
                icon={
                  isRtl ? (
                    <ChevronRight size={16} />
                  ) : (
                    <ChevronLeft size={16} />
                  )
                }
                className={t.fontFamily}
              >
                {t.previousLesson}
              </Button>
            ) : (
              <div />
            )}

            {nextLesson ? (
              <Button
                onClick={() => navigate(`/${lang}/lesson/${nextLesson.id}`)}
                variant={nextIsUnlocked ? 'secondary' : 'ghost'}
                size="sm"
                disabled={!nextIsUnlocked}
                className={t.fontFamily}
              >
                {t.nextLesson}
                {isRtl ? (
                  <ChevronLeft size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}
              </Button>
            ) : completed ? (
              <Button
                onClick={() => navigate(`/${lang}/complete`)}
                variant="success"
                size="sm"
                className={t.fontFamily}
              >
                {t.congratsTitle}
                {isRtl ? (
                  <ChevronLeft size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}
              </Button>
            ) : (
              <div />
            )}
          </motion.div>
        </div>

        {/* Sidebar - Desktop */}
        <div className="hidden lg:block w-80 flex-shrink-0 border-s border-brand-border/30 bg-brand-surface/30">
          <div className="sticky top-16 p-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <h3 className={`text-sm font-semibold text-brand-muted mb-4 ${t.fontFamily}`}>
              {t.lessonsTitle}
            </h3>
            <div className="space-y-1.5">
              {t.lessons.map((l) => {
                const isActive = l.id === lessonId;
                const isComplete = isLessonCompleted(l.id);
                const isUnlocked = isLessonUnlocked(l.id);

                return (
                  <button
                    key={l.id}
                    onClick={() => {
                      if (isUnlocked || isComplete) {
                        navigate(`/${lang}/lesson/${l.id}`);
                      }
                    }}
                    disabled={!isUnlocked && !isComplete}
                    className={`w-full text-start flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-sm ${
                      isActive
                        ? 'bg-brand-accent/10 border border-brand-accent/30 text-brand-text'
                        : isComplete
                        ? 'hover:bg-brand-card text-brand-muted'
                        : isUnlocked
                        ? 'hover:bg-brand-card text-brand-muted'
                        : 'opacity-40 cursor-not-allowed text-brand-muted'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs ${
                        isComplete
                          ? 'bg-brand-success/15 text-brand-success'
                          : isActive
                          ? 'bg-brand-accent/15 text-brand-accent'
                          : 'bg-brand-card text-brand-muted'
                      }`}
                    >
                      {isComplete ? (
                        <Check size={14} strokeWidth={3} />
                      ) : !isUnlocked ? (
                        <Lock size={12} />
                      ) : (
                        <span>{l.id}</span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p
                        className={`truncate text-sm font-medium ${
                          isActive ? 'text-brand-text' : ''
                        } ${t.fontFamily}`}
                      >
                        {l.title}
                      </p>
                      <p className="text-xs text-brand-muted/60 mt-0.5">
                        {l.duration}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar - Mobile overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div
                className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSidebarOpen(false)}
              />
              <motion.div
                className={`fixed top-0 ${
                  isRtl ? 'left-0' : 'right-0'
                } bottom-0 w-80 bg-brand-surface z-50 lg:hidden overflow-y-auto`}
                initial={{ x: isRtl ? '-100%' : '100%' }}
                animate={{ x: 0 }}
                exit={{ x: isRtl ? '-100%' : '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              >
                <div className="p-4">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className={`font-semibold ${t.fontFamily}`}>
                      {t.lessonsTitle}
                    </h3>
                    <button
                      onClick={() => setSidebarOpen(false)}
                      className="p-2 hover:bg-brand-card rounded-lg"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {t.lessons.map((l) => {
                      const isActive = l.id === lessonId;
                      const isComplete = isLessonCompleted(l.id);
                      const isUnlocked = isLessonUnlocked(l.id);

                      return (
                        <button
                          key={l.id}
                          onClick={() => {
                            if (isUnlocked || isComplete) {
                              navigate(`/${lang}/lesson/${l.id}`);
                              setSidebarOpen(false);
                            }
                          }}
                          disabled={!isUnlocked && !isComplete}
                          className={`w-full text-start flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-sm ${
                            isActive
                              ? 'bg-brand-accent/10 border border-brand-accent/30 text-brand-text'
                              : isComplete
                              ? 'hover:bg-brand-card text-brand-muted'
                              : isUnlocked
                              ? 'hover:bg-brand-card text-brand-muted'
                              : 'opacity-40 cursor-not-allowed text-brand-muted'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs ${
                              isComplete
                                ? 'bg-brand-success/15 text-brand-success'
                                : isActive
                                ? 'bg-brand-accent/15 text-brand-accent'
                                : 'bg-brand-card text-brand-muted'
                            }`}
                          >
                            {isComplete ? (
                              <Check size={14} strokeWidth={3} />
                            ) : !isUnlocked ? (
                              <Lock size={12} />
                            ) : (
                              <span>{l.id}</span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`truncate text-sm font-medium ${t.fontFamily}`}>
                              {l.title}
                            </p>
                            <p className="text-xs text-brand-muted/60 mt-0.5">
                              {l.duration}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
