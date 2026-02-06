import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Gift, ArrowLeft } from 'lucide-react';
import { useLang } from '../../hooks/useLang';
import { isAuthenticated } from '../../utils/progress';
import { Button } from '../ui/Button';

export function ResourcesPage() {
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const isRtl = t.dir === 'rtl';

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate(`/${lang}/login`, { replace: true });
    }
  }, [lang, navigate]);

  return (
    <div className="min-h-screen bg-brand-bg" dir={t.dir}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Back */}
        <motion.button
          onClick={() => navigate(`/${lang}/dashboard`)}
          className={`flex items-center gap-2 text-brand-muted hover:text-brand-text text-sm mb-8 ${t.fontFamily}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {isRtl ? <ArrowLeft size={16} className="rotate-180" /> : <ArrowLeft size={16} />}
          {t.navDashboard}
        </motion.button>

        {/* Header */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className={`text-2xl sm:text-3xl font-bold mb-2 ${t.fontFamily}`}>
            {t.resourcesTitle}
          </h1>
          <p className={`text-brand-muted ${t.fontFamily}`}>
            {t.resourcesSubtitle}
          </p>
        </motion.div>

        {/* Resources list */}
        <div className="space-y-4 mb-10">
          {t.resources.map((resource, index) => {
            const lesson = t.lessons.find((l) => l.id === resource.lessonId);

            return (
              <motion.div
                key={resource.filename}
                className="glass-card p-5 sm:p-6"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * index }}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-brand-card flex items-center justify-center text-xl flex-shrink-0">
                    {resource.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-brand-muted font-medium">
                        {t.lessonLabel} {resource.lessonId}
                        {lesson ? ` - ${lesson.title}` : ''}
                      </span>
                    </div>
                    <h3
                      className={`font-semibold text-base mb-1 ${t.fontFamily}`}
                    >
                      {resource.title}
                    </h3>
                    <p
                      className={`text-sm text-brand-muted leading-relaxed mb-3 ${t.fontFamily}`}
                    >
                      {resource.description}
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={<Download size={14} />}
                      className={t.fontFamily}
                      onClick={() => {
                        // Placeholder - would link to actual files
                        alert(`Download: ${resource.filename}`);
                      }}
                    >
                      {t.downloadButton}
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bonus resource */}
        <motion.div
          className="glass-card p-6 sm:p-8 border-brand-accent/30 accent-glow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-brand-accent/15 flex items-center justify-center flex-shrink-0">
              <Gift className="text-brand-accent" size={26} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-brand-accent uppercase tracking-wider">
                  {t.bonusLabel}
                </span>
              </div>
              <h3 className={`font-bold text-lg mb-2 ${t.fontFamily}`}>
                {t.bonusTitle}
              </h3>
              <p
                className={`text-sm text-brand-muted leading-relaxed mb-4 ${t.fontFamily}`}
              >
                {t.bonusDescription}
              </p>
              <Button
                variant="primary"
                size="md"
                icon={<Download size={16} />}
                className={t.fontFamily}
                onClick={() => {
                  alert('Download: 50-ai-business-prompts.pdf');
                }}
              >
                {t.downloadButton}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
