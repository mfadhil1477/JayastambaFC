import React from 'react'
import { useParams, Link } from 'react-router-dom'
import students from '../service/students'
import './StudentsDetail.css'

function StudentDetail() {
  const { id } = useParams()

  const student = students.find(
    (item) => item.id === Number(id)
  )

  if (!student) {
    return (
      <div className="container">
        <h2>Siswa tidak ditemukan</h2>
      </div>
    )
  }

return (
  <div className="detail-page">
    <div className="container">

      <Link to="/students" className="back-btn">
        ← Kembali
      </Link>

      <div className="detail-card">

        <div className="detail-header">
          <h1>Biodata Siswa</h1>
        </div>

        <div className="detail-content">

          <div className="detail-left">

            <div className="detail-item">
              <span className="label">Nama Lengkap</span>
              <span className="value">{student.nama}</span>
            </div>

            <div className="detail-item">
              <span className="label">NISN</span>
              <span className="value">{student.nisn}</span>
            </div>

            <div className="detail-item">
              <span className="label">Sekolah</span>
              <span className="value">{student.sekolah}</span>
            </div>

            <div className="detail-item">
              <span className="label">Tempat Lahir</span>
              <span className="value">{student.tempatLahir}</span>
            </div>

            <div className="detail-item">
              <span className="label">Tanggal Lahir</span>
              <span className="value">{student.tanggalLahir}</span>
            </div>

            <div className="detail-item">
              <span className="label">No HP Wali</span>
              <span className="value">{student.hpWali}</span>
            </div>

            <div className="detail-item">
              <span className="label">Kecamatan</span>
              <span className="value">{student.kecamatan}</span>
            </div>

            <div className="detail-item">
              <span className="label">Desa</span>
              <span className="value">{student.desa}</span>
            </div>

            <div className="detail-item">
              <span className="label">Kelompok Usia</span>
              <span className="value">{student.kelompokUsia}</span>
            </div>

          </div>

          <div className="detail-right">

            <div className="photo-box">
              <img
                src={
                  student.foto ||
                  'https://via.placeholder.com/180x220?text=Foto+Siswa'
                }
                alt={student.nama}
              />
            </div>

          </div>
        </div>

      </div>
                  <Link to="/students" className="preview-btn">
                    Kembali ke daftar siswa
                  </Link>
    </div>
  </div>
)}

export default StudentDetail