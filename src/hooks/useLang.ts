import { useParams, useNavigate } from 'react-router-dom';
import { Lang, getTranslations, Translations, detectLanguage } from '../i18n';
import { useEffect } from 'react';

export function useLang(): { lang: Lang; t: Translations; switchLang: (l: Lang) => void } {
  const { lang } = useParams<{ lang: string }>();
  const navigate = useNavigate();

  const validLang: Lang = (lang === 'he' || lang === 'en' || lang === 'es') ? lang : 'en';
  const t = getTranslations(validLang);

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = validLang;
  }, [validLang, t.dir]);

  const switchLang = (newLang: Lang) => {
    const currentPath = window.location.hash.replace(`#/${validLang}`, `#/${newLang}`);
    navigate(currentPath.replace('#', '') || `/${newLang}/dashboard`);
  };

  return { lang: validLang, t, switchLang };
}

export function getDefaultLang(): Lang {
  return detectLanguage();
}
