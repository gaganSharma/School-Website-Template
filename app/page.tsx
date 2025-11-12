'use client';

import { motion } from 'framer-motion';
import { BookOpen, Users, Trophy, Award, Calendar, MapPin, ArrowRight } from 'lucide-react';
import HeroCarousel from '@/components/HeroCarousel';
import HighlightCard from '@/components/HighlightCard';
import AchievementCard from '@/components/AchievementCard';
import GalleryCard from '@/components/GalleryCard';
import Link from 'next/link';

const highlights = [
  {
    icon: BookOpen,
    title: 'Academic Excellence',
    description: 'Comprehensive curriculum designed to foster critical thinking, creativity, and academic achievement across all subjects.',
    features: [
      'CBSE Board Curriculum',
      'Advanced STEM Programs',
      'International Exchange Programs',
      'Personalized Learning Approach'
    ]
  },
  {
    icon: Users,
    title: 'Co-Curricular Activities',
    description: 'Diverse programs that develop leadership, teamwork, and creative expression beyond the classroom.',
    features: [
      'Debate and Oratory Clubs',
      'Music and Arts Programs',
      'Drama and Theater',
      'Technology and Robotics'
    ]
  },
  {
    icon: Trophy,
    title: 'Student Life',
    description: 'Vibrant campus community with modern facilities and programs that support holistic development.',
    features: [
      'Sports and Athletics',
      'Cultural Festivals',
      'Community Service',
      'Leadership Development'
    ]
  }
];

const achievements = [
  {
    title: '98% Board Results',
    description: 'Our Class XII students achieved outstanding results with 98% pass rate and 15 students scoring above 95%.',
    year: '2024',
    type: 'academic' as const
  },
  {
    title: 'State Football Champions',
    description: 'Our inter-school football team won the Karnataka State Championship for the second consecutive year.',
    year: '2023',
    type: 'sports' as const
  },
  {
    title: 'National Science Fair Finalists',
    description: 'Three of our students were selected as finalists in the National Science Fair for their innovative projects.',
    year: '2024',
    type: 'recognition' as const
  }
];

const galleryImages = [
  {
    image: 'https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg',
    title: 'Modern Science Laboratories',
    category: 'Facilities'
  },
  {
    image: 'https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg',
    title: 'Interactive Learning Spaces',
    category: 'Classrooms'
  },
  {
    image: 'https://images.pexels.com/photos/1181772/pexels-photo-1181772.jpeg',
    title: 'Athletic Excellence',
    category: 'Sports'
  },
  {
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg',
    title: 'Creative Arts Program',
    category: 'Arts'
  }
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroCarousel />


      {/* Introduction Section */}
      <section className="py-20 bg-ivory">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="font-playfair text-3xl md:text-5xl font-bold text-navy mb-6">
              Welcome to Crestwood International School
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
              For over a decade, Crestwood International School has been a beacon of educational excellence in Bangalore. 
              We combine rigorous academics with character development, preparing students to become confident, 
              compassionate leaders who make a positive impact on the world.
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-royal-red mb-2">500+</div>
                <p className="text-gray-600">Successful Alumni</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-royal-red mb-2">14</div>
                <p className="text-gray-600">Years of Excellence</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-royal-red mb-2">25+</div>
                <p className="text-gray-600">Countries Represented</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-3xl md:text-5xl font-bold text-navy mb-4">
              Why Choose Crestwood?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Discover what makes our educational approach unique and how we prepare students for success in the 21st century.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <HighlightCard
                key={highlight.title}
                icon={highlight.icon}
                title={highlight.title}
                description={highlight.description}
                features={highlight.features}
                delay={index * 0.2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-ivory">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-3xl md:text-5xl font-bold text-navy mb-4">
              Our Achievements
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Celebrating the remarkable accomplishments of our students and the recognition of our educational excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <AchievementCard
                key={achievement.title}
                title={achievement.title}
                description={achievement.description}
                year={achievement.year}
                type={achievement.type}
                delay={index * 0.2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-3xl md:text-5xl font-bold text-navy mb-4">
              Campus Life
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Take a glimpse into our vibrant campus community and world-class facilities.
            </p>
            <Link href="/gallery" className="inline-flex items-center space-x-2 text-royal-red hover:text-royal-red/80 font-semibold transition-colors">
              <span>View Full Gallery</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((item, index) => (
              <GalleryCard
                key={index}
                image={item.image}
                title={item.title}
                category={item.category}
                onClick={() => {}}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA Section */}
      <section className="py-20 bg-gradient-to-r from-royal-red to-royal-red/90 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-royal-gold rounded-full flex items-center justify-center mx-auto mb-8">
              <span className="text-navy font-bold text-2xl">C</span>
            </div>
            
            <h2 className="font-playfair text-3xl md:text-5xl font-bold mb-6">
              Ready to Join Our Community?
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Begin your child's journey of discovery, growth, and excellence at Crestwood International School.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-secondary">
                Apply Now
              </Link>
              <Link href="/about" className="border-2 border-white bg-transparent hover:bg-white text-white hover:text-navy px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105">
                Learn More About Us
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-32 h-32 border-4 border-royal-gold/20 rounded-full" />
        <div className="absolute bottom-10 left-10 w-24 h-24 border-4 border-royal-gold/20 rounded-full" />
      </section>
    </div>
  );
}