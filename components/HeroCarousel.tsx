'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import MiniForm from './MiniForm';

const slides = [
  {
    id: 1,
    image: 'https://images.pexels.com/photos/289737/pexels-photo-289737.jpeg',
    headline: 'Inspiring Minds, Building Futures',
    subheadline: 'A modern environment of learning, creativity, and integrity for young leaders of tomorrow.',
    cta: 'Discover Excellence',
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/1516440/pexels-photo-1516440.jpeg',
    headline: 'Where Knowledge Meets Character',
    subheadline: 'Empowering students with world-class education and values that shape global citizens.',
    cta: 'Join Our Community',
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/159844/cellular-education-classroom-159844.jpeg',
    headline: 'Excellence in Every Endeavor',
    subheadline: 'From academics to athletics, arts to innovation - we nurture well-rounded individuals.',
    cta: 'Explore Programs',
  },
];

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
          />
          <div className="absolute inset-0 bg-hero-gradient" />
          
          <div className="relative z-10 h-full flex items-center">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Content */}
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-white"
                >
                  <h1 className="font-playfair font-bold text-4xl md:text-6xl lg:text-7xl leading-tight mb-6">
                    {slides[currentSlide].headline}
                  </h1>
                  <p className="text-xl md:text-2xl leading-relaxed mb-8 text-gray-200">
                    {slides[currentSlide].subheadline}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="btn-primary bg-royal-gold hover:bg-royal-gold/90 text-navy">
                      {slides[currentSlide].cta}
                    </button>
                    <button className="btn-secondary border-2 border-white bg-transparent hover:bg-white text-white hover:text-navy">
                      Watch Video
                    </button>
                  </div>
                </motion.div>

                {/* Mini Form */}
                {/* <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="lg:block hidden"
                >
                  <div className="glass-morphism p-8 rounded-2xl">
                    <h3 className="font-playfair text-2xl font-semibold text-white mb-2">
                      Request Information
                    </h3>
                    <p className="text-gray-200 mb-6">
                      Get in touch with our admissions team
                    </p>
                    <MiniForm theme="dark" />
                  </div>
                </motion.div> */}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 z-20">
        {/* Slide Indicators */}
        <div className="flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-royal-gold scale-125' : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Autoplay Toggle */}
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
          aria-label={isAutoPlaying ? 'Pause autoplay' : 'Start autoplay'}
        >
          {isAutoPlaying ? <Pause size={16} className="text-white" /> : <Play size={16} className="text-white" />}
        </button>
      </div>

      {/* Arrow Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} className="text-white" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors z-20"
        aria-label="Next slide"
      >
        <ChevronRight size={24} className="text-white" />
      </button>
    </div>
  );
};

export default HeroCarousel;