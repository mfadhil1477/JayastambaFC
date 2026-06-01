# 🚀 DEPLOYMENT GUIDE

## 📋 Persiapan Sebelum Deploy

### ✅ Checklist Pre-Deployment

```
☐ Semua komponen berfungsi dengan baik
☐ Website responsive di semua device
☐ Gambar placeholder diganti dengan gambar asli
☐ Data (pelatih, program, jadwal) sudah update
☐ Link dan tombol sudah bekerja
☐ Testing di browser berbeda (Chrome, Firefox, Edge)
☐ Performance check dengan Lighthouse
☐ SEO meta tags sudah ditambahkan
☐ Favicon sudah dipasang
```

---

## 🔨 BUILD PRODUCTION

### Step 1: Buat Build Optimized

```bash
npm run build
```

Output:
```
vite v5.0.8 building for production...
✓ compiled successfully in XX.XX s

dist/index.html                    XX.XX kB │ gzip:  XX.XX kB
dist/assets/index-XXXXX.js        XXX.XX kB │ gzip:  XXX.XX kB
dist/assets/index-XXXXX.css        XX.XX kB │ gzip:   X.XX kB

✓ built in XXs
```

### Step 2: Test Build Locally

```bash
npm run preview
```

Buka browser: `http://localhost:4173/`

---

## 🌍 DEPLOY KE NETLIFY

### Cara 1: Via GitHub (Recommended)

**1. Push ke GitHub**
```bash
git init
git add .
git commit -m "Initial commit - SSB Garuda Muda website"
git remote add origin https://github.com/username/jayastambaWeb.git
git push -u origin main
```

**2. Login ke Netlify**
- Buka https://netlify.com
- Click "Sign Up" (gunakan GitHub account)

**3. Deploy**
- Click "New site from Git"
- Select GitHub repository
- Build settings:
  - Build command: `npm run build`
  - Publish directory: `dist`
  - Node version: 18 (jika diminta)
- Click "Deploy site"

**4. Custom Domain (Optional)**
- Domain settings → Add custom domain
- Ikuti instruksi untuk DNS configuration

---

### Cara 2: Manual Deploy

**1. Build project**
```bash
npm run build
```

**2. Drag & Drop Folder `dist`**
- Buka https://netlify.com
- Drag folder `dist` ke area upload
- Tunggu deploy selesai

**3. Get URL**
- Website akan mendapat URL: `https://[random-name].netlify.app`

---

## 🌍 DEPLOY KE VERCEL

### Via GitHub (Recommended)

**1. Push ke GitHub** (sama seperti Netlify)

**2. Login ke Vercel**
- Buka https://vercel.com
- Click "Sign Up" (gunakan GitHub account)

**3. Deploy**
- Click "New Project"
- Select GitHub repository
- Vercel auto-detect Vite settings
- Click "Deploy"

**4. Custom Domain (Optional)**
- Project settings → Domains
- Add custom domain

---

## 🌍 DEPLOY KE GITHUB PAGES

**1. Update `package.json`**
```json
{
  "name": "jayastambaWeb",
  "homepage": "https://username.github.io/jayastambaWeb",
  ...
}
```

**2. Update `vite.config.js`**
```javascript
export default defineConfig({
  base: '/jayastambaWeb/',  // Tambah base URL
  plugins: [react()],
})
```

**3. Build & Deploy**
```bash
npm run build

# Push build ke GitHub
git add dist/
git commit -m "Deploy production build"
git push
```

**4. Enable GitHub Pages**
- Go to repository settings
- Scroll to "Pages"
- Source: Deploy from a branch
- Branch: main, folder: /root
- Save

**Website URL**: `https://username.github.io/jayastambaWeb`

---

## 🌍 DEPLOY KE AWS S3 + CloudFront

**1. Install AWS CLI**
```bash
npm install -g aws-cli
aws configure
```

**2. Create S3 Bucket**
```bash
aws s3 mb s3://ssb-garuda-muda-website
```

**3. Build & Upload**
```bash
npm run build
aws s3 sync dist/ s3://ssb-garuda-muda-website
```

**4. Setup CloudFront**
- Buka AWS CloudFront console
- Create distribution
- Origin domain: S3 bucket URL
- Enable HTTPS
- Deploy

---

## 🔧 OPTIMIZATION TIPS

### Image Optimization
```bash
# Install imagemin
npm install -D imagemin imagemin-mozjpeg imagemin-pngquant

# Compress images before uploading to assets
```

