-- Adds Kubik Society and Villa Pondok Rumi to public.projects so they can be edited in /admin/projects.
-- Run once in Supabase Dashboard > SQL Editor. Existing rows with the same slug are left untouched.
insert into public.projects (
  title, slug, category, client_name, summary, content, thumbnail_url, gallery_urls,
  tech_stack, project_url, github_url, apk_url, is_featured, status, display_order, created_at
) values
(
  $txt$Kubik Society$txt$,
  $txt$kubik-society$txt$,
  $txt$E-Commerce$txt$,
  $txt$Kubik Society, Surakarta$txt$,
  $txt$Online store for a Surakarta streetwear label, with AI product recommendations and AI-drafted descriptions.<!--lang:id-->Toko online label streetwear Surakarta dengan rekomendasi produk AI dan draf deskripsi otomatis.$txt$,
  $txt$## Project Goal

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

The store is live, with a React frontend, a Laravel API, and the recommendation service each deployed separately.<!--lang:id-->## Tujuan Proyek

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

Toko sudah online, dengan frontend React, API Laravel, dan layanan rekomendasi yang di-deploy terpisah.$txt$,
  $txt$/projects/kubik-society/01-katalog.webp$txt$,
  array['/projects/kubik-society/02-detail-produk.webp', '/projects/kubik-society/03-produk-serupa.webp', '/projects/kubik-society/04-campaign.webp', '/projects/kubik-society/05-lokasi-toko.webp']::text[],
  array['React 19', 'Vite', 'TypeScript', 'Tailwind CSS v4', 'Laravel 12', 'FastAPI', 'scikit-learn', 'Gemini API']::text[],
  $txt$https://kubik-society.vercel.app$txt$,
  $txt$https://github.com/Argandhi23/kubik-recommendation-api$txt$,
  null,
  true,
  'published',
  3,
  '2026-12-20T12:00:00+00:00'
),
(
  $txt$Villa Pondok Rumi$txt$,
  $txt$villa-pondok-rumi$txt$,
  $txt$Web App<!--lang:id-->Aplikasi Web$txt$,
  $txt$Villa Pondok Rumi, Telaga Sarangan$txt$,
  $txt$Direct booking site and management panel for a lakeside stay with 6 room types and 17 rooms.<!--lang:id-->Website booking langsung dan panel pengelola untuk penginapan tepi telaga dengan 6 tipe dan 17 kamar.$txt$,
  $txt$## Project Goal

Villa Pondok Rumi sits beside Telaga Sarangan. The site lets guests check dates, see the full price, and book directly, while the owner runs everything from one panel.

## Key Features

- No Double Bookings: A PostgreSQL exclusion constraint blocks overlapping stays for each of the 17 rooms.
- Clear Pricing: Weekday, weekend, and special-date rates are added up per night before the guest books.
- 24-Hour Hold: Unpaid bookings expire on their own, so the dates open up again.
- Order Tracking: Guests check their status and upload a transfer receipt with a booking code and WhatsApp number, no account needed.
- Owner Panel: Bookings, calendar, payments, customers, and period reports with Excel export.

## Result

Built with Next.js, TypeScript, and Supabase, and live online with real photos of every room type.<!--lang:id-->## Tujuan Proyek

Villa Pondok Rumi berada di tepi Telaga Sarangan. Lewat website ini tamu bisa cek tanggal, melihat total harga, dan booking langsung, sementara pengelola mengurus semuanya dari satu panel.

## Fitur Utama

- Anti Booking Ganda: Constraint PostgreSQL menolak jadwal yang bertabrakan untuk masing-masing dari 17 kamar.
- Harga Jelas: Tarif hari biasa, akhir pekan, dan tanggal khusus dihitung per malam sebelum tamu memesan.
- Hold 24 Jam: Booking yang belum dibayar kedaluwarsa otomatis sehingga tanggalnya terbuka lagi.
- Cek Pesanan: Tamu melihat status dan mengunggah bukti transfer cukup dengan kode booking dan nomor WhatsApp, tanpa akun.
- Panel Pengelola: Pemesanan, kalender, pembayaran, pelanggan, dan laporan periode dengan ekspor Excel.

## Hasil

Dibangun dengan Next.js, TypeScript, dan Supabase, dan sudah online dengan foto asli setiap tipe kamar.$txt$,
  $txt$/projects/villa-pondok-rumi/01-beranda.webp$txt$,
  array['/projects/villa-pondok-rumi/02-tipe-kamar.webp', '/projects/villa-pondok-rumi/03-galeri.webp', '/projects/villa-pondok-rumi/04-kalender-booking.webp', '/projects/villa-pondok-rumi/05-cek-pesanan.webp']::text[],
  array['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Supabase', 'PostgreSQL & RLS', 'shadcn/ui', 'ExcelJS', 'Vitest']::text[],
  $txt$https://villa-pondok-rummi.vercel.app$txt$,
  $txt$https://github.com/Argandhi23/villa$txt$,
  null,
  true,
  'published',
  3,
  '2026-12-15T12:00:00+00:00'
)
on conflict (slug) do nothing;
