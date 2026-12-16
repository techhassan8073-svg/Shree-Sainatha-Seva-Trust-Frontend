import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { UserPlus, Trash2, X, Save } from 'lucide-react';
import { api } from '../../lib/api.js';
import { fmtDate } from '../../lib/format.js';

const blank = { fullName: '', username: '', password: '' };

export default function Admins() {
  const { me } = useOutletContext();
  const [list, setList] = useState([]);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');

  const load = () => api.admins().then(setList).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const save = async (e) => {
    e.preventDefault();
    setError(''); setMsg('');
    try {
      await api.createAdmin(form);
      setMsg(`Admin "${form.username.toLowerCase()}" created. Share the username and password with them privately.`);
      setForm(blank); setAdding(false); load();
    } catch (err) { setError(err.message); }
  };

  const remove = async (a) => {
    if (!window.confirm(`Remove admin "${a.username}" (${a.fullName})? They will no longer be able to log in.`)) return;
    setError(''); setMsg('');
    try { await api.deleteAdmin(a.id); load(); } catch (err) { setError(err.message); }
  };

  const f = (k) => ({ value: form[k], onChange: (e) => setForm((x) => ({ ...x, [k]: e.target.value })) });

  return (
    <div className="admin-page">
      <div className="admin-title-row">
        <h1 className="admin-title">Admins</h1>
        {!adding && <button className="btn btn--gold btn--sm" onClick={() => { setAdding(true); setMsg(''); }}><UserPlus size={16} /> Add admin</button>}
      </div>
      <p className="muted small">Everyone listed here can see all donor details and verify donations.</p>
      {error && <p className="form-error">{error}</p>}
      {msg && <p className="callout callout--ok">{msg}</p>}

      {adding && (
        <form className="panel panel--pad seva-form" onSubmit={save}>
          <h2>New admin</h2>
          <div className="form-grid">
            <label className="field"><span className="field__label">Full name *</span><input required minLength={2} {...f('fullName')} /></label>
            <label className="field"><span className="field__label">Username *</span><input required minLength={3} pattern="[A-Za-z0-9._\-]{3,40}" title="3–40 letters, numbers, dots, dashes or underscores" autoComplete="off" {...f('username')} /></label>
            <label className="field"><span className="field__label">Password * (min 8)</span><input type="password" required minLength={8} autoComplete="new-password" {...f('password')} /></label>
          </div>
          <div className="btn-row">
            <button className="btn btn--gold btn--sm"><Save size={16} /> Create</button>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => { setAdding(false); setForm(blank); }}><X size={16} /> Cancel</button>
          </div>
        </form>
      )}

      <div className="panel table-wrap">
        <table className="table">
          <thead><tr><th>Name</th><th>Username</th><th>Added</th><th>Last login</th><th /></tr></thead>
          <tbody>
            {list.map((a) => (
              <tr key={a.id}>
                <td><strong>{a.fullName || '—'}</strong>{a.id === me.id && <span className="badge badge--verified" style={{ marginLeft: 8 }}>you</span>}</td>
                <td className="mono">{a.username}</td>
                <td>{fmtDate(a.createdAt)}</td>
                <td>{a.lastLoginAt ? fmtDate(a.lastLoginAt, true) : 'Never'}</td>
                <td className="actions">
                  {a.id !== me.id && (
                    <button className="icon-btn icon-btn--danger" onClick={() => remove(a)} aria-label={`Remove ${a.username}`}><Trash2 size={16} /></button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
