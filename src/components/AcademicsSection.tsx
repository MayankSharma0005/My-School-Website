'use client';

import React, { useState } from 'react';
import { BookOpen, GraduationCap, ChevronDown, ChevronUp, Check, Play } from 'lucide-react';
import { schoolData } from '@/data/schoolData';
import { motion, AnimatePresence } from 'framer-motion';

export default function AcademicsSection() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    if (expandedCard === id) {
      setExpandedCard(null);
    } else {
      setExpandedCard(id);
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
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
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section id="academics" className="py-24 relative overflow-hidden bg-background">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-secondary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-primary bg-primary/10 uppercase">
            Academics
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-primary tracking-tight leading-tight">
            Academic Curriculums & Grade Structure
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-muted-text font-sans leading-relaxed">
            Our syllabus follows UP Board guidelines, integrated with modern co-curricular activities to support full-spectrum brain development.
          </p>
        </div>

        {/* Academics Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {schoolData.academics.map((program) => {
            const isExpanded = expandedCard === program.id;
            return (
              <motion.div
                key={program.id}
                variants={cardVariants}
                className={`p-8 rounded-school-lg border transition-all duration-300 bg-card-bg backdrop-blur-md shadow-sm relative overflow-hidden ${
                  isExpanded
                    ? 'border-primary shadow-premium ring-1 ring-primary/20'
                    : 'border-card-border hover:border-primary/40'
                }`}
              >
                {/* Visual Accent */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 transition-colors duration-300 ${
                  isExpanded ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-800'
                }`} />

                <div className="space-y-6">
                  {/* Card Header */}
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-secondary/15 text-secondary-dark dark:text-secondary">
                        {program.classes}
                      </span>
                      <h3 className="font-display font-extrabold text-xl sm:text-2xl text-foreground mt-2">
                        {program.title}
                      </h3>
                    </div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isExpanded
                        ? 'bg-primary text-white'
                        : 'bg-primary/5 text-primary'
                    }`}>
                      <GraduationCap size={22} />
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-muted-text font-sans leading-relaxed">
                    {program.description}
                  </p>

                  {/* Toggle Button */}
                  {program.id !== 'pre-primary' && (
                    <button
                      onClick={() => toggleExpand(program.id)}
                      className="inline-flex items-center space-x-2 font-sans font-bold text-sm text-primary hover:text-primary-dark transition-colors duration-200"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'View Curriculum Details'}</span>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  )}

                  {/* Expandable Content Area */}
                  {program.id !== 'pre-primary' && (
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden border-t border-card-border pt-6 mt-4"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {/* Subjects */}
                            <div className="space-y-3">
                              <h4 className="font-display font-bold text-sm text-foreground flex items-center space-x-2">
                                <BookOpen size={16} className="text-primary" />
                                <span>Key Subjects</span>
                              </h4>
                              <ul className="space-y-2 font-sans text-xs sm:text-sm text-muted-text">
                                {program.subjects.map((sub, i) => (
                                  <li key={i} className="flex items-center space-x-2">
                                    <Check size={14} className="text-primary flex-shrink-0" />
                                    <span>{sub}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Activities */}
                            <div className="space-y-3">
                              <h4 className="font-display font-bold text-sm text-foreground flex items-center space-x-2">
                                <Play size={14} className="text-secondary-dark dark:text-secondary fill-current" />
                                <span>Co-Curriculars</span>
                              </h4>
                              <ul className="space-y-2 font-sans text-xs sm:text-sm text-muted-text">
                                {program.activities.map((act, i) => (
                                  <li key={i} className="flex items-center space-x-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0" />
                                    <span>{act}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
