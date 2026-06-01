import React from 'react'
import './Coaches.css'

function Coaches() {
  const coachesData = [
    {
      id: 1,
      name: 'Ribut Amirul Huda',
      position: 'Head Coach',
      initials: 'ARH'
    },
    {
      id: 2,
      name: 'Muallimin',
      position: 'Assistant Coach',
      initials: 'Mu'
    },
    {
      id: 3,
      name: 'Erwanto',
      position: 'Assistant Coach',
      initials: 'ER'
    },
    {
      id: 4,
      name: 'Aan',
      position: 'Assistant Coach',
      initials: 'AN'
    },
    {
      id: 5,
      name: 'Ari Kurniawan',
      position: 'Assistant Coach',
      initials: 'AK'
    }
  ]

  return (
    <section className="coaches" id="coaches">
      <div className="container">
        <h2 className="section-title">Pelatih Kami</h2>
        <p className="section-subtitle">Tim profesional yang berdedikasi untuk kesuksesan Anda</p>

        <div className="coaches-grid">
          {coachesData.map((coach) => (
            <div key={coach.id} className="coach-card">
              <div className="coach-photo">
                <span className="coach-initials">{coach.initials}</span>
              </div>
              <h3 className="coach-name">{coach.name}</h3>
              <p className="coach-position">{coach.position}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Coaches
