'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, User, Mail, Phone, BookOpen, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  classInterested: z.string().min(1, 'Please select a class'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof formSchema>;

const ContactFormFull = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Form data:', data);
    toast.success('Application submitted successfully! Our admissions team will contact you within 24 hours.');
    reset();
    setIsSubmitting(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-xl p-8"
    >
      <div className="mb-8">
        <h2 className="font-playfair text-3xl font-bold text-navy mb-2">
          Start Your Journey at Crestwood
        </h2>
        <p className="text-gray-600">
          Fill out this form and our admissions team will get back to you within 24 hours.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-navy mb-2">
            Full Name *
          </label>
          <div className="relative">
            <User size={20} className="absolute left-3 top-3 text-gray-400" />
            <input
              {...register('name')}
              type="text"
              id="name"
              placeholder="Enter your full name"
              className={`w-full pl-10 pr-4 py-3 border rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-royal-red/20 ${
                errors.name ? 'border-red-500' : 'border-gray-300 focus:border-royal-red'
              }`}
            />
          </div>
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-navy mb-2">
            Email Address *
          </label>
          <div className="relative">
            <Mail size={20} className="absolute left-3 top-3 text-gray-400" />
            <input
              {...register('email')}
              type="email"
              id="email"
              placeholder="Enter your email address"
              className={`w-full pl-10 pr-4 py-3 border rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-royal-red/20 ${
                errors.email ? 'border-red-500' : 'border-gray-300 focus:border-royal-red'
              }`}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-navy mb-2">
            Phone Number *
          </label>
          <div className="relative">
            <Phone size={20} className="absolute left-3 top-3 text-gray-400" />
            <input
              {...register('phone')}
              type="tel"
              id="phone"
              placeholder="Enter your phone number"
              className={`w-full pl-10 pr-4 py-3 border rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-royal-red/20 ${
                errors.phone ? 'border-red-500' : 'border-gray-300 focus:border-royal-red'
              }`}
            />
          </div>
          {errors.phone && (
            <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
          )}
        </div>

        {/* Class Interested Field */}
        <div>
          <label htmlFor="classInterested" className="block text-sm font-semibold text-navy mb-2">
            Class Interested In *
          </label>
          <div className="relative">
            <BookOpen size={20} className="absolute left-3 top-3 text-gray-400" />
            <select
              {...register('classInterested')}
              id="classInterested"
              className={`w-full pl-10 pr-4 py-3 border rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-royal-red/20 appearance-none bg-white ${
                errors.classInterested ? 'border-red-500' : 'border-gray-300 focus:border-royal-red'
              }`}
            >
              <option value="">Select a class</option>
              <option value="nursery">Nursery</option>
              <option value="lkg">LKG</option>
              <option value="ukg">UKG</option>
              <option value="class-1">Class 1</option>
              <option value="class-2">Class 2</option>
              <option value="class-3">Class 3</option>
              <option value="class-4">Class 4</option>
              <option value="class-5">Class 5</option>
              <option value="class-6">Class 6</option>
              <option value="class-7">Class 7</option>
              <option value="class-8">Class 8</option>
              <option value="class-9">Class 9</option>
              <option value="class-10">Class 10</option>
              <option value="class-11">Class 11</option>
              <option value="class-12">Class 12</option>
            </select>
          </div>
          {errors.classInterested && (
            <p className="mt-1 text-sm text-red-500">{errors.classInterested.message}</p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-navy mb-2">
            Message *
          </label>
          <div className="relative">
            <MessageSquare size={20} className="absolute left-3 top-3 text-gray-400" />
            <textarea
              {...register('message')}
              id="message"
              rows={5}
              placeholder="Tell us about your expectations and any specific requirements..."
              className={`w-full pl-10 pr-4 py-3 border rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-royal-red/20 resize-none ${
                errors.message ? 'border-red-500' : 'border-gray-300 focus:border-royal-red'
              }`}
            />
          </div>
          {errors.message && (
            <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
          whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Submitting Application...</span>
            </>
          ) : (
            <>
              <Send size={20} />
              <span>Submit Application</span>
            </>
          )}
        </motion.button>

        <p className="text-sm text-gray-500 text-center">
          By submitting this form, you agree to our{' '}
          <a href="/privacy" className="text-royal-red hover:underline">
            Privacy Policy
          </a>{' '}
          and{' '}
          <a href="/terms" className="text-royal-red hover:underline">
            Terms of Service
          </a>
          .
        </p>
      </form>
    </motion.div>
  );
};

export default ContactFormFull;