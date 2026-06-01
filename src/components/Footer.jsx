import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          {/* Kolom 1: Deskripsi */}
          <div className="footer-column">
            <h4 className="footer-title">SSB GARUDA MUDA</h4>
            <p className="footer-text">
              Sekolah Sepak Bola terkemuka yang berkomitmen mengembangkan potensi atlet muda dengan program latihan berkualitas tinggi dan pelatih berpengalaman.
            </p>
          </div>

          {/* Kolom 2: Menu Navigasi */}
          <div className="footer-column">
            <h4 className="footer-title">Menu</h4>
            <ul className="footer-links">
              <li><a href="#home">Beranda</a></li>
              <li><a href="#about">Tentang</a></li>
              <li><a href="#program">Program</a></li>
              <li><a href="#coaches">Pelatih</a></li>
              <li><a href="#schedule">Jadwal</a></li>
              <li><a href="#gallery">Galeri</a></li>
            </ul>
          </div>

          {/* Kolom 3: Kontak */}
          <div className="footer-column">
            <h4 className="footer-title">Kontak</h4>
            <ul className="footer-contact">
              <li>
                <span className="contact-icon">📍</span>
                <span>Jl. Garuda No. 123, Kota Besar</span>
              </li>
              <li>
                <span className="contact-icon">📞</span>
                <span>(021) 1234-5678</span>
              </li>
              <li>
                <span className="contact-icon">✉️</span>
                <span>info@ssbgarudamuda.com</span>
              </li>
              <li>
                <span className="contact-icon">📱</span>
                <span><a href="#">@ssb_garuda_muda</a></span>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Peta Placeholder */}
          <div className="footer-column">
            <h4 className="footer-title">Lokasi</h4>
            <div className="map-placeholder">
              <span>📍 Peta Lokasi</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>&copy; 2024 SSB GARUDA MUDA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
