import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { LayoutDashboard, HandCoins, Settings as SettingsIcon, LogOut, ExternalLink, Menu, Users } from 'lucide-react';
import { api, auth } from '../../lib/api.js';
import { DiyaLogo } from '../../components/Ornaments.jsx';

const links = [
  { to: '/admin', end: true, label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/donations', label: 'Donations', icon: HandCoins },
  { to: '/admin/admins', label: 'Admins', icon: Users },
  { to: '/admin/settings', label: 'Settings', icon: SettingsIcon },
];

export default function AdminLayout() {
  const nav = useNavigate();
  const [me, setMe] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!auth.token) { nav('/admin/login', { replace: true }); return; }
    api.me().then(setMe).catch(() => nav('/admin/login', { replace: true }));
    const onLogout = () => nav('/admin/login', { replace: true });
    window.addEventListener('sst:logout', onLogout);
    return () => window.removeEventListener('sst:logout', onLogout);
  }, [nav]);

  const logout = () => { auth.clear(); nav('/admin/login', { replace: true }); };

  if (!me) return <div className="page-loader"><span className="loader-diya" /></div>;

  return (
    <div className={`admin ${open ? 'admin--open' : ''}`}>
      <aside className="admin__side">
        <Link to="/admin" className="admin__brand"><DiyaLogo size={34} /><span>Sainatha Trust<small>Admin</small></span></Link>
        <nav onClick={() => setOpen(false)}>
          {links.map(({ to, end, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={end} className="admin__link"><Icon size={18} /> {label}</NavLink>
          ))}
        </nav>
        <div className="admin__side-foot">
          <a href="/" target="_blank" rel="noreferrer" className="admin__link"><ExternalLink size={18} /> View website</a>
          <button className="admin__link" onClick={logout}><LogOut size={18} /> Log out</button>
        </div>
      </aside>
      <div className="admin__scrim" onClick={() => setOpen(false)} />
      <div className="admin__main">
        <header className="admin__top">
          <button className="admin__burger" onClick={() => setOpen(true)} aria-label="Menu"><Menu /></button>
          <span className="admin__hello">🙏 Om Sai Ram, <strong>{me.fullName || me.username}</strong></span>
        </header>
        <div className="admin__content"><Outlet context={{ me }} /></div>
      </div>
    </div>
  );
}
