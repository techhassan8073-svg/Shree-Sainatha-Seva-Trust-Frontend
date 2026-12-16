import Reveal from './Reveal.jsx';
import { Divider } from './Ornaments.jsx';

export default function SectionHeading({ eyebrow, title, subtitle, light = false, align = 'center' }) {
  return (
    <Reveal className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      <Divider light={light} />
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}
