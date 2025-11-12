'use client';

import { motion } from 'framer-motion';
import { Mail, Award, BookOpen } from 'lucide-react';

interface FacultyCardProps {
  name: string;
  position: string;
  department: string;
  bio: string;
  image: string;
  achievements: string[];
  email: string;
  delay?: number;
}

const FacultyCard: React.FC<FacultyCardProps> = ({ 
  name, 
  position, 
  department, 
  bio, 
  image, 
  achievements, 
  email, 
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden"
    >
      <div className="relative h-48 bg-gradient-to-br from-royal-red to-royal-gold">
        <img
          src={image}
          alt={name}
          className="w-24 h-24 rounded-full object-cover border-4 border-white absolute bottom-4 left-6 shadow-lg"
        />
      </div>
      
      <div className="p-6 pt-8">
        <div className="mb-4">
          <h3 className="font-playfair text-xl font-semibold text-navy">
            {name}
          </h3>
          <p className="text-royal-red font-medium">{position}</p>
          <p className="text-gray-600 text-sm">{department}</p>
        </div>
        
        <p className="text-gray-600 mb-4 leading-relaxed">
          {bio}
        </p>
        
        <div className="mb-4">
          <h4 className="flex items-center space-x-2 font-semibold text-navy mb-2">
            <Award size={16} />
            <span>Key Achievements</span>
          </h4>
          <ul className="space-y-1">
            {achievements.map((achievement, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-royal-gold rounded-full mt-2 flex-shrink-0" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <BookOpen size={16} />
            <span>Faculty Member</span>
          </div>
          <a
            href={`mailto:${email}`}
            className="flex items-center space-x-1 text-royal-red hover:text-royal-red/80 transition-colors"
          >
            <Mail size={16} />
            <span className="text-sm">Contact</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default FacultyCard;