// Small shared pieces for the admin pages.
export const PURPOSE_LABELS = {
  temple_construction: 'Temple construction',
  annadanam: 'Annadanam',
  general: 'General fund',
  seva: 'Seva / Pooja',
  other: 'Other',
};

export function StatusBadge({ status }) {
  return <span className={`badge badge--${status}`}>{status}</span>;
}

export function StatCard({ label, value, sub, tone = 'default', icon: Icon }) {
  return (
    <div className={`stat-card stat-card--${tone}`}>
      {Icon && <span className="stat-card__icon"><Icon size={20} /></span>}
      <span className="stat-card__label">{label}</span>
      <strong className="stat-card__value">{value}</strong>
      {sub && <span className="stat-card__sub">{sub}</span>}
    </div>
  );
}
