<div align="center">

# 🌟 Personal Website - Nur Taliyah

### *Portfolio Web Profesional dengan Tema Maroon Elegan*

![Next.js](https://img.shields.io/badge/Next.js-15.5.5-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC?style=for-the-badge&logo=tailwind-css)

[Demo Live](#) • [Laporan Bug](https://github.com/Talia671/personal-website/issues) • [Request Fitur](https://github.com/Talia671/personal-website/issues)

</div>

---

## 📖 Tentang Project

Website portfolio pribadi yang dibangun dengan teknologi modern untuk menampilkan profil, project, dan informasi kontak. Mengusung desain minimalis dengan tema maroon yang elegan, website ini dilengkapi dengan mode gelap/terang otomatis dan animasi interaktif menggunakan particles.

### ✨ Fitur Utama

- 🎨 **Desain Modern & Responsif** - Tampilan yang indah di semua ukuran layar
- 🌓 **Dark/Light Mode** - Tema yang menyesuaikan dengan preferensi sistem
- ⚡ **Performance Optimal** - Dibangun dengan Next.js 15 dan Turbopack
- 🎭 **Animasi Interaktif** - Particle effects yang smooth menggunakan tsParticles
- 📱 **Mobile-First Approach** - Pengalaman pengguna yang sempurna di perangkat mobile
- ♿ **Aksesibilitas** - Mendukung keyboard navigation dan screen readers
- 🖼️ **Project Carousel** - Slider project dengan drag & swipe support

---

## 🛠️ Tech Stack

### Core Framework
- **[Next.js 15.5.5](https://nextjs.org/)** - React framework dengan App Router
- **[React 19.1.0](https://react.dev/)** - Library UI terbaru
- **[TypeScript 5.x](https://www.typescriptlang.org/)** - Type-safe JavaScript

### Styling & UI
- **[TailwindCSS 4.x](https://tailwindcss.com/)** - Utility-first CSS framework
- **[React Icons 5.5.0](https://react-icons.github.io/react-icons/)** - Icon library
- **Custom CSS Variables** - Untuk tema maroon yang konsisten

### Animasi & Effects
- **[@tsparticles/react](https://particles.js.org/)** - Particle animation library
- **[@tsparticles/slim](https://particles.js.org/)** - Lightweight particle engine

### Development Tools
- **[ESLint 9.x](https://eslint.org/)** - Code linting
- **[PostCSS](https://postcss.org/)** - CSS processing
- **Turbopack** - Faster build tool untuk development

---

## 🚀 Getting Started

### Prerequisites

Pastikan Anda telah menginstall:
- **Node.js** versi 20.x atau lebih tinggi
- **npm**, **yarn**, **pnpm**, atau **bun**

### Instalasi

1. **Clone repository**
   ```bash
   git clone https://github.com/Talia671/personal-website.git
   cd personal-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # atau
   yarn install
   # atau
   pnpm install
   # atau
   bun install
   ```

3. **Jalankan development server**
   ```bash
   npm run dev
   # atau
   yarn dev
   # atau
   pnpm dev
   # atau
   bun dev
   ```

4. **Buka browser**
   
   Akses [http://localhost:3000](http://localhost:3000) untuk melihat hasilnya.

---

## 📂 Struktur Project

```
personal-website/
├── public/                      # Static assets
│   ├── myfoto.jpg              # Foto profil
│   ├── crud-laravel-talia.jpg  # Project screenshot
│   ├── shoe-brand-talia.png    # Project screenshot
│   └── *.svg                   # Icon dan decorations
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout dengan fonts
│   │   ├── page.tsx            # Homepage
│   │   └── globals.css         # Global styles & theme
│   └── components/             # React components
│       ├── Header.tsx          # Hero section dengan foto
│       ├── About.tsx           # Section about
│       ├── Projects.tsx        # Carousel project
│       ├── Contact.tsx         # Informasi kontak
│       ├── Footer.tsx          # Footer section
│       └── Navigasi.tsx        # Navigation bar
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
├── next.config.ts              # Next.js configuration
├── eslint.config.mjs           # ESLint rules
└── package.json                # Dependencies
```

---

## 🎨 Design System

### Color Palette

#### Light Mode
- **Primary (Maroon)**: `#8b0000` - Aksen utama
- **Background**: Linear gradient dari maroon ke putih
- **Text**: `#111827` (zinc-900) - untuk heading
- **Text Secondary**: `#6b7280` (zinc-500) - untuk paragraph

#### Dark Mode
- **Primary**: `#ff5a5a` - Maroon terang untuk kontras
- **Background**: Linear gradient dari maroon gelap ke hitam
- **Text**: `#ffffff` - untuk heading
- **Text Secondary**: `rgba(255,255,255,0.72)` - untuk paragraph

### Typography
- **Sans**: Inter (Variable font dari Google Fonts)
- **Mono**: JetBrains Mono (untuk code blocks)

### Components

#### Card Component
- Glassmorphism effect dengan `backdrop-filter: blur(6px)`
- Border subtle dengan shadow yang lembut
- Hover effect dengan `translateY(-6px)`

#### Particle Background
- Menggunakan tsParticles engine
- Smooth animation dengan performance optimal
- Responsive dan tidak mengganggu readability

---

## 📜 Available Scripts

Di direktori project, Anda dapat menjalankan:

### `npm run dev`
Menjalankan development server dengan Turbopack.
- Hot reload otomatis saat ada perubahan code
- Akses di [http://localhost:3000](http://localhost:3000)

### `npm run build`
Membangun aplikasi untuk production.
- Optimasi bundle size
- Static generation untuk performa maksimal
- Output di folder `.next/`

### `npm run start`
Menjalankan production server setelah build.
- Jalankan `npm run build` terlebih dahulu
- Akses di [http://localhost:3000](http://localhost:3000)

### `npm run lint`
Menjalankan ESLint untuk mengecek code quality.
- Memeriksa syntax errors
- Mendeteksi code smells
- Menyarankan best practices

---

## 🎯 Customization Guide

### Mengubah Informasi Pribadi

1. **Profil & Foto**
   - Edit `src/components/Header.tsx`
   - Ganti `myfoto.jpg` di folder `public/`

2. **About Section**
   - Edit `src/components/About.tsx`
   - Ubah teks deskripsi sesuai kebutuhan

3. **Projects**
   - Edit array `PROJECTS` di `src/components/Projects.tsx`
   - Tambahkan screenshot project di folder `public/`

4. **Contact Information**
   - Edit `src/components/Contact.tsx`
   - Update social media links

### Mengubah Tema Warna

Edit file `src/app/globals.css` pada section `.site-bg` dan variabel CSS:

```css
.site-bg {
  background: linear-gradient(
    180deg,
    rgba(YOUR_COLOR_HERE) 0%,
    /* ... */
  );
}
```

---

## 🌐 Deployment

### Deploy ke Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Talia671/personal-website)

1. Push code ke GitHub repository
2. Import project di [Vercel](https://vercel.com)
3. Vercel akan auto-detect Next.js dan setup configuration
4. Deploy! 🎉

### Deploy ke Platform Lain

- **Netlify**: [Panduan Deploy Next.js](https://docs.netlify.com/frameworks/next-js/overview/)
- **Railway**: Support untuk Next.js apps
- **AWS Amplify**: Full-stack deployment

---

## 🤝 Contributing

Kontribusi sangat diterima! Jika Anda ingin berkontribusi:

1. Fork repository ini
2. Buat branch baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

---

## 📝 License

Project ini dilisensikan di bawah [MIT License](LICENSE).

---

## 👤 Author

**Nur Taliyah**
- Mahasiswa Teknik Informatika
- Sekolah Tinggi Teknologi Bontang
- GitHub: [@Talia671](https://github.com/Talia671)

---

## 🙏 Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs) - Framework documentation
- [Tailwind CSS](https://tailwindcss.com/docs) - Styling framework
- [tsParticles](https://particles.js.org/) - Particle animations
- [React Icons](https://react-icons.github.io/) - Icon library
- [Vercel](https://vercel.com) - Hosting platform

---

<div align="center">

### ⭐ Jika project ini membantu, jangan lupa beri star!

Dibuat dengan ❤️ menggunakan Next.js dan TypeScript

</div>
