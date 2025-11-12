'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/news', label: 'News' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="static bg-slate-900 text-white text-center py-1">
        <p>This is a preview build. Just for design and layout review. </p>
      </div>
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-royal-red rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <div>
              <h1 className="font-playfair font-bold text-xl text-navy">Crestwood</h1>
              <p className="text-sm text-gray-600">International School</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-navy hover:text-royal-red transition-colors duration-300 font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact CTA */}
          {/* <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:+91-80-1234-5678" className="flex items-center space-x-2 text-navy hover:text-royal-red transition-colors">
              <Phone size={18} />
              <span className="font-medium">+91-80-1234-5678</span>
            </a>
            <Link href="/contact" className="btn-primary">
              Apply Now
            </Link>
          </div> */}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden py-4 border-t border-gray-200"
          >
            <div className="space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-navy hover:text-royal-red transition-colors duration-300 font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {/* <div className="pt-4 border-t border-gray-200">
                <a href="tel:+91-80-1234-5678" className="flex items-center space-x-2 text-navy mb-4">
                  <Phone size={18} />
                  <span>+91-80-1234-5678</span>
                </a>
                <Link href="/contact" className="btn-primary inline-block" onClick={() => setIsOpen(false)}>
                  Apply Now
                </Link>
              </div> */}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;