import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Check, Copy, Download, IndianRupee, Loader2, QrCode, ShieldCheck, Smartphone, Home as HomeIcon, RotateCcw,
} from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { site } from '../data/site.js';
import { api } from '../lib/api.js';
import { inr } from '../lib/format.js';
import { downloadDonorReceipt } from '../lib/donorReceipt.js';
import Embers from '../components/Embers.jsx';
import { Divider } from '../components/Ornaments.jsx';

const PURPOSES = ['temple_construction', 'annadanam', 'general', 'seva', 'other'];
const empty = {
  amount: 1001, customAmount: '', purpose: 'temple_construction',
  fullName: '', phone: '', email: '', city: '', address: '', pan: '', message: '',
  isAnonymous: false, paymentRef: '', website: '',
};

const isMobile = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

function Field({ label, error, children, help, full }) {
  return (
    <label className={`field ${error ? 'field--error' : ''} ${full ? 'field--full' : ''}`}>
      <span className="field__label">{label}</span>
      {children}
      {help && !error && <span className="field__help">{help}</span>}
      <AnimatePresence>
        {error && (
          <motion.span className="field__error" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

function CopyButton({ text }) {
  const { t } = useLang();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="copy-btn"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1500); });
      }}
    >
      {done ? <Check size={14} /> : <Copy size={14} />} {done ? t.donate.copied : t.donate.copy}
    </button>
  );
}

function QrCard({ amount }) {
  const { t } = useLang();
  const [missing, setMissing] = useState(false);
  const { upiId, payeeName, qrImage } = site.donation;
  const upiLink = upiId
    ? `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR&tn=${encodeURIComponent('Temple donation')}`
    : null;

  return (
    <div className="qr-card">
      <div className="qr-card__frame">
        <span className="qr-card__corner qr-card__corner--tl" />
        <span className="qr-card__corner qr-card__corner--tr" />
        <span className="qr-card__corner qr-card__corner--bl" />
        <span className="qr-card__corner qr-card__corner--br" />
        {missing ? (
          <div className="qr-card__missing"><QrCode size={56} /><p>{t.donate.qrMissing}</p></div>
        ) : (
          <img src={qrImage} alt="UPI QR code" onError={() => setMissing(true)} />
        )}
        {!missing && <span className="qr-card__scanline" />}
      </div>
      <p className="qr-card__payee">{payeeName}</p>
      {upiId && (
        <p className="qr-card__upi">{t.donate.upiId}: <strong>{upiId}</strong> <CopyButton text={upiId} /></p>
      )}
      {upiLink && isMobile() && (
        <a className="btn btn--maroon btn--sm" href={upiLink}><Smartphone size={16} /> {t.donate.payWithApp}</a>
      )}
    </div>
  );
}

function BankDetails() {
  const { t } = useLang();
  const entries = Object.entries(site.donation.bank).filter(([, v]) => v);
  if (!entries.length) return null;
  return (
    <details className="bank">
      <summary>{t.donate.bankTitle}</summary>
      <dl>
        {entries.map(([k, v]) => (
          <div key={k}><dt>{t.donate.bank[k]}</dt><dd>{v} <CopyButton text={v} /></dd></div>
        ))}
      </dl>
    </details>
  );
}

