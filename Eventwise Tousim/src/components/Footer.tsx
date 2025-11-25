import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
                <MapPin className="text-white" size={20} />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Eventwise</h3>
                <p className="text-xs">Tamil Nadu Tourism</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Your smart travel companion for discovering amazing events, planning budgets, 
              and exploring the beautiful state of Tamil Nadu.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Home
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-sm hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Events
                </Link>
              </li>
              <li>
                <Link to="/budget" className="text-sm hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Budget Planner
                </Link>
              </li>
              <li>
                <Link to="/chat" className="text-sm hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> AI Assistant
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-sm hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Tourist Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Popular Destinations</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center">
                <span className="mr-2">📍</span> Marina Beach, Chennai
              </li>
              <li className="flex items-center">
                <span className="mr-2">🏛️</span> Mahabalipuram Temples
              </li>
              <li className="flex items-center">
                <span className="mr-2">⛰️</span> Ooty Hill Station
              </li>
              <li className="flex items-center">
                <span className="mr-2">🏖️</span> Pondicherry Beaches
              </li>
              <li className="flex items-center">
                <span className="mr-2">🕉️</span> Madurai Meenakshi Temple
              </li>
              <li className="flex items-center">
                <span className="mr-2">🌊</span> Kanyakumari Sunrise Point
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start text-sm">
                <MapPin size={16} className="mr-2 mt-1 flex-shrink-0 text-primary-400" />
                <span>Chennai, Tamil Nadu, India</span>
              </li>
              <li className="flex items-center text-sm">
                <Phone size={16} className="mr-2 flex-shrink-0 text-primary-400" />
                <span>+91 44 1234 5678</span>
              </li>
              <li className="flex items-center text-sm">
                <Mail size={16} className="mr-2 flex-shrink-0 text-primary-400" />
                <a href="mailto:info@eventwise.in" className="hover:text-primary-400 transition-colors">
                  info@eventwise.in
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-6">
              <h5 className="text-white font-semibold mb-3 text-sm">Follow Us</h5>
              <div className="flex space-x-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-gray-800 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-gray-800 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-gray-800 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-gray-800 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-center md:text-left">
              © {currentYear} Eventwise Tourism. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <a href="#" className="hover:text-primary-400 transition-colors">
                Privacy Policy
              </a>
              <span className="text-gray-600">•</span>
              <a href="#" className="hover:text-primary-400 transition-colors">
                Terms of Service
              </a>
              <span className="text-gray-600">•</span>
              <a href="#" className="hover:text-primary-400 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>

          {/* Government Links */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500 mb-2">Official Tourism Partners</p>
            <div className="flex flex-wrap justify-center gap-4 text-xs">
              <a
                href="https://www.tamilnadutourism.tn.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-400 transition-colors flex items-center"
              >
                Tamil Nadu Tourism <ExternalLink size={12} className="ml-1" />
              </a>
              <span className="text-gray-600">•</span>
              <a
                href="https://incredibleindia.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-400 transition-colors flex items-center"
              >
                Incredible India <ExternalLink size={12} className="ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
