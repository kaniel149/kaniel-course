import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Award,
  Download,
  Rocket,
  Star,
  Instagram,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import { useLang } from '../../hooks/useLang';
import {
  isAuthenticated,
  isCourseComplete,
  getProgress,
  setStudentName,
} from '../../utils/progress';
import { downloadCertificate } from '../../utils/certificate';
import { BOOTCAMP_URL, RATE_COURSE_URL, INSTAGRAM_URL } from '../../config/links';
import { Button } from '../ui/Button';
import { Confetti } from '../ui/Confetti';

export function CompletionPage() {
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(false);
  const [name, setName] = useState('');
  const progress = getProgress();
  const isRtl = t.dir === 'rtl';

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate(`/${lang}/login`, { replace: true });
      return;
    }
    if (!isCourseComplete()) {
      navigate(`/${lang}/dashboard`, { replace: true });
      return;
    }
    setShowConfetti(true);
    if (progress?.studentName) {
      setName(progress.studentName);
    }
  }, [lang, navigate, progress?.studentName]);

  const completedDate = progress?.completedAt
    ? new Date(progress.completedAt).toLocaleDateString(
        lang === 'he' ? 'he-IL' : lang === 'es' ? 'es-ES' : 'en-US',
        { year: 'numeric', month: 'long', day: 'numeric' }
      )
    : new Date().toLocaleDateString();

  const handleNameChange = (newName: string) => {
    setName(newName);
    setStudentName(newName);
  };

  const handleDownloadCert = () => {
    if (!name.trim()) return;
    downloadCertificate(name, completedDate, lang);
  };

  return (
    <div className="min-h-screen bg-brand-bg" dir={t.dir}>
      <Confetti active={showConfetti} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
        {/* Back to dashboard */}
        <motion.button
          onClick={() => navigate(`/${lang}/dashboard`)}
          className={`flex items-center gap-2 text-brand-muted hover:text-brand-text text-sm mb-8 ${t.fontFamily}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {isRtl ? <ArrowLeft size={16} className="rotate-180" /> : <ArrowLeft size={16} />}
          {t.navDashboard}
        </motion.button>

        {/* Celebration header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-brand-success/15 mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
          >
            <Award className="text-brand-success" size={40} />
          </motion.div>
          <h1
            className={`text-3xl sm:text-4xl font-bold mb-3 ${t.fontFamily}`}
          >
            {t.congratsTitle}
          </h1>
          <p className={`text-brand-muted text-lg ${t.fontFamily}`}>
            {t.congratsSubtitle}
          </p>
        </motion.div>

        {/* What you learned */}
        <motion.div
          className="glass-card p-6 sm:p-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className={`text-xl font-bold mb-5 ${t.fontFamily}`}>
            {t.whatYouLearned}
          </h2>
          <div className="space-y-3">
            {t.learnedItems.map((item, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: isRtl ? 15 : -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <CheckCircle2
                  className="text-brand-success flex-shrink-0 mt-0.5"
                  size={18}
                />
                <span className={`text-brand-muted ${t.fontFamily}`}>
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certificate */}
        <motion.div
          className="glass-card overflow-hidden mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {/* Certificate preview */}
          <div className="bg-gradient-to-br from-brand-surface to-brand-card p-8 sm:p-12 text-center border-b border-brand-border/30">
            <div className="text-brand-accent font-bold text-lg tracking-widest mb-2">
              KANIEL
            </div>
            <div className="w-16 h-0.5 bg-brand-accent mx-auto mb-4" />
            <p className="text-brand-muted text-xs tracking-widest uppercase mb-1">
              {t.certificateTitle}
            </p>
            <p className="text-brand-accent font-semibold text-lg mb-6">
              {t.certificateSubtitle}
            </p>
            <p className="text-brand-muted text-xs mb-2">
              {t.completedOn}
            </p>
            <p
              className={`text-2xl sm:text-3xl font-bold mb-1 ${
                name ? 'text-brand-text' : 'text-brand-muted/30'
              } ${t.fontFamily}`}
            >
              {name || t.enterYourName}
            </p>
            <p className="text-brand-muted text-sm mt-4">{completedDate}</p>
          </div>

          {/* Certificate form */}
          <div className="p-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder={t.enterYourName}
                className={`flex-1 bg-brand-card border border-brand-border rounded-xl px-4 py-3 text-brand-text placeholder:text-brand-muted/40 focus:outline-none focus:border-brand-accent transition-colors ${t.fontFamily}`}
              />
              <Button
                onClick={handleDownloadCert}
                disabled={!name.trim()}
                icon={<Download size={18} />}
                className={t.fontFamily}
              >
                {t.downloadCertificate}
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Next steps */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className={`text-xl font-bold mb-5 ${t.fontFamily}`}>
            {t.nextStepsTitle}
          </h2>
          <div className="space-y-3">
            <a
              href={BOOTCAMP_URL[lang]}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-5 flex items-center gap-4 hover:border-brand-accent/30 transition-all group cursor-pointer block"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-accent/20 transition-colors">
                <Rocket className="text-brand-accent" size={22} />
              </div>
              <div className="flex-1">
                <p className={`font-semibold mb-0.5 ${t.fontFamily}`}>
                  {t.joinBootcamp}
                </p>
                <p className={`text-sm text-brand-muted ${t.fontFamily}`}>
                  999 NIS / $270 / 250 EUR
                </p>
              </div>
            </a>

            <a
              href={RATE_COURSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-5 flex items-center gap-4 hover:border-brand-border transition-all group cursor-pointer block"
            >
              <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-500/20 transition-colors">
                <Star className="text-yellow-500" size={22} />
              </div>
              <div className="flex-1">
                <p className={`font-semibold mb-0.5 ${t.fontFamily}`}>
                  {t.rateCourse}
                </p>
              </div>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-5 flex items-center gap-4 hover:border-brand-border transition-all group cursor-pointer block"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-pink-500/20 transition-colors">
                <Instagram className="text-pink-500" size={22} />
              </div>
              <div className="flex-1">
                <p className={`font-semibold mb-0.5 ${t.fontFamily}`}>
                  {t.shareInstagram}
                </p>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
