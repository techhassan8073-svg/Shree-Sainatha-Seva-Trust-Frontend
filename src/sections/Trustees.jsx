import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, Mail, MapPin, Briefcase, CalendarDays, MessageCircle, X, ChevronRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { site } from '../data/site.js';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';

const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

// Picks the Kannada or English version of a field, falling back to the other if one is empty.
const pick = (m, key, lang) => (lang === 'kn' ? m[`${key}Kn`] || m[`${key}En`] : m[`${key}En`] || m[`${key}Kn`]) || '';

function Avatar({ m, name, size = 'md' }) {
  return (
    <div className={`trustee__avatar trustee__avatar--${size}`}>
      <span className="trustee__ring" />
      {m.photo ? <img src={m.photo} alt={name} loading="lazy" /> : <span className="trustee__initials">{initials(m.nameEn)}</span>}
    </div>
  );
}

function TrusteeModal({ m, onClose }) {
  const { t, lang } = useLang();
  const d = t.trustees.details;
  const name = pick(m, 'name', lang);
  const about = [].concat(pick(m, 'about', lang) || []).filter(Boolean);
  const tagline = pick(m, 'tagline', lang);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  const rows = [
    [Phone, d.phone, m.phone && <a href={`tel:+91${m.phone}`}>+91 {m.phone}</a>],
    [Mail, d.email, m.email && <a href={`mailto:${m.email}`}>{m.email}</a>],
    [MapPin, d.place, pick(m, 'place', lang)],
    [Briefcase, d.occupation, pick(m, 'occupation', lang)],
    [CalendarDays, d.since, m.since],
  ].filter(([, , v]) => v);

  return (
    <motion.div className="tmodal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        className="tmodal__card"
        role="dialog"
        aria-modal="true"
        aria-label={name}
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="tmodal__close" onClick={onClose} aria-label={d.close}><X size={20} /></button>
        <div className="tmodal__head">
          <Avatar m={m} name={name} size="lg" />
          <h3>{name}</h3>
          <p className="trustee__role">{t.trustees.roles[m.role] || m.role}</p>
          {tagline && <p className="tmodal__tagline">{tagline}</p>}
        </div>

        <div className="tmodal__body">
          {rows.length > 0 && (
            <dl className="tmodal__rows">
              {rows.map(([Icon, label, value]) => (
                <div key={label}>
                  <dt><Icon size={16} /> {label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {about.length > 0 && (
            <div className="tmodal__about">
              {about.map((block, i) => (typeof block === 'string' ? <p key={i}>{block}</p> : (
                <div key={i} className="tmodal__list">
                  {block.heading && <h4>{block.heading}</h4>}
                  <ul>
                    {block.items.map(([title, text]) => (
                      <li key={title}>{title && <strong>{title}: </strong>}{text}</li>
                    ))}
                  </ul>
                </div>
              )))}
            </div>
          )}
          {about.length === 0 && rows.length <= 1 && <p className="muted small tmodal__pending">{t.trustees.pending}</p>}
        </div>

        {m.phone && (
          <div className="tmodal__actions">
            <a className="btn btn--maroon btn--sm" href={`tel:+91${m.phone}`}><Phone size={16} /> {d.call}</a>
            <a className="btn btn--whatsapp btn--sm" href={`https://wa.me/91${m.phone}`} target="_blank" rel="noreferrer"><MessageCircle size={16} /> {d.whatsapp}</a>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Trustees() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(null);

  return (
    <section className="section trustees" id="trustees">
      <div className="container">
        <SectionHeading eyebrow={t.trustees.eyebrow} title={t.trustees.title} subtitle={t.trustees.subtitle} />
        <div className="trustees__grid">
          {site.trustees.map((m, i) => {
            const name = pick(m, 'name', lang);
            return (
              <Reveal key={i} delay={i * 0.12}>
                <motion.button
                  type="button"
                  className="trustee"
                  onClick={() => setOpen(i)}
                  whileHover={{ y: -10 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  aria-haspopup="dialog"
                >
                  <Avatar m={m} name={name} />
                  <h3>{name}</h3>
                  <p className="trustee__role">{t.trustees.roles[m.role] || m.role}</p>
                  {pick(m, 'tagline', lang) && <p className="trustee__tagline">{pick(m, 'tagline', lang)}</p>}
                  {m.phone && <span className="trustee__phone"><Phone size={14} /> +91 {m.phone}</span>}
                  <span className="trustee__more">{t.trustees.view} <ChevronRight size={16} /></span>
                </motion.button>
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && <TrusteeModal key={open} m={site.trustees[open]} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}
