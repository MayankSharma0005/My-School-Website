'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FlaskConical, Laptop, Trees, Music, Palette, Cpu, Heart } from 'lucide-react';
import { schoolData } from '@/data/schoolData';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  BookOpen,
  FlaskConical,
  Laptop,
  Trees,
  Music,
  Palette,
  Cpu,
  Heart,
};

export default function FacilitiesSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 90,
        damping: 15,
      },
    },
  };

  return (
    <section id="facilities" className="py-24 relative overflow-hidden bg-gradient-to-b from-blue-50/50 to-white dark:from-slate-900/20 dark:to-transparent">
      {/* Decorative vectors */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none z-0" />
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-primary bg-primary/10 uppercase">
            Facilities
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-primary tracking-tight leading-tight">
            Explore Campus Infrastructure
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-muted-text font-sans leading-relaxed">
            We provide specialized resource centers and spaces designed to support research, visual creation, performing arts, and physical fitness.
          </p>
        </div>

        {/* Facilities Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {schoolData.facilities.map((facility, index) => {
            const IconComponent = iconMap[facility.icon] || BookOpen;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group relative h-full"
              >
                {/* Background glow hover effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-tr from-primary to-secondary rounded-school opacity-0 group-hover:opacity-100 blur-xs transition-opacity duration-300 pointer-events-none z-0" />
                
                {/* Card Container */}
                <div className="relative z-10 h-full p-6 rounded-school border border-card-border bg-card-bg backdrop-blur-md hover:shadow-premium transition-all duration-300 flex flex-col items-center text-center justify-between">
                  <div className="space-y-4 flex flex-col items-center">
                    {/* Animated Icon Container */}
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 dark:bg-primary/20 text-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                      <IconComponent size={24} />
                    </div>
                    {/* Content */}
                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-base sm:text-lg text-foreground group-hover:text-primary transition-colors duration-200">
                        {facility.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-text font-sans leading-relaxed">
                        {facility.description}
                      </p>
                    </div>
                  </div>

                  {/* Micro decoration dot */}
                  <div className="w-2 h-2 rounded-full bg-slate-200 dark:bg-slate-800 mt-6 group-hover:scale-150 group-hover:bg-secondary transition-all duration-300" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
