
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {ArrowLeft, Play, Clock, Target, AlertCircle, Filter, PlayCircle, Pause, RotateCcw, ChevronLeft, ChevronRight, CheckCircle} from 'lucide-react'
import { Link } from 'react-router-dom'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'


const exerciseCategories = [
  'Todos',
  'Coluna Cervical',
  'Coluna Lombar',
  'Ombros',
  'Joelhos',
  'Fortalecimento',
  'Alongamento',
  'Mobilidade'
]

const exercises = [
  {
    id: 1,
    title: 'Rotação Cervical Suave',
    category: 'Coluna Cervical',
    duration: '2-3 min',
    difficulty: 'Iniciante',
    image: 'https://i.pinimg.com/736x/87/b3/b1/87b3b13167991001fbd44a33ad565860.jpg',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    description: 'Exercício para melhorar a mobilidade do pescoço e reduzir tensões cervicais.',
    benefits: ['Reduz tensão cervical', 'Melhora mobilidade', 'Alivia dores de cabeça', 'Relaxa musculatura'],
    equipment: 'Nenhum equipamento necessário',
    repetitions: '5 repetições para cada lado',
    sets: '2-3 séries',
    instructions: [
      {
        step: 1,
        title: 'Posição inicial',
        description: 'Sente-se com a coluna ereta e ombros relaxados',
        duration: '10 segundos',
        tips: ['Mantenha os pés apoiados no chão', 'Relaxe os ombros']
      },
      {
        step: 2,
        title: 'Rotação para direita',
        description: 'Gire a cabeça lentamente para a direita até sentir um alongamento suave',
        duration: '5 segundos',
        tips: ['Movimento lento e controlado', 'Não force o movimento']
      },
      {
        step: 3,
        title: 'Manter posição',
        description: 'Mantenha a posição por 5 segundos respirando normalmente',
        duration: '5 segundos',
        tips: ['Respire profundamente', 'Relaxe a mandíbula']
      },
      {
        step: 4,
        title: 'Retorno ao centro',
        description: 'Retorne lentamente à posição central',
        duration: '3 segundos',
        tips: ['Movimento suave', 'Controle a velocidade']
      },
      {
        step: 5,
        title: 'Repetir para esquerda',
        description: 'Execute o mesmo movimento para o lado esquerdo',
        duration: '5 segundos',
        tips: ['Mesma técnica do lado direito', 'Mantenha a simetria']
      }
    ],
    precautions: [
      'Evite movimentos bruscos ou rápidos',
      'Pare imediatamente se sentir tontura',
      'Não force além do confortável',
      'Consulte um fisioterapeuta se houver dor intensa'
    ],
    contraindications: ['Lesões cervicais agudas', 'Vertigem severa', 'Instabilidade cervical']
  },
  {
    id: 2,
    title: 'Alongamento de Isquiotibiais',
    category: 'Alongamento',
    duration: '3-5 min',
    difficulty: 'Iniciante',
    image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=400',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    description: 'Alongamento essencial para a flexibilidade da parte posterior da coxa.',
    benefits: ['Aumenta flexibilidade', 'Reduz tensão lombar', 'Melhora postura', 'Previne lesões'],
    equipment: 'Colchonete ou superfície macia',
    repetitions: '30 segundos cada perna',
    sets: '2-3 séries',
    instructions: [
      {
        step: 1,
        title: 'Posição deitada',
        description: 'Deite-se de costas no chão com as pernas estendidas',
        duration: '10 segundos',
        tips: ['Use um colchonete para conforto', 'Mantenha a coluna neutra']
      },
      {
        step: 2,
        title: 'Elevar a perna',
        description: 'Levante uma perna mantendo-a completamente estendida',
        duration: '5 segundos',
        tips: ['Mantenha o joelho reto', 'A outra perna permanece no chão']
      },
      {
        step: 3,
        title: 'Puxar suavemente',
        description: 'Com as mãos, puxe a perna em direção ao peito',
        duration: '30 segundos',
        tips: ['Sinta o alongamento na parte posterior da coxa', 'Não force o movimento']
      },
      {
        step: 4,
        title: 'Respiração',
        description: 'Mantenha respiração profunda e regular durante o alongamento',
        duration: '30 segundos',
        tips: ['Inspire pelo nariz', 'Expire pela boca relaxando']
      },
      {
        step: 5,
        title: 'Trocar de perna',
        description: 'Repita o mesmo processo com a outra perna',
        duration: '30 segundos',
        tips: ['Mantenha a mesma intensidade', 'Compare a flexibilidade entre as pernas']
      }
    ],
    precautions: [
      'Não force o alongamento além do confortável',
      'Mantenha respiração normal',
      'Evite movimentos balísticos',
      'Pare se sentir dor aguda'
    ],
    contraindications: ['Lesão aguda nos isquiotibiais', 'Ciática severa', 'Hérnia de disco aguda']
  },
  {
    id: 3,
    title: 'Fortalecimento de Glúteos',
    category: 'Fortalecimento',
    duration: '5-8 min',
    difficulty: 'Intermediário',
    image: 'https://images.pexels.com/photos/4056535/pexels-photo-4056535.jpeg?auto=compress&cs=tinysrgb&w=400',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4',
    description: 'Exercício fundamental para fortalecer glúteos e estabilizar o quadril.',
    benefits: ['Fortalece glúteos', 'Estabiliza quadril', 'Melhora postura', 'Protege coluna lombar'],
    equipment: 'Colchonete',
    repetitions: '15 repetições',
    sets: '3 séries',
    instructions: [
      {
        step: 1,
        title: 'Posição inicial',
        description: 'Deite-se de costas com joelhos flexionados a 90 graus',
        duration: '10 segundos',
        tips: ['Pés na largura do quadril', 'Braços ao lado do corpo']
      },
      {
        step: 2,
        title: 'Preparação',
        description: 'Contraia o abdome e prepare-se para elevar o quadril',
        duration: '5 segundos',
        tips: ['Ative o core', 'Mantenha os pés firmes no chão']
      },
      {
        step: 3,
        title: 'Elevação do quadril',
        description: 'Eleve o quadril contraindo fortemente os glúteos',
        duration: '2 segundos',
        tips: ['Forme uma linha reta dos joelhos aos ombros', 'Aperte os glúteos no topo']
      },
      {
        step: 4,
        title: 'Manter posição',
        description: 'Mantenha a posição elevada por 3 segundos',
        duration: '3 segundos',
        tips: ['Respire normalmente', 'Mantenha glúteos contraídos']
      },
      {
        step: 5,
        title: 'Descida controlada',
        description: 'Desça lentamente controlando o movimento',
        duration: '3 segundos',
        tips: ['Descida mais lenta que a subida', 'Mantenha controle muscular']
      }
    ],
    precautions: [
      'Não arqueie excessivamente as costas',
      'Mantenha o abdome contraído',
      'Evite apoiar o peso no pescoço',
      'Pare se sentir dor lombar'
    ],
    contraindications: ['Dor lombar aguda', 'Lesões no quadril', 'Problemas no sacroilíaco']
  },
  {
    id: 4,
    title: 'Mobilização de Ombros',
    category: 'Ombros',
    duration: '3-4 min',
    difficulty: 'Iniciante',
    image: 'https://images.pexels.com/photos/4056718/pexels-photo-4056718.jpeg?auto=compress&cs=tinysrgb&w=400',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    description: 'Exercício para melhorar amplitude de movimento e flexibilidade dos ombros.',
    benefits: ['Aumenta mobilidade', 'Reduz rigidez', 'Melhora circulação', 'Previne aderências'],
    equipment: 'Nenhum equipamento necessário',
    repetitions: '10 círculos cada direção',
    sets: '2-3 séries',
    instructions: [
      {
        step: 1,
        title: 'Posição em pé',
        description: 'Fique em pé com os pés na largura dos ombros',
        duration: '5 segundos',
        tips: ['Postura ereta', 'Braços relaxados ao lado do corpo']
      },
      {
        step: 2,
        title: 'Elevação lateral',
        description: 'Eleve os braços lateralmente até a altura dos ombros',
        duration: '3 segundos',
        tips: ['Movimento suave', 'Mantenha os braços estendidos']
      },
      {
        step: 3,
        title: 'Círculos para frente',
        description: 'Faça círculos pequenos com os braços para frente',
        duration: '20 segundos',
        tips: ['Círculos controlados', 'Amplitude confortável']
      },
      {
        step: 4,
        title: 'Círculos para trás',
        description: 'Inverta o movimento fazendo círculos para trás',
        duration: '20 segundos',
        tips: ['Mesma técnica da direção anterior', 'Mantenha controle']
      },
      {
        step: 5,
        title: 'Retorno',
        description: 'Desça os braços lentamente para a posição inicial',
        duration: '5 segundos',
        tips: ['Movimento controlado', 'Relaxe os ombros']
      }
    ],
    precautions: [
      'Movimento sempre controlado',
      'Pare se sentir dor aguda',
      'Não force amplitude excessiva',
      'Evite movimentos bruscos'
    ],
    contraindications: ['Luxação recente do ombro', 'Bursite aguda', 'Tendinite severa']
  }
]

function ExercisesPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [selectedExercise, setSelectedExercise] = useState(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [completedSteps, setCompletedSteps] = useState([])

  const filteredExercises = selectedCategory === 'Todos' 
    ? exercises 
    : exercises.filter(exercise => exercise.category === selectedCategory)

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Iniciante': return 'text-green-600 bg-green-100'
      case 'Intermediário': return 'text-yellow-600 bg-yellow-100'
      case 'Avançado': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const handleStepComplete = (stepIndex) => {
    if (!completedSteps.includes(stepIndex)) {
      setCompletedSteps([...completedSteps, stepIndex])
    }
  }

  const resetExercise = () => {
    setCurrentStep(0)
    setCompletedSteps([])
    setIsVideoPlaying(false)
  }

  const nextStep = () => {
    if (currentStep < selectedExercise.instructions.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <>

    <Header />
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <Link 
              to="/" 
              className="inline-flex items-center text-blue-200 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar para Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Exercícios de Fisioterapia
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Programa completo de exercícios terapêuticos com vídeos instrucionais e passo a passo detalhado. 
              Siga as instruções cuidadosamente e consulte sempre um fisioterapeuta.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <Filter className="w-5 h-5 text-gray-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Filtrar por categoria:</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {exerciseCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Exercises Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredExercises.map((exercise, index) => (
              <motion.div
                key={exercise.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                onClick={() => {
                  setSelectedExercise(exercise)
                  resetExercise()
                }}
              >
                <div className="relative">
                  <img
                    src={exercise.image}
                    alt={exercise.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute  bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <PlayCircle className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(exercise.difficulty)}`}>
                      {exercise.difficulty}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 flex items-center text-white bg-black bg-opacity-50 px-2 py-1 rounded">
                    <Clock className="w-4 h-4 mr-1" />
                    <span className="text-sm">{exercise.duration}</span>
                  </div>
                </div>
                <div className="p-4">
                  <span className="text-xs text-blue-600 font-medium">{exercise.category}</span>
                  <h3 className="text-lg font-semibold text-gray-900 mt-1 mb-2">{exercise.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{exercise.description}</p>
                  <div className="flex items-center justify-between">
                    <button className="flex items-center text-blue-600 hover:text-blue-700 font-medium">
                      <Play className="w-4 h-4 mr-2" />
                      Ver exercício
                    </button>
                    <span className="text-xs text-gray-500">{exercise.instructions.length} passos</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Exercise Detail Modal with Video and Step-by-Step */}
      {selectedExercise && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl max-w-6xl w-full max-h-[95vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedExercise.title}</h2>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-sm text-blue-600 font-medium">{selectedExercise.category}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(selectedExercise.difficulty)}`}>
                    {selectedExercise.difficulty}
                  </span>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-4 h-4 mr-1" />
                    <span className="text-sm">{selectedExercise.duration}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedExercise(null)}
                className="bg-gray-100 hover:bg-gray-200 rounded-full p-3 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 p-6">
              {/* Video Section */}
              <div className="space-y-4">
                <div className="bg-gray-900 rounded-lg overflow-hidden">
                  <video
                    src={selectedExercise.videoUrl}
                    poster={selectedExercise.image}
                    controls
                    className="w-full h-64 object-cover"
                    onPlay={() => setIsVideoPlaying(true)}
                    onPause={() => setIsVideoPlaying(false)}
                  >
                    Seu navegador não suporta vídeos.
                  </video>
                </div>

                {/* Exercise Info */}
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Benefícios</h4>
                    <ul className="space-y-1">
                      {selectedExercise.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold text-gray-900">Equipamento:</span>
                      <p className="text-gray-700">{selectedExercise.equipment}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">Repetições:</span>
                      <p className="text-gray-700">{selectedExercise.repetitions}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Passo a Passo</h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={resetExercise}
                      className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                      title="Reiniciar"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </button>
                    <span className="text-sm text-gray-600">
                      {currentStep + 1} de {selectedExercise.instructions.length}
                    </span>
                  </div>
                </div>

                {/* Current Step */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-blue-900">
                      Passo {selectedExercise.instructions[currentStep].step}: {selectedExercise.instructions[currentStep].title}
                    </h4>
                    <div className="flex items-center text-blue-600">
                      <Clock className="w-4 h-4 mr-1" />
                      <span className="text-sm">{selectedExercise.instructions[currentStep].duration}</span>
                    </div>
                  </div>
                  
                  <p className="text-blue-800 mb-4">{selectedExercise.instructions[currentStep].description}</p>
                  
                  <div className="mb-4">
                    <h5 className="font-semibold text-blue-900 mb-2">Dicas importantes:</h5>
                    <ul className="space-y-1">
                      {selectedExercise.instructions[currentStep].tips.map((tip, index) => (
                        <li key={index} className="flex items-start text-sm text-blue-700">
                          <Target className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleStepComplete(currentStep)}
                    className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                      completedSteps.includes(currentStep)
                        ? 'bg-green-500 text-white'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {completedSteps.includes(currentStep) ? (
                      <div className="flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Passo Concluído
                      </div>
                    ) : (
                      'Marcar como Concluído'
                    )}
                  </button>
                </div>

                {/* Navigation */}
                <div className="flex justify-between">
                  <button
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5 mr-1" />
                    Anterior
                  </button>
                  
                  <button
                    onClick={nextStep}
                    disabled={currentStep === selectedExercise.instructions.length - 1}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Próximo
                    <ChevronRight className="w-5 h-5 ml-1" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="mt-6">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Progresso do Exercício</span>
                    <span>{Math.round(((currentStep + 1) / selectedExercise.instructions.length) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${((currentStep + 1) / selectedExercise.instructions.length) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Steps Overview */}
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  <h5 className="font-semibold text-gray-900">Todos os passos:</h5>
                  {selectedExercise.instructions.map((instruction, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentStep(index)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        index === currentStep
                          ? 'border-blue-500 bg-blue-50'
                          : completedSteps.includes(index)
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-white hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">
                          {instruction.step}. {instruction.title}
                        </span>
                        {completedSteps.includes(index) && (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{instruction.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Precautions */}
            <div className="border-t p-6">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="flex items-center text-lg font-semibold text-yellow-800 mb-3">
                  <AlertCircle className="w-5 h-5 mr-2" />
                  Precauções e Contraindicações
                </h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-semibold text-yellow-800 mb-2">Precauções:</h5>
                    <ul className="space-y-1">
                      {selectedExercise.precautions.map((precaution, index) => (
                        <li key={index} className="text-yellow-700 text-sm">• {precaution}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-yellow-800 mb-2">Contraindicações:</h5>
                    <ul className="space-y-1">
                      {selectedExercise.contraindications?.map((contraindication, index) => (
                        <li key={index} className="text-yellow-700 text-sm">• {contraindication}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Important Notice */}
      <section className="py-12 bg-red-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-red-100 border border-red-200 rounded-lg p-6">
            <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-red-800 mb-3">Aviso Importante</h3>
            <p className="text-red-700">
              Estes exercícios são apenas orientativos. Sempre consulte um fisioterapeuta qualificado 
              antes de iniciar qualquer programa de exercícios. Pare imediatamente se sentir dor ou desconforto.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default ExercisesPage
