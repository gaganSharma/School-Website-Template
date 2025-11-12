'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Award } from 'lucide-react';
import ContactFormFull from '@/components/ContactFormFull';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    details: ['123 Education Boulevard', 'Whitefield, Bangalore', 'Karnataka 560066, India']
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['+91-80-1234-5678', '+91-80-1234-5679 (Admissions)', 'Mon-Fri: 8:00 AM - 6:00 PM']
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: ['admissions@crestwood.edu.in', 'info@crestwood.edu.in', 'principal@crestwood.edu.in']
  },
  {
    icon: Clock,
    title: 'Office Hours',
    details: ['Monday - Friday: 8:00 AM - 6:00 PM', 'Saturday: 9:00 AM - 4:00 PM', 'Sunday: By Appointment']
  }
];

export default function Contact() {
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
            Contact & Admissions
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
            Ready to begin your child's journey at Crestwood? We're here to help you every step of the way.
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-ivory">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <ContactFormFull />
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                  Get in Touch
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  We're excited to learn more about your child and discuss how Crestwood International School 
                  can support their educational journey. Our admissions team is ready to answer all your questions.
                </p>
              </motion.div>

              {/* Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-royal-red/10 rounded-lg flex items-center justify-center mr-4">
                        <info.icon size={24} className="text-royal-red" />
                      </div>
                      <h3 className="font-playfair text-lg font-semibold text-navy">
                        {info.title}
                      </h3>
                    </div>
                    <div className="space-y-2">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-gray-600 text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="relative bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="aspect-video bg-gray-200 relative">
                  <img
                    src="https://images.pexels.com/photos/210182/pexels-photo-210182.jpeg"
                    alt="Crestwood School Location"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-royal-red/20 flex items-center justify-center">
                    <div className="bg-white p-4 rounded-lg shadow-lg text-center">
                      <MapPin size={32} className="text-royal-red mx-auto mb-2" />
                      <h3 className="font-playfair text-xl font-semibold text-navy mb-1">
                        Visit Our Campus
                      </h3>
                      <p className="text-gray-600 text-sm">
                        123 Education Boulevard, Whitefield
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Crest Watermark */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-24 h-24 bg-royal-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-16 h-16 bg-royal-red rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">C</span>
                  </div>
                </div>
                <h3 className="font-playfair text-xl font-semibold text-navy mb-2">
                  Crestwood International School
                </h3>
                <p className="text-royal-gold font-semibold">
                  Knowledge. Integrity. Excellence.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions Process Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mb-4">
              Admissions Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our straightforward admissions process is designed to help you and your child feel comfortable and confident.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Submit Application',
                description: 'Complete our online application form or visit our admissions office to get started.',
                icon: '📝'
              },
              {
                step: '02',
                title: 'Campus Tour',
                description: 'Schedule a personalized campus tour to experience our facilities and meet our team.',
                icon: '🏫'
              },
              {
                step: '03',
                title: 'Student Assessment',
                description: 'Age-appropriate assessment to understand your child\'s learning style and needs.',
                icon: '📚'
              },
              {
                step: '04',
                title: 'Welcome Aboard',
                description: 'Receive your acceptance letter and begin preparing for an exciting educational journey.',
                icon: '🎉'
              }
            ].map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-royal-red rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                    {process.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-royal-gold rounded-full flex items-center justify-center text-navy font-bold text-sm">
                    {process.step}
                  </div>
                </div>
                <h3 className="font-playfair text-xl font-semibold text-navy mb-3">
                  {process.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {process.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}