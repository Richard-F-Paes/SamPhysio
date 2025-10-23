
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {Menu, StepBackIcon, X, Stethoscope } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      // Se não estiver na página inicial, navegar primeiro
      window.location.href = `/#${sectionId}`
      return
    }
    
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-blue-600 rounded-full p-2">
              <Stethoscope  className='text-white w-6 h-6'/>
            </div>
            <span className="text-xl font-bold text-gray-900">SamPhysio</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('inicio')}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('servicos')}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('sobre')}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Sobre
            </button>
            <Link
              to="/exercicios"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Exercícios
            </Link>
            <button
              onClick={() => scrollToSection('contato')}
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors"
            >
              Agendar Consulta
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden py-4 border-t border-gray-200"
          >
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('inicio')}
                className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('servicos')}
                className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection('sobre')}
                className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Sobre
              </button>
              <Link
                to="/exercicios"
                className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Exercícios
              </Link>
              <button
                onClick={() => scrollToSection('contato')}
                className="text-left bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors w-fit"
              >
                Agendar Consulta
              </button>
            </div>
          </motion.nav>
        )}
      </div>
    </header>
  )
}

export default Header
