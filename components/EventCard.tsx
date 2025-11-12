'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock } from 'lucide-react';

interface EventCardProps {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: 'academic' | 'sports' | 'cultural' | 'announcement';
  delay?: number;
}

const EventCard: React.FC<EventCardProps> = ({ 
  title, 
  description, 
  date, 
  time, 
  location, 
  category, 
  delay = 0 
}) => {
  const getCategoryColor = () => {
    switch (category) {
      case 'academic':
        return 'bg-blue-500';
      case 'sports':
        return 'bg-green-500';
      case 'cultural':
        return 'bg-purple-500';
      default:
        return 'bg-royal-red';
    }
  };

  const getCategoryLabel = () => {
    switch (category) {
      case 'academic':
        return 'Academic';
      case 'sports':
        return 'Sports';
      case 'cultural':
        return 'Cultural';
      default:
        return 'Announcement';
    }
  };

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 p-6 border-l-4 border-royal-red"
    >
      <div className="flex items-center justify-between mb-4">
        <span className={`${getCategoryColor()} text-white px-3 py-1 rounded-full text-sm font-medium`}>
          {getCategoryLabel()}
        </span>
        <div className="flex items-center space-x-2 text-gray-500">
          <Calendar size={16} />
          <span className="text-sm">{date}</span>
        </div>
      </div>
      
      <h3 className="font-playfair text-xl font-semibold text-navy mb-3">
        {title}
      </h3>
      
      <p className="text-gray-600 mb-4 leading-relaxed">
        {description}
      </p>
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 text-sm text-gray-500">
        <div className="flex items-center space-x-2">
          <Clock size={16} />
          <span>{time}</span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin size={16} />
          <span>{location}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;