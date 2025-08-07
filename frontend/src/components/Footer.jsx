import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="lara-brown text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative">
                <span className="logo-font text-4xl font-bold text-lara-gold">L</span>
                <div className="absolute -top-2 -right-1 w-6 h-6 border-2 border-lara-gold rounded-full border-b-transparent"></div>
                <div className="absolute -bottom-1 -right-2 flex space-x-1">
                  <div className="w-2 h-4 bg-lara-gold rounded-full transform rotate-12"></div>
                  <div className="w-2 h-4 bg-lara-gold rounded-full transform -rotate-12"></div>
                </div>
              </div>
              <div>
                <div className="text-lg font-bold text-white">Lara's Afro Caribbean Kitchen</div>
                <div className="text-sm text-lara-gold">We Always Serve Delicious Food</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Authentic West African and Caribbean cuisine for all your events. 
              From intimate gatherings to grand celebrations, we deliver unforgettable taste and quality.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-lara-gold hover:text-white transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-lara-gold hover:text-white transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-lara-gold hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lara-gold font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-lara-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-lara-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-lara-gold transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-lara-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/subscription" className="text-gray-300 hover:text-lara-gold transition-colors">
                  Subscribe for Discounts
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lara-gold font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-lara-gold transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="text-gray-300 hover:text-lara-gold transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/tracking" className="text-gray-300 hover:text-lara-gold transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-gray-300 hover:text-lara-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-gray-300 hover:text-lara-gold transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Information */}
        <div className="border-t border-lara-gold mt-8 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Mail className="w-5 h-5 text-lara-gold" />
              <span className="text-gray-300">omolaraolokundun79@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-lara-gold" />
              <div className="text-gray-300">
                <div>07460 838 982</div>
                <div>07411 998 057</div>
              </div>
            </div>
          </div>
          <div className="mt-4 text-center text-lara-gold font-semibold">
            WhatsApp Orders Only
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-lara-gold mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-300 text-sm">
            © 2025 Lara's Afro Caribbean Kitchen. All rights reserved.
          </div>
          <div className="text-gray-300 text-sm mt-2 md:mt-0">
            DESIGNED BY ADEBAYO ADETOLA @ 2025
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

