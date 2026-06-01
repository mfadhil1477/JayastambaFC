import React, { useState, useRef, useEffect } from 'react'
import './Navbar.css'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const navRef = useRef(null)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener(
        'mousedown',
        handleClickOutside
      )
    }
  }, [])

  return (
    <nav className="navbar" ref={navRef}>
      <div className="navbar-container">

        <div className="navbar-logo">
          <span className="logo-icon">
            <img src="./logossb.jpeg" alt="Logo" />
          </span>
          <span className="logo-text">
            SSB Jayastamba FC
          </span>
        </div>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link" onClick={closeMenu}>
            Beranda
          </a>

          <a href="#about" className="nav-link" onClick={closeMenu}>
            Tentang
          </a>

          <a href="#stats" className="nav-link" onClick={closeMenu}>
            Statistik
          </a>

          <a href="#coaches" className="nav-link" onClick={closeMenu}>
            Pelatih
          </a>

          <a href="#schedule" className="nav-link" onClick={closeMenu}>
            Jadwal
          </a>

          <a href="#gallery" className="nav-link" onClick={closeMenu}>
            Galeri
          </a>

          <a href="#contact" className="nav-link" onClick={closeMenu}>
            Kontak
          </a>

          <button
            className="btn btn-primary nav-btn"
            onClick={closeMenu}
          >
            Daftar
          </button>
        </div>

        <div
          className={`hamburger ${isOpen ? 'active' : ''}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </nav>
  )
}

export default Navbar