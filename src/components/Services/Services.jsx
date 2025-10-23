
import React from 'react'
import { motion } from 'framer-motion'
import {Activity, Zap, Heart, Brain, Dumbbell, Stethoscope} from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: Activity,
      title: 'Fisioterapia Ortopédica',
      description: 'Tratamento especializado para lesões musculoesqueléticas, fraturas e pós-operatório.',
      features: ['Reabilitação pós-cirúrgica', 'Tratamento de lesões', 'Fortalecimento muscular'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Brain,
      title: 'Fisioterapia Neurológica',
      description: 'Reabilitação neurológica para AVC, Parkinson, paralisia cerebral e outras condições.',
      features: ['Reabilitação AVC', 'Tratamento Parkinson', 'Estimulação neurológica'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Heart,
      title: 'Fisioterapia Cardiorrespiratória',
      description: 'Tratamento para problemas cardíacos e respiratórios, melhorando a capacidade pulmonar.',
      features: ['Reabilitação cardíaca', 'Fisioterapia respiratória', 'Exercícios aeróbicos'],
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Dumbbell,
      title: 'RPG e Pilates Clínico',
      description: 'Reeducação postural global e pilates terapêutico para correção postural.',
      features: ['Correção postural', 'Fortalecimento core', 'Flexibilidade'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Zap,
      title: 'Eletroterapia',
      description: 'Tratamentos com equipamentos modernos para alívio da dor e recuperação muscular.',
      features: ['TENS', 'Ultrassom terapêutico', 'Laser de baixa potência'],
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      icon: Stethoscope,
      title: 'Avaliação Funcional',
      description: 'Avaliação completa para diagnóstico preciso e plano de tratamento personalizado.',
      features: ['Análise biomecânica', 'Testes funcionais', 'Plano personalizado'],
      color: 'from-teal-500 to-teal-600'
    }
  ]

  return (
    <section id="servicos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Nossos <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos tratamentos especializados com tecnologia de ponta e profissionais qualificados
            para garantir sua recuperação completa e bem-estar.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-gray-100">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <service.icon className="text-white" size={28} />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6 w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                  >
                    Saiba Mais
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-500 to-teal-500 rounded-3xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Não encontrou o que procura?</h3>
            <p className="text-xl mb-6 opacity-90">
              Entre em contato conosco para uma consulta personalizada
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transition-all"
            >
              Falar com Especialista
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
