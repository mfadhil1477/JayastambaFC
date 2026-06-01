# 📘 PANDUAN LENGKAP SETUP & MENJALANKAN PROJECT

## 🎯 Tujuan
Website profil Sekolah Sepak Bola (SSB) GARUDA MUDA menggunakan React JS + Vite dengan desain responsive dan tanpa backend.

---

## 📋 Prasyarat

Sebelum memulai, pastikan Anda sudah menginstall:

1. **Node.js** (v16 atau lebih tinggi)
   - Download dari: https://nodejs.org/
   - Verifikasi: `node --version` dan `npm --version`

2. **Text Editor / IDE** (pilih salah satu)
   - Visual Studio Code (rekomendasi)
   - Sublime Text
   - WebStorm
   - dll

---

## 🚀 LANGKAH-LANGKAH INSTALASI

### Step 1: Persiapkan Folder Project
```bash
# Buka Command Prompt / Terminal / PowerShell

# Navigasi ke folder project
cd d:\jayastambaWeb

# Verifikasi folder sudah berisi file-file project
dir
```

**File yang harus ada:**
```
jayastambaWeb/
├── src/
│   ├── components/ (berisi 18 file: .jsx dan .css)
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

### Step 2: Install Dependencies
```bash
# Dari folder project, jalankan:
npm install

# Tunggu sampai selesai (mungkin 2-5 menit)
# Akan membuat folder "node_modules"
```

### Step 3: Jalankan Development Server
```bash
# Masih dari folder project, jalankan:
npm run dev

