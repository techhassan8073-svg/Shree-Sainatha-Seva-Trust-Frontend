import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search, Download, X, CheckCircle2, XCircle, Clock, Trash2, Printer, Save, ChevronLeft, ChevronRight, Phone, Mail,
} from 'lucide-react';
import { api } from '../../lib/api.js';
import { inr, fmtDate } from '../../lib/format.js';
import { StatusBadge, PURPOSE_LABELS } from './ui.jsx';

const FILTER_KEYS = ['q', 'status', 'purpose', 'from', 'to', 'page', 'sort', 'dir'];

function DonationDrawer({ donation, onClose, onChanged, onDeleted }) {
  const [notes, setNotes] = useState(donation.adminNotes || '');
  const [ref, setRef] = useState(donation.paymentRef || '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const update = async (data) => {
    setBusy(true); setError('');
    try { onChanged(await api.updateDonation(donation.id, data)); } catch (e) { setError(e.message); } finally { setBusy(false); }
  };
  const remove = async () => {
    if (!window.confirm(`Delete ${donation.receiptNo} from ${donation.fullName}? This cannot be undone.`)) return;
    setBusy(true);
    try { await api.deleteDonation(donation.id); onDeleted(donation.id); } catch (e) { setError(e.message); setBusy(false); }
  };

  const rows = [
    ['Receipt no.', donation.receiptNo],
    ['Submitted', fmtDate(donation.createdAt, true)],
    ['Amount', inr(donation.amount, { maximumFractionDigits: 2 })],
    ['Purpose', PURPOSE_LABELS[donation.purpose] || donation.purpose],
    ['Phone', donation.phone && <a href={`tel:${donation.phone}`}><Phone size={13} /> {donation.phone}</a>],
    ['Email', donation.email && <a href={`mailto:${donation.email}`}><Mail size={13} /> {donation.email}</a>],
    ['City', donation.city],
    ['Address', donation.address],
    ['PAN', donation.pan],
    ['Show on wall', donation.isAnonymous ? 'No (anonymous)' : 'Yes'],
    ['Message', donation.message],
    ['Verified', donation.verifiedAt ? `${fmtDate(donation.verifiedAt, true)}${donation.verifiedBy ? ` by ${donation.verifiedBy}` : ''}` : null],
  ];

  return (
    <motion.div className="drawer-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.aside
        className="drawer"
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="drawer__head">
          <div>
            <h2>{donation.fullName}</h2>
            <StatusBadge status={donation.status} />
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><X /></button>
        </header>

        <div className="drawer__body">
          <dl className="kv">
            {rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>

          <div className="drawer__section">
            <h3>Match the payment</h3>
            <p className="muted small">Check your bank / UPI statement for this UTR and amount, then mark it verified.</p>
            <label className="field">
              <span className="field__label">UPI transaction ID / UTR</span>
              <input value={ref} onChange={(e) => setRef(e.target.value)} maxLength={60} />
            </label>
            <div className="btn-row">
              <button className="btn btn--ok btn--sm" disabled={busy} onClick={() => update({ status: 'verified', paymentRef: ref })}>
                <CheckCircle2 size={16} /> Verified
              </button>
              <button className="btn btn--warn btn--sm" disabled={busy} onClick={() => update({ status: 'pending', paymentRef: ref })}>
                <Clock size={16} /> Pending
              </button>
              <button className="btn btn--danger btn--sm" disabled={busy} onClick={() => update({ status: 'rejected', paymentRef: ref })}>
                <XCircle size={16} /> Not received
              </button>
            </div>
          </div>

          <div className="drawer__section">
            <h3>Internal notes</h3>
            <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Only admins see this" maxLength={1000} />
            <button className="btn btn--outline btn--sm" disabled={busy} onClick={() => update({ adminNotes: notes })}><Save size={16} /> Save notes</button>
          </div>

          {error && <p className="form-error">{error}</p>}
        </div>

        <footer className="drawer__foot">
          {donation.status === 'verified' && (
            <Link className="btn btn--maroon btn--sm" to={`/admin/receipt/${donation.id}`} target="_blank"><Printer size={16} /> Print receipt</Link>
          )}
          <button className="btn btn--ghost-danger btn--sm" disabled={busy} onClick={remove}><Trash2 size={16} /> Delete</button>
        </footer>
      </motion.aside>
    </motion.div>
  );
}

export default function Donations() {
  const [params, setParams] = useSearchParams();
  const filters = Object.fromEntries(FILTER_KEYS.map((k) => [k, params.get(k) || '']));
  const page = Number(filters.page) || 1;
  const [data, setData] = useState({ items: [], total: 0, totalAmount: 0, pageSize: 25 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState(filters.q);
  const key = params.toString();

  const load = useCallback(() => {
    setLoading(true);
    api.donations({ ...Object.fromEntries(new URLSearchParams(key)), pageSize: 25 })
      .then((d) => { setData(d); setError(''); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [key]);

  useEffect(load, [load]);

  // Debounced search box → URL
  useEffect(() => {
    const id = setTimeout(() => { if (search !== filters.q) setFilter('q', search); }, 350);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  function setFilter(k, v) {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v); else next.delete(k);
    if (k !== 'page') next.delete('page');
    setParams(next, { replace: true });
  }

  const sortBy = (col) => {
    const next = new URLSearchParams(params);
    const dir = filters.sort === col && filters.dir !== 'asc' ? 'asc' : 'desc';
    next.set('sort', col); next.set('dir', dir);
    setParams(next, { replace: true });
  };
  const sortMark = (col) => ((filters.sort || 'created_at') === col ? ((filters.dir || 'desc') === 'asc' ? ' ↑' : ' ↓') : '');

  const pages = Math.max(1, Math.ceil(data.total / data.pageSize));

  const onChanged = (d) => {
    setSelected(d);
    setData((cur) => ({ ...cur, items: cur.items.map((x) => (x.id === d.id ? d : x)) }));
  };
  const onDeleted = (id) => {
    setSelected(null);
    setData((cur) => ({ ...cur, items: cur.items.filter((x) => x.id !== id), total: cur.total - 1 }));
  };

  const exportFilters = Object.fromEntries(Object.entries(filters).filter(([k]) => !['page'].includes(k)));

  return (
    <div className="admin-page">
      <div className="admin-title-row">
        <h1 className="admin-title">Donations</h1>
        <button className="btn btn--outline btn--sm" onClick={() => api.exportCsv(exportFilters).catch((e) => alert(e.message))}>
          <Download size={16} /> Export CSV
        </button>
      </div>

      <div className="filters">
        <div className="input-icon filters__search">
          <Search size={16} />
          <input placeholder="Search name, phone, UTR, receipt no…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select value={filters.status} onChange={(e) => setFilter('status', e.target.value)}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="verified">Verified</option>
          <option value="rejected">Rejected</option>
        </select>
        <select value={filters.purpose} onChange={(e) => setFilter('purpose', e.target.value)}>
          <option value="">All purposes</option>
          {Object.entries(PURPOSE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <label className="filters__date">From <input type="date" value={filters.from} onChange={(e) => setFilter('from', e.target.value)} /></label>
        <label className="filters__date">To <input type="date" value={filters.to} onChange={(e) => setFilter('to', e.target.value)} /></label>
        {key && <button className="btn btn--ghost btn--sm" onClick={() => { setSearch(''); setParams({}, { replace: true }); }}>Clear</button>}
      </div>

      <p className="muted small">{data.total} result{data.total === 1 ? '' : 's'} · {inr(data.totalAmount)} total</p>
      {error && <p className="form-error">{error}</p>}

      <div className={`panel table-wrap ${loading ? 'is-loading' : ''}`}>
        <table className="table table--hover">
          <thead>
            <tr>
              <th>Receipt</th>
              <th className="sortable" onClick={() => sortBy('created_at')}>Date{sortMark('created_at')}</th>
              <th className="sortable" onClick={() => sortBy('full_name')}>Name{sortMark('full_name')}</th>
              <th>Phone</th>
              <th>Purpose</th>
              <th>UTR</th>
              <th className="num sortable" onClick={() => sortBy('amount')}>Amount{sortMark('amount')}</th>
              <th className="sortable" onClick={() => sortBy('status')}>Status{sortMark('status')}</th>
            </tr>
          </thead>
          <tbody>
            {!loading && data.items.length === 0 && <tr><td colSpan={8} className="muted center">No donations match these filters</td></tr>}
            {data.items.map((d) => (
              <tr key={d.id} onClick={() => setSelected(d)}>
                <td className="mono">{d.receiptNo}</td>
                <td>{fmtDate(d.createdAt, true)}</td>
                <td><strong>{d.fullName}</strong>{d.city && <span className="muted small block">{d.city}</span>}</td>
                <td>{d.phone}</td>
                <td>{PURPOSE_LABELS[d.purpose] || d.purpose}</td>
                <td className="mono">{d.paymentRef || '—'}</td>
                <td className="num">{inr(d.amount)}</td>
                <td><StatusBadge status={d.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <div className="pager">
          <button className="icon-btn" disabled={page <= 1} onClick={() => setFilter('page', String(page - 1))}><ChevronLeft /></button>
          <span>Page {page} of {pages}</span>
          <button className="icon-btn" disabled={page >= pages} onClick={() => setFilter('page', String(page + 1))}><ChevronRight /></button>
        </div>
      )}

      <AnimatePresence>
        {selected && (
          <DonationDrawer key={selected.id} donation={selected} onClose={() => setSelected(null)} onChanged={onChanged} onDeleted={onDeleted} />
        )}
      </AnimatePresence>
    </div>
  );
}
