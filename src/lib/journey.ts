export interface JourneyStop {
  place: string;
  period: { en: string; id: string };
  role: { en: string; id: string };
  summary: { en: string; id: string };
  /** Also shown in the short version on the home page. */
  highlight?: boolean;
}

/** Oldest first: the line on the page is drawn in the order it happened. */
export const JOURNEY: readonly JourneyStop[] = [
  {
    place: 'MAN 2 Kota Madiun',
    period: { en: 'High school, until 2024', id: 'Madrasah Aliyah, hingga 2024' },
    role: { en: 'Vocational Web Design Track', id: 'Kelas Keterampilan Desain Web' },
    summary: {
      en: 'Early foundation in front-end layouting, web design, and digital multimedia.',
      id: 'Fondasi awal pemrograman antarmuka, desain web, dan multimedia digital.',
    },
    highlight: true,
  },
  {
    place: 'LPK Singosari, Malang',
    period: { en: 'Internship', id: 'Magang (PKL)' },
    role: { en: 'Web Design & IT Intern', id: 'Magang Desain Web & IT' },
    summary: {
      en: 'Two-month hands-on field internship building practical web layouts and client assignments.',
      id: 'Praktik kerja lapangan dua bulan mengerjakan desain antarmuka web dan proyek praktis.',
    },
  },
  {
    place: 'Universitas Negeri Surabaya (UNESA)',
    period: { en: '2024 to present', id: '2024 sampai sekarang' },
    role: { en: 'B.Sc. Informatics Engineering', id: 'S1 Teknik Informatika' },
    summary: {
      en: 'Studying algorithms, database systems, software security, and applied AI.',
      id: 'Mendalami struktur data, sistem basis data, keamanan perangkat lunak, dan AI terapan.',
    },
    highlight: true,
  },
  {
    place: 'Surabaya',
    period: { en: '2024 to present', id: '2024 sampai sekarang' },
    role: { en: 'Freelance Software Developer', id: 'Freelance Software Developer' },
    summary: {
      en: 'Building production web stores, custom CMS dashboards, and cross-platform Flutter Android APKs.',
      id: 'Membangun toko online produksi, dashboard CMS kustom, dan aplikasi Android APK berbasis Flutter.',
    },
  },
  {
    place: 'Dicoding & GoTo',
    period: { en: 'Now', id: 'Sekarang' },
    role: { en: 'AI Engineer Cohort, Asah Program', id: 'Cohort AI Engineer, Program Asah' },
    summary: {
      en: 'Intensive scholarship focused on Python, Machine Learning, Generative AI, and real-world AI capstone delivery.',
      id: 'Program beasiswa intensif berfokus pada Python, Machine Learning, Generative AI, dan proyek capstone industri.',
    },
    highlight: true,
  },
];
