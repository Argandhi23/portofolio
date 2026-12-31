# Argandhi. — Design System

Sumber kebenaran untuk tampilan halaman publik. Token dan kelas ada di `src/app/globals.css`.
Panel admin tetap gelap dengan aksen biru `#3D6BFF`.

---

## 1. Ide utama

**Nama adalah gerbang.** Celah di dalam kata "Argandhi" adalah jendela ke dinding screenshot proyek. Saat di-scroll, jendela melebar, tepinya mendorong huruf keluar layar, lalu proyek mengambil alih.

- Yang ramai hanya proyeknya. Di luar itu tampilan tenang: satu warna langit, satu biru tua, satu kuning.
- Setiap proyek memakai warna brand-nya sendiri, bukan warna portofolio.
- Satu gerak khas: tipografi **membuka dari sempit ke lebar**.

## 2. Warna

| Token | Hex | Dipakai untuk |
| :--- | :--- | :--- |
| `--sky` | `#B7D6FF` | Hero, kepala halaman, kontak, menu HP |
| `--ink` | `#0B1638` | Teks, tombol utama, section layanan, footer |
| `--ink-soft` | `#1A2750` | Placeholder gambar di atas ink |
| `--paper` | `#F7F9FD` | Latar baca |
| `--spark` | `#FFC531` | Hemat: hover tombol, layanan aktif, titik perjalanan, tombol chat |
| `--cobalt` | `#2B4BFF` | Garis perjalanan, tab aktif, progress baca |

Warna per proyek ada di `src/lib/project-theme.ts` (`bg` dan `fg`, kontras minimal 4.5:1 dan dijaga oleh `tests/unit/projects.test.ts`). Proyek baru dari admin otomatis mendapat warna cadangan yang tetap; tambahkan slug-nya di file itu kalau ingin warna khusus.

## 3. Tipografi

Satu keluarga variabel: **Mona Sans** (sumbu `wght` dan `wdth`).

- `.display`: 800, lebar 125%. Judul besar.
- `.title`: 700, lebar 112%. Judul kecil dan nama.
- Teks baca 16–21px, lebar normal.

## 4. Gerak

| Bagian | Komponen | Perilaku |
| :--- | :--- | :--- |
| Hero | `NameGate` | Jendela di dalam nama membuka penuh (1,3 layar scroll). Kolom screenshot bergeser mengikuti scroll. |
| Proyek | `ProjectSheets` | Panel `position: sticky` bertumpuk; screenshot datang miring lalu lurus, panel lama mengecil dan menggelap. |
| Kalimat besar | `ScrubWords` | Kata terisi mengikuti scroll. |
| Perjalanan | `JourneyRoute` | Satu garis SVG digambar melewati tiap titik; jalurnya diukur dari layout. |
| Tech stack | `VelocityMarquee` | Bergerak dan berbalik arah mengikuti scroll, diam saat scroll berhenti. |
| Layanan | `ActiveRows` | Satu baris aktif melebar dan menjadi kuning. |
| Judul section | `Unfold` | Membuka sekali saat terlihat. `effect="wipe"` untuk media. |
| Studi kasus | `ExpandOnScroll` | Screenshot utama melebar. |
| Pindah halaman | `RouteWipe` | Tirai langit terangkat. Tidak tampil di kunjungan pertama. |

### Aturan

0. **Yang bergerak hanya scroll.** Hover cukup perubahan warna, opacity, atau garis bawah; tidak ada elemen yang bergeser, miring, atau membesar. Tidak ada animasi yang berputar sendiri.
1. Impor GSAP hanya dari `src/components/motion/gsap.ts`.
2. Animasikan `transform`, `opacity`, dan `clip-path`. Sumbu lebar font hanya untuk teks pendek satu baris.
3. Setiap animasi dibungkus `gsap.matchMedia()` dengan `MOTION_OK` dan dibersihkan dengan `mm.revert()`.
4. Konten harus terbaca tanpa animasi: keadaan tersembunyi dipasang lewat JS, bukan di HTML.
5. Ticker hanya berjalan saat elemennya terlihat.
6. Lenis hanya untuk mouse; HP memakai scroll bawaan.

## 5. Yang dihindari

Label huruf kapital kecil di atas judul, nomor 01/02/03 sebagai hiasan, font monospace untuk label, panah di teks tautan, tumpukan pill badge, glow, bingkai browser palsu, dan preloader.

## 6. Aksesibilitas

- Kontras teks minimal 4.5:1, fokus keyboard terlihat, target sentuh minimal 44px untuk kontrol utama.
- Fokus keyboard ke panel proyek yang tertutup akan membawanya ke depan.
- Salinan dekoratif (dinding screenshot, huruf besar) memakai `aria-hidden` dan punya padanan teks.
