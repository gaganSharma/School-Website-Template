'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface HighlightCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  delay?: number;
}

const HighlightCard: React.FC<HighlightCardProps> = ({ 
  icon: Icon, 
  title, 
  description, 
  features, 
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 p-8"
    >
      <div className="flex items-center justify-center w-16 h-16 bg-royal-red/10 rounded-xl mb-6">
        <Icon size={32} className="text-royal-red" />
      </div>
      
      <h3 className="font-playfair text-2xl font-semibold text-navy mb-4">
        {title}
      </h3>
      
      <p className="text-gray-600 mb-6 leading-relaxed">
        {description}
      </p>
      
      <ul className="space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-royal-gold rounded-full mt-2 flex-shrink-0" />
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-6 text-royal-red hover:text-royal-red/80 font-semibold transition-colors duration-300"
      >
        Learn More →
      </motion.button>
    </motion.div>
  );
};

export default HighlightCard;