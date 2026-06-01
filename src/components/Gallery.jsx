import React from 'react'
import './Gallery.css'

function Gallery() {
  const galleryData = [
    { id: 1, title: 'Sesi Latihan Grassroot' },
    { id: 2, title: 'Pertandingan Friendly Match' },
    { id: 3, title: 'Sesi Pemanasan' },
    { id: 4, title: 'Kejuaraan Daerah' }
  ]

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <h2 className="section-title">Galeri Kegiatan</h2>
        <p className="section-subtitle">Momen berharga dari kegiatan SSB Garuda Muda</p>

        <div className="gallery-grid">
          {galleryData.map((item) => (
            <div key={item.id} className="gallery-item">
              <div className="gallery-image-placeholder">
                <span>📸</span>
              </div>
              <div className="gallery-overlay">
                <p className="gallery-title">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
