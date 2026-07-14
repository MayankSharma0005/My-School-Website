'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Award, BookOpen, FlaskConical, Laptop, Activity, ShieldCheck, Bus } from 'lucide-react';
import { schoolData } from '@/data/schoolData';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Monitor,
  Award,
  BookOpen,
  FlaskConical,
  Laptop,
  Activity,
  ShieldCheck,
  Bus,
};

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-blue-50/50 to-white dark:from-slate-900/20 dark:to-transparent">
      {/* Decorative vectors */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-primary bg-primary/10 uppercase">
            Why Choose Us
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-primary tracking-tight leading-tight">
            Our Core Environment & Facilities
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-muted-text font-sans leading-relaxed">
            We provide a modern ecosystem designed to foster intellectual growth, practical creativity, physical health, and emotional safety.
          </p>
        </div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {schoolData.whyChooseUs.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Award;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group relative"
              >
                {/* Background glow hover effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-tr from-primary to-secondary rounded-school opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300 pointer-events-none z-0" />
                
                {/* Card Container */}
                <div className="relative z-10 h-full p-8 rounded-school border border-card-border bg-card-bg backdrop-blur-md shadow-sm hover:shadow-premium group-hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-6">
                    {/* Icon Box */}
                    <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <IconComponent size={22} />
                    </div>
                    {/* Content */}
                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-200">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-text font-sans leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Micro Decoration */}
                  <div className="w-8 h-1 bg-slate-200 dark:bg-slate-800 rounded-full mt-6 group-hover:w-full group-hover:bg-primary transition-all duration-300" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
