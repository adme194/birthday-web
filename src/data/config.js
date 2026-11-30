export const CONFIG = {
  // Ganti dengan panggilan / nama pacarmu
  nickname: 'Sayang',

  // Ganti dengan nomor WA kamu (format 628xxx tanpa tanda + atau spasi)
  whatsappNumber: '6282184380197',

  // Opsional: taruh lagu instrumen Jepang (MP3) di public/audio/bgm.mp3
  // Jika file tidak ada, otomatis memakai musik Japanese Music Box bawaan
  bgmFile: '/audio/bgm.mp3',

  // Foto utama di halaman pertama (taruh file di folder public/images/)
  heroPhoto: '/images/hero.jpg',

  heroTitle: 'Selamat Ulang Tahun, Sayangku!',
  heroSubtitle:
    'Makasih sayaaang udah terlahir di dunia ini dan selalu hadir serta menerangi di hari-hariku. Semoga tahun ini selalu ceria, sehat selalu, dan semua yang kamu impikan pelan-pelan jadikenyataan yaa ^_^.',

  // 6 foto untuk gelembung love (taruh file di public/images/)
  bubblePhotos: [
    {
      id: 1,
      src: '/images/foto1.jpg',
      caption: 'Senyum yang lebar lagi dong biar tambah manis.',
      date: 'Love 1',
    },
    {
      id: 2,
      src: '/images/foto2.jpg',
      caption: 'Duh.... tiada hari yang ringan tanpamu.',
      date: 'Love 2',
    },
    {
      id: 3,
      src: '/images/foto3.jpg',
      caption: 'Lucu banget di foto ini, apalagi pas ketemu wkwkwkwk.',
      date: 'Love 3',
    },
    {
      id: 4,
      src: '/images/foto4.jpg',
      caption: 'Duh apakah ini lasan aku kangen ya.',
      date: 'Love 4',
    },
    {
      id: 5,
      src: '/images/foto5.jpg',
      caption: 'Satu foto mana paten.... harusnya banyakin foto bareng kita.',
      date: 'Love 5',
    },
    {
      id: 6,
      src: '/images/foto6.jpg',
      caption: 'Selalu jadi yang hangat dan saling support ya maniiis.',
      date: 'Love 6',
    },
  ],

  // Pesan pop-up bertahap saat tombol "Tidak" dikejar / ditekan
  noPopups: [
    'Eh, yakin nih mau nolak? 🥺',
    'Nggak menyesal nih? Coba pikir lagi deh...',
    'Masa tega nolak ajakan di hari ulang tahun sendiri?',
    'Tombolnya makin kecil lho, tanda alam suruh klik Iya 👀',
    'Seriusan masih dikejar tombol Tidak-nya?! 😭',
    'Udah kecil banget tuh, nyerah aja klik Iya 💖',
  ],

  // Pilihan destinasi / aktivitas ngedate
  datePlaces: [
    { id: 'cafe', label: 'Cafe Estetik & Ngopi', emoji: '☕' },
    { id: 'dinner', label: 'Dinner Romantis', emoji: '🍝' },
    { id: 'cinema', label: 'Nonton Bioskop', emoji: '🎬' },
    { id: 'photobox', label: 'Photobox + Jajan', emoji: '📸' },
    { id: 'streetfood', label: 'Kulineran / Street Food', emoji: '🍢' },
    { id: 'mall', label: 'Jalan-jalan & Belanja Kecil', emoji: '🛍️' },
  ],

  // Hadiah di dalam kartu gosok pada layar terakhir
  scratchReward: {
    title: '🎁 1x Voucher Bebas Request Apa Aja!',
    desc: 'Berlaku buat jajan favorit, boneka/hadiah kecil, atau foto sepuasnya pas ngedate.',
  },

  // Isi surat cinta di layar terakhir
  loveLetter: {
    greeting: 'Untuk kamu yang lagi ulang tahun,',
    paragraphs: [
      'Selamat bertambah usia ya. Aku bersyukur banget bisa kenal, dekat, dan jalan bareng kamu sampai hari ini.',
      'Semoga di umur yang baru ini kamu bisa menjadi lebih baik lagi, sehat selalu, dijauhkan dari capek yang berlebihan (tapi kalau sama kamu nggak capek sih), dan selalu ingat kalau ada aku yang siap dengerin cerita kamu kapan aja.',
      'Tiket ngedate di bawah ini resmi berlaku buat kamu. Tinggal kirim jadwalnya ke aku, sisanya biar aku yang siapin. Happy birthday sekali lagi, sayang!',
    ],
    signature: 'Dari orang yang selalu sayang kamu',
  },
};

// Placeholder otomatis jika file foto lokal belum dimasukkan
export const FALLBACK_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffd6e7"/>
          <stop offset="100%" stop-color="#ff8fb8"/>
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#g)"/>
      <text x="50%" y="46%" text-anchor="middle" font-size="64">💖</text>
      <text x="50%" y="60%" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#881337" font-weight="600">
        Taruh Foto di public/images/
      </text>
    </svg>
  `);