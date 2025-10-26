import { ArrowRight, Shield, Clock, Users } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Fondo con gradiente animado */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-blue-600/20 to-transparent animate-pulse-slow"></div>
      
      {/* Partículas de fondo */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 bg-purple-500/20 border border-purple-500/50 rounded-full px-4 py-2 mb-8 animate-fade-in">
          <Shield className="h-4 w-4 text-purple-400" />
          <span className="text-sm text-purple-300">Servicios Tecnológicos Confiables</span>
        </div>

        {/* Título principal */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up">
          Soluciones{' '}
          <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Tecnológicas
          </span>
          <br />
          Para Tu Negocio
        </h1>

        {/* Descripción */}
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{animationDelay: '200ms'}}>
          Especialistas en licencias, ensamblaje y mantenimiento de equipos. 
          Servicio confiable y garantizado en todo Ecuador.
        </p>

        {/* Botones CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{animationDelay: '400ms'}}>
          <button 
            className="group bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-purple-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 flex items-center space-x-2"
            onClick={() => window.open('https://www.facebook.com/profile.php?id=61581008015008', '_blank')}
          >
            <span>Solicitar Servicio</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          
          <button 
            className="border border-purple-500/50 text-purple-300 px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-500/10 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
            onClick={() => window.open('https://www.instagram.com/bytefix_streme', '_blank')}
          >
            <span>Síguenos en Instagram</span>
          </button>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-in" style={{animationDelay: '600ms'}}>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 text-purple-400 mb-2">
              <Clock className="h-6 w-6" />
              <span className="text-2xl font-bold">24/7</span>
            </div>
            <p className="text-gray-400">Soporte Disponible</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 text-blue-400 mb-2">
              <Users className="h-6 w-6" />
              <span className="text-2xl font-bold">100%</span>
            </div>
            <p className="text-gray-400">Clientes Satisfechos</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 text-green-400 mb-2">
              <Shield className="h-6 w-6" />
              <span className="text-2xl font-bold">Garantía</span>
            </div>
            <p className="text-gray-400">En Todos Nuestros Servicios</p>
          </div>
        </div>
      </div>
    </section>
  )
}
