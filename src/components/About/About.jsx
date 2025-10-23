
import React from 'react'
import { motion } from 'framer-motion'
import {Award, Users, Clock, Shield, CheckCircle, Star} from 'lucide-react'

const About = () => {
  const stats = [
    { icon: Users, number: 'Fisioterapia Neurofuncional', label: 'Faculdade de Ciências Médicas da Santa Casa de São Paulo' },
    { icon: Award, number: 'Pilates', label: 'Metacorpus Pilates' },
    { icon: Clock, number: 'UNINOVE', label: 'Anos de Experiência 2012-2016' },
    { icon: Star, number: 'Unifesp ', label: 'Pós-graduação Stricto Sensu - Mestrado Acadêmico Intervenção da fisioterapia em doença Neuromuscular' }
  ]

  const features = [
    'Faculdade de Ciências Médicas da Santa Casa de São Paulo',
    'Neuromuscular'
  ]

  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full mb-4"
              >
                <Shield className="text-blue-500" size={16} />
                <span className="text-sm font-medium text-blue-700">Sobre SamPhysio</span>
              </motion.div>

              <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
               <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Samara Rocha</span> 
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed mb-8">
               Fisioterapeuta pós graduada, especialização Neurofuncional pela Faculdade de Ciência Médica da Santa Casa de São Paulo (2019). Formação completa em Pilates (bola, solo e aparelhos) pela Metacorpus (2017). Graduada em Fisioterapia pela Universidade Nove de Julho - UNINOVE (2016). Ampla vivência e experiência como fisioterapeuta no atendimento adulto e infantil de indivíduos com afecções neurológicas na empresa Samphysio (2017) à (2020) em dias alternados. Instrutora de Pilates na academia Happy Fit, planejando e executando aulas individuais e em grupos entre (2017) à (2019) Freelance. Atuei por 6 anos na SPDM- Associação Paulista para o Desenvolvimento da Medicina de (2012) á (2018) tempo integral, dando assistência as escolas da rede Municipal de Ensino de São Paulo dando assistência a crianças deficiêntes no Projeto Rede de inclusão nas atividades específicas de alimentação, higiene e locomoção.
              </p>

              <p className="text-lg text-gray-600 leading-relaxed">
                Acreditamos que cada paciente é único, por isso desenvolvemos planos de tratamento 
                personalizados, sempre priorizando o bem-estar, a recuperação completa e a qualidade de vida.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r  from-blue-500 to-teal-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transition-all flex justify-center"
            >
              Conheça SamPhysio
            </motion.button>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 flex justify-center"
          >
            {/* Main Image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://i.pinimg.com/736x/9f/c4/c7/9fc4c7a700dff7c1df7b5321d266975a.jpg"
                  alt="Equipe de fisioterapeutas"
                  className="w-full h-80 object-cover"
                />
              </div>
              
              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Award className="text-green-600" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">Formação Acadêmica</div>
                    <div className="text-sm text-gray-600">Samara Rocha</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="text-white" size={24} />
                  </div>
                  <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About;
