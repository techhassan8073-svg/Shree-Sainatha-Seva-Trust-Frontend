import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Check, Loader, Circle } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { site } from '../data/site.js';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';

const statusIcon = { done: Check, active: Loader, upcoming: Circle };

export default function Timeline() {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section className="section timeline-section" id="journey">
      <div className="container">
        <SectionHeading eyebrow={t.timeline.eyebrow} title={t.timeline.title} />
        <div className="timeline" ref={ref}>
          <div className="timeline__track"><motion.div className="timeline__line" style={{ scaleY }} /></div>
          {t.timeline.steps.map((s, i) => {
            const status = site.timeline[i] || 'upcoming';
            const Icon = statusIcon[status];
            return (
              <div className={`timeline__item timeline__item--${i % 2 ? 'right' : 'left'} is-${status}`} key={s.title}>
                <span className="timeline__dot"><Icon size={16} /></span>
                <Reveal className="timeline__card" x={i % 2 ? 40 : -40} y={0}>
                  <span className={`chip chip--${status}`}>{t.timeline.status[status]}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
