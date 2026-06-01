import React from 'react'
import './Schedule.css'

function Schedule() {
  const scheduleData = [
    {
      id: 1,
      category: 'U-8 - U-10',
      day: 'Jumat',
      time: '15.00 - 17.00',
      location: 'lapangan Dsn. Gebangayu, Ds. Kedungdowo, Kec. Nganjuk'
    },
    {
      id: 2,
      category: 'U-11 - U-13',
      day: 'Minggu',
      time: '15.00 - 17.00',
      location: 'lapangan Dsn. Gebangayu, Ds. Kedungdowo, Kec. Nganjuk'
    },
  ]

  return (
    <section className="schedule" id="schedule">
      <div className="container">
        <h2 className="section-title">Jadwal Latihan</h2>
        <p className="section-subtitle">Pastikan Anda datang tepat waktu untuk sesi latihan</p>

        <div className="table-wrapper">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Hari</th>
                <th>Waktu</th>
                <th>Lokasi</th>
              </tr>
            </thead>
            <tbody>
              {scheduleData.map((schedule) => (
                <tr key={schedule.id}>
                  <td>{schedule.day}</td>
                  <td>{schedule.time}</td>
                  <td>{schedule.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Schedule
