import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle2, IndianRupee, Users, ArrowRight } from 'lucide-react';
import { api } from '../../lib/api.js';
import { inr, fmtDate } from '../../lib/format.js';
import { StatCard, StatusBadge, PURPOSE_LABELS } from './ui.jsx';

export default function Dashboard() {
  const [s, setS] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.summary(), api.donations({ pageSize: 8 })])
      .then(([sum, list]) => { setS(sum); setRecent(list.items); })
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="form-error">{error}</p>;
  if (!s) return <p className="muted">Loading…</p>;

  const pct = s.goal ? Math.min(100, (s.verifiedAmount / s.goal) * 100) : 0;
  const monthName = (m) => new Date(`${m}-01`).toLocaleString('en-IN', { month: 'short', year: 'numeric' });

  return (
    <div className="admin-page">
      <h1 className="admin-title">Dashboard</h1>

      <div className="stat-grid">
        <StatCard icon={IndianRupee} tone="gold" label="Verified collection" value={inr(s.verifiedAmount)} sub={`${s.verifiedCount} donations`} />
        <StatCard icon={Clock} tone="warn" label="Awaiting verification" value={s.pendingCount} sub={`${inr(s.pendingAmount)} to check`} />
        <StatCard icon={Users} label="All submissions" value={s.totalCount} sub={`${s.last7Count} in the last 7 days`} />
        <StatCard icon={CheckCircle2} tone="ok" label="Goal reached" value={`${pct.toFixed(1)}%`} sub={`of ${inr(s.goal)}`} />
      </div>

      <div className="goal-bar"><span style={{ width: `${pct}%` }} /></div>

      {s.pendingCount > 0 && (
        <Link to="/admin/donations?status=pending" className="callout">
          <Clock size={18} /> {s.pendingCount} donation{s.pendingCount > 1 ? 's' : ''} waiting to be matched with your bank / UPI statement
          <ArrowRight size={16} />
        </Link>
      )}

      <div className="admin-cols">
        <section className="panel">
          <div className="panel__head"><h2>Latest submissions</h2><Link to="/admin/donations">See all</Link></div>
          <table className="table table--compact">
            <thead><tr><th>Date</th><th>Name</th><th className="num">Amount</th><th>Status</th></tr></thead>
            <tbody>
              {recent.length === 0 && <tr><td colSpan={4} className="muted center">No donations yet</td></tr>}
              {recent.map((d) => (
                <tr key={d.id}>
                  <td>{fmtDate(d.createdAt)}</td>
                  <td>{d.fullName}</td>
                  <td className="num">{inr(d.amount)}</td>
                  <td><StatusBadge status={d.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="panel">
          <div className="panel__head"><h2>Verified by month</h2></div>
          <table className="table table--compact">
            <thead><tr><th>Month</th><th className="num">Submissions</th><th className="num">Verified amount</th></tr></thead>
            <tbody>
              {s.monthly.length === 0 && <tr><td colSpan={3} className="muted center">No data yet</td></tr>}
              {[...s.monthly].reverse().map((m) => (
                <tr key={m.month}><td>{monthName(m.month)}</td><td className="num">{m.count}</td><td className="num">{inr(m.amount)}</td></tr>
              ))}
            </tbody>
          </table>
          <div className="panel__head panel__head--spaced"><h2>Verified by purpose</h2></div>
          <table className="table table--compact">
            <tbody>
              {s.byPurpose.length === 0 && <tr><td className="muted center">No data yet</td></tr>}
              {s.byPurpose.map((p) => (
                <tr key={p.purpose}><td>{PURPOSE_LABELS[p.purpose] || p.purpose}</td><td className="num">{p.count}</td><td className="num">{inr(p.amount)}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
