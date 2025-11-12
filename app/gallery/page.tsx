'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import GalleryCard from '@/components/GalleryCard';

const galleryItems = [
  {
    image: 'https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg',
    title: 'State-of-the-Art Science Laboratory',
    category: 'Facilities',
    description: 'Our modern science laboratories are equipped with the latest technology and equipment to provide hands-on learning experiences.'
  },
  {
    image: 'https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg',
    title: 'Interactive Smart Classrooms',
    category: 'Academics',
    description: 'Technology-enabled learning environments that foster engagement and interactive education.'
  },
  {
    image: 'https://images.pexels.com/photos/1181772/pexels-photo-1181772.jpeg',
    title: 'Championship Sports Facilities',
    category: 'Sports',
    description: 'Professional-grade sports facilities including basketball courts, football fields, and athletic tracks.'
  },
  {
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg',
    title: 'Creative Arts Studio',
    category: 'Arts',
    description: 'Dedicated spaces for artistic expression including painting, sculpture, and digital arts programs.'
  },
  {
    image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg',
    title: 'Annual Cultural Festival',
    category: 'Events',
    description: 'Our vibrant cultural celebrations showcase student talents and celebrate diversity.'
  },
  {
    image: 'https://images.pexels.com/photos/289737/pexels-photo-289737.jpeg',
    title: 'Modern Campus Architecture',
    category: 'Campus',
    description: 'Beautiful, functional spaces designed to inspire learning and community connection.'
  }
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openModal = (index: number) => {
    setSelectedImage(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryItems.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + galleryItems.length) % galleryItems.length);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-r from-royal-red to-navy text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container-custom relative z-10 text-center"
        >
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">
            Campus Gallery
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
            Explore our beautiful campus, state-of-the-art facilities, and vibrant community life
          </p>
        </motion.div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-20 w-32 h-32 border-4 border-royal-gold/20 rounded-full animate-float" />
        <div className="absolute bottom-20 left-20 w-24 h-24 border-4 border-royal-gold/20 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </section>

      {/* Gallery Grid Section */}
      <section className="py-20 bg-ivory">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mb-4">
              Life at Crestwood
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From cutting-edge facilities to memorable moments, discover what makes our school community special.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item, index) => (
              <GalleryCard
                key={index}
                image={item.image}
                title={item.title}
                category={item.category}
                onClick={() => openModal(index)}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <X size={20} />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <ChevronRight size={20} />
              </button>

              {/* Image */}
              <div className="aspect-video relative">
                <img
                  src={galleryItems[selectedImage].image}
                  alt={galleryItems[selectedImage].title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-royal-red text-white px-4 py-1 rounded-full text-sm font-medium">
                    {galleryItems[selectedImage].category}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {selectedImage + 1} / {galleryItems.length}
                  </span>
                </div>
                
                <h3 className="font-playfair text-2xl font-bold text-navy mb-4">
                  {galleryItems[selectedImage].title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {galleryItems[selectedImage].description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}