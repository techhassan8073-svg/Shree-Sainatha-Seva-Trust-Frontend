// Draws a provisional donation receipt on a canvas and downloads it as a PNG.
// Drawing it ourselves (instead of a PDF library) keeps Kannada names rendering correctly.
import { site } from '../data/site.js';
import { inr, toWords } from './format.js';

const W = 1240;
const H = 1754; // A4 proportions
const C = {
  maroon: '#4a0d17', maroonDeep: '#2a060c', gold: '#d4a44a', goldLight: '#f6d98b',
  ink: '#2b1a14', soft: '#6b5a50', ivory: '#fcf8f0', sand: '#f5ecdb', saffron: '#c9601f',
};
const SERIF = "'Cormorant Garamond', 'Noto Serif Kannada', Georgia, serif";
const SANS = "'Mulish', 'Noto Sans Kannada', Arial, sans-serif";

const PURPOSES = {
  temple_construction: 'Temple construction', annadanam: 'Annadanam', general: 'General fund',
  seva: 'Seva / Pooja', other: 'Other',
};

const loadImage = (src) => new Promise((resolve) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = () => resolve(null);
  img.src = src;
});

async function ensureFonts() {
  if (!document.fonts?.load) return;
  await Promise.allSettled([
    document.fonts.load("700 40px 'Cormorant Garamond'"),
    document.fonts.load("600 40px 'Cormorant Garamond'"),
    document.fonts.load("400 24px 'Mulish'"),
    document.fonts.load("700 24px 'Mulish'"),
    document.fonts.load("600 24px 'Noto Sans Kannada'", 'ಶ್ರೀ'),
    document.fonts.load("700 24px 'Noto Serif Kannada'", 'ಶ್ರೀ'),
  ]);
}

function wrap(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text).split(/\s+/);
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = w;
      y += lineHeight;
    } else line = test;
  }
  if (line) ctx.fillText(line, x, y);
  return y + lineHeight;
}

// Draws one line centred on cx without relying on textAlign = 'center' (iOS Safari
// mis-centres lines that mix scripts, e.g. ॐ + English). Shrinks the font if too wide.
function centerLine(ctx, text, cx, y, font, size, maxWidth) {
  let px = size;
  ctx.font = font(px);
  while (ctx.measureText(text).width > maxWidth && px > 12) { px -= 1; ctx.font = font(px); }
  const prev = ctx.textAlign;
  ctx.textAlign = 'left';
  ctx.fillText(text, cx - ctx.measureText(text).width / 2, y);
  ctx.textAlign = prev;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * @param {object} d  { receiptNo, amount, createdAt, fullName, phone, email, city, address, pan, purpose, paymentRef }
 */
export async function downloadDonorReceipt(d) {
  await ensureFonts();
  const baba = await loadImage('/images/saibaba.jpg');

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.textBaseline = 'alphabetic';

  // Page + gold double border
  ctx.fillStyle = C.ivory;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, W - 104, H - 104);

  // Header band
  const grad = ctx.createLinearGradient(0, 70, 0, 430);
  grad.addColorStop(0, C.maroon);
  grad.addColorStop(1, C.maroonDeep);
  ctx.fillStyle = grad;
  ctx.fillRect(70, 70, W - 140, 360);

  // Sai Baba medallion
  const cx = W / 2, cy = 175, r = 78;
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r + 8, 0, Math.PI * 2);
  ctx.fillStyle = C.gold; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
  if (baba) {
    const s = Math.max((2 * r) / baba.width, (2 * r) / baba.height);
    const iw = baba.width * s, ih = baba.height * s;
    ctx.drawImage(baba, cx - iw / 2, cy - r - (ih - 2 * r) * 0.25, iw, ih);
  } else {
    ctx.fillStyle = C.sand; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  }
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.fillStyle = C.goldLight;
  ctx.font = `700 54px ${SERIF}`;
  ctx.fillText('Shree Sainatha Seva Trust', cx, 312);
  ctx.font = `600 30px 'Noto Sans Kannada', ${SANS}`;
  ctx.fillText('ಶ್ರೀ ಸಾಯಿನಾಥ ಸೇವಾ ಟ್ರಸ್ಟ್', cx, 354);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = `400 20px ${SANS}`;
  ctx.fillText('Near Times School, Sri Sairam Nagara, Sathyamangala, Hassan – 573201', cx, 396);
  ctx.fillText(`Phone: ${site.phones.map((p) => `+91 ${p}`).join('  /  ')}${site.email ? `   ·   ${site.email}` : ''}`, cx, 420);

  // Title
  ctx.fillStyle = C.maroon;
  ctx.font = `700 46px ${SERIF}`;
  ctx.fillText('DONATION RECEIPT', cx, 510);
  ctx.fillStyle = C.saffron;
  ctx.font = `700 22px ${SANS}`;
  ctx.fillText('PROVISIONAL  ·  PAYMENT VERIFICATION PENDING', cx, 550);

  // Ref + date
  const date = new Date(d.createdAt || Date.now()).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
  ctx.textAlign = 'left';
  ctx.fillStyle = C.soft; ctx.font = `400 24px ${SANS}`;
  ctx.fillText('Reference No.', 110, 625);
  ctx.textAlign = 'right';
  ctx.fillText('Date', W - 110, 625);
  ctx.fillStyle = C.ink; ctx.font = `700 34px ${SANS}`;
  ctx.textAlign = 'left';
  ctx.fillText(d.receiptNo, 110, 668);
  ctx.textAlign = 'right';
  ctx.font = `700 28px ${SANS}`;
  ctx.fillText(date, W - 110, 668);

  ctx.strokeStyle = C.gold; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(110, 700); ctx.lineTo(W - 110, 700); ctx.stroke();

  // Amount box
  roundRect(ctx, 110, 730, W - 220, 170, 18);
  ctx.fillStyle = C.sand; ctx.fill();
  ctx.setLineDash([10, 8]); ctx.strokeStyle = C.gold; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
  ctx.textAlign = 'center';
  ctx.fillStyle = C.soft; ctx.font = `700 20px ${SANS}`;
  ctx.fillText('AMOUNT', cx, 775);
  ctx.fillStyle = C.maroon; ctx.font = `700 64px ${SERIF}`;
  ctx.fillText(inr(d.amount, { maximumFractionDigits: 2 }), cx, 840);
  ctx.fillStyle = C.ink;
  centerLine(ctx, `Rupees ${toWords(d.amount)} only`, cx, 878, (px) => `400 ${px}px ${SANS}`, 22, W - 300);

  // Details table
  const rows = [
    ['Received from', d.fullName],
    ['Mobile', d.phone],
    ['Town / City', d.city],
    ['Address', d.address],
    ['Email', d.email],
    ['PAN', d.pan],
    ['Towards', PURPOSES[d.purpose] || d.purpose],
    ['Payment mode', 'UPI / Bank transfer'],
    ['UPI transaction ID / UTR', d.paymentRef],
  ].filter(([, v]) => v);

  let y = 960;
  ctx.textAlign = 'left';
  for (const [label, value] of rows) {
    ctx.fillStyle = C.soft; ctx.font = `400 23px ${SANS}`;
    ctx.fillText(label, 110, y);
    ctx.fillStyle = C.ink; ctx.font = `700 26px ${SANS}`;
    const next = wrap(ctx, value, 470, y, W - 580, 36);
    y = Math.max(y + 58, next + 22);
    ctx.strokeStyle = 'rgba(212,164,74,0.35)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(110, y - 34); ctx.lineTo(W - 110, y - 34); ctx.stroke();
  }

  // Note
  y = Math.max(y + 10, 1440);
  roundRect(ctx, 110, y - 40, W - 220, 120, 14);
  ctx.fillStyle = 'rgba(201,96,31,0.08)'; ctx.fill();
  ctx.fillStyle = C.ink; ctx.font = `400 21px ${SANS}`;
  wrap(ctx,
    'This is a provisional receipt generated when you submitted your donation details. The trust will verify the payment against its bank / UPI statement and may contact you. Please quote the reference number for any queries.',
    135, y, W - 270, 30);

  // Blessing + footer
  ctx.textAlign = 'center';
  ctx.fillStyle = C.maroon;
  centerLine(ctx, 'ॐ Sai Ram — May Baba bless you and your family', cx, H - 150, (px) => `italic 600 ${px}px ${SERIF}`, 34, W - 260);
  ctx.fillStyle = C.soft;
  centerLine(ctx, 'Computer-generated receipt. No signature required.', cx, H - 105, (px) => `400 ${px}px ${SANS}`, 18, W - 260);

  const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: `${d.receiptNo}-receipt.png` });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
