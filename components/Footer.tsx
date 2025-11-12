'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import MiniForm from './MiniForm';

const Footer = () => {
  return (
    <footer className="bg-navy text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-royal-red rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <div>
                <h3 className="font-playfair font-bold text-xl">Crestwood</h3>
                <p className="text-sm text-gray-300">International School</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Inspiring minds and building futures through excellence in education, integrity in character, and innovation in learning.
            </p>
            <p className="text-royal-gold font-semibold">Knowledge. Integrity. Excellence.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/news', label: 'News & Events' },
                { href: '/contact', label: 'Admissions' },
                { href: '/privacy', label: 'Privacy Policy' },
                { href: '/terms', label: 'Terms of Service' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-royal-gold transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-playfair font-semibold text-lg mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-royal-gold mt-1 flex-shrink-0" />
                <p className="text-gray-300">
                  123 Education Boulevard<br />
                  Whitefield, Bangalore<br />
                  Karnataka 560066, India
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-royal-gold flex-shrink-0" />
                <a href="tel:+91-80-1234-5678" className="text-gray-300 hover:text-royal-gold transition-colors">
                  +91-80-1234-5678
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-royal-gold flex-shrink-0" />
                <a href="mailto:admissions@crestwood.edu.in" className="text-gray-300 hover:text-royal-gold transition-colors">
                  admissions@crestwood.edu.in
                </a>
              </div>
            </div>
          </div>

          {/* Mini Contact Form */}
          {/* <div>
            <h4 className="font-playfair font-semibold text-lg mb-6">Get In Touch</h4>
            <MiniForm theme="dark" />
            <div className="flex space-x-4 mt-6">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-royal-red transition-colors duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div> */}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Crestwood International School. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0">
            Designed with excellence in mind.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;