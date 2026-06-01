import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Stats.css'

function Stats() {
  const navigate = useNavigate()

  const statsData = [
    { number: '73', label: 'Siswa Aktif' },
    { number: '5', label: 'Pelatih' },
    { number: '5+', label: 'Prestasi' },
    { number: '2022', label: 'Tahun Berdiri' }
  ]

  const handleClick = (label) => {
    if (label === 'Siswa Aktif') {
      navigate('/students')
    }
  }

  return (
    <section className="stats" id="stats">
      <div className="container">
        <div className="stats-grid">
          {statsData.map((stat, index) => (
            <div
              key={index}
              className="stats-card"
              onClick={() => handleClick(stat.label)}
              style={{
                cursor:
                  stat.label === 'Siswa Aktif'
                    ? 'pointer'
                    : 'default'
              }}
            >
              <div className="stats-number">{stat.number}</div>
              <div className="stats-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats