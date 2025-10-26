import { Monitor, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="contacto" className="bg-slate-900 border-t border-purple-500/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Monitor className="h-8 w-8 text-purple-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                ByteFix Streme
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Proveedores líderes de soluciones tecnológicas en Ecuador. 
              Especialistas en licencias, ensamblaje y mantenimiento de equipos.
            </p>
            <div className="flex space-x-4">
              <button 
                className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
                onClick={() => window.open('https://www.facebook.com/profile.php?id=61581008015008', '_blank')}
              >
                Facebook
              </button>
              <button 
                className="border border-purple-500/50 text-purple-300 px-6 py-2 rounded-full text-sm hover:bg-purple-500/10 transition-all duration-300"
                onClick={() => window.open('https://www.instagram.com/bytefix_streme', '_blank')}
              >
                Instagram
              </button>
            </div>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Servicios</h3>
            <ul className="space-y-2">
              <li><a href="#servicios" className="text-gray-400 hover:text-purple-400 transition-colors">Licencias Office</a></li>
              <li><a href="#servicios" className="text-gray-400 hover:text-purple-400 transition-colors">Licencias Windows</a></li>
              <li><a href="#servicios" className="text-gray-400 hover:text-purple-400 transition-colors">Ensamblaje PC</a></li>
              <li><a href="#servicios" className="text-gray-400 hover:text-purple-400 transition-colors">Mantenimiento</a></li>
              <li><a href="#servicios" className="text-gray-400 hover:text-purple-400 transition-colors">Reparación Laptops y Pc´s</a></li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-purple-400" />
                <span className="text-gray-400">ByteFix Streme</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-purple-400" />
                <span className="text-gray-400">Servicio en todo Ecuador</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-500">
            © 2025 ByteFix Streme. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
