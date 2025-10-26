import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import ServiceCategories from '../components/ServiceCategories'
import Features from '../components/Features'
import Footer from '../components/Footer'

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <Header />
      <Hero />
      <ServiceCategories />
      <Features />
      <Footer />
    </div>
  )
}