# Output akan seperti ini:
# > ssb-garuda-muda@0.0.1 dev
# > vite
#
# ➜  Local:   http://localhost:3000/
# ➜  press h to show help
```

### Step 4: Buka Website di Browser
- Jika browser tidak terbuka otomatis, buka manual:
  - **URL**: http://localhost:3000/
  - Browser akan reload otomatis saat Anda edit file

---

## 📁 STRUKTUR FILE LENGKAP

```
jayastambaWeb/
│
├── 📄 index.html                    # File HTML utama
├── 📄 package.json                  # Konfigurasi npm
├── 📄 vite.config.js                # Konfigurasi Vite
├── 📄 .gitignore                    # File yang diabaikan git
├── 📄 README.md                     # Dokumentasi project
│
├── src/                             # Source code
│   ├── main.jsx                     # Entry point React
│   ├── App.jsx                      # Main component
│   ├── App.css                      # Global styles & utilities
│   │
│   ├── components/                  # Semua komponen
│   │   ├── Navbar.jsx               # Navbar component
│   │   ├── Navbar.css
│   │   ├── Hero.jsx                 # Hero section
│   │   ├── Hero.css
│   │   ├── Stats.jsx                # Statistik cards
│   │   ├── Stats.css
│   │   ├── Programs.jsx             # Program latihan
│   │   ├── Programs.css
│   │   ├── Coaches.jsx              # Pelatih
│   │   ├── Coaches.css
│   │   ├── Schedule.jsx             # Jadwal latihan
│   │   ├── Schedule.css
│   │   ├── Gallery.jsx              # Galeri foto
│   │   ├── Gallery.css
│   │   ├── CTA.jsx                  # Call-to-action
│   │   ├── CTA.css
│   │   ├── Footer.jsx               # Footer
│   │   └── Footer.css
│   │
│   └── assets/                      # Folder untuk image/assets
│
├── node_modules/                    # Dependencies (auto-generated)
├── dist/                            # Build output (auto-generated)
│
└── .gitignore                       # File ignored by git
```

---

## 🎨 KOMPONEN & FITUR

### 1. **Navbar** (src/components/Navbar.jsx)
- Logo SSB GARUDA MUDA dengan emoji ⚽
- Menu navigasi 7 item
- Tombol Daftar
- Hamburger menu untuk mobile
- Sticky saat scroll

### 2. **Hero Section** (src/components/Hero.jsx)
- Layout 2 kolom
- Judul: "BANGUN PRESTASI SEJAK DINI"
- Deskripsi dan 2 tombol
- Gambar placeholder (gradient + emoji)

### 3. **Stats** (src/components/Stats.jsx)
- 4 card statistik
- Data: Siswa Aktif, Pelatih, Prestasi, Tahun Berdiri
- Menggunakan `map()` untuk loop data

### 4. **Programs** (src/components/Programs.jsx)
- 3 card program latihan
- Grassroot, Junior, Youth
- Icon dan deskripsi

### 5. **Coaches** (src/components/Coaches.jsx)
- 3 card pelatih
- Foto placeholder dengan inisial
- Nama dan posisi

### 6. **Schedule** (src/components/Schedule.jsx)
- Tabel jadwal latihan
- 4 kolom: Kategori, Hari, Waktu, Lokasi
- Responsive horizontal scroll

### 7. **Gallery** (src/components/Gallery.jsx)
- Grid 4 foto
- Hover effect dengan overlay
- Emoji placeholder

### 8. **CTA Section** (src/components/CTA.jsx)
- Background gradient
- Judul & deskripsi
- Tombol pendaftaran

### 9. **Footer** (src/components/Footer.jsx)
- 4 kolom informasi
- Menu, Kontak, Lokasi
- Copyright

---

## 🎨 WARNA & STYLING

**Warna Utama:**
```css
--primary-color: #0B5ED7      /* Biru */
--secondary-color: #198754    /* Hijau */
--background-color: #F8F9FA   /* Abu-abu terang */
--text-color: #333            /* Hitam */
--light-text: #666            /* Abu-abu */
```

**Font:**
- Poppins (dari Google Fonts)

**Responsive Breakpoints:**
- Desktop: 1200px keatas
- Tablet: 768px - 1199px
- Mobile: 480px - 767px
- Extra Small: < 480px

---

## ✏️ CARA EDIT & MENGEMBANGKAN

### Mengedit Komponen

**Contoh: Mengedit Navbar**

1. Buka file: `src/components/Navbar.jsx`
2. Edit konten atau struktur
3. Simpan file (Ctrl+S)
4. Browser otomatis reload

### Mengedit Styling

1. Buka file CSS yang sesuai, contoh: `src/components/Navbar.css`
2. Edit CSS
3. Simpan file
4. Browser otomatis reload

### Menambah Menu/Link Baru

**Di Navbar.jsx:**
```jsx
<a href="#section-baru" className="nav-link">Menu Baru</a>
```

### Menambah Program Latihan Baru

**Di Programs.jsx:**
```jsx
const programsData = [
  // ... program lain
  {
    id: 4,
    title: 'Program Baru',
    description: 'Deskripsi program',
    icon: '🎯'
  }
]
```

### Mengganti Warna Utama

**Di App.css:**
```css
:root {
  --primary-color: #00AA00;   /* Ubah ke warna baru */
  --secondary-color: #FF5500;
  /* ... */
}
```

---

## 🔨 COMMANDS PENTING

### Development
```bash
npm run dev              # Jalankan development server
```

### Production
```bash
npm run build            # Buat build optimized
npm run preview          # Preview build sebelum deploy
```

### Menghentikan Server
```bash
# Tekan Ctrl+C di terminal/command prompt
```

---

## 🖼️ MENGGANTI GAMBAR PLACEHOLDER

Saat ini menggunakan gradient + emoji. Untuk production:

1. **Tambahkan gambar ke folder `src/assets/`**
   ```
   src/assets/
   ├── hero-image.jpg
   ├── photo1.jpg
   ├── photo2.jpg
   └── ...
   ```

2. **Import dan gunakan di komponen**
   ```jsx
   import heroImage from '../assets/hero-image.jpg'
   
   // Di JSX:
   <img src={heroImage} alt="Hero" />
   ```

---

## 🐛 TROUBLESHOOTING

### Error: "npm: command not found"
- **Solusi**: Reinstall Node.js dari nodejs.org

### Port 3000 sudah digunakan
- **Solusi**: Buka file `vite.config.js` dan ubah port:
  ```js
  server: {
    port: 3001,  // Ubah ke port lain
    open: true
  }
  ```

### Perubahan tidak terlihat di browser
- **Solusi**: 
  1. Simpan file (Ctrl+S)
  2. Refresh browser (F5 atau Ctrl+Shift+R)
  3. Jika tetap tidak, stop server (Ctrl+C) dan jalankan `npm run dev` lagi

### CSS tidak ter-load
- **Solusi**: 
  1. Pastikan file CSS di-import di komponen JSX
  2. Contoh: `import './Navbar.css'`

---

## 📦 BUILD & DEPLOY

### Build untuk Production
```bash
npm run build
```

Output tersimpan di folder `dist/`

### Deploy ke Netlify
1. Push code ke GitHub
2. Login ke netlify.com
3. Connect GitHub repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy!

### Deploy ke Vercel
1. Push code ke GitHub
2. Login ke vercel.com
3. Import project dari GitHub
4. Vercel auto-detect Vite
5. Deploy!

---

## 📝 FITUR YANG BISA DITAMBAHKAN

1. **Backend Integration**
   - API untuk form pendaftaran
   - Database siswa, pelatih, jadwal

2. **Animasi**
   - Framer Motion
   - React Spring
   - CSS Animation

3. **Dashboard Admin**
   - Manage data siswa, pelatih, jadwal
   - Upload galeri

4. **Payment Gateway**
   - Untuk sistem pendaftaran berbayar

5. **WhatsApp Integration**
   - Tombol chat WhatsApp
   - Integrasi form ke WhatsApp

---

## 🎓 REFERENCE & RESOURCES

- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **CSS Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS
- **Google Fonts**: https://fonts.google.com

---

## ✅ CHECKLIST

- [ ] Node.js sudah terinstall
- [ ] Folder project sudah siap
- [ ] `npm install` sudah dijalankan
- [ ] `npm run dev` berhasil
- [ ] Browser terbuka di http://localhost:3000/
- [ ] Website ditampilkan dengan benar
- [ ] Menu responsif di mobile
- [ ] Semua komponen terlihat dengan baik

---

## 💡 TIPS

1. **Gunakan VS Code Extensions**
   - ES7+ React/Redux/React-Native snippets
   - Prettier - Code formatter
   - Live Server (untuk HTML files)

2. **Keyboard Shortcuts Berguna**
   - `Ctrl+S` - Save file
   - `F5` - Refresh browser
   - `Ctrl+Shift+I` - Developer tools

3. **Testing Responsive**
   - Tekan `F12` untuk DevTools
   - Klik icon mobile (device toggle)
   - Cek berbagai ukuran layar

---

**Selamat! Website SSB GARUDA MUDA siap digunakan! 🎉**

Jika ada pertanyaan atau masalah, silahkan cek README.md atau reference yang disediakan.
