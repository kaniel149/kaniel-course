import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, ArrowLeft, Sparkles } from 'lucide-react';
import { useLang } from '../../hooks/useLang';
import { validateAccessCode } from '../../config/accessCodes';
import { initProgress, isAuthenticated } from '../../utils/progress';
import { Button } from '../ui/Button';
import { LANDING_PAGE_URL } from '../../config/links';

export function AccessPage() {
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      navigate(`/${lang}/dashboard`, { replace: true });
    }
  }, [lang, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    setLoading(true);
    setError(false);

    // Small delay for UX
    await new Promise((r) => setTimeout(r, 400));

    const isValid = await validateAccessCode(code);
    setLoading(false);

    if (isValid) {
      initProgress(code.trim().toUpperCase());
      navigate(`/${lang}/dashboard`);
    } else {
      setError(true);
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
    }
  };

  const isRtl = t.dir === 'rtl';

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center px-4" dir={t.dir}>
      {/* Background gradient orb */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-[120px]" />
      </div>

      <motion.div
        className={`w-full max-w-md relative ${shaking ? 'animate-shake' : ''}`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Logo */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 mb-6">
            <Sparkles className="text-brand-accent" size={28} />
          </div>
          <h1 className={`text-3xl sm:text-4xl font-bold mb-3 ${t.fontFamily}`}>
            {t.accessTitle}
          </h1>
          <p className={`text-brand-muted text-base ${t.fontFamily}`}>
            {t.accessSubtitle}
          </p>
        </motion.div>

        {/* Form card */}
        <motion.div
          className="glass-card p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="relative">
                <KeyRound
                  className={`absolute top-1/2 -translate-y-1/2 text-brand-muted ${
                    isRtl ? 'right-4' : 'left-4'
                  }`}
                  size={18}
                />
                <input
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setError(false);
                  }}
                  placeholder={t.accessPlaceholder}
                  className={`w-full bg-brand-card border ${
                    error ? 'border-red-500' : 'border-brand-border'
                  } rounded-xl py-3.5 ${
                    isRtl ? 'pr-12 pl-4' : 'pl-12 pr-4'
                  } text-brand-text placeholder:text-brand-muted/50 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/30 transition-all text-base ${t.fontFamily}`}
                  autoFocus
                  autoComplete="off"
                  dir="ltr"
                />
              </div>
              <AnimatePresence>
                {error && (
                  <motion.p
                    className={`text-red-400 text-sm mt-2 ${t.fontFamily}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    {t.accessError}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <Button
              type="submit"
              fullWidth
              size="lg"
              disabled={loading || !code.trim()}
              className={t.fontFamily}
            >
              {loading ? (
                <motion.div
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
              ) : (
                <>
                  {t.accessButton}
                  <ArrowLeft
                    size={18}
                    className={isRtl ? '' : 'rotate-180'}
                  />
                </>
              )}
            </Button>
          </form>
        </motion.div>

        {/* Get code link */}
        <motion.div
          className="text-center mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p className={`text-brand-muted text-sm ${t.fontFamily}`}>
            {t.accessNoCode}{' '}
            <a
              href={LANDING_PAGE_URL[lang]}
              className="text-brand-accent hover:underline font-medium"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.accessGetCode}
            </a>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
