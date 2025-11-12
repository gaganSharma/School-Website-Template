'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Eye, Lock, Users } from 'lucide-react';

const privacyIcons = [
  { icon: Shield, title: 'Data Protection' },
  { icon: Eye, title: 'Transparency' },
  { icon: Lock, title: 'Security' },
  { icon: Users, title: 'User Rights' },
];

export default function Privacy() {
  return (
    <div className="min-h-screen bg-ivory">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-royal-red to-navy text-white">
        <div className="absolute inset-0 bg-black/20" />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container-custom relative z-10"
        >
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-white hover:text-royal-gold transition-colors duration-300 mb-8"
          >
            <ArrowLeft size={20} />
            <span>Back to Home</span>
          </Link>
          
          <h1 className="font-playfair text-4xl md:text-6xl font-bold mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl opacity-90">
            Your privacy and data security are our top priorities
          </p>
        </motion.div>
      </section>

      {/* Privacy Icons */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {privacyIcons.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-royal-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon size={32} className="text-royal-red" />
                </div>
                <h3 className="font-semibold text-navy">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16">
        <div className="container-custom max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
          >
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                <strong>Effective Date:</strong> January 1, 2024
              </p>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                Information We Collect
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At Crestwood International School, we collect information necessary to provide educational services, 
                communicate with families, and improve our programs. This includes:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-8">
                <li>Student and parent contact information</li>
                <li>Academic records and assessment data</li>
                <li>Health and emergency contact information</li>
                <li>Payment and billing information</li>
                <li>Communications and correspondence</li>
              </ul>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                How We Use Your Information
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We use collected information solely for legitimate educational purposes:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-8">
                <li>Providing educational services and programs</li>
                <li>Communicating important school information</li>
                <li>Processing admissions and enrollment</li>
                <li>Ensuring student safety and security</li>
                <li>Complying with legal and regulatory requirements</li>
              </ul>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                Data Security
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                We implement robust security measures to protect your personal information, including encrypted 
                data transmission, secure servers, restricted access controls, and regular security audits. 
                All staff members are trained on data privacy and confidentiality requirements.
              </p>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                Information Sharing
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                We do not sell, rent, or share personal information with third parties except when required 
                by law, necessary for educational services (such as approved educational platforms), or with 
                explicit consent from parents/guardians.
              </p>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                Your Rights
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                You have the right to:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-8">
                <li>Access and review your child's information</li>
                <li>Request corrections to inaccurate data</li>
                <li>Withdraw consent where applicable</li>
                <li>Request deletion of information when legally permissible</li>
                <li>File complaints about our privacy practices</li>
              </ul>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                Contact Us
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                For privacy-related questions or concerns, please contact our Privacy Officer:
              </p>
              <div className="bg-ivory p-6 rounded-lg">
                <p className="text-gray-600 mb-2">
                  <strong>Email:</strong> privacy@crestwood.edu.in
                </p>
                <p className="text-gray-600 mb-2">
                  <strong>Phone:</strong> +91-80-1234-5678
                </p>
                <p className="text-gray-600">
                  <strong>Address:</strong> 123 Education Boulevard, Whitefield, Bangalore, Karnataka 560066
                </p>
              </div>

              <p className="text-sm text-gray-500 mt-8 pt-6 border-t border-gray-200">
                This privacy policy may be updated periodically. We will notify you of significant changes 
                through our usual communication channels. Last updated: January 1, 2024.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}