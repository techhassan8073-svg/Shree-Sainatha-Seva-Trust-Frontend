import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import SiteLayout from './components/SiteLayout.jsx';
import Splash from './components/Splash.jsx';
import Home from './pages/Home.jsx';
import Donate from './pages/Donate.jsx';
import NotFound from './pages/NotFound.jsx';

// Admin pages are loaded only when visited, keeping the public site fast.
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin.jsx'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout.jsx'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard.jsx'));
const Donations = lazy(() => import('./pages/admin/Donations.jsx'));
const Admins = lazy(() => import('./pages/admin/Admins.jsx'));
const Settings = lazy(() => import('./pages/admin/Settings.jsx'));
const Receipt = lazy(() => import('./pages/admin/Receipt.jsx'));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80); return; }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const location = useLocation();
  // Welcome screen on every page load / refresh of the public site (not on in-site navigation, not on admin).
  const [splash, setSplash] = useState(() => !location.pathname.startsWith('/admin'));
  const endSplash = useCallback(() => setSplash(false), []);

  return (
    <>
      <AnimatePresence>{splash && <Splash key="splash" onDone={endSplash} />}</AnimatePresence>
      {/* The site mounts as the splash fades, so the hero animation plays right after it */}
      {!splash && <>
      <ScrollManager />
      <Suspense fallback={<div className="page-loader"><span className="loader-diya" /></div>}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname.startsWith('/admin') ? 'admin' : location.pathname}>
            <Route element={<SiteLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/donate" element={<Donate />} />
            </Route>
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/receipt/:id" element={<Receipt />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="donations" element={<Donations />} />
              <Route path="admins" element={<Admins />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
      </>}
    </>
  );
}
