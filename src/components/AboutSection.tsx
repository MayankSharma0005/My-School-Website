'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Quote, CheckCircle2 } from 'lucide-react';
import { schoolData } from '@/data/schoolData';

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState('history');

  const activeTabContent = schoolData.aboutTabs.find((t) => t.id === activeTab);

  const getInfraIcon = (text: string) => {
    if (text.includes('Smart')) return '🖥️';
    if (text.includes('Science')) return '🔬';
    if (text.includes('Computer')) return '💻';
    if (text.includes('Library')) return '📚';
    if (text.includes('Sports')) return '🏃';
    if (text.includes('Art')) return '🎨';
    return '🏫';
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background">
      {/* Decorative background grid and shapes */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none z-0" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Side: Visual Showcase */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative group">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary to-secondary rounded-school-lg opacity-10 blur-xl group-hover:opacity-20 transition-all duration-500" />
              
              {/* Illustration Card */}
              <div className="relative overflow-hidden rounded-school-lg border border-card-border bg-slate-900 text-white shadow-premium min-h-[350px] sm:min-h-[400px] flex flex-col justify-between p-8 sm:p-12">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.15),transparent)] pointer-events-none" />
                <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-secondary/10 rounded-full blur-2xl" />

                {/* Header info */}
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary text-3xl font-bold">
                    🏫
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-2xl tracking-tight text-white leading-tight">
                      {schoolData.general.name}
                    </h3>
                    <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">
                      Sector-63, Noida, India
                    </p>
                  </div>
                </div>

                {/* Bottom stats/badge */}
                <div className="flex items-end justify-between mt-12">
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase block">Affiliation</span>
                    <span className="font-display text-sm font-bold text-slate-200 border border-slate-700/60 bg-slate-800/40 px-3 py-1 rounded-full">
                      UP Board Affiliated
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center w-24 h-24 rounded-full border border-secondary/30 bg-secondary/10 backdrop-blur-md text-secondary shadow-lg relative animate-pulse">
                    <span className="font-display text-2xl font-black">10+</span>
                    <span className="text-[9px] font-sans font-bold uppercase tracking-wider leading-none">Years</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Mini Info list */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-school border border-card-border bg-card-bg backdrop-blur-md">
                <span className="text-2xl mb-2 block">🎓</span>
                <h4 className="font-display font-bold text-sm text-foreground">Established</h4>
                <p className="text-xs text-muted-text mt-1">Founding Year {schoolData.general.established}</p>
              </div>
              <div className="p-5 rounded-school border border-card-border bg-card-bg backdrop-blur-md">
                <span className="text-2xl mb-2 block">🏆</span>
                <h4 className="font-display font-bold text-sm text-foreground">Recognition</h4>
                <p className="text-xs text-muted-text mt-1">Elite Regional Ranking</p>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Content */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-primary bg-primary/10 uppercase mb-4">
                About Us
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-primary tracking-tight leading-tight">
                Shaping Tomorrow&apos;s Leaders Since 2017
              </h2>
              <div className="w-12 h-1 bg-primary rounded-full mt-4" />
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl border border-card-border bg-card-bg/60 backdrop-blur-md max-w-max">
              {schoolData.aboutTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-sans font-semibold transition-all duration-300 relative ${
                    activeTab === tab.id
                      ? 'text-white'
                      : 'text-muted-text hover:text-foreground hover:bg-primary/5'
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute inset-0 bg-primary rounded-xl z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.title}</span>
                </button>
              ))}
            </div>

            {/* Tab Panels */}
            <div className="min-h-[220px] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  {activeTab === 'principles' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeTabContent?.content.map((principle, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 rounded-xl bg-primary/5 border border-primary/10">
                          <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
                          <span className="text-sm font-sans font-semibold text-foreground">{principle}</span>
                        </div>
                      ))}
                    </div>
                  ) : activeTab === 'infra' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeTabContent?.content.map((item, index) => {
                        const icon = getInfraIcon(item);
                        const [title, desc] = item.split(': ');
                        return (
                          <div key={index} className="p-4 rounded-xl bg-card-bg border border-card-border">
                            <div className="flex items-center space-x-2">
                              <span className="text-xl">{icon}</span>
                              <h4 className="font-display font-bold text-sm text-foreground">{title.replace(/[^\w\s\s+]/g, '').trim()}</h4>
                            </div>
                            <p className="text-xs text-muted-text mt-1.5 leading-relaxed">{desc}</p>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    activeTabContent?.content.map((para, index) => (
                      <p
                        key={index}
                        className="text-sm sm:text-base text-muted-text leading-relaxed font-sans"
                      >
                        {para}
                      </p>
                    ))
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Principal Message Box */}
        <div className="mt-20 relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-secondary/10 to-primary/10 rounded-school-lg blur-lg pointer-events-none" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-12 rounded-school-lg border border-card-border bg-card-bg backdrop-blur-md shadow-premium">
            
            {/* Principal Quote Icon */}
            <div className="absolute top-6 right-8 text-primary/10 pointer-events-none hidden sm:block">
              <Quote size={80} strokeWidth={4} />
            </div>

            {/* Principal Avatar */}
            <div className="lg:col-span-3 flex justify-center lg:justify-start">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-2 border-secondary shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={schoolData.principalMessage.avatarUrl}
                  alt={schoolData.principalMessage.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Principal Content */}
            <div className="lg:col-span-9 space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-secondary">Leadership Message</span>
                <h3 className="font-display font-bold text-lg text-foreground">
                  A Message from our Principal
                </h3>
              </div>
              <p className="text-sm sm:text-base italic text-muted-text leading-relaxed font-sans">
                {schoolData.principalMessage.message}
              </p>
              <div className="pt-2">
                <h4 className="font-display font-extrabold text-sm sm:text-base text-foreground leading-tight">
                  {schoolData.principalMessage.name}
                </h4>
                <p className="text-xs text-muted-text font-medium mt-0.5">
                  {schoolData.principalMessage.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
