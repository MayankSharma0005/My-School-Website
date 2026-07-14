'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, GraduationCap, Award } from 'lucide-react';
import { schoolData } from '@/data/schoolData';

export default function FacultySection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 90,
        damping: 15,
      },
    },
  };

  return (
    <section id="faculty" className="py-24 relative overflow-hidden bg-background">
      {/* Decorative blurs */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-primary bg-primary/10 uppercase">
            Our Faculty
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-primary tracking-tight leading-tight">
            Meet Our Dedicated Educators
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-muted-text font-sans leading-relaxed">
            A team of highly qualified mentors, academic counselors, and subject specialists devoted to grooming global citizens.
          </p>
        </div>

        {/* Faculty Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {schoolData.faculty.map((teacher) => (
            <motion.div
              key={teacher.id}
              variants={cardVariants}
              className="group relative"
            >
              {/* Decorative Frame */}
              <div className="absolute -inset-0.5 bg-gradient-to-tr from-primary to-secondary rounded-school opacity-0 group-hover:opacity-100 blur-xs transition-opacity duration-300 pointer-events-none z-0" />

              {/* Card Container */}
              <div className="relative z-10 h-full overflow-hidden rounded-school border border-card-border bg-card-bg backdrop-blur-md hover:shadow-premium transition-all duration-300 flex flex-col justify-between">
                
                {/* Photo Header */}
                <div className="relative aspect-square w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={teacher.imageUrl}
                    alt={teacher.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Floating credentials */}
                  <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-sans font-bold bg-slate-950/80 backdrop-blur-md text-white border border-slate-700/50">
                      <GraduationCap size={10} className="mr-1" />
                      <span>{teacher.qualification.split(',')[0]}</span>
                    </span>
                  </div>
                  {/* Hover dark screen */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                    <a
                      href="#"
                      className="w-10 h-10 rounded-xl bg-white text-slate-900 hover:bg-[#0077b5] hover:text-white flex items-center justify-center transition-all duration-200"
                      aria-label="LinkedIn"
                    >
                      <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-xl bg-white text-slate-900 hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-200"
                      aria-label="Email"
                    >
                      <Mail size={18} />
                    </a>
                  </div>
                </div>

                {/* Content details */}
                <div className="p-6 space-y-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-sans font-bold text-primary uppercase tracking-widest leading-none">
                      {teacher.subject}
                    </span>
                    <h3 className="font-display font-bold text-lg text-foreground mt-1">
                      {teacher.name}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-muted-text font-sans flex items-start space-x-2 leading-normal">
                    <Award size={16} className="text-secondary-dark dark:text-secondary mt-0.5 flex-shrink-0" />
                    <span>{teacher.qualification}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