function Petals() {
  const petals = useMemo(() => Array.from({ length: 36 }, () => ({
    left: Math.random() * 100, delay: Math.random() * 2.5, dur: 4 + Math.random() * 4,
    rot: Math.random() * 360, hue: Math.random() > 0.5 ? '#f59e0b' : '#e8552a',
  })), []);
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <motion.span
          key={i}
          style={{ left: `${p.left}%`, background: p.hue }}
          initial={{ y: -40, rotate: p.rot, opacity: 0 }}
          animate={{ y: '110vh', rotate: p.rot + 540, opacity: [0, 1, 1, 0] }}
          transition={{ duration: p.dur, delay: p.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
}

export default function Donate() {
  const { t } = useLang();
  const d = t.donate;
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [result, setResult] = useState(null);
  const [downloading, setDownloading] = useState(false);

  const amount = form.customAmount !== '' ? Number(form.customAmount) : form.amount;
  const set = (k) => (e) => {
    const v = e?.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e;
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = (s) => {
    const er = {};
    if (s === 0 && (!Number.isFinite(amount) || amount < 1)) er.amount = d.errors.amount;
    if (s === 1) {
      if (form.fullName.trim().length < 2) er.fullName = d.errors.fullName;
      if (!/^(\+?91[\s-]?)?[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) er.phone = d.errors.phone;
      if (form.city.trim().length < 2) er.city = d.errors.city;
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = d.errors.email;
      if (form.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/i.test(form.pan.trim())) er.pan = d.errors.pan;
    }
    if (s === 2 && form.paymentRef.trim().length < 6) er.paymentRef = d.errors.paymentRef;
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const next = () => { if (validate(step)) { setDir(1); setStep((s) => s + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); } };
  const back = () => { setDir(-1); setStep((s) => s - 1); };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate(2)) return;
    setSubmitting(true);
    setServerError('');
    try {
      const res = await api.createDonation({
        fullName: form.fullName, phone: form.phone, email: form.email, city: form.city, address: form.address,
        pan: form.pan, amount, purpose: form.purpose, message: form.message, paymentRef: form.paymentRef,
        isAnonymous: form.isAnonymous, website: form.website,
      });
      // Keep what the donor entered so the receipt can show it.
      setResult({
        ...res, fullName: form.fullName, phone: form.phone, email: form.email, city: form.city,
        address: form.address, pan: form.pan.toUpperCase(), purpose: form.purpose, paymentRef: form.paymentRef,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setServerError(err.message === 'network' ? d.errors.network : err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => { setForm(empty); setResult(null); setStep(0); };

  const slide = {
    enter: (dr) => ({ opacity: 0, x: dr * 60 }),
    center: { opacity: 1, x: 0 },
    exit: (dr) => ({ opacity: 0, x: dr * -60 }),
  };

  return (
    <div className="donate-page">
      <section className="donate-hero">
        <div className="donate-hero__bg" style={{ backgroundImage: 'url(/images/temple-interior.jpg)' }} />
        <div className="donate-hero__overlay" />
        <Embers count={18} />
        <motion.div className="container donate-hero__content" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
          <p className="eyebrow eyebrow--light">{d.eyebrow}</p>
          <h1>{d.title}</h1>
          <Divider light />
          <p>{d.subtitle}</p>
        </motion.div>
      </section>

      <section className="container donate-wrap">
        <AnimatePresence mode="wait">
          {result ? (
            <motion.div key="success" className="donate-card success" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }}>
              <Petals />
              <motion.div className="success__icon" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.2, type: 'spring', stiffness: 260, damping: 14 }}>
                <Check size={44} />
              </motion.div>
              <h2>{d.success.title}</h2>
              <p>{d.success.text}</p>
              <div className="success__receipt">
                <span>{d.success.receipt}</span>
                <strong>{result.receiptNo}</strong>
                <span className="success__amount">{inr(result.amount)}</span>
              </div>
              <p className="muted">{d.success.keep}</p>
              <motion.button
                type="button"
                className="btn btn--gold btn--lg success__download"
                disabled={downloading}
                whileTap={{ scale: 0.97 }}
                onClick={async () => {
                  setDownloading(true);
                  try { await downloadDonorReceipt(result); } finally { setDownloading(false); }
                }}
              >
                {downloading ? <Loader2 size={18} className="spin" /> : <Download size={18} />} {d.success.download}
              </motion.button>
              <div className="success__actions">
                <Link to="/" className="btn btn--maroon"><HomeIcon size={18} /> {d.success.home}</Link>
                <button type="button" className="btn btn--outline" onClick={reset}><RotateCcw size={18} /> {d.success.again}</button>
              </div>
            </motion.div>
          ) : (
            <motion.form key="form" className="donate-card" onSubmit={submit} noValidate initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ol className="stepper">
                {d.steps.map((s, i) => (
                  <li key={s} className={`stepper__step ${i === step ? 'is-current' : ''} ${i < step ? 'is-done' : ''}`}>
                    <span className="stepper__dot">{i < step ? <Check size={14} /> : i + 1}</span>
                    <span className="stepper__label">{s}</span>
                  </li>
                ))}
                <motion.span className="stepper__bar" animate={{ width: `${(step / (d.steps.length - 1)) * 100}%` }} transition={{ duration: 0.5 }} />
              </ol>

              {/* Honeypot for bots: hidden from people */}
              <input type="text" name="website" value={form.website} onChange={set('website')} className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <div className="donate-steps">
                <AnimatePresence mode="wait" custom={dir}>
                  {step === 0 && (
                    <motion.div key="s0" custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.35 }}>
                      <h2 className="donate-card__title">{d.amountTitle}</h2>
                      <div className="amount-grid">
                        {site.donation.presetAmounts.map((a) => (
                          <motion.button
                            key={a}
                            type="button"
                            whileTap={{ scale: 0.95 }}
                            className={`amount-chip ${form.customAmount === '' && form.amount === a ? 'is-active' : ''}`}
                            onClick={() => { setForm((f) => ({ ...f, amount: a, customAmount: '' })); setErrors({}); }}
                          >
                            {inr(a)}
                          </motion.button>
                        ))}
                      </div>
                      <Field label={d.customAmount} error={errors.amount}>
                        <div className="input-icon">
                          <IndianRupee size={18} />
                          <input type="number" inputMode="numeric" min="1" placeholder="5000" value={form.customAmount} onChange={set('customAmount')} />
                        </div>
                      </Field>
                      <p className="field__label donate-purpose-label">{d.purposeTitle}</p>
                      <div className="purpose-grid">
                        {PURPOSES.map((p) => (
                          <button key={p} type="button" className={`purpose-chip ${form.purpose === p ? 'is-active' : ''}`} onClick={() => set('purpose')(p)}>
                            {d.purposes[p]}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div key="s1" custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.35 }}>
                      <h2 className="donate-card__title">{d.detailsTitle}</h2>
                      <div className="form-grid">
                        <Field label={`${d.fields.fullName} *`} error={errors.fullName}>
                          <input value={form.fullName} onChange={set('fullName')} autoComplete="name" maxLength={120} />
                        </Field>
                        <Field label={`${d.fields.phone} *`} error={errors.phone}>
                          <input value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" maxLength={15} placeholder="98XXXXXXXX" />
                        </Field>
                        <Field label={d.fields.email} error={errors.email}>
                          <input type="email" value={form.email} onChange={set('email')} autoComplete="email" maxLength={160} />
                        </Field>
                        <Field label={`${d.fields.city} *`} error={errors.city}>
                          <input value={form.city} onChange={set('city')} autoComplete="address-level2" maxLength={80} />
                        </Field>
                        <Field label={d.fields.address} full>
                          <input value={form.address} onChange={set('address')} autoComplete="street-address" maxLength={400} />
                        </Field>
                        <Field label={d.fields.pan} error={errors.pan}>
                          <input value={form.pan} onChange={(e) => set('pan')(e.target.value.toUpperCase())} maxLength={10} placeholder="ABCDE1234F" />
                        </Field>
                        <Field label={d.fields.message} full>
                          <textarea rows={3} value={form.message} onChange={set('message')} maxLength={1000} />
                        </Field>
                      </div>
                      <label className="check">
                        <input type="checkbox" checked={form.isAnonymous} onChange={set('isAnonymous')} />
                        <span className="check__box"><Check size={12} /></span>
                        {d.fields.anonymous}
                      </label>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="s2" custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.35 }}>
                      <h2 className="donate-card__title">{d.payTitle}</h2>
                      <div className="pay-grid">
                        <QrCard amount={amount} />
                        <div>
                          <div className="pay-amount">
                            <span>{d.summary}</span>
                            <strong>{inr(amount)}</strong>
                            <em>{d.purposes[form.purpose]}</em>
                            <CopyButton text={String(amount)} />
                          </div>
                          <ol className="pay-steps">
                            {d.payInstructions.map((s, i) => (
                              <li key={s}><span>{i + 1}</span>{s}{i === 2 && <strong> {inr(amount)}</strong>}</li>
                            ))}
                          </ol>
                          <BankDetails />
                        </div>
                      </div>
                      <Field label={`${d.fields.paymentRef} *`} error={errors.paymentRef} help={d.fields.paymentRefHelp}>
                        <input value={form.paymentRef} onChange={set('paymentRef')} maxLength={60} placeholder="e.g. 412345678901" />
                      </Field>
                      {serverError && <p className="form-error">{serverError}</p>}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="donate-nav">
                {step > 0 ? (
                  <button type="button" className="btn btn--outline" onClick={back}><ArrowLeft size={18} /> {d.back}</button>
                ) : <span />}
                {step < 2 ? (
                  <button type="button" className="btn btn--gold" onClick={next}>{d.next} <ArrowRight size={18} /></button>
                ) : (
                  <button type="submit" className="btn btn--gold" disabled={submitting}>
                    {submitting ? <><Loader2 size={18} className="spin" /> {d.submitting}</> : <><Check size={18} /> {d.submit}</>}
                  </button>
                )}
              </div>
              <p className="secure-note"><ShieldCheck size={14} /> {d.secure}</p>
            </motion.form>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
