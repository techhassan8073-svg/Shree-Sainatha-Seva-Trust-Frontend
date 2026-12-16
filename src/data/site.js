// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the trust's details on the website.
// ─────────────────────────────────────────────────────────────

export const site = {
  phones: ['9164020996', '9880199099'],
  whatsapp: '919164020996', // country code + number, no "+" or spaces
  email: 'shreesainathasevatrust@gmail.com', // leave '' to hide

  // Google Maps search used for the embedded map and the "Get directions" button.
  mapQuery: 'Times School, Sathyamangala, Hassan, Karnataka 573201',

  donation: {
    // Put the trust's static UPI QR image at frontend/public/images/donation-qr.png
    qrImage: '/images/donation-qr.png',
    // Optional: the UPI ID printed under the QR. On phones it also powers a
    // "Pay with UPI app" button. Leave '' to hide both.
    upiId: '',
    payeeName: 'Shree Sainatha Seva Trust',
    // Optional bank details shown for donors who prefer NEFT/IMPS. Leave fields '' to hide.
    bank: {
      accountName: '',
      accountNumber: '',
      ifsc: '',
      bankName: '',
      branch: '',
    },
    presetAmounts: [501, 1001, 2501, 5001, 11001, 25001],
  },

  // Trust members shown on the website. Clicking a card opens a popup with the full details.
  // Fill in each field in English (…En) and Kannada (…Kn). Leave a field '' to hide it.
  // `photo` is a path under frontend/public, e.g. '/images/trustees/president.jpg'.
  // `role` uses keys from the translations: president, vicePresident, secretary, treasurer, trustee.
  trustees: [
    {
      role: 'president',
      nameEn: 'Trustee Name', nameKn: 'ಟ್ರಸ್ಟಿ ಹೆಸರು',
      photo: '',
      phone: '9164020996',
      email: '',
      placeEn: '', placeKn: '',               // e.g. 'Sathyamangala, Hassan'
      occupationEn: '', occupationKn: '',     // e.g. 'Businessman'
      since: '',                              // year they joined the trust, e.g. '2024'
      aboutEn: '', aboutKn: '',               // a few lines about them
    },
    {
      role: 'secretary',
      nameEn: 'Trustee Name', nameKn: 'ಟ್ರಸ್ಟಿ ಹೆಸರು',
      photo: '',
      phone: '9880199099',
      email: '',
      placeEn: '', placeKn: '',
      occupationEn: '', occupationKn: '',
      since: '',
      aboutEn: '', aboutKn: '',
    },
  ],

  // Construction progress. status: 'done' | 'active' | 'upcoming'
  // (the text for each step lives in the translations under timeline.steps)
  timeline: ['done', 'done', 'active', 'upcoming', 'upcoming', 'upcoming'],

  gallery: [
    { src: '/images/temple-night.jpg', key: 'night', wide: true },
    { src: '/images/temple-interior.jpg', key: 'interior' },
    { src: '/images/temple-front.jpg', key: 'front' },
    { src: '/images/temple-elevations.jpg', key: 'elevations', wide: true },
  ],
};

export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&output=embed`;
export const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
