import { Shield, Clock, Zap, Users } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Garantía Total',
      description: 'Todos nuestros servicios incluyen garantía y soporte técnico continuo'
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: 'Soporte 24/7',
      description: 'Atención inmediata cuando más la necesitas, disponible todo el día'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Activación Inmediata',
      description: 'Licencias activadas al instante después de tu compra'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Clientes Satisfechos',
      description: 'Miles de clientes confían en nuestros servicios en toda Latinoamérica'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-purple-900/20 to-blue-900/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            ¿Por Qué Elegirnos?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Calidad, confianza y servicio excepcional en cada solución que ofrecemos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group text-center p-6 rounded-2xl bg-slate-800/50 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <div className="text-white">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
