# Personal Portfolio Website

Website portfolio profesional untuk developer, dibangun dengan teknologi modern untuk menampilkan profil, keahlian, proyek, dan informasi kontak.

## Tentang Website Ini

Website ini adalah portfolio one-page yang menampilkan:

- **Hero** — Intro dengan nama, jabatan, dan CTA utama
- **About** — Deskripsi singkat tentang diri dan passion
- **Skills** — Kategori keahlian (Frontend, Design, Backend, DevOps) dengan ikon
- **Projects** — Proyek unggulan dengan card, gambar, tag, dan link
- **Adventure Gallery** — Galeri foto dalam layout masonry
- **Experience** — Riwayat pekerjaan dan pengalaman
- **Testimonials** — Testimoni dari klien/rekan
- **Blog** — Preview artikel blog terbaru
- **Contact** — Form kontak dan info media sosial

### Fitur

- **Dark/Light Mode** — Toggle tema di pojok kanan atas
- **Responsive** — Tampilan optimal di desktop, tablet, dan mobile
- **Smooth Scroll** — Navigasi halus ke setiap section
- **Animasi** — Transisi dengan Motion (Framer Motion)
- **SEO Ready** — Metadata untuk mesin pencari

---

## Persyaratan

- **Bun** ≥ 1.1.0 ([Install Bun](https://bun.sh))
- **Node.js** ≥ 20.9 (jika tidak memakai Bun)

---

## Instalasi

### 1. Clone atau download project

```bash
git clone <repository-url>
cd "Personal Portfolio Website"
```

### 2. Install dependencies

```bash
bun install
```

Jika belum punya Bun, bisa pakai npm:

```bash
npm install
```

### 3. Jalankan development server

```bash
bun dev
```

Atau dengan npm:

```bash
npm run dev
```

### 4. Buka di browser

Buka [http://localhost:3000](http://localhost:3000)

---

## Cara Menggunakan

### Development

```bash
bun dev
```

Server dev berjalan di `http://localhost:3000` dengan hot reload. Edit file, perubahan langsung terlihat di browser.

### Build Production

```bash
bun run build
```

Output build ada di folder `.next/`.

### Jalankan Production

```bash
bun start
```

Menjalankan versi production di `http://localhost:3000`.

### Linting

```bash
bun run lint
```

---

## Kustomisasi

### Ubah Data Profil

- **Hero, About, Skills** — Edit di `src/components/` (Hero.tsx, About.tsx, Skills.tsx)
- **Projects** — Edit `src/data/projects.ts` (judul, deskripsi, gambar, link)
- **Experience** — Edit `src/components/Experience.tsx`
- **Testimonials** — Edit `src/components/Testimonials.tsx`
- **Blog** — Edit `src/components/Blog.tsx`
- **Contact** — Edit `src/components/Contact.tsx` (email, link sosial)

### Ubah Metadata & Judul

Edit `app/layout.tsx` untuk mengubah title dan description.

### Ubah Styling

- **Global styles** — `app/globals.css`
- **Theme (warna, radius)** — Variabel CSS di `app/globals.css`
- **Tailwind** — Kelas utility di komponen

---

## Tech Stack

| Teknologi | Fungsi |
|-----------|--------|
| **Next.js 16** | Framework React dengan App Router |
| **React 19** | Library UI |
| **Tailwind CSS v4** | Styling |
| **Motion** | Animasi |
| **Lucide React** | Ikon |
| **Radix UI** | Komponen aksesibel |

---

## Struktur Project

```
├── app/
│   ├── layout.tsx      # Root layout + metadata
│   ├── page.tsx        # Halaman Home
│   ├── projects/
│   │   └── page.tsx    # Halaman All Projects
│   ├── globals.css     # Global styles
│   └── RootLayoutClient.tsx  # Toggle dark mode
├── src/
│   ├── components/     # Komponen React
│   │   ├── ui/         # Komponen UI (Button, Card, dll)
│   │   └── figma/      # ImageWithFallback
│   └── data/           # Data statis
│       └── projects.ts # Daftar proyek
├── middleware.ts       # Redirect /dashboard ke /
├── next.config.ts     # Konfigurasi Next.js
└── package.json
```

---

## Deployment

Untuk deploy ke Vercel, Netlify, atau platform lain:

1. Push ke GitHub/GitLab
2. Hubungkan repo ke platform
3. Build command: `bun run build` (atau `npm run build`)
4. Output directory: `.next`

Vercel mendukung Next.js secara native dan bisa auto-detect tanpa konfigurasi tambahan.
