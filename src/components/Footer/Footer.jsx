
import React from 'react'
import { motion } from 'framer-motion'
import {MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Youtube, Heart} from 'lucide-react'

const Footer = () => {
  const quickLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Contato', href: '#contato' }
  ]

  const services = [
    'Fisioterapia Ortopédica',
    'Fisioterapia Neurológica',
    'Fisioterapia Cardiorrespiratória',
    'RPG e Pilates Clínico',
    'Eletroterapia',
    'Avaliação Funcional'
  ]

  const socialLinks = [
    { icon: Facebook, href: '#', color: 'hover:text-blue-600' },
    { icon: Instagram, href: '#', color: 'hover:text-pink-600' },
    { icon: Linkedin, href: '#', color: 'hover:text-blue-700' },
    { icon: Youtube, href: '#', color: 'hover:text-red-600' }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        {/* Main Footer */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">F</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">SamPhsio</h3>
                  <p className="text-gray-400 text-sm">Clínica de Fisioterapia Neurofuncional</p>
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed">
              
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 ${social.color} transition-colors`}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>

              {/* Certifications */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Certificado </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span></span>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              <h4 className="text-xl font-bold">Links Rápidos</h4>
              <nav className="space-y-3">
                {quickLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>

              <div className="pt-4">
                <h5 className="font-semibold mb-3">Políticas</h5>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block text-gray-400 hover:text-blue-400 transition-colors">
                    Política de Privacidade
                  </a>
                  <a href="#" className="block text-gray-400 hover:text-blue-400 transition-colors">
                    Termos de Uso
                  </a>
                  <a href="#" className="block text-gray-400 hover:text-blue-400 transition-colors">
                    Política de Cookies
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <h4 className="text-xl font-bold">Nossos Serviços</h4>
              <nav className="space-y-3">
                {services.map((service) => (
                  <a
                    key={service}
                    href="#servicos"
                    className="block text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  >
                    {service}
                  </a>
                ))}
              </nav>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <h4 className="text-xl font-bold">Contato</h4>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                  <div className="text-sm text-gray-300">
                    <p>Rua das Flores, 123</p>
                    <p>Jardim Paulista, São Paulo - SP</p>
                    <p>CEP: 01234-567</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="text-green-400 flex-shrink-0" size={18} />
                  <div className="text-sm text-gray-300">
                    <p>(11) 99999-9999</p>
                    <p>(11) 3333-4444</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="text-purple-400 flex-shrink-0" size={18} />
                  <div className="text-sm text-gray-300">
                    <p>contato@SamPhsio.com.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="text-orange-400 flex-shrink-0 mt-1" size={18} />
                  <div className="text-sm text-gray-300">
                    <p>Segunda a Sexta: 7h às 19h</p>
                    <p>Sábado: 8h às 12h</p>
                    <p>Domingo: Fechado</p>
                  </div>
                </div>
              </div>

              {/* Emergency */}
              <div className="bg-red-900/20 border border-red-800 rounded-xl p-4">
                <h5 className="font-semibold text-red-400 mb-2">Emergência</h5>
                <p className="text-sm text-gray-300 mb-2">
                  Para emergências, procure o pronto-socorro mais próximo.
                </p>
                <p className="text-sm text-red-400 font-medium">SAMU: 192</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-400">
              <p>&copy; 2024 SamPhysio Clínica de Fisioterapia. Todos os direitos reservados.</p>
              <p className="mt-1">CNPJ:  | Responsável Técnico: Dra. Samara Rocha - </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Feito com</span>
              <Heart className="text-red-500 fill-current" size={16} />
              <span>para sua saúde</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
