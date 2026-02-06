import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, FolderDown, LogOut, Globe } from 'lucide-react';
import { useLang } from '../../hooks/useLang';
import { logout } from '../../utils/progress';
import { SUPPORTED_LANGS, LANG_FLAGS, Lang } from '../../i18n';
import { useState } from 'react';

export function Navbar() {
  const { lang, t, switchLang } = useLang();
  const navigate = useNavigate();
  const [showLangMenu, setShowLangMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate(`/${lang}/login`);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 bg-brand-bg/80 backdrop-blur-xl border-b border-brand-border/50"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate(`/${lang}/dashboard`)}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-lg bg-brand-accent flex items-center justify-center">
            <span className="text-white font-bold text-sm">K</span>
          </div>
          <span className={`font-bold text-lg hidden sm:inline ${t.fontFamily}`}>
            {t.courseName}
          </span>
        </button>

        {/* Nav links */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => navigate(`/${lang}/dashboard`)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-brand-muted hover:text-brand-text hover:bg-brand-surface transition-all"
          >
            <LayoutDashboard size={16} />
            <span className="hidden sm:inline">{t.navDashboard}</span>
          </button>

          <button
            onClick={() => navigate(`/${lang}/resources`)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-brand-muted hover:text-brand-text hover:bg-brand-surface transition-all"
          >
            <FolderDown size={16} />
            <span className="hidden sm:inline">{t.navResources}</span>
          </button>

          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-brand-muted hover:text-brand-text hover:bg-brand-surface transition-all"
            >
              <Globe size={16} />
              <span className="hidden sm:inline">{LANG_FLAGS[lang]}</span>
            </button>

            {showLangMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowLangMenu(false)}
                />
                <motion.div
                  className="absolute top-full mt-1 right-0 bg-brand-surface border border-brand-border rounded-xl shadow-2xl overflow-hidden z-50 min-w-[140px]"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {SUPPORTED_LANGS.map((l: Lang) => (
                    <button
                      key={l}
                      onClick={() => {
                        switchLang(l);
                        setShowLangMenu(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-brand-card transition-colors ${
                        l === lang
                          ? 'text-brand-accent font-semibold'
                          : 'text-brand-muted'
                      }`}
                    >
                      <span>{LANG_FLAGS[l]}</span>
                      <span>{l === 'he' ? 'עברית' : l === 'en' ? 'English' : 'Espanol'}</span>
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </div>

          <div className="w-px h-6 bg-brand-border mx-1 hidden sm:block" />

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-brand-muted hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">{t.navLogout}</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
