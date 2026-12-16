import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Printer, ArrowLeft } from 'lucide-react';
import { api, auth } from '../../lib/api.js';
import { inr, fmtDate, toWords } from '../../lib/format.js';
import { DiyaLogo } from '../../components/Ornaments.jsx';
import { site } from '../../data/site.js';
import { PURPOSE_LABELS } from './ui.jsx';

export default function Receipt() {
  const { id } = useParams();
  const [d, setD] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!auth.token) { setError('Please log in as admin first.'); return; }
    api.getDonation(id).then(setD).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="form-error receipt-error">{error} <Link to="/admin/login">Log in</Link></p>;
  if (!d) return <div className="page-loader"><span className="loader-diya" /></div>;

  return (
    <div className="receipt-page">
      <div className="receipt-tools no-print">
        <Link to="/admin/donations" className="btn btn--outline btn--sm"><ArrowLeft size={16} /> Back</Link>
        <button className="btn btn--gold btn--sm" onClick={() => window.print()}><Printer size={16} /> Print / Save as PDF</button>
      </div>
      <article className="receipt">
        <header className="receipt__head">
          <DiyaLogo size={56} />
          <div>
            <h1>Shree Sainatha Seva Trust</h1>
            <p>ಶ್ರೀ ಸಾಯಿನಾಥ ಸೇವಾ ಟ್ರಸ್ಟ್</p>
            <p className="small">Near Times School, Sri Sairam Nagara, Sathyamangala, Hassan – 573201 · {site.phones.map((p) => `+91 ${p}`).join(' / ')}{site.email ? ` · ${site.email}` : ''}</p>
          </div>
        </header>
        <h2 className="receipt__title">Donation Receipt</h2>
        <div className="receipt__meta">
          <span>Receipt No: <strong>{d.receiptNo}</strong></span>
          <span>Date: <strong>{fmtDate(d.verifiedAt || d.createdAt)}</strong></span>
        </div>
        <p className="receipt__body">
          Received with thanks from <strong>{d.fullName}</strong>
          {d.city ? <>, {d.city}</> : null} the sum of <strong>{inr(d.amount, { maximumFractionDigits: 2 })}</strong>{' '}
          (Rupees {toWords(d.amount)} only) towards <strong>{PURPOSE_LABELS[d.purpose] || d.purpose}</strong>.
        </p>
        <dl className="receipt__grid">
          <div><dt>Payment mode</dt><dd>UPI / Bank transfer</dd></div>
          <div><dt>Transaction ref.</dt><dd>{d.paymentRef || '—'}</dd></div>
          <div><dt>Phone</dt><dd>{d.phone}</dd></div>
          {d.pan && <div><dt>PAN</dt><dd>{d.pan}</dd></div>}
          {d.address && <div className="wide"><dt>Address</dt><dd>{d.address}</dd></div>}
        </dl>
        <footer className="receipt__foot">
          <p className="receipt__blessing">ॐ Sai Ram — May Baba bless you and your family.</p>
          <div className="receipt__sign"><span />Authorised Signatory</div>
        </footer>
      </article>
    </div>
  );
}
