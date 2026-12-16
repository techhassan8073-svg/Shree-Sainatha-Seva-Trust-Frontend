import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../i18n/LanguageContext.jsx';
import { Mandala } from './Ornaments.jsx';
import Embers from './Embers.jsx';

export const SPLASH_MS = 2000;

// Full-screen welcome shown for ~2 seconds on the first visit of a browser session.
export default function Splash({ onDone }) {
  const { t, lang } = useLang();
  const kn = lang === 'kn';

  useEffect(() => {
    // Start loading the hero image while the splash is on screen.
    const img = new Image();
    img.src = '/images/temple-night.jpg';
    document.body.style.overflow = 'hidden';
    const id = setTimeout(onDone, SPLASH_MS);
    return () => { clearTimeout(id); document.body.style.overflow = ''; };
  }, [onDone]);

  return (
    <motion.div
      className="splash"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(6px)' }}
      transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
      role="status"
      aria-label={t.trustName}
    >
      <Embers count={26} />
      <div className="splash__rays" aria-hidden="true" />

      <div className="splash__center">
        <motion.div
          className="splash__glow"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: [0, 1, 0.7, 1], scale: [0.4, 1.1, 1, 1.06] }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
        <motion.div
          className="splash__ring"
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Mandala className="splash__mandala" />
        </motion.div>
        <motion.div
          className="splash__medallion"
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src="/images/saibaba.jpg" alt="Shri Sai Baba" />
          <span className="splash__shine" />
        </motion.div>
      </div>

      <motion.p
        className="splash__chant"
        initial={{ opacity: 0, y: 14, letterSpacing: kn ? '0.02em' : '0.5em' }}
        animate={{ opacity: 1, y: 0, letterSpacing: kn ? '0.02em' : '0.2em' }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        <span className="om">ॐ</span> {t.hero.chant}
      </motion.p>
      <motion.p
        className="splash__name"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.55 }}
      >
        {t.trustName}
      </motion.p>
      <motion.span
        className="splash__bar"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: SPLASH_MS / 1000, ease: 'linear' }}
      />
    </motion.div>
  );
}
