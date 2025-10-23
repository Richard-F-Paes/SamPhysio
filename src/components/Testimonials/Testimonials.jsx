
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {Star, Quote, ChevronLeft, ChevronRight} from 'lucide-react'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
     
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
  
    },
    {
 
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300',
     
    },
    {
      name: 'Ana Costa',
      age: 62,
      condition: 'Reabilitação pós-AVC',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 5,
      text: 'Minha recuperação após o AVC foi muito mais rápida do que esperava, graças ao cuidado especializado da equipe neurológica da FisioVida. Eles me deram esperança e me ajudaram a reconquistar minha independência.',
      treatment: 'Fisioterapia Neurológica'
    },
    {
      name: 'Carlos Oliveira',
      age: 55,
      condition: 'Problemas respiratórios',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 5,
      text: 'Com problemas respiratórios crônicos, a fisioterapia cardiorrespiratória mudou minha vida. Agora consigo subir escadas sem me cansar e minha qualidade de vida melhorou drasticamente.',
      treatment: 'Fisioterapia Cardiorrespiratória'
    }
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="depoimentos" className="py-20 bg-gradient-to-br from-blue-50 to-teal-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            O que nossos <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">pacientes</span> dizem
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Histórias reais de transformação e recuperação que nos motivam a continuar oferecendo 
            o melhor cuidado em fisioterapia.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12"
            >
              <div className="">
                {/* Patient Info */}
          

                {/* Testimonial Text */}
                <div className='w-[300px h-[500px]'>
                  <img 
                  src="https://media.licdn.com/dms/image/v2/C4D2DAQFYl7DA1GQPHQ/profile-treasury-image-shrink_1920_1920/profile-treasury-image-shrink_1920_1920/0/1611429994932?e=1761804000&v=beta&t=OZ14tuhRkht0INoDOi7TTeobUXO2JHVxuqr9_R0aPhs" 
                  alt="" 
                  className='w-full h-full object-cover rounded-2xl'
                  />
                
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              <ChevronLeft className="text-gray-600" size={24} />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-gradient-to-r from-blue-500 to-teal-500 w-8'
                      : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              <ChevronRight className="text-gray-600" size={24} />
            </motion.button>
          </div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
            <div className="text-gray-600">Taxa de satisfação</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-teal-600 mb-2">4.9</div>
            <div className="text-gray-600">Avaliação média</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">500+</div>
            <div className="text-gray-600">Avaliações positivas</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
