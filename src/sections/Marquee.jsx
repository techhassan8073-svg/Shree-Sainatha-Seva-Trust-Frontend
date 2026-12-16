import { useLang } from '../i18n/LanguageContext.jsx';

export default function Marquee() {
  const { t } = useLang();
  const items = [...t.marquee, ...t.marquee];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <div className="marquee__group" key={k}>
            {items.map((m, i) => (
              <span className="marquee__item" key={`${k}-${i}`}>{m}<span className="marquee__dot">✦</span></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
