export const experience = [
  {
    id: '3',
    company: 'PT Sedjahtera Boga Kreasi',
    role: 'Staff IT & Fullstack Developer',
    period: 'Des 2026 - Sekarang',
    current: true,
    image: '/2.webp',
    description: '',
    achievements: [],
    technologies: []
  },
  {
    id: '1',
    company: 'Shoe Workshop',
    role: 'Data Analyst & Full Stack Developer',
    period: 'Jan 2026 - Nov 2026',
    image: '/3.webp',
    description: 'Merancang dan membangun ERP & CRM web end-to-end yang dipakai ±30 pengguna untuk mengelola ±1.150 order/bulan, mencakup alur CS → Gudang → Workshop (Preparation, Sortir, Production) → QC → Office → Gudang → Customer (ambil offline atau pengiriman), berkolaborasi dengan seluruh divisi terkait.',
    achievements: [
      'Membangun fitur tracking customer-facing sehingga customer dapat memantau proses pengerjaan sepatunya di setiap tahap, seperti pelacakan paket ekspedisi.',
      'Merancang state machine untuk perpindahan status order agar tahapan tidak bisa terlewati (misalnya Production langsung ke QC), dilengkapi audit log setiap perubahan status.',
      'Membangun auto-reporting omzet dan ticketing komplain berbasis WhatsApp API webhook (SleekFlow), serta endpoint REST API kustom (PHP) untuk sinkronisasi data CX Issues real-time antar database/platform.',
      'Mengintegrasikan API ekspedisi (RajaOngkir, KiriminAja) untuk pengiriman dan AI (Google Gemini, Groq) untuk analisis keluhan serta rekomendasi perawatan sepatu.',
      'Menyediakan endpoint REST API dari database ERP untuk tim Data Analyst, dipakai untuk analisis operasional, pelaporan, dan notifikasi progres order otomatis ke customer melalui SleekFlow.',
      'Mengembangkan rekonsiliasi otomatis mutasi bank (import Excel/CSV) terhadap invoice berdasarkan nomor invoice dan nominal unik, serta logic invoice dinamis (Shipping, HPP) dan master-data penyelesaian masalah (Customer Resolutions).',
      'Membuat dashboard KPI (Chart.js) untuk throughput, cycle time, dan kepatuhan SLA per stasiun, serta sistem alokasi rak gudang berbasis barcode/QR.',
      'Menjaga kualitas kode dengan static analysis (PHPStan) dan automated testing (Pest) dengan memperbaiki memory leak / infinite loop JavaScript pada dashboard dan menyusun layout cetak faktur fisik (DomPDF) dengan standar Web Accessibility.'
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'REST API', 'WhatsApp API', 'SleekFlow', 'RajaOngkir', 'KiriminAja', 'Google Gemini', 'Groq', 'Chart.js', 'PHPStan', 'Pest', 'DomPDF']
  },
  {
    id: '2',
    company: 'Infinite Learning',
    role: 'UI/UX Design & Web Development',
    period: 'Sept 2024',
    type: 'learning',
    image: '/4.webp',
    description: 'Bekerja dalam tim lintas fungsi (Hacker, Hipster, Hustler) untuk menyelesaikan proyek berbasis kebutuhan pengguna.',
    achievements: [
      'Menerapkan konsep pembelajaran berbasis proyek dari tahap perencanaan hingga peluncuran.',
      'Menguasai berbagai keterampilan teknis: desain UI/UX, manajemen proyek (Scrum), dan pengembangan web.',
      'Menerapkan konsep design thinking untuk memahami kebutuhan pengguna dan solusi inovatif.',
      'Mengikuti program mentorship intensif untuk pengembangan hard skill dan soft skill.'
    ],
    technologies: ['UI/UX Design', 'Scrum', 'Design Thinking', 'Web Development']
  }
]
