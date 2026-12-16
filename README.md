# Shree Sainatha Seva Trust — Website (Frontend)

React + Vite website for the Shri Sai Baba temple being built at Sathyamangala, Hassan.
English / ಕನ್ನಡ, donation form with UPI QR, and an admin panel at `/admin`.

The API lives in a separate repo: **Shree-Sainatha-Seva-Trust-Backend**.

## Run locally
```bash
cp .env.example .env          # VITE_API_URL=http://localhost:4000
npm install
npm run dev                   # http://localhost:5173
```

## Deploy on Vercel
1. Vercel → **Add New → Project** → import this repo.
2. Framework preset: **Vite** (detected automatically). Build command `npm run build`, output `dist`.
3. Environment variable: `VITE_API_URL` = the backend URL, e.g. `https://shree-sainatha-seva-trust-backend.vercel.app` (no trailing slash).
4. Deploy. `vercel.json` already sends every page route to `index.html`, so links like `/donate` and `/admin` work on refresh.
5. Custom domain: Project → Settings → Domains → add `yourdomain.in` and `www.yourdomain.in`, then add the DNS records Vercel shows at BigRock (usually `A @ 76.76.21.21` and `CNAME www cname.vercel-dns.com`).

> If you change `VITE_API_URL` later, **redeploy** — Vite bakes it in at build time.

## Editing content
| What | Where |
|---|---|
| Phones, email, map, UPI ID, bank details, trustees, timeline, gallery | `src/data/site.js` |
| Donation QR image | `public/images/donation-qr.png` |
| Sai Baba image (welcome screen, receipts) | `public/images/saibaba.jpg` |
| All text in English / Kannada | `src/i18n/en.js`, `src/i18n/kn.js` |
