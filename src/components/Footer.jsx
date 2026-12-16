import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Lock } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { site } from '../data/site.js';
import { DiyaLogo, TempleSkyline } from './Ornaments.jsx';

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <TempleSkyline />
      <div className="footer__body">
        <div className="container footer__grid">
          <div>
            <div className="brand brand--footer">
              <DiyaLogo size={44} />
              <span className="brand__text">
                <span className="brand__name">{t.trustName}</span>
                <span className="brand__place">{t.place}</span>
              </span>
            </div>
            <p className="footer__tagline">{t.footer.tagline}</p>
            <p className="footer__chant">ॐ {t.hero.chant}</p>
          </div>
          <div>
            <h4>{t.footer.quick}</h4>
            <ul>
              {['about', 'vision', 'gallery', 'trustees', 'contact'].map((id) => (
                <li key={id}><Link to={`/#${id}`}>{t.nav[id]}</Link></li>
              ))}
              <li><Link to="/donate">{t.nav.donate}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t.footer.reach}</h4>
            <p className="footer__line"><MapPin size={16} /> <span>{t.contact.address.join(' ')}</span></p>
            {site.phones.map((p) => (
              <p className="footer__line" key={p}><Phone size={16} /> <a href={`tel:+91${p}`}>+91 {p}</a></p>
            ))}
            {site.email && (
              <p className="footer__line"><Mail size={16} /> <a className="footer__email" href={`mailto:${site.email}`}>{site.email}</a></p>
            )}
          </div>
        </div>
        <div className="container footer__bottom">
          <span>© {year} {t.trustName}. {t.footer.rights}</span>
          <span className="footer__blessing">{t.footer.blessing}</span>
          <Link to="/admin/login" className="footer__admin"><Lock size={12} /> {t.footer.admin}</Link>
        </div>
      </div>
    </footer>
  );
}
