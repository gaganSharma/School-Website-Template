'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, Users, Shield, AlertCircle } from 'lucide-react';

const termsIcons = [
  { icon: FileText, title: 'Terms of Use' },
  { icon: Users, title: 'User Responsibilities' },
  { icon: Shield, title: 'School Policies' },
  { icon: AlertCircle, title: 'Important Notices' },
];

export default function Terms() {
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
            Terms of Service
          </h1>
          <p className="text-xl opacity-90">
            Understanding our educational partnership and mutual responsibilities
          </p>
        </motion.div>
      </section>

      {/* Terms Icons */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {termsIcons.map((item, index) => (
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

      {/* Terms Content */}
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
                Acceptance of Terms
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                By enrolling your child at Crestwood International School or using our services, 
                you agree to be bound by these Terms of Service. These terms constitute a binding 
                agreement between you (parents/guardians) and the school.
              </p>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                Educational Services
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Crestwood International School commits to providing:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-8">
                <li>High-quality education aligned with CBSE curriculum standards</li>
                <li>Qualified and experienced teaching staff</li>
                <li>Safe and supportive learning environment</li>
                <li>Regular progress reports and parent communication</li>
                <li>Access to school facilities and resources</li>
                <li>Co-curricular and extracurricular activities</li>
              </ul>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                Parent/Guardian Responsibilities
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                As a parent or guardian, you agree to:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-8">
                <li>Provide accurate and complete information during enrollment</li>
                <li>Ensure timely payment of fees and charges</li>
                <li>Support your child's learning and school policies</li>
                <li>Attend parent-teacher conferences and school events when possible</li>
                <li>Notify the school of any changes in contact information</li>
                <li>Respect school staff, other families, and school property</li>
              </ul>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                Student Conduct Expectations
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Students are expected to follow our code of conduct, which includes respectful behavior 
                toward peers and staff, academic integrity, punctual attendance, appropriate dress code, 
                and responsible use of school resources and technology.
              </p>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                Fee Structure and Payment
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                School fees are outlined in your enrollment agreement and include:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-8">
                <li>Annual tuition fees (payable in installments)</li>
                <li>One-time admission and registration fees</li>
                <li>Additional charges for optional activities and services</li>
                <li>Late payment penalties as specified in the fee schedule</li>
              </ul>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                Withdrawal and Refund Policy
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Parents must provide written notice of withdrawal at least 30 days in advance. 
                Refunds will be processed according to our published refund policy, with prorated 
                amounts calculated based on the withdrawal date and services utilized.
              </p>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                Limitation of Liability
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                While we maintain comprehensive insurance and safety protocols, the school's liability 
                is limited to the extent permitted by law. Parents are encouraged to maintain personal 
                insurance coverage for their children.
              </p>

              <h2 className="font-playfair text-3xl font-bold text-navy mb-6">
                Contact Information
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                For questions about these terms or school policies:
              </p>
              <div className="bg-ivory p-6 rounded-lg">
                <p className="text-gray-600 mb-2">
                  <strong>Email:</strong> info@crestwood.edu.in
                </p>
                <p className="text-gray-600 mb-2">
                  <strong>Phone:</strong> +91-80-1234-5678
                </p>
                <p className="text-gray-600">
                  <strong>Address:</strong> 123 Education Boulevard, Whitefield, Bangalore, Karnataka 560066
                </p>
              </div>

              <p className="text-sm text-gray-500 mt-8 pt-6 border-t border-gray-200">
                These terms may be updated annually or as required by regulatory changes. 
                Significant updates will be communicated to all families. Last updated: January 1, 2024.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}