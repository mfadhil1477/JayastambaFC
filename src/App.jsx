import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Programs from './components/Programs'
import Coaches from './components/Coaches'
import Schedule from './components/Schedule'
import Gallery from './components/Gallery'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Students from './components/Students'
import StudentDetail from './components/StudentsDetail'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      {/* <Programs /> */}
      <Coaches />
      <Schedule />
      <Gallery />
      <CTA />
      <Footer />
    </>
  )
}


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/students/:id" element={<StudentDetail />} />
      </Routes>
    </Router>
  )
}

export default App