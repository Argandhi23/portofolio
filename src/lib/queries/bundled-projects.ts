import { encodeLocalized } from '@/lib/i18n/localized';
import type { Project } from '@/types/database.types';

/**
 * Projects that ship with the codebase until a row with the same slug exists in
 * `public.projects`. A published database row always wins, so after running
 * `supabase/add-villa-kubik-projects.sql` their content is edited from the admin panel.
 * Drafts are invisible to the public client: to hide one of these, delete it here too.
 */
export const BUNDLED_PROJECTS: readonly Project[] = [
  {
    id: 'bundled-kubik-society',
    title: 'Kubik Society',
    slug: 'kubik-society',
    category: 'E-Commerce',
    client_name: 'Kubik Society, Surakarta',
    summary: encodeLocalized({
      en: 'Online store for a Surakarta streetwear label, with AI product recommendations and AI-drafted descriptions.',
      id: 'Toko online label streetwear Surakarta dengan rekomendasi produk AI dan draf deskripsi otomatis.',
    }),
    content: encodeLocalized({
      en: `## Project Goal

Kubik Society sells flannels, tees, and accessories mostly through marketplaces, where fees take a real cut of every sale. This capstone project for Asah 2026 gives the label its own store.

## My Role

I worked as the AI engineer in a five-person team: the recommendation service, the description generator, and how both plug into the store.

## Key Features

- Similar Products: A FastAPI service ranks related items with TF-IDF and cosine similarity over a 218-product catalogue.
- Measured Quality: The chosen model scores 0.93 Precision@5 on a held-out set of 12 main queries.
- Safe Fallback: If the AI service is slow or down, the store shows items from the same category instead of an empty section.
- Description Drafts: Admins generate a product description with Gemini, then edit it before publishing.
- Storefront: Catalogue filters, stock per size, campaigns, cart, and store location.

## Result

The store is live, with a React frontend, a Laravel API, and the recommendation service each deployed separately.`,
      id: `## Tujuan Proyek

Kubik Society menjual flanel, kaus, dan aksesori sebagian besar lewat marketplace, dan potongan biayanya terasa di setiap penjualan. Proyek capstone Asah 2026 ini memberi mereka toko sendiri.

## Peran Saya

Saya menjadi AI engineer di tim berisi lima orang: membangun layanan rekomendasi, generator deskripsi, dan integrasi keduanya ke toko.

## Fitur Utama

- Produk Serupa: Layanan FastAPI mengurutkan produk terkait dengan TF-IDF dan cosine similarity dari katalog 218 produk.
- Kualitas Terukur: Model terpilih meraih Precision@5 sebesar 0,93 pada 12 kueri uji utama.
- Cadangan Aman: Saat layanan AI lambat atau mati, toko menampilkan produk sekategori, bukan bagian kosong.
- Draf Deskripsi: Admin membuat deskripsi produk dengan Gemini, lalu menyuntingnya sebelum terbit.
- Etalase: Filter katalog, stok per ukuran, campaign, keranjang, dan lokasi toko.

## Hasil

Toko sudah online, dengan frontend React, API Laravel, dan layanan rekomendasi yang di-deploy terpisah.`,
    }),
    thumbnail_url: '/projects/kubik-society/01-katalog.webp',
    gallery_urls: [
      '/projects/kubik-society/02-detail-produk.webp',
      '/projects/kubik-society/03-produk-serupa.webp',
      '/projects/kubik-society/04-campaign.webp',
      '/projects/kubik-society/05-lokasi-toko.webp',
    ],
    tech_stack: [
      'React 19',
      'Vite',
      'TypeScript',
      'Tailwind CSS v4',
      'Laravel 12',
      'FastAPI',
      'scikit-learn',
      'Gemini API',
    ],
    project_url: 'https://kubik-society.vercel.app',
    github_url: 'https://github.com/Argandhi23/kubik-recommendation-api',
    apk_url: null,
    is_featured: true,
    status: 'published',
    display_order: 3,
    created_at: '2026-12-20T12:00:00+00:00',
    updated_at: '2026-12-30T12:00:00+00:00',
  },
  {
    id: 'bundled-villa-pondok-rumi',
    title: 'Villa Pondok Rumi',
    slug: 'villa-pondok-rumi',
    category: encodeLocalized({ en: 'Web App', id: 'Aplikasi Web' }),
    client_name: 'Villa Pondok Rumi, Telaga Sarangan',
    summary: encodeLocalized({
      en: 'Direct booking site and management panel for a lakeside stay with 6 room types and 17 rooms.',
      id: 'Website booking langsung dan panel pengelola untuk penginapan tepi telaga dengan 6 tipe dan 17 kamar.',
    }),
    content: encodeLocalized({
      en: `## Project Goal

Villa Pondok Rumi sits beside Telaga Sarangan. The site lets guests check dates, see the full price, and book directly, while the owner runs everything from one panel.

## Key Features

- No Double Bookings: A PostgreSQL exclusion constraint blocks overlapping stays for each of the 17 rooms.
- Clear Pricing: Weekday, weekend, and special-date rates are added up per night before the guest books.
- 24-Hour Hold: Unpaid bookings expire on their own, so the dates open up again.
- Order Tracking: Guests check their status and upload a transfer receipt with a booking code and WhatsApp number, no account needed.
- Owner Panel: Bookings, calendar, payments, customers, and period reports with Excel export.

## Result

Built with Next.js, TypeScript, and Supabase, and live online with real photos of every room type.`,
      id: `## Tujuan Proyek

Villa Pondok Rumi berada di tepi Telaga Sarangan. Lewat website ini tamu bisa cek tanggal, melihat total harga, dan booking langsung, sementara pengelola mengurus semuanya dari satu panel.

## Fitur Utama

- Anti Booking Ganda: Constraint PostgreSQL menolak jadwal yang bertabrakan untuk masing-masing dari 17 kamar.
- Harga Jelas: Tarif hari biasa, akhir pekan, dan tanggal khusus dihitung per malam sebelum tamu memesan.
- Hold 24 Jam: Booking yang belum dibayar kedaluwarsa otomatis sehingga tanggalnya terbuka lagi.
- Cek Pesanan: Tamu melihat status dan mengunggah bukti transfer cukup dengan kode booking dan nomor WhatsApp, tanpa akun.
- Panel Pengelola: Pemesanan, kalender, pembayaran, pelanggan, dan laporan periode dengan ekspor Excel.

## Hasil

Dibangun dengan Next.js, TypeScript, dan Supabase, dan sudah online dengan foto asli setiap tipe kamar.`,
    }),
    thumbnail_url: '/projects/villa-pondok-rumi/01-beranda.webp',
    gallery_urls: [
      '/projects/villa-pondok-rumi/02-tipe-kamar.webp',
      '/projects/villa-pondok-rumi/03-galeri.webp',
      '/projects/villa-pondok-rumi/04-kalender-booking.webp',
      '/projects/villa-pondok-rumi/05-cek-pesanan.webp',
    ],
    tech_stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Supabase',
      'PostgreSQL & RLS',
      'shadcn/ui',
      'ExcelJS',
      'Vitest',
    ],
    project_url: 'https://villa-pondok-rummi.vercel.app',
    github_url: 'https://github.com/Argandhi23/villa',
    apk_url: null,
    is_featured: true,
    status: 'published',
    display_order: 3,
    created_at: '2026-12-15T12:00:00+00:00',
    updated_at: '2026-12-15T12:00:00+00:00',
  },
];

/**
 * Adds bundled projects the database does not know yet and keeps the public order
 * (`display_order ASC, created_at DESC`).
 */
export function mergeBundledProjects<
  T extends Pick<Project, 'slug' | 'display_order' | 'created_at'>,
>(rows: readonly T[], bundled: readonly T[]): T[] {
  const known = new Set(rows.map((row) => row.slug));
  return [...rows, ...bundled.filter((project) => !known.has(project.slug))].sort(
    (a, b) =>
      a.display_order - b.display_order ||
      Date.parse(b.created_at) - Date.parse(a.created_at)
  );
}
