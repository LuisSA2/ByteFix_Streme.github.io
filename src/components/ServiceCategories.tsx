import { Key, Cpu, Wrench, Shield, Laptop, Download } from 'lucide-react'

interface Service {
  id: number
  icon: JSX.Element
  title: string
  description: string
  features: string[]
  price: string
  popular?: boolean
}

export default function ServiceCategories() {
  const services: Service[] = [
    {
      id: 1,
      icon: <Key className="h-8 w-8" />,
      title: 'Licencia Office Temporal',
      description: 'Licencia temporal de Microsoft Office con activación inmediata',
      features: ['Activación temporal', 'Soporte incluido', 'Funcionalidad completa', 'Fácil instalación'],
      price: '$8 USD',
      popular: true
    },
    {
      id: 2,
      icon: <Key className="h-8 w-8" />,
      title: 'Licencia Office Permanente',
      description: 'Licencia permanente de Microsoft Office con activación inmediata',
      features: ['Activación permanente', 'Soporte incluido', 'Funcionalidad completa', 'Fácil instalación'],
      price: '$12 USD',
      popular: true
    },
    {
      id: 3,
      icon: <Download className="h-8 w-8" />,
      title: 'Licencias de Windows',
      description: 'Windows 11, 10, 8.1 - Licencias originales con garantía de activación',
      features: ['Digital License', 'Activación permanente', 'Soporte de instalación', 'Transferible'],
      price: 'Desde $7 USD'
    },
    {
      id: 4,
      icon: <Cpu className="h-8 w-8" />,
      title: 'Ensamblaje de PC',
      description: 'Computadoras personalizadas para gaming, oficina y trabajo profesional',
      features: [ 'Optimización completa', 'Garantía por partes', 'Entrega rápida'],
      price: 'Consultar presupuesto'
    },
    {
      id: 5,
      icon: <Wrench className="h-8 w-8" />,
      title: 'Mantenimiento de PC/Laptops',
      description: 'Mantenimiento preventivo y correctivo para mantener tu equipo al 100%',
      features: ['Limpieza interna', 'Optimización de SO', 'Diagnóstico completo', 'Mantenimiento preventivo'],
      price: 'Desde $15 USD'
    },
    {
      id: 6,
      icon: <Laptop className="h-8 w-8" />,
      title: 'Reparación de Laptops',
      description: 'Reparación especializada de laptops de todas las marcas y modelos',
      features: ['Cambio de pantallas', 'Reparación de teclados', 'Solución de motherboard', 'Garantía en reparaciones'],
      price: 'Diagnóstico gratuito'
    },
    {
      id: 7,
      icon: <Shield className="h-8 w-8" />,
      title: 'Otros Servicios de Licencias',
      description: 'Antivirus, software especializado y licencias empresariales',
      features: ['Antivirus premium', 'Software de diseño', 'Licencias empresariales', 'Soporte 24/7'],
      price: 'Consultar precios'
    }
  ]

  return (
    <section id="servicios" className="py-20 bg-slate-800/30">
      <div className="container mx-auto px-4">
        {/* Header de la sección */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nuestros <span className="text-purple-400">Servicios</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Soluciones tecnológicas completas para particulares y empresas en toda Latinoamérica
          </p>
        </div>

        {/* Grid de servicios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className={`group relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-slide-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Badge popular */}
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Más Popular
                </div>
              )}

              {/* Icono */}
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="text-white">
                  {service.icon}
                </div>
              </div>

              {/* Contenido */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-400 mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Características */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-300">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Precio y CTA */}
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-purple-400">
                  {service.price}
                </span>
                <button 
                  className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm hover:from-purple-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105"
                  onClick={() => window.open('https://www.facebook.com/profile.php?id=61581008015008', '_blank')}
                >
                  Solicitar
                </button>
              </div>

              {/* Efecto hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
