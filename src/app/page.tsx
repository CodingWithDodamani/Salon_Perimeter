'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Navbar from '@/components/salon/Navbar'
import Hero from '@/components/salon/Hero'
import Gallery from '@/components/salon/Gallery'
import Services from '@/components/salon/Services'
import Booking from '@/components/salon/Booking'
import Testimonials from '@/components/salon/Testimonials'
import About from '@/components/salon/About'
import Footer from '@/components/salon/Footer'
import WhatsAppButton from '@/components/salon/WhatsAppButton'
import ChatWidget from '@/components/salon/ChatWidget'

export default function Home() {
  const { scrollYProgress } = useScroll()
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <main className="min-h-screen flex flex-col">
      {/* Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 to-purple-600 origin-left z-[60]"
        style={{ scaleX: scaleY }}
      />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content */}
      <div className="flex-1">
        {/* Hero Section */}
        <Hero />
        
        {/* Our Work / Gallery Section */}
        <Gallery />
        
        {/* Services Section */}
        <Services />
        
        {/* Booking Section */}
        <Booking />
        
        {/* Testimonials Section */}
        <Testimonials />
        
        {/* About Section */}
        <About />
      </div>
      
      {/* Footer */}
      <Footer />
      
      {/* Floating Widgets */}
      <WhatsAppButton />
      <ChatWidget />
    </main>
  )
}
