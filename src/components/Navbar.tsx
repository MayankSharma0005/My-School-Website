'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, GraduationCap } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { schoolData } from '@/data/schoolData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Academics', href: '#academics' },
    { name: 'Admissions', href: '#admissions' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Events', href: '#notices' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 shadow-md glass-nav'
          : 'py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Info */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center space-x-3 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-white overflow-hidden shadow-md group-hover:scale-105 transition-transform duration-300">
              {schoolData.general.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={schoolData.general.logoUrl}
                  alt={schoolData.general.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <GraduationCap size={24} />
              )}
            </div>
            <div className="flex flex-col">
              <span className={`font-display font-extrabold text-lg sm:text-xl tracking-tight transition-colors duration-300 ${
                scrolled ? 'text-foreground' : 'text-white'
              }`}>
                {schoolData.general.name}
              </span>
              <span className={`text-[10px] font-sans font-medium uppercase tracking-widest leading-none transition-colors duration-300 ${
                scrolled ? 'text-muted-text' : 'text-white/70'
              }`}>
                {schoolData.general.slogan}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-3 py-2 rounded-lg font-sans font-medium text-sm transition-all duration-200 ${
                  scrolled
                    ? 'text-foreground/80 hover:text-primary hover:bg-primary/5'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons (Toggle & Apply Now) */}
          <div className="hidden xl:flex items-center space-x-4">
            <button
              type="button"
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-colors duration-150 ${
                scrolled
                  ? 'border-card-border bg-card-bg hover:bg-primary/5 text-foreground hover:text-primary'
                  : 'border-white/20 bg-white/10 hover:bg-white/20 text-white'
              }`}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} className="pointer-events-none" /> : <Moon size={18} className="pointer-events-none" />}
            </button>
            <a
              href="#admissions"
              onClick={(e) => handleLinkClick(e, '#admissions')}
              className="px-5 py-2.5 rounded-xl bg-primary text-white font-sans font-semibold text-sm hover:bg-primary-dark shadow-md hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 transition-all duration-200"
            >
              Apply Now
            </a>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex xl:hidden items-center space-x-2.5 relative z-50">
            <button
              type="button"
              onClick={toggleTheme}
              className={`w-12 h-12 rounded-xl border transition-colors duration-75 flex items-center justify-center cursor-pointer select-none active:text-primary active:bg-primary/5 ${
                scrolled
                  ? 'border-card-border bg-card-bg text-foreground'
                  : 'border-white/20 bg-white/10 text-white active:bg-white/20'
              }`}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} className="pointer-events-none" /> : <Moon size={20} className="pointer-events-none" />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={`w-12 h-12 rounded-xl border transition-colors duration-75 flex items-center justify-center cursor-pointer select-none active:text-primary active:bg-primary/5 ${
                scrolled
                  ? 'border-card-border bg-card-bg text-foreground'
                  : 'border-white/20 bg-white/10 text-white active:bg-white/20'
              }`}
              aria-label="Open Menu"
            >
              {isOpen ? <X size={22} className="pointer-events-none" /> : <Menu size={22} className="pointer-events-none" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden bg-card-bg border-b border-card-border backdrop-blur-xl mt-3 overflow-hidden shadow-inner"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block px-4 py-3 rounded-xl font-sans font-medium text-base text-foreground/80 hover:text-primary hover:bg-primary/5 transition-all duration-150"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-4">
                <a
                  href="#admissions"
                  onClick={(e) => handleLinkClick(e, '#admissions')}
                  className="block w-full py-3 rounded-xl bg-primary text-white text-center font-sans font-semibold text-base hover:bg-primary-dark shadow-md"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
