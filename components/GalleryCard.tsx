'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface GalleryCardProps {
  image: string;
  title: string;
  category: string;
  onClick: () => void;
  delay?: number;
}

const GalleryCard: React.FC<GalleryCardProps> = ({ 
  image, 
  title, 
  category, 
  onClick, 
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay }}
      className="group cursor-pointer relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
      onClick={onClick}
    >
      <div className="aspect-square relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <div className="text-royal-gold text-sm font-medium mb-1">
            {category}
          </div>
          <h3 className="font-playfair text-xl font-semibold">
            {title}
          </h3>
        </div>

        {/* Hover Effect */}
        <div className="absolute inset-0 border-2 border-royal-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
      </div>
    </motion.div>
  );
};

export default GalleryCard;