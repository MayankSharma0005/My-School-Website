'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, GraduationCap } from 'lucide-react';
import { schoolData } from '@/data/schoolData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary text-white overflow-hidden shadow-lg">
                {schoolData.general.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={schoolData.general.logoUrl}
                    alt={schoolData.general.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <GraduationCap size={28} />
                )}
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl tracking-tight text-white">
                  {schoolData.general.shortName}
                </span>
                <span className="text-[10px] font-sans font-medium text-slate-400 uppercase tracking-widest leading-none">
                  {schoolData.general.affiliation}
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Committed to academic excellence, moral integrity, and holistic development. Nurturing the leaders of tomorrow through values-based education.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-[#1877f2] text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href={schoolData.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-pink-600 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-red-600 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="YouTube"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163c-.272-1.016-1.047-1.816-2.062-2.087C19.613 3.5 12 3.5 12 3.5s-7.613 0-9.436.576c-1.015.271-1.79 1.071-2.062 2.087C0 7.986 0 12 0 12s0 4.014.502 5.837c.272 1.016 1.047 1.816 2.062 2.087 1.823.576 9.436.576 9.436.576s7.613 0 9.436-.576c1.015-.271 1.79-1.071 2.062-2.087C24 16.014 24 12 24 12s0-4.014-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-[#000000] text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Twitter"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Directory */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-white text-lg tracking-wide border-b border-slate-800 pb-2">
              Quick Directory
            </h3>
            <ul className="space-y-3 font-sans text-sm">
              {[
                { name: 'Home Page', href: '#home' },
                { name: 'About Our School', href: '#about' },
                { name: 'Academic Curriculums', href: '#academics' },
                { name: 'Admissions & Forms', href: '#admissions' },
                { name: 'Campus Facilities', href: '#facilities' },
                { name: 'Photo Gallery', href: '#gallery' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-primary transition-colors duration-200 block py-0.5 hover:translate-x-1 transform transition-transform"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-white text-lg tracking-wide border-b border-slate-800 pb-2">
              Contact Office
            </h3>
            <ul className="space-y-4 font-sans text-sm text-slate-400">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <span>
                  {schoolData.contact.address}
                  <br />
                  {schoolData.contact.cityStateZip}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-primary flex-shrink-0" />
                <a href={`tel:${schoolData.contact.phoneAdmission}`} className="hover:text-primary transition-colors">
                  {schoolData.contact.phoneAdmission}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-primary flex-shrink-0" />
                <a href={`mailto:${schoolData.contact.email}`} className="hover:text-primary transition-colors">
                  {schoolData.contact.email}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Clock size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <div className="text-xs">
                  <p>{schoolData.contact.officeHoursWeekdays}</p>
                  <p className="mt-1">{schoolData.contact.officeHoursSaturday}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter / Notifications */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-white text-lg tracking-wide border-b border-slate-800 pb-2">
              Stay Notified
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Subscribe to our monthly newsletter to receive announcements, academic circulars, and event logs.
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 font-sans text-sm focus:outline-none focus:border-primary transition-all duration-300 pr-12"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg bg-primary hover:bg-primary-dark text-white flex items-center justify-center transition-all duration-200"
                aria-label="Subscribe"
              >
                <Send size={16} />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-green-400 font-sans mt-2 animate-pulse">
                ✓ Subscribed! You will now receive school announcements.
              </p>
            )}
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between font-sans text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {schoolData.general.name}. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-primary transition-colors">Downloads</a>
            <a href="#" className="hover:text-primary transition-colors">Careers</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