### Code Splitting
Vite sudah auto-split code, tapi bisa di-optimize di `vite.config.js`:
```javascript
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        'vendor': ['react', 'react-dom'],
      }
    }
  }
}
```

### Minification
Vite auto-minify di build. Untuk aggressive minification:
```javascript
build: {
  minify: 'terser',
  terserOptions: {
    compress: {
      drop_console: true  // Remove console.log di production
    }
  }
}
```

---

## ✅ POST-DEPLOYMENT CHECKLIST

### Functional Testing
```
☐ Homepage loads correctly
☐ Navigation bekerja (navbar links)
☐ Responsive di mobile
☐ Semua gambar load
☐ CSS styling correct
☐ Hover effects bekerja
☐ Links tidak ada error 404
```

### Performance
```
☐ Page load < 3 detik
☐ Lighthouse score > 80
☐ Mobile friendly
☐ Images optimized
```

### SEO
```
☐ Title tag correct
☐ Meta description ada
☐ H1 heading ada
☐ Links internal valid
☐ Sitemap.xml dibuat (opsional)
☐ robots.txt ada (opsional)
```

### Security
```
☐ HTTPS enabled
☐ No console errors
☐ No security warnings
☐ Content Security Policy configured
```

---

## 🔒 SECURE DEPLOYMENT

### 1. Environment Variables
Jika ada API keys, gunakan `.env`:
```
.env.local (tidak di-commit)
VITE_API_KEY=xxxxx
VITE_API_URL=https://api.example.com
```

Access di code:
```javascript
const apiKey = import.meta.env.VITE_API_KEY
```

### 2. HTTPS Only
- Netlify/Vercel auto-enable HTTPS
- Setup SSL certificate untuk custom domain

### 3. Rate Limiting
- Setup rate limiting di server/proxy jika ada API calls
- Proteksi dari DDoS attacks

---

## 📊 MONITORING & ANALYTICS

### Setup Google Analytics
1. Buat account di https://analytics.google.com
2. Dapatkan Measurement ID
3. Tambahkan ke `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Setup Sentry (Error Tracking)
1. Signup di https://sentry.io
2. Install:
```bash
npm install @sentry/react @sentry/tracing
```

3. Initialize di `main.jsx`:
```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  tracesSampleRate: 1.0,
});
```

---

## 🔄 CONTINUOUS DEPLOYMENT

### GitHub Actions (Auto-Deploy)

Buat file `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Netlify

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Netlify
        uses: nfl/deploy-to-netlify@v1
        with:
          auth: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          dir: './dist'
          prod: true
```

Setup Netlify token:
1. Netlify → User settings → Applications → Personal access tokens
2. Create token
3. GitHub → Settings → Secrets → Add `NETLIFY_AUTH_TOKEN`

---

## 🛠️ TROUBLESHOOTING DEPLOYMENT

### 404 Error di Production
**Masalah**: Routes tidak bekerja
**Solusi**: 
- Netlify: Buat `public/_redirects`
  ```
  /* /index.html 200
  ```
- Vercel: Auto-configured untuk React

### Gambar Tidak Tampil
**Masalah**: Relative paths tidak bekerja
**Solusi**: 
- Gunakan absolute path dari public folder
- Atau import image di component

### Styling Error
**Masalah**: CSS tidak ter-load
**Solusi**:
- Check di browser DevTools → Network
- Verify CSS files built dengan `npm run build`

### Performance Slow
**Masalah**: Website loading lambat
**Solusi**:
- Optimize images (use WebP format)
- Enable gzip compression
- Setup CDN
- Enable caching headers

---

## 📞 SUPPORT & RESOURCES

### Netlify
- Docs: https://docs.netlify.com
- Status: https://www.netlify.com/system-status/

### Vercel
- Docs: https://vercel.com/docs
- Status: https://www.vercel-status.com

### GitHub Pages
- Docs: https://pages.github.com
- Help: https://github.com/support

---

## 🎯 DEPLOYMENT CHECKLIST

- [ ] Code pushed ke GitHub
- [ ] `npm run build` berjalan tanpa error
- [ ] Build folder (`dist/`) generated correctly
- [ ] Deployment platform dipilih (Netlify/Vercel)
- [ ] Build settings dikonfigurasi
- [ ] Custom domain setup (opsional)
- [ ] HTTPS enabled
- [ ] Website tested di production
- [ ] Google Analytics setup
- [ ] Performance monitoring active
- [ ] Monitoring dan maintenance plan ready

---

**Selamat Deploy! 🚀**

Website SSB GARUDA MUDA siap untuk production!
