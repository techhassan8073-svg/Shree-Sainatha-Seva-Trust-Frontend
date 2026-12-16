import { useEffect, useState } from 'react';
import { Save, KeyRound } from 'lucide-react';
import { api } from '../../lib/api.js';
import { inr } from '../../lib/format.js';

export default function Settings() {
  const [goal, setGoal] = useState('');
  const [goalMsg, setGoalMsg] = useState('');
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [pwMsg, setPwMsg] = useState('');

  useEffect(() => { api.settings().then((s) => setGoal(String(s.donationGoal))).catch((e) => setGoalMsg(e.message)); }, []);

  const saveGoal = async (e) => {
    e.preventDefault();
    try { await api.saveSettings({ donationGoal: Number(goal) }); setGoalMsg('Saved ✓'); } catch (err) { setGoalMsg(err.message); }
  };

  const savePw = async (e) => {
    e.preventDefault();
    if (pw.newPassword !== pw.confirm) return setPwMsg('New passwords do not match');
    try {
      await api.changePassword({ currentPassword: pw.currentPassword, newPassword: pw.newPassword });
      setPw({ currentPassword: '', newPassword: '', confirm: '' });
      setPwMsg('Password changed ✓');
    } catch (err) { setPwMsg(err.message); }
  };

  return (
    <div className="admin-page">
      <h1 className="admin-title">Settings</h1>
      <div className="admin-cols">
        <form className="panel panel--pad" onSubmit={saveGoal}>
          <h2>Construction fund goal</h2>
          <p className="muted small">Used for the “Goal reached” figure on the dashboard.</p>
          <label className="field">
            <span className="field__label">Goal amount (₹)</span>
            <input type="number" min="0" value={goal} onChange={(e) => { setGoal(e.target.value); setGoalMsg(''); }} />
            <span className="field__help">{goal ? inr(goal) : ''}</span>
          </label>
          <button className="btn btn--gold btn--sm"><Save size={16} /> Save goal</button>
          {goalMsg && <p className="small">{goalMsg}</p>}
        </form>

        <form className="panel panel--pad" onSubmit={savePw}>
          <h2>Change password</h2>
          {[['currentPassword', 'Current password', 'current-password'], ['newPassword', 'New password (min 8)', 'new-password'], ['confirm', 'Confirm new password', 'new-password']].map(([k, l, ac]) => (
            <label className="field" key={k}>
              <span className="field__label">{l}</span>
              <input type="password" autoComplete={ac} value={pw[k]} minLength={k === 'currentPassword' ? 1 : 8} required
                onChange={(e) => { setPw((p) => ({ ...p, [k]: e.target.value })); setPwMsg(''); }} />
            </label>
          ))}
          <button className="btn btn--maroon btn--sm"><KeyRound size={16} /> Change password</button>
          {pwMsg && <p className="small">{pwMsg}</p>}
        </form>
      </div>
    </div>
  );
}
