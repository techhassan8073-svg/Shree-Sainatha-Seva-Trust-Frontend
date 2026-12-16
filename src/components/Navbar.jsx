import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, HeartHandshake } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import LanguageToggle from './LanguageToggle.jsx';
import { DiyaLogo } from './Ornaments.jsx';

const sections = ['about', 'vision', 'gallery', 'trustees', 'contact'];

export default function Navbar() {
  const { t } = useLang();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const solid = scrolled || pathname !== '/';

  return (
    <header className={`nav ${solid ? 'nav--solid' : ''}`}>
      <motion.div className="nav__progress" style={{ scaleX: progress }} />
      <div className="container nav__inner">
        <Link to="/" className="brand" aria-label={t.trustName}>
          <DiyaLogo size={38} />
          <span className="brand__text">
            <span className="brand__name">{t.trustName}</span>
            <span className="brand__place">{t.place}</span>
          </span>
        </Link>

        <nav className="nav__links" aria-label="Main">
          {sections.map((id) => (
            <Link key={id} to={`/#${id}`} className="nav__link">{t.nav[id]}</Link>
          ))}
        </nav>

        <div className="nav__actions">
          <LanguageToggle />
          <NavLink to="/donate" className="btn btn--gold btn--sm nav__donate">
            <HeartHandshake size={16} /> {t.nav.donate}
          </NavLink>
          <button className="nav__burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 36px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          >
            <nav>
              {['home', ...sections].map((id, i) => (
                <motion.div key={id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <Link to={id === 'home' ? '/' : `/#${id}`} onClick={() => setOpen(false)}>{t.nav[id]}</Link>
                </motion.div>
              ))}
            </nav>
            <LanguageToggle />
            <Link to="/donate" className="btn btn--gold btn--lg" onClick={() => setOpen(false)}>
              <HeartHandshake size={18} /> {t.nav.donate}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
