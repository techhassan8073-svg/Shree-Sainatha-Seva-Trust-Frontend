import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { site } from '../data/site.js';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Gallery() {
  const { t } = useLang();
  const items = site.gallery;
  const [index, setIndex] = useState(null);
  const [dir, setDir] = useState(1);

  const go = useCallback((step) => {
    setDir(step);
    setIndex((i) => (i + step + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [index, go]);

  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} subtitle={t.vision.renderNote} />
        <div className="gallery__grid">
          {items.map((it, i) => (
            <Reveal key={it.src} className={`gallery__item ${it.wide ? 'gallery__item--wide' : ''}`} delay={i * 0.1}>
              <button type="button" onClick={() => { setDir(1); setIndex(i); }} aria-label={t.gallery.captions[it.key]}>
                <img src={it.src} alt={t.gallery.captions[it.key]} loading="lazy" />
                <span className="gallery__caption">
                  <span>{t.gallery.captions[it.key]}</span>
                  <Maximize2 size={18} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIndex(null)}
            role="dialog"
            aria-modal="true"
          >
            <button className="lightbox__close" onClick={() => setIndex(null)} aria-label={t.gallery.close}><X /></button>
            <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous"><ChevronLeft size={32} /></button>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                className="lightbox__figure"
                onClick={(e) => e.stopPropagation()}
                custom={dir}
                initial={{ opacity: 0, x: dir * 80, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir * -80, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <img src={items[index].src} alt={t.gallery.captions[items[index].key]} />
                <figcaption>{t.gallery.captions[items[index].key]} · {index + 1}/{items.length}</figcaption>
              </motion.figure>
            </AnimatePresence>
            <button className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next"><ChevronRight size={32} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
