'use client';

import { motion } from 'framer-motion';
import { Award, TrendingUp, Users } from 'lucide-react';

interface AchievementCardProps {
  title: string;
  description: string;
  year: string;
  type: 'academic' | 'sports' | 'recognition';
  delay?: number;
}

const AchievementCard: React.FC<AchievementCardProps> = ({ 
  title, 
  description, 
  year, 
  type, 
  delay = 0 
}) => {
  const getIcon = () => {
    switch (type) {
      case 'academic':
        return TrendingUp;
      case 'sports':
        return Users;
      default:
        return Award;
    }
  };

  const getColor = () => {
    switch (type) {
      case 'academic':
        return 'bg-blue-500';
      case 'sports':
        return 'bg-green-500';
      default:
        return 'bg-royal-gold';
    }
  };

  const Icon = getIcon();
  const colorClass = getColor();

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 p-6 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-24 h-24 opacity-5">
        <div className={`w-full h-full ${colorClass} rounded-bl-full`} />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-12 h-12 ${colorClass} rounded-lg flex items-center justify-center`}>
            <Icon size={24} className="text-white" />
          </div>
          <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
            {year}
          </span>
        </div>
        
        <h3 className="font-playfair text-xl font-semibold text-navy mb-3">
          {title}
        </h3>
        
        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export default AchievementCard;