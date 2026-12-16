import { MapPin, Phone, MessageCircle, Navigation, Mail } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { site, mapEmbedUrl, mapLinkUrl } from '../data/site.js';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Contact() {
  const { t } = useLang();
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} />
        <Reveal className="landmark">
          <figure className="landmark__figure">
            <img src="/images/sairam-nagara-arch.jpg" alt={t.contact.landmarkTitle} loading="lazy" />
            <figcaption className="landmark__caption">
              <span className="landmark__tag"><MapPin size={14} /> {t.contact.landmarkTag}</span>
              <h3>{t.contact.landmarkTitle}</h3>
              <p>{t.contact.landmarkText}</p>
            </figcaption>
          </figure>
        </Reveal>
        <div className="contact__grid">
          <Reveal className="contact__map" x={-40} y={0}>
            <iframe title="Map" src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </Reveal>
          <Reveal className="contact__card" x={40} y={0}>
            <div className="contact__row">
              <span className="contact__icon"><MapPin /></span>
              <div>
                <h3>{t.contact.addressTitle}</h3>
                {t.contact.address.map((l) => <p key={l}>{l}</p>)}
              </div>
            </div>
            <div className="contact__row">
              <span className="contact__icon"><Phone /></span>
              <div>
                <h3>{t.contact.phoneTitle}</h3>
                {site.phones.map((p) => <p key={p}><a href={`tel:+91${p}`}>+91 {p}</a></p>)}
              </div>
            </div>
            {site.email && (
              <div className="contact__row">
                <span className="contact__icon"><Mail /></span>
                <div><h3>{t.contact.emailTitle}</h3><p><a className="contact__email" href={`mailto:${site.email}`}>{site.email}</a></p></div>
              </div>
            )}
            <div className="contact__actions">
              <a className="btn btn--maroon" href={mapLinkUrl} target="_blank" rel="noreferrer"><Navigation size={18} /> {t.contact.directions}</a>
              <a className="btn btn--whatsapp" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={18} /> {t.contact.whatsapp}</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
