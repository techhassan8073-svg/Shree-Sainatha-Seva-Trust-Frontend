import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Flame, Hourglass, HandHeart } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

const icons = [Flame, Hourglass, HandHeart];

export default function About() {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 90]);

  return (
    <section className="section about" id="about" ref={ref}>
      <div className="container about__grid">
        <div className="about__media">
          <motion.div className="about__img about__img--main" style={{ y: y1 }}>
            <img src="/images/temple-interior.jpg" alt={t.gallery.captions.interior} loading="lazy" />
          </motion.div>
          <motion.div className="about__img about__img--float" style={{ y: y2 }}>
            <img src="/images/temple-front.jpg" alt={t.gallery.captions.front} loading="lazy" />
          </motion.div>
          <div className="about__badge">
            <span className="om">ॐ</span>
            <span>{t.hero.chant}</span>
          </div>
        </div>

        <div className="about__text">
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} align="left" />
          <Reveal as="p" className="lead" delay={0.1}>{t.about.p1}</Reveal>
          <Reveal as="p" delay={0.2}>{t.about.p2}</Reveal>

          <div className="pillars">
            {t.about.pillars.map((p, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={p.title} className="pillar" delay={0.15 * i + 0.2}>
                  <span className="pillar__icon"><Icon size={22} /></span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal as="blockquote" className="quote" delay={0.3}>
            <p>{t.about.quote}</p>
            <cite>{t.about.quoteBy}</cite>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
