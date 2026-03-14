'use client'

import { motion } from 'framer-motion'
import { 
  Scissors, 
  Sparkles, 
  Flower2, 
  Droplets, 
  Palette, 
  User,
  ArrowRight,
  Star
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const services = [
  {
    icon: Scissors,
    name: 'Haircut & Styling',
    price: 350,
    description: 'Expert cuts and styling tailored to your personality',
    color: 'from-pink-500 to-rose-500',
    popular: false,
  },
  {
    icon: Sparkles,
    name: 'Bridal Makeup',
    price: 5500,
    description: 'Complete bridal transformation for your special day',
    color: 'from-purple-500 to-violet-500',
    popular: true,
  },
  {
    icon: Flower2,
    name: 'Facial & Skin Glow',
    price: 1200,
    description: 'Rejuvenating treatments for radiant, glowing skin',
    color: 'from-amber-500 to-orange-500',
    popular: false,
  },
  {
    icon: Droplets,
    name: 'Hair Spa & Keratin',
    price: 1800,
    description: 'Deep conditioning for silky, smooth hair',
    color: 'from-cyan-500 to-teal-500',
    popular: false,
  },
  {
    icon: Palette,
    name: 'Mehndi & Nail Art',
    price: 800,
    description: 'Intricate designs that express your style',
    color: 'from-emerald-500 to-green-500',
    popular: false,
  },
  {
    icon: User,
    name: "Men's Grooming",
    price: 450,
    description: 'Complete grooming for the modern gentleman',
    color: 'from-slate-500 to-zinc-600',
    popular: false,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
}

export default function Services() {
  const scrollToBooking = () => {
    const element = document.querySelector('#booking')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="services" className="py-24 lg:py-32 bg-gradient-to-b from-background via-purple-50/10 to-background dark:via-purple-950/5">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-6"
          >
            <Star className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
              Premium Services
            </span>
          </motion.div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Our Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From everyday elegance to bridal perfection, we offer a complete range of 
            beauty services crafted with expertise and care.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16"
        >
          {services.map((service) => (
            <motion.div
              key={service.name}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group"
            >
              <Card className="relative overflow-hidden border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-500 h-full bg-card">
                {service.popular && (
                  <div className="absolute top-0 right-0 z-10">
                    <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl">
                      Most Popular
                    </div>
                  </div>
                )}
                <CardContent className="p-6 lg:p-8">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                    {service.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-5 line-clamp-2">
                    {service.description}
                  </p>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-foreground">
                        ₹{service.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-muted-foreground text-sm">onwards</span>
                    </div>
                    <Button
                      onClick={scrollToBooking}
                      variant="ghost"
                      size="sm"
                      className="text-pink-600 hover:text-pink-700 hover:bg-pink-50 dark:hover:bg-pink-950/30 -mr-2"
                    >
                      Book
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Special Offer Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 p-8 lg:p-12"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 text-center">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
              Bridal Package Special
            </h3>
            <p className="text-white/80 mb-6 max-w-xl mx-auto">
              Complete bridal makeover including makeup, hair styling, mehndi & more. 
              Starting at just ₹15,000
            </p>
            <Button
              onClick={scrollToBooking}
              size="lg"
              className="bg-white text-pink-600 hover:bg-white/90 px-8 py-6 rounded-full font-semibold"
            >
              Book Free Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
