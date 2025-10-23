
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import ExercisesPage from './pages/ExercisesPage'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Routes>
          <Route path="/" element={<LandingPage />} />
                 <Route path="/exercicios" element={<ExercisesPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
