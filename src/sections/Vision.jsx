import { motion } from 'framer-motion';
import { Landmark, Sparkles, DoorOpen, LayoutGrid, Flame, Users } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { Mandala } from '../components/Ornaments.jsx';

const icons = [Landmark, Sparkles, DoorOpen, LayoutGrid, Flame, Users];

export default function Vision() {
  const { t } = useLang();
  return (
    <section className="section vision" id="vision">
      <Mandala className="vision__mandala" />
      <div className="container">
        <SectionHeading eyebrow={t.vision.eyebrow} title={t.vision.title} subtitle={t.vision.intro} light />

        <Reveal className="vision__showcase">
          <motion.img
            src="/images/temple-front.jpg"
            alt={t.gallery.captions.front}
            loading="lazy"
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="vision__frame" />
          <span className="vision__note">{t.vision.renderNote}</span>
        </Reveal>

        <div className="features">
          {t.vision.features.map((f, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={f.title} className="feature" delay={(i % 3) * 0.12}>
                <motion.div className="feature__inner" whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                  <span className="feature__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="feature__icon"><Icon size={26} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
