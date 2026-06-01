import React from 'react'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-left">
            <h1 className="hero-title">BANGUN PRESTASI SEJAK DINI</h1>
            <p className="hero-description">
              Bergabunglah dengan SSB Jayatamba FC dan kembangkan bakat sepak bola Anda bersama pelatih berpengalaman. Kami berkomitmen untuk menciptakan pemain yang terampil, bermental kuat, dan siap bersaing di tingkat nasional.
            </p>
            <div className="hero-buttons">
              {/* <button className="btn btn-primary">Daftar Sekarang</button> */}
              {/* <button className="btn btn-outline">Lihat Program</button> */}
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-image-placeholder">
              <span><img src="./hero.jpg" alt="Hero Image"/></span>
              <p>Gambar Hero</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
