'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { ChevronRight, ArrowDownCircle } from 'lucide-react';
import { schoolData } from '@/data/schoolData';

export default function HeroSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
    <section id="home" className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-slate-950 text-white">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
        >
          <source src="/make_a_animated_school_image_o.mp4" type="video/mp4" />
        </video>
        {/* Dynamic Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/70 z-10" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-slate-950/80 z-10 pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow flex items-center pt-28 pb-12 w-full">
        <div className="max-w-3xl space-y-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-slate-700/60 bg-slate-900/60 backdrop-blur-md text-xs font-semibold tracking-wider text-secondary uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span>{schoolData.general.udiseCode}</span>
          </motion.div>

          {/* Heading */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white"
            >
              {schoolData.general.slogan.split('. ').map((part, i) => (
                <span key={i} className="block">
                  {part}
                  {i === 0 && <span className="text-secondary">.</span>}
                </span>
              ))}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-lg sm:text-xl text-slate-300 font-sans leading-relaxed text-balance"
            >
              Where every child discovers their potential. A nurturing environment built on academic excellence, moral values, and holistic growth for the leaders of tomorrow.
            </motion.p>
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <a
              href="#admissions"
              onClick={(e) => handleScrollTo(e, '#admissions')}
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-primary text-white font-sans font-bold text-base hover:bg-primary-dark shadow-xl hover:shadow-primary/30 transition-all duration-300 group hover:-translate-y-0.5"
            >
              Apply Online
              <ChevronRight size={18} className="ml-1 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#about"
              onClick={(e) => handleScrollTo(e, '#about')}
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl border border-slate-700/60 bg-slate-900/40 backdrop-blur-md text-white font-sans font-bold text-base hover:bg-slate-900/80 transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore Campus
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Scroll Indicator & Statistics Strip */}
      <div className="relative z-20 w-full bg-gradient-to-t from-slate-950 to-transparent pt-12 pb-8 sm:pb-16 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Scroll Down Button */}
          <div className="flex justify-center mb-8">
            <a
              href="#about"
              onClick={(e) => handleScrollTo(e, '#about')}
              className="text-slate-400 hover:text-white transition-colors duration-300 animate-bounce"
              aria-label="Scroll Down"
            >
              <ArrowDownCircle size={28} />
            </a>
          </div>

          {/* Counters Grid */}
          <div
            ref={ref}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 px-6 sm:px-12 rounded-3xl border border-slate-800 bg-slate-900/40 backdrop-blur-lg"
          >
            {schoolData.stats.map((stat, index) => (
              <div key={index} className="text-center space-y-1">
                <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-secondary flex items-center justify-center">
                  {inView ? (
                    <CountUp
                      start={0}
                      end={stat.number}
                      duration={2.5}
                      separator=","
                    />
                  ) : (
                    <span>0</span>
                  )}
                  <span>{stat.suffix}</span>
                </div>
                <div className="text-xs sm:text-sm font-sans font-semibold tracking-wider text-slate-400 uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
