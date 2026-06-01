import React from 'react'
import { Link } from 'react-router-dom'
import students from '../service/students'
import './Students.css'

function Students() {
  const groupedStudents = students.reduce((groups, student) => {
    const ageGroup = student.kelompokUsia

    if (!groups[ageGroup]) {
      groups[ageGroup] = []
    }

    groups[ageGroup].push(student)

    return groups
  }, {})

  return (
    <div className="students-page">
      <div className="container">
        <h1 className="page-title">
          Daftar Siswa SSB Jayastamba
        </h1>

        {Object.entries(groupedStudents).map(
          ([ageGroup, students]) => (
            <div key={ageGroup} className="age-group">
              <h2 className="age-title">
                Kelompok Usia {ageGroup}
              </h2>

              <ul className="student-list">
                {students.map((student) => (
                  <li
                    key={student.id}
                    className="student-item"
                  >
                    <Link
                      to={`/students/${student.id}`}
                      className="student-link"
                    >
                      {student.nama}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )
        )}

        <Link to="/" className="home-btn">
          Kembali ke Home
        </Link>
      </div>
    </div>
  )
}

export default Students