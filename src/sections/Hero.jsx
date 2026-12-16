import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { HeartHandshake, ChevronDown } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { Mandala } from '../components/Ornaments.jsx';
import Embers from '../components/Embers.jsx';

const word = {
  hidden: { opacity: 0, y: '110%', rotate: 4 },
  show: (i) => ({ opacity: 1, y: 0, rotate: 0, transition: { delay: 0.5 + i * 0.09, duration: 0.9, ease: [0.22, 1, 0.36, 1] } }),
};

function SplitLine({ text, offset = 0, className }) {
  return (
    <span className={`split-line ${className || ''}`}>
      {text.split(' ').map((w, i) => (
        <span className="split-word" key={`${w}-${i}`}>
          <motion.span custom={offset + i} variants={word} initial="hidden" animate="show">{w}</motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { t, lang } = useLang();
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '30%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-40%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const words1 = t.hero.title1.split(' ').length;

  return (
    <section className="hero" ref={ref} id="home">
      <motion.div className="hero__bg" style={{ y: bgY }}>
        <div className="hero__img" style={{ backgroundImage: 'url(/images/temple-night.jpg)' }} />
      </motion.div>
      <div className="hero__overlay" />
      <Embers count={34} />
      <Mandala className="hero__mandala" />

      <motion.div className="container hero__content" style={{ y: contentY, opacity: fade }} key={lang}>
        <motion.p
          className="hero__chant"
          initial={{ opacity: 0, scale: 0.8, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, scale: 1, letterSpacing: lang === 'kn' ? '0.04em' : '0.25em' }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        >
          <span className="om">ॐ</span> {t.hero.chant}
        </motion.p>
        <motion.p className="hero__eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}>
          {t.hero.eyebrow}
        </motion.p>
        <h1 className="hero__title">
          <SplitLine text={t.hero.title1} />
          <SplitLine text={t.hero.title2} offset={words1} className="gold-text" />
        </h1>
        <motion.p className="hero__subtitle" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9 }}>
          {t.hero.subtitle}
        </motion.p>
        <motion.div className="hero__ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.9 }}>
          <Link to="/donate" className="btn btn--gold btn--lg btn--glow">
            <HeartHandshake size={20} /> {t.hero.ctaDonate}
          </Link>
          <Link to="/#vision" className="btn btn--ghost btn--lg">{t.hero.ctaExplore}</Link>
        </motion.div>
      </motion.div>

      <motion.a href="#about" className="hero__scroll" style={{ opacity: fade }} aria-label={t.hero.scroll}>
        <span>{t.hero.scroll}</span>
        <ChevronDown size={18} />
      </motion.a>
    </section>
  );
}
