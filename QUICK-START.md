# ⚡ QUICK START - MULAI DALAM 5 MENIT

## 🎯 Dalam 5 Menit, Website Sudah Jalan!

### ✅ Prasyarat
- Node.js v16+ sudah terinstall

---

## 🚀 5 LANGKAH CEPAT

### 1. Buka Terminal/Command Prompt
```bash
# Windows: Tekan Win+R, ketik "cmd" atau "powershell"
# Mac: Tekan Cmd+Space, ketik "terminal"
```

### 2. Masuk Folder Project
```bash
cd d:\jayastambaWeb
```

### 3. Install Dependencies (1-3 menit)
```bash
npm install
```

### 4. Jalankan Server
```bash
npm run dev
```

**Output:**
```
➜  Local:   http://localhost:3000/
```

### 5. Buka Browser
- Chrome/Firefox/Edge buka: **http://localhost:3000/**

**✨ SELESAI! Website SSB sudah jalan!**

---

## 🛠️ Commands Penting

```bash
npm run dev          # Jalankan dev server (digunakan sehari-hari)
npm run build        # Build untuk production
npm run preview      # Preview production build
Ctrl+C               # Stop server
```

---

## 📁 File Penting untuk Diedit

| File | Gunakan Untuk |
|------|---|
| `src/components/Navbar.jsx` | Edit menu, logo |
| `src/components/Hero.jsx` | Edit judul hero, deskripsi |
| `src/components/Programs.jsx` | Tambah/edit program |
| `src/components/Coaches.jsx` | Tambah/edit pelatih |
| `src/components/Schedule.jsx` | Update jadwal latihan |
| `src/components/Gallery.jsx` | Tambah/edit foto |
| `src/App.css` | Ubah warna utama |

---

## 🎨 Tips Cepat Customisasi

### Ubah Warna Utama
Buka `src/App.css`:
```css
:root {
  --primary-color: #0B5ED7;     /* Ganti warna biru ke sini */
  --secondary-color: #198754;   /* Ganti warna hijau ke sini */
}
```

### Ubah Nama SSB
Buka `src/components/Navbar.jsx`:
```jsx
<span className="logo-text">SSB GARUDA MUDA</span>  // Ganti nama di sini
```

### Tambah Menu Navbar
Buka `src/components/Navbar.jsx`:
```jsx
<a href="#link-baru" className="nav-link">Menu Baru</a>
```

---

## 📱 Test Responsive

1. Buka browser DevTools: **F12**
2. Klik icon mobile (device toggle)
3. Test di berbagai ukuran layar:
   - 📱 Mobile: 320px, 375px, 425px
   - 📱 Tablet: 768px, 1024px
   - 💻 Desktop: 1200px+

---

## 🎯 Struktur Cepat

```
jayastambaWeb/
├── src/
│   ├── components/       ← Edit di sini (9 komponen)
│   ├── App.jsx          ← Main file
│   └── App.css          ← Global styling
├── index.html
├── package.json
└── vite.config.js
```

---

## ❓ Masalah Umum

### Port sudah digunakan?
Edit `vite.config.js`:
```js
server: {
  port: 3001,  // Ubah ke port lain
  open: true
}
```

### File tidak berubah?
1. Pastikan file sudah disimpan (Ctrl+S)
2. Refresh browser (F5)

### npm: command not found?
Reinstall Node.js dari https://nodejs.org

---

## 📚 Dokumentasi Lengkap

- `README.md` - Overview & fitur
- `SETUP-GUIDE.md` - Setup lengkap & troubleshooting
- `INDEX.md` - Daftar lengkap file

---

## ✨ Selamat! Website Sudah Siap Digunakan

**Next Steps:**
1. ✅ Buka website di http://localhost:3000/
2. 🎨 Customize warna & konten sesuai kebutuhan
3. 📸 Ganti gambar placeholder dengan gambar asli
4. 🚀 Deploy ke production (Netlify/Vercel)

---

> 💡 Pro Tips: Jalankan `npm run dev` dan biarkan terminal terbuka untuk real-time updates
