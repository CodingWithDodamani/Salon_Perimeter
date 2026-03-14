'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, Award, Heart, ExternalLink } from 'lucide-react'
import { Dialog, DialogContent, DialogClose, DialogTitle } from '@/components/ui/dialog'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { Button } from '@/components/ui/button'

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    alt: 'Bridal makeup transformation at Salon Perimeter Chikkalsandra',
    category: 'Bridal',
    title: 'Bridal Glow',
    featured: true,
  },
  {
    src: 'https://lh3.googleusercontent.com/p/AF1QipOfOJLM2nkYTKvB0WDnJNu1uuZNepynFYDCVLeO=w800-h600-k-no',
    alt: 'Salon Perimeter exterior view Chikkalsandra Bangalore',
    category: 'Salon',
    title: 'Salon Exterior',
  },
  {
    src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Luxury salon interior Salon Perimeter',
    category: 'Salon',
    title: 'Our Space',
  },
  {
    src: 'https://lh3.googleusercontent.com/p/AF1QipNXl9IyUuEuyqdvE5GUKVfJq3Hp5pu1ebtouzf0=w800-h600-k-no',
    alt: 'Salon Perimeter storefront in Chikkalsandra Bangalore',
    category: 'Hair',
    title: 'Our Salon',
    featured: true,
  },
  {
    src: 'https://lh3.googleusercontent.com/p/AF1QipMka_uRy6SGraQ8ZLifQZQgCCMHRyTrM_6egQhg=w800-h600-k-no',
    alt: 'Salon Perimeter hair services in Chikkalsandra Bangalore',
    category: 'Hair',
    title: 'Hair Services',
  },
  {
    src: 'https://lh3.googleusercontent.com/p/AF1QipOi3aAT5hBZCDCWtWZhCC-VxRqXv5LsA491c1M8=w800-h600-k-no',
    alt: 'Salon Perimeter styling station in Chikkalsandra Bangalore',
    category: 'Hair',
    title: 'Styling Station',
  },
  {
    src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Professional hair styling at Salon Perimeter',
    category: 'Hair',
    title: 'Hair Artistry',
  },
  {
    src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Luxury facial treatment at Salon Perimeter',
    category: 'Skin',
    title: 'Skin Rejuvenation',
  },
  {
    src: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Professional makeup service at Salon Perimeter',
    category: 'Makeup',
    title: 'Party Look',
  },
  {
    src: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Creative nail art at Salon Perimeter',
    category: 'Nails',
    title: 'Nail Art',
  },
  {
    src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Hair coloring service at Salon Perimeter',
    category: 'Hair',
    title: 'Color Magic',
  },
  {
    src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Beauty treatment at Salon Perimeter',
    category: 'Makeup',
    title: 'Glam Up',
  },
]

const categories = ['All', 'Salon', 'Bridal', 'Hair', 'Skin', 'Makeup', 'Nails']

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null)

  const filteredImages = selectedCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory)

  const scrollToBooking = () => {
    const element = document.querySelector('#booking')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-gradient-to-b from-background via-pink-50/20 to-background dark:via-pink-950/10">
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/20 mb-6"
          >
            <Award className="w-4 h-4 text-pink-500" />
            <span className="text-sm font-medium text-pink-600 dark:text-pink-400">
              Our Portfolio
            </span>
          </motion.div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Our Work Speaks
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg mb-4">
            Witness the artistry and passion that goes into every transformation. 
            Each look is crafted with precision and care.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Heart className="w-4 h-4 text-pink-500" />
            <span>Handcrafted with love in Chikkalsandra, Bangalore</span>
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-6 ${
                selectedCategory === category 
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white border-0' 
                  : 'hover:bg-pink-50 dark:hover:bg-pink-950/30'
              }`}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl ${
                  image.featured 
                    ? 'md:col-span-2 md:row-span-2' 
                    : ''
                }`}
                onClick={() => setSelectedImage(image)}
              >
                <div className={`relative ${image.featured ? 'aspect-square' : 'aspect-[4/5]'}`}>
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Featured Badge */}
                  {image.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-semibold">
                      Featured
                    </div>
                  )}
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {image.category}
                  </div>
                  
                  {/* Content on Hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <h3 className="text-white font-semibold text-lg mb-1">{image.title}</h3>
                    <p className="text-white/70 text-sm">{image.category} Service</p>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
                        <ZoomIn className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6 text-lg">
            Ready to transform your look?
          </p>
          <Button
            onClick={scrollToBooking}
            size="lg"
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-10 py-6 rounded-full font-semibold shadow-lg shadow-pink-500/20"
          >
            Book Your Transformation
            <ExternalLink className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>

        {/* Lightbox Dialog */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-5xl p-0 overflow-hidden bg-black/95 border-none">
            <VisuallyHidden>
              <DialogTitle>{selectedImage?.title || 'Gallery Image'}</DialogTitle>
            </VisuallyHidden>
            <DialogClose className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors">
              <X className="w-5 h-5 text-white" />
            </DialogClose>
            {selectedImage && (
              <div className="relative">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="w-full h-auto max-h-[85vh] object-contain"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                  <span className="text-pink-400 text-sm font-medium">{selectedImage.category}</span>
                  <h3 className="text-white font-semibold text-2xl">{selectedImage.title}</h3>
                  <p className="text-white/60 text-sm mt-1">Salon Perimeter • Chikkalsandra, Bangalore</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
