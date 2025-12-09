import React, { useState } from 'react';
import { Menu, X, Stethoscope, Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { NAVIGATION_LINKS } from '../constants';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer" onClick={() => window.location.hash = '/'}>
            <Stethoscope className="h-8 w-8 text-med-teal-600 mr-2" />
            <div>
              <h1 className="text-xl font-bold text-med-blue-900 leading-none">Gesundheitspflege</h1>
              <span className="text-xs text-med-teal-600 font-semibold tracking-wider">STELLENANGEBOTE</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.path}
                href={`#${link.path}`}
                className="text-gray-600 hover:text-med-teal-600 font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href="#/jobs" className="bg-med-teal-600 hover:bg-med-teal-700 text-white px-5 py-2 rounded-full font-medium transition-colors">
              Job finden
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-med-teal-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.path}
                href={`#${link.path}`}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-med-teal-600 hover:bg-med-teal-50"
              >
                {link.label}
              </a>
            ))}
            <a
               href="#/jobs"
               onClick={() => setIsOpen(false)}
               className="block w-full text-center mt-4 bg-med-teal-600 text-white px-3 py-3 rounded-md font-bold"
            >
              Jetzt Job finden
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-med-blue-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center mb-4">
              <Stethoscope className="h-6 w-6 text-med-teal-500 mr-2" />
              <span className="text-lg font-bold">Gesundheitspflege</span>
            </div>
            <p className="text-med-blue-50 text-sm leading-relaxed mb-4">
              Die spezialisierte Stellenbörse für das Gesundheitswesen. Wir verbinden Kompetenz mit Menschlichkeit.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-med-blue-50 hover:text-med-teal-500"><Facebook size={20} /></a>
              <a href="#" className="text-med-blue-50 hover:text-med-teal-500"><Twitter size={20} /></a>
              <a href="#" className="text-med-blue-50 hover:text-med-teal-500"><Linkedin size={20} /></a>
              <a href="#" className="text-med-blue-50 hover:text-med-teal-500"><Instagram size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-med-teal-100">Für Bewerber</h3>
            <ul className="space-y-2 text-sm text-med-blue-50">
              <li><a href="#/jobs" className="hover:text-white">Jobs suchen</a></li>
              <li><a href="#/bewerber" className="hover:text-white">Karrieretipps</a></li>
              <li><a href="#/bewerber" className="hover:text-white">Gehaltsvergleich</a></li>
              <li><a href="#" className="hover:text-white">Lebenslauf-Check</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-med-teal-100">Für Arbeitgeber</h3>
            <ul className="space-y-2 text-sm text-med-blue-50">
              <li><a href="#/arbeitgeber" className="hover:text-white">Stelleanzeige schalten</a></li>
              <li><a href="#/arbeitgeber" className="hover:text-white">Preisliste</a></li>
              <li><a href="#/arbeitgeber" className="hover:text-white">Recruiting-Lösungen</a></li>
              <li><a href="#" className="hover:text-white">Partner werden</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-med-teal-100">Kontakt</h3>
            <ul className="space-y-3 text-sm text-med-blue-50">
              <li className="flex items-center"><MapPin size={16} className="mr-2" /> Musterstraße 123, 10115 Berlin</li>
              <li className="flex items-center"><Phone size={16} className="mr-2" /> 030 12345678</li>
              <li className="flex items-center"><Mail size={16} className="mr-2" /> kontakt@gesundheitspflege.de</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-med-blue-800 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-med-blue-200">
          <p>&copy; {new Date().getFullYear()} Gesundheitspflege-Stellenangebote.de. Alle Rechte vorbehalten.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#/impressum" className="hover:text-white">Impressum</a>
            <a href="#" className="hover:text-white">Datenschutz</a>
            <a href="#" className="hover:text-white">AGB</a>
          </div>
        </div>
      </div>
    </footer>
  );
};