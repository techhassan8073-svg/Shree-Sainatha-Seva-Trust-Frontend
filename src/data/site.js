// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the trust's details on the website.
// ─────────────────────────────────────────────────────────────

export const site = {
  phones: ['9164020996', '9880199099'],
  whatsapp: '919880199099', // country code + number, no "+" or spaces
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
  // `about` can be one string or a list of paragraphs.
  trustees: [
    {
      role: 'president',
      nameEn: 'Sri H. B. Madan Gowda', nameKn: 'ಶ್ರೀ ಹೆಚ್. ಬಿ. ಮದನ್ ಗೌಡ',
      taglineEn: 'A versatile personality of achievement, service and social commitment',
      taglineKn: 'ಸಾಧನೆ, ಸೇವೆ ಮತ್ತು ಸಾಮಾಜಿಕ ಬದ್ಧತೆಯ ಬಹುಮುಖ ವ್ಯಕ್ತಿ',
      photo: '/images/trustees/president.jpg',
      phone: '9880199099',
      email: '',
      placeEn: '', placeKn: '',
      occupationEn: 'Journalist · Media leader · Writer · Social thinker',
      occupationKn: 'ಪತ್ರಕರ್ತರು · ಮಾಧ್ಯಮ ನಾಯಕರು · ಸಾಹಿತಿಗಳು · ಸಮಾಜಮುಖಿ ಚಿಂತಕರು',
      since: '',
      aboutEn: [
        'Sri H. B. Madan Gowda has made a distinctive mark in Karnataka’s journalism. A versatile personality, he has made significant contributions to journalism, literature, organisation-building, the Kannada language and social service.',
        'He sees journalism not merely as a profession but as the voice of society — a responsible medium that responds to the problems of ordinary people. As Vice President of the Karnataka Working Journalists’ Association, an organisation with a history of nearly 95 years, he works tirelessly for journalists’ rights, professional dignity, security and welfare, and for the growth of the organisation.',
        'He is the owner and Editor-in-Chief of the Janamitra daily newspaper. With a publishing legacy of more than six decades, Janamitra has now entered its 64th year and circulates across ten districts. Through regional journalism he gives a voice to people’s problems and contributes to local development, people-centred thinking and social awareness.',
        'He also has a deep love for literature and writes poetry and short stories. He introduced his poetic voice through the collection ‘Tunturu Chittara’. Combining the real-world experience of journalism with the fine sensitivity of literature is a special quality of his personality.',
        'As President of the Hassan District Kannada Sahitya Parishat, he gave special priority to preserving the Kannada language, its literature and historical heritage. He played an important role in drawing the state’s attention to Halmidi, the historic village where the first Kannada stone inscription was found. He took the initiative to build a mantapa housing a replica of the Halmidi inscription, giving a new identity to a village left behind in development, and worked to develop it for tourism as a model village of Karnataka.',
        'Recognising his service to journalism, his love for the Kannada land and language, and his social commitment, the Government of Karnataka honoured him with the prestigious Suvarna Karnataka Rajyotsava Award at a historic ceremony on the steps of the Vidhana Soudha during the state’s Golden Jubilee celebrations.',
        'He has also received the Karnataka Media Academy Award, the endowment award of the Kendra Kannada Sahitya Parishat, and many other honours at the state, national and international levels. He has served as an office-bearer of various state, national and international journalism organisations.',
        'Broad-minded in matters of language and culture, he takes great pride in his mother tongue, Kannada, and has a special love for Tulu. He speaks Kannada, Tulu, English, Hindi, Tamil and Telugu.',
        'Combining commitment to journalism, literary sensitivity, organisational skill, love for Kannada and concern for social development, Sri H. B. Madan Gowda is recognised as a respected voice in the media world. His life and achievements are an inspiration to the next generation of journalists and to young people.',
        'He has also served in the spiritual field. For 18 years he served as a close associate of His Holiness Karmayogi Swasthishri Charukeerthi Bhattaraka Mahaswamiji of Shri Kshetra Shravanabelagola, and handled key responsibilities in two Mahamastakabhishekas of Bhagwan Shri Gommateshwara Bahubali Swamy, held once every 12 years.',
        'He also served in the presence of His Holiness Jagadguru Dr. Sri Sri Sri Balagangadharanatha Swamiji, the former pontiff of Shri Kshetra Adichunchanagiri.',
      ],
      aboutKn: [
        'ಕರ್ನಾಟಕದ ಪತ್ರಿಕೋದ್ಯಮ ಕ್ಷೇತ್ರದಲ್ಲಿ ತಮ್ಮದೇ ಆದ ವಿಶಿಷ್ಟ ಛಾಪು ಮೂಡಿಸಿರುವ ಶ್ರೀ ಹೆಚ್. ಬಿ. ಮದನ್ ಗೌಡ ಅವರು ಪತ್ರಿಕೋದ್ಯಮ, ಸಾಹಿತ್ಯ, ಸಂಘಟನೆ, ಕನ್ನಡ ಭಾಷೆ ಮತ್ತು ಸಾಮಾಜಿಕ ಸೇವೆ ಸೇರಿದಂತೆ ವಿವಿಧ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಮಹತ್ವದ ಕೊಡುಗೆ ನೀಡಿರುವ ಬಹುಮುಖ ವ್ಯಕ್ತಿತ್ವದವರು.',
        'ಪತ್ರಿಕೋದ್ಯಮವನ್ನು ಕೇವಲ ವೃತ್ತಿಯನ್ನಾಗಿ ಪರಿಗಣಿಸದೆ, ಸಮಾಜದ ಧ್ವನಿಯಾಗಿ, ಜನಸಾಮಾನ್ಯರ ಸಮಸ್ಯೆಗಳಿಗೆ ಸ್ಪಂದಿಸುವ ಜವಾಬ್ದಾರಿಯುತ ಮಾಧ್ಯಮವಾಗಿ ರೂಪಿಸಬೇಕೆಂಬ ಆಶಯದೊಂದಿಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿರುವ ಅವರು, ಕರ್ನಾಟಕ ಕಾರ್ಯನಿರತ ಪತ್ರಕರ್ತರ ಸಂಘದ ಉಪಾಧ್ಯಕ್ಷರಾಗಿ ಪತ್ರಕರ್ತರ ಹಕ್ಕುಗಳು, ವೃತ್ತಿಪರ ಗೌರವ, ಭದ್ರತೆ ಹಾಗೂ ಕಲ್ಯಾಣಕ್ಕಾಗಿ ನಿರಂತರವಾಗಿ ಶ್ರಮಿಸುತ್ತಿದ್ದಾರೆ. ಸುಮಾರು 95 ವರ್ಷಗಳ ಇತಿಹಾಸ ಹೊಂದಿರುವ ಪತ್ರಕರ್ತರ ಸಂಘಟನೆಯ ರಾಜ್ಯ ಉಪಾಧ್ಯಕ್ಷರಾಗಿ ಸಂಘಟನಾತ್ಮಕ ಬೆಳವಣಿಗೆಯಲ್ಲಿ ತಮ್ಮದೇ ಆದ ಜವಾಬ್ದಾರಿಯನ್ನು ನಿರ್ವಹಿಸುತ್ತಿದ್ದಾರೆ.',
        'ಇವರು ಜನಮಿತ್ರ ದಿನಪತ್ರಿಕೆಯ ಮಾಲೀಕರು ಹಾಗೂ ಪ್ರಧಾನ ಸಂಪಾದಕರಾಗಿದ್ದಾರೆ. ಆರು ದಶಕಗಳಿಗೂ ಹೆಚ್ಚಿನ ಪತ್ರಿಕಾ ಪರಂಪರೆಯನ್ನು ಹೊಂದಿರುವ ಜನಮಿತ್ರ ಪತ್ರಿಕೆ ಇದೀಗ 64ನೇ ವರ್ಷಕ್ಕೆ ಪಾದಾರ್ಪಣೆ ಮಾಡಿದ್ದು, ಹತ್ತು ಜಿಲ್ಲೆಗಳಲ್ಲಿ ತನ್ನ ಪ್ರಸಾರ ವ್ಯಾಪ್ತಿಯನ್ನು ಹೊಂದಿದೆ. ಪ್ರಾದೇಶಿಕ ಪತ್ರಿಕೋದ್ಯಮದ ಮೂಲಕ ಜನರ ಸಮಸ್ಯೆಗಳಿಗೆ ಧ್ವನಿಯಾಗಿ, ಸ್ಥಳೀಯ ಅಭಿವೃದ್ಧಿ, ಜನಪರ ಚಿಂತನೆ ಹಾಗೂ ಸಾಮಾಜಿಕ ಜಾಗೃತಿಗೆ ಪತ್ರಿಕೆಯ ಮೂಲಕ ಕೊಡುಗೆ ನೀಡುತ್ತಿದ್ದಾರೆ.',
        'ಸಾಹಿತ್ಯ ಕ್ಷೇತ್ರದಲ್ಲಿಯೂ ತಮ್ಮದೇ ಆದ ಆಸಕ್ತಿ ಮತ್ತು ಅಭಿರುಚಿಯನ್ನು ಬೆಳೆಸಿಕೊಂಡಿರುವ ಮದನ್ ಗೌಡ ಅವರು ಕಾವ್ಯ ಹಾಗೂ ಸಣ್ಣ ಕಥೆಗಳ ರಚನೆಯಲ್ಲಿ ತೊಡಗಿಸಿಕೊಂಡಿದ್ದಾರೆ. ‘ತುಂತುರು ಚಿತ್ತಾರ’ ಕವನ ಸಂಕಲನದ ಮೂಲಕ ಕಾವ್ಯಲೋಕಕ್ಕೆ ತಮ್ಮ ಭಾವನೆಗಳನ್ನು ಪರಿಚಯಿಸಿದ್ದಾರೆ. ಪತ್ರಿಕೋದ್ಯಮದ ವಾಸ್ತವಿಕ ಅನುಭವಗಳ ಜೊತೆಗೆ ಸಾಹಿತ್ಯದ ಸೂಕ್ಷ್ಮ ಸಂವೇದನೆಯನ್ನೂ ಮೈಗೂಡಿಸಿಕೊಂಡಿರುವುದು ಅವರ ವ್ಯಕ್ತಿತ್ವದ ವಿಶೇಷತೆ.',
        'ಹಾಸನ ಜಿಲ್ಲಾ ಕನ್ನಡ ಸಾಹಿತ್ಯ ಪರಿಷತ್ತಿನ ಅಧ್ಯಕ್ಷರಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸಿದ ಅವಧಿಯಲ್ಲಿ ಕನ್ನಡ ಭಾಷೆ, ಸಾಹಿತ್ಯ ಮತ್ತು ಐತಿಹಾಸಿಕ ಪರಂಪರೆಯ ಸಂರಕ್ಷಣೆಗೆ ವಿಶೇಷ ಆದ್ಯತೆ ನೀಡಿದ್ದರು. ಕನ್ನಡದ ಪ್ರಥಮ ಶಿಲಾಶಾಸನ ದೊರೆತ ಐತಿಹಾಸಿಕ ಹಲ್ಮಿಡಿ ಗ್ರಾಮಕ್ಕೆ ರಾಜ್ಯದ ಗಮನ ಸೆಳೆಯುವಲ್ಲಿ ಮಹತ್ವದ ಪಾತ್ರ ವಹಿಸಿದ್ದಾರೆ. ಹಲ್ಮಿಡಿ ಶಾಸನದ ಪ್ರತಿಕೃತಿ ಮಂಟಪ ನಿರ್ಮಾಣಕ್ಕೆ ಮುಂದಾಗಿ, ಅಭಿವೃದ್ಧಿಯಿಂದ ವಂಚಿತವಾಗಿದ್ದ ಗ್ರಾಮಕ್ಕೆ ಹೊಸ ಗುರುತನ್ನು ತಂದುಕೊಡುವ ಪ್ರಯತ್ನ ಮಾಡಿದ್ದಾರೆ. ಐತಿಹಾಸಿಕ ಪರಂಪರೆಯನ್ನು ಉಳಿಸುವುದರ ಜೊತೆಗೆ ಗ್ರಾಮವನ್ನು ಪ್ರವಾಸೋದ್ಯಮದ ದೃಷ್ಟಿಯಿಂದ ಅಭಿವೃದ್ಧಿಪಡಿಸಿ ಕರುನಾಡಿನ ಮಾದರಿ ಗ್ರಾಮವನ್ನಾಗಿ ರೂಪಿಸುವ ನಿಟ್ಟಿನಲ್ಲಿ ಅವರ ಕೊಡುಗೆ ಸ್ಮರಣೀಯವಾಗಿದೆ.',
        'ಅವರ ಪತ್ರಿಕೋದ್ಯಮದ ಸೇವೆ, ಕನ್ನಡ ನಾಡು-ನುಡಿಯ ಮೇಲಿನ ಅಭಿಮಾನ ಹಾಗೂ ಸಾಮಾಜಿಕ ಕಳಕಳಿಯನ್ನು ಗುರುತಿಸಿ ಕರ್ನಾಟಕ ಸರ್ಕಾರವು ರಾಜ್ಯದ ಸುವರ್ಣ ಸಂಭ್ರಮದ ಸಂದರ್ಭದಲ್ಲಿ ವಿಧಾನಸೌಧದ ಮೆಟ್ಟಿಲುಗಳ ಮೇಲೆ ನಡೆದ ಐತಿಹಾಸಿಕ ಸಮಾರಂಭದಲ್ಲಿ ಪ್ರತಿಷ್ಠಿತ ಸುವರ್ಣ ಕರ್ನಾಟಕ ರಾಜ್ಯೋತ್ಸವ ಪ್ರಶಸ್ತಿ ನೀಡಿ ಗೌರವಿಸಿದೆ.',
        'ಇದರೊಂದಿಗೆ ಕರ್ನಾಟಕ ಮಾಧ್ಯಮ ಅಕಾಡೆಮಿ ಪ್ರಶಸ್ತಿ, ಕೇಂದ್ರ ಕನ್ನಡ ಸಾಹಿತ್ಯ ಪರಿಷತ್ತಿನ ದತ್ತಿ ಪ್ರಶಸ್ತಿ ಸೇರಿದಂತೆ ರಾಜ್ಯ, ರಾಷ್ಟ್ರ ಹಾಗೂ ಅಂತರರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದಲ್ಲಿ ಹಲವು ಪ್ರಶಸ್ತಿ ಮತ್ತು ಪುರಸ್ಕಾರಗಳಿಗೆ ಭಾಜನರಾಗಿದ್ದಾರೆ. ಪತ್ರಿಕೋದ್ಯಮ ಕ್ಷೇತ್ರದ ರಾಜ್ಯ, ರಾಷ್ಟ್ರೀಯ ಹಾಗೂ ಅಂತರರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದ ವಿವಿಧ ಸಂಘಟನೆಗಳಲ್ಲಿ ಪದಾಧಿಕಾರಿಗಳಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸಿ, ಮಾಧ್ಯಮ ಕ್ಷೇತ್ರದ ಸಂಘಟನಾತ್ಮಕ ಬೆಳವಣಿಗೆಗೂ ಶ್ರಮಿಸಿದ್ದಾರೆ.',
        'ಭಾಷಾ ಸಾಮರಸ್ಯ ಮತ್ತು ಸಂಸ್ಕೃತಿಯ ವಿಚಾರದಲ್ಲಿಯೂ ವಿಶಾಲ ಮನೋಭಾವ ಹೊಂದಿರುವ ಅವರು ಮಾತೃಭಾಷೆ ಕನ್ನಡದ ಬಗ್ಗೆ ಅಪಾರ ಅಭಿಮಾನ ಹೊಂದಿದ್ದಾರೆ. ತುಳು ಭಾಷೆಯ ಮೇಲೆಯೂ ವಿಶೇಷ ಪ್ರೀತಿ ಬೆಳೆಸಿಕೊಂಡಿರುವ ಅವರು, ಕನ್ನಡ ಮತ್ತು ತುಳು ಭಾಷೆಗಳ ಜೊತೆಗೆ ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ, ತಮಿಳು ಹಾಗೂ ತೆಲುಗು ಭಾಷೆಗಳನ್ನು ಮಾತನಾಡಬಲ್ಲ ಬಹುಭಾಷಾ ಪ್ರತಿಭೆಯುಳ್ಳವರಾಗಿದ್ದಾರೆ.',
        'ಪತ್ರಿಕೋದ್ಯಮದ ಬದ್ಧತೆ, ಸಾಹಿತ್ಯದ ಸಂವೇದನೆ, ಸಂಘಟನಾ ಚತುರತೆ, ಕನ್ನಡ ನಾಡು-ನುಡಿಯ ಅಭಿಮಾನ ಹಾಗೂ ಸಾಮಾಜಿಕ ಅಭಿವೃದ್ಧಿಯ ಕಳಕಳಿಯನ್ನು ಒಂದೇ ವ್ಯಕ್ತಿತ್ವದಲ್ಲಿ ಮೈಗೂಡಿಸಿಕೊಂಡಿರುವ ಶ್ರೀ ಹೆಚ್. ಬಿ. ಮದನ್ ಗೌಡ ಅವರು ಮಾಧ್ಯಮ ಕ್ಷೇತ್ರದ ಗೌರವಾನ್ವಿತ ಧ್ವನಿಯಾಗಿ ಗುರುತಿಸಿಕೊಂಡಿದ್ದಾರೆ.',
        'ವೃತ್ತಿ ಮತ್ತು ಪ್ರವೃತ್ತಿಗಳ ನಡುವೆಯೂ ಸಮಾಜಮುಖಿ ಚಿಂತನೆಗೆ ಆದ್ಯತೆ ನೀಡುತ್ತಾ, ಪತ್ರಕರ್ತರ ಹಿತಾಸಕ್ತಿ, ಕನ್ನಡದ ಅಸ್ಮಿತೆ ಮತ್ತು ಸಾಮಾಜಿಕ ಪರಿವರ್ತನೆಗಾಗಿ ನಿರಂತರವಾಗಿ ಶ್ರಮಿಸುತ್ತಿರುವ ಅವರ ಬದುಕು ಮತ್ತು ಸಾಧನೆಗಳು ಮುಂದಿನ ಪೀಳಿಗೆಯ ಪತ್ರಕರ್ತರಿಗೆ ಹಾಗೂ ಯುವಜನತೆಗೆ ಪ್ರೇರಣಾದಾಯಕವಾಗಿವೆ.',
        'ಅಧ್ಯಾತ್ಮ ಕ್ಷೇತ್ರದಲ್ಲಿ ಸಹ ಕಾರ್ಯನಿರ್ವಹಿಸಿರುವ ಮದನ್ ಗೌಡರು ಶ್ರೀ ಕ್ಷೇತ್ರ ಶ್ರವಣಬೆಳಗೊಳದ ಪರಮಪೂಜ್ಯ ಕರ್ಮಯೋಗಿ ಸ್ವಸ್ತಿಶ್ರೀ ಚಾರುಕೀರ್ತಿ ಭಟ್ಟಾರಕ ಮಹಾ ಸ್ವಾಮೀಜಿ ಅವರ ನಿಕಟವರ್ತಿಯಾಗಿ 18 ವರ್ಷಗಳ ಕಾಲ ಸೇವೆ ಸಲ್ಲಿಸಿದ್ದಾರೆ. ಪ್ರತಿ 12 ವರ್ಷಗಳಿಗೆ ಒಮ್ಮೆ ನಡೆಯುವ ಭಗವಾನ್ ಶ್ರೀ ಗೊಮ್ಮಟೇಶ್ವರ ಬಾಹುಬಲಿ ಸ್ವಾಮಿ ಮಹಾ ಮಸ್ತಕಾಭಿಷೇಕದ ಎರಡು ಮಹಾ ಮಸ್ತಕಾಭಿಷೇಕದಲ್ಲಿ ಪ್ರಮುಖ ಜವಾಬ್ದಾರಿ ನಿಭಾಯಿಸಿದ್ದಾರೆ.',
        'ಶ್ರೀ ಕ್ಷೇತ್ರ ಆದಿಚುಂಚನಗಿರಿಯ ಪೀಠಾಧ್ಯಕ್ಷರಾಗಿದ್ದ ಪರಮಪೂಜ್ಯ ಜಗದ್ಗುರು ಡಾ. ಶ್ರೀ ಶ್ರೀ ಶ್ರೀ ಬಾಲಗಂಗಾಧರ ನಾಥ ಸ್ವಾಮೀಜಿಯವರ ಸಾಮಿಪ್ಯದಲ್ಲಿ ಸಹ ಸೇವೆ ಸಲ್ಲಿಸಿದ್ದಾರೆ.',
      ],
    },
    {
      role: 'secretary',
      nameEn: 'Sri Bharath H. K.', nameKn: 'ಶ್ರೀ ಭರತ್ ಹೆಚ್. ಕೆ.',
      taglineEn: 'A versatile personality of professionalism, service and social commitment',
      taglineKn: 'ವೃತ್ತಿಪರತೆ, ಸೇವೆ ಮತ್ತು ಸಾಮಾಜಿಕ ಬದ್ಧತೆಯ ಬಹುಮುಖ ವ್ಯಕ್ತಿತ್ವ',
      photo: '/images/trustees/secretary.jpg',
      phone: '9164020996',
      email: '',
      placeEn: '', placeKn: '',
      occupationEn: 'Founder, Siri Construction & Developers · Bank valuer · Social worker',
      occupationKn: 'ಸಂಸ್ಥಾಪಕರು, ಸಿರಿ ಕನ್ಸ್ಟ್ರಕ್ಷನ್ ಅಂಡ್ ಡೆವಲಪರ್ಸ್ · ಬ್ಯಾಂಕ್ ಮೌಲ್ಯಮಾಪಕರು · ಸಮಾಜ ಸೇವಕರು',
      since: '',
      // A paragraph is a string; a { heading, items } block shows a titled bullet list.
      aboutEn: [
        'Sri Bharath H. K. has made a distinctive mark in construction, architecture and social service — a dynamic personality who combines professional excellence with genuine concern for people. Through Siri Construction & Developers, founded in 2015, he leads a prominent architecture and construction firm, and he also serves as an authorised valuer for several reputed banks.',
        'With the noble aim of using professional success for the good of society, he plays a key role as Secretary of Shree Sainatha Seva Trust — in its administration, transparent management, and the successful implementation of its religious and service projects.',
        {
          heading: 'Key services and responsibilities',
          items: [
            ['Organisational leadership', 'As Secretary of Shree Sainatha Seva Trust — administrative responsibility, conducting meetings and carrying out seva programmes.'],
            ['Social and educational service', 'As a trustee of Roots to Wings Trust (R.), actively involved in social welfare and development work.'],
            ['Humanitarian service', 'As an active member of Lions Club, Rayarakoppalu, continuously involved in local public-welfare and service activities.'],
            ['Construction and professional service', 'Quality construction through Siri Construction & Developers, and accurate property valuation for the banking sector.'],
          ],
        },
      ],
      aboutKn: [
        'ನಿರ್ಮಾಣ, ವಾಸ್ತುಶಿಲ್ಪ ಮತ್ತು ಸಮಾಜ ಸೇವಾ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ತಮ್ಮದೇ ಆದ ವಿಶಿಷ್ಟ ಛಾಪು ಮೂಡಿಸಿರುವ ಶ್ರೀ ಭರತ್ ಹೆಚ್. ಕೆ. ಅವರು, ವೃತ್ತಿಪರ ದಕ್ಷತೆ ಮತ್ತು ಜನಪರ ಕಾಳಜಿಯನ್ನು ಮೈಗೂಡಿಸಿಕೊಂಡಿರುವ ಕ್ರಿಯಾಶೀಲ ವ್ಯಕ್ತಿತ್ವದವರು. 2015ರಲ್ಲಿ ಸ್ಥಾಪನೆಯಾದ ‘ಸಿರಿ ಕನ್ಸ್ಟ್ರಕ್ಷನ್ ಅಂಡ್ ಡೆವಲಪರ್ಸ್’ ಸಂಸ್ಥೆಯ ಮೂಲಕ ಪ್ರಮುಖ ವಾಸ್ತುಶಿಲ್ಪ ಮತ್ತು ನಿರ್ಮಾಣ ಸಂಸ್ಥೆಯನ್ನು ಮುನ್ನಡೆಸುತ್ತಿರುವ ಇವರು, ವಿವಿಧ ಪ್ರತಿಷ್ಠಿತ ಬ್ಯಾಂಕ್‌ಗಳಿಗೆ ಅಧಿಕೃತ ಮೌಲ್ಯಮಾಪಕರಾಗಿಯೂ (Valuer) ವಿಶ್ವಾಸಾರ್ಹ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತಿದ್ದಾರೆ.',
        'ವೃತ್ತಿಜೀವನದ ಯಶಸ್ಸನ್ನು ಸಮಾಜದ ಒಳಿತಿಗೆ ಪೂರಕವಾಗಿ ಬಳಸಿಕೊಳ್ಳಬೇಕೆಂಬ ಉದಾತ್ತ ಆಶಯದೊಂದಿಗೆ, ಶ್ರೀ ಸಾಯಿನಾಥ ಸೇವಾ ಟ್ರಸ್ಟ್‌ನ ಕಾರ್ಯದರ್ಶಿಯಾಗಿ ಸಂಸ್ಥೆಯ ಆಡಳಿತ, ಪಾರದರ್ಶಕ ನಿರ್ವಹಣೆ ಹಾಗೂ ಧಾರ್ಮಿಕ ಮತ್ತು ಸೇವಾ ಯೋಜನೆಗಳ ಯಶಸ್ವಿ ಅನುಷ್ಠಾನದಲ್ಲಿ ಪ್ರಮುಖ ಪಾತ್ರ ವಹಿಸುತ್ತಿದ್ದಾರೆ.',
        {
          heading: 'ಪ್ರಮುಖ ಸೇವೆ ಮತ್ತು ಜವಾಬ್ದಾರಿಗಳು',
          items: [
            ['ಸಂಘಟನಾತ್ಮಕ ನಾಯಕತ್ವ', 'ಶ್ರೀ ಸಾಯಿನಾಥ ಸೇವಾ ಟ್ರಸ್ಟ್‌ನ ಕಾರ್ಯದರ್ಶಿಯಾಗಿ ಆಡಳಿತಾತ್ಮಕ ಜವಾಬ್ದಾರಿ, ಸಭೆಗಳ ನಿರ್ವಹಣೆ ಮತ್ತು ಸೇವಾ ಕಾರ್ಯಕ್ರಮಗಳ ಸಮರ್ಪಕ ಜಾರಿ.'],
            ['ಸಾಮಾಜಿಕ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಸೇವೆ', 'ರೂಟ್ಸ್ ಟು ವಿಂಗ್ಸ್ ಟ್ರಸ್ಟ್ (ರಿ.) (Roots to Wings Trust) ನ ಟ್ರಸ್ಟಿಯಾಗಿ ಸಮಾಜದ ಏಳಿಗೆ ಮತ್ತು ಅಭಿವೃದ್ಧಿಪರ ಕಾರ್ಯಗಳಲ್ಲಿ ಸಕ್ರಿಯ ಭಾಗಿ.'],
            ['ಮಾನವೀಯ ಸೇವಾ ಕೈಂಕರ್ಯ', 'ಲಯನ್ಸ್ ಕ್ಲಬ್, ರಾಯರಕೊಪ್ಪಲು (Lions Club Rayarakoppalu) ಇದರ ಸಕ್ರಿಯ ಸದಸ್ಯರಾಗಿ ಸ್ಥಳೀಯ ಜನೋಪಯೋಗಿ ಕಾರ್ಯಗಳು ಹಾಗೂ ಸೇವಾ ಚಟುವಟಿಕೆಗಳಲ್ಲಿ ನಿರಂತರ ತೊಡಗಿಸಿಕೊಳ್ಳುವಿಕೆ.'],
            ['ನಿರ್ಮಾಣ ಮತ್ತು ವೃತ್ತಿಪರ ಸೇವೆ', 'ಸಿರಿ ಕನ್ಸ್ಟ್ರಕ್ಷನ್ ಅಂಡ್ ಡೆವಲಪರ್ಸ್ ಮೂಲಕ ಗುಣಮಟ್ಟದ ನಿರ್ಮಾಣ ಸೇವೆ ಹಾಗೂ ಬ್ಯಾಂಕಿಂಗ್ ಕ್ಷೇತ್ರಕ್ಕೆ ನಿಖರ ಆಸ್ತಿ ಮೌಲ್ಯಮಾಪನ ಸೇವೆ.'],
          ],
        },
      ],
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
