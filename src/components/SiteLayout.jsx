import { Outlet, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartHandshake } from 'lucide-react';
import { useEffect, useState } from 'react';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

function FloatingDonate() {
  const { t } = useLang();
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (pathname === '/donate') return null;
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fab"
          initial={{ opacity: 0, y: 40, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.8 }}
        >
          <Link to="/donate" className="btn btn--gold fab__btn">
            <HeartHandshake size={18} /> <span>{t.nav.donate}</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function SiteLayout() {
  const { lang } = useLang();
  return (
    <div className={`site lang-${lang}`}>
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Outlet />
      </motion.main>
      <Footer />
      <FloatingDonate />
    </div>
  );
}
