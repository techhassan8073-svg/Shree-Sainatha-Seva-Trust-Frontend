import { motion } from 'framer-motion';
import { useLang } from '../i18n/LanguageContext.jsx';

export default function LanguageToggle({ compact = false }) {
  const { lang, setLang, t } = useLang();
  return (
    <div className={`lang-toggle ${compact ? 'lang-toggle--compact' : ''}`} role="group" aria-label={t.lang.label}>
      {[['en', 'EN'], ['kn', 'ಕನ್ನಡ']].map(([code, label]) => (
        <button
          key={code}
          type="button"
          className={`lang-toggle__btn ${lang === code ? 'is-active' : ''}`}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          lang={code}
        >
          {lang === code && (
            <motion.span layoutId="lang-pill" className="lang-toggle__pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
          )}
          <span className="lang-toggle__label">{label}</span>
        </button>
      ))}
    </div>
  );
}
