import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2, LogIn, ArrowLeft } from 'lucide-react';
import { api, auth } from '../../lib/api.js';
import { DiyaLogo, Mandala } from '../../components/Ornaments.jsx';

export default function AdminLogin() {
  const nav = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { token } = await api.login(username, password);
      auth.set(token);
      nav('/admin', { replace: true });
    } catch (err) {
      setError(err.message === 'network' ? 'Cannot reach the server. Is the backend running?' : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login">
      <Mandala className="admin-login__mandala" />
      <motion.form className="admin-login__card" onSubmit={submit} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <DiyaLogo size={56} />
        <h1>Trust Admin</h1>
        <p className="muted">Shree Sainatha Seva Trust</p>
        <label className="field">
          <span className="field__label">Username</span>
          <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required autoFocus />
        </label>
        <label className="field">
          <span className="field__label">Password</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="btn btn--gold btn--block" disabled={loading}>
          {loading ? <Loader2 size={18} className="spin" /> : <LogIn size={18} />} Log in
        </button>
        <p className="muted small center">New trustee? Ask an existing admin to add you from the Admins page.</p>
        <Link to="/" className="admin-login__back"><ArrowLeft size={14} /> Back to website</Link>
      </motion.form>
    </div>
  );
}
