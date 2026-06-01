import React from 'react'
import './Programs.css'

function Programs() {
  const programsData = [
    {
      id: 1,
      title: 'Grassroot (U-8 - U-10)',
      description: 'Program dasar untuk pengenalan sepak bola. Fokus pada koordinasi, kelincahan, dan kecintaan terhadap olahraga.',
      icon: '🎯'
    },
    {
      id: 2,
      title: 'Junior (U-11 - U-13)',
      description: 'Pengembangan teknik, taktik, dan fisik. Mulai memperkenalkan strategi permainan dan kerja sama tim.',
      icon: '📈'
    },
    {
      id: 3,
      title: 'Youth (U-14 - U-16)',
      description: 'Peningkatan performa dan mental bertanding. Persiapan intensif untuk kompetisi tingkat regional dan nasional.',
      icon: '🏆'
    }
  ]

  return (
    <section className="programs" id="program">
      <div className="container">
        <h2 className="section-title">Program Latihan</h2>
        <p className="section-subtitle">Pilih program yang sesuai dengan usia dan tingkat kemampuan Anda</p>

        <div className="programs-grid">
          {programsData.map((program) => (
            <div key={program.id} className="program-card">
              <div className="program-icon">{program.icon}</div>
              <h3 className="program-title">{program.title}</h3>
              <p className="program-description">{program.description}</p>
              <a href="#" className="program-link">Selengkapnya →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Programs
