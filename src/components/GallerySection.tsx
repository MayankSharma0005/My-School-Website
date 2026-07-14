'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Layers, Eye } from 'lucide-react';
import { schoolData, GalleryItem } from '@/data/schoolData';

export default function GallerySection() {
  const [filter, setFilter] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'campus', label: 'Campus' },
    { id: 'events', label: 'Events' },
    { id: 'sports', label: 'Sports' },
    { id: 'classrooms', label: 'Classrooms' },
    { id: 'celebrations', label: 'Celebrations' },
  ];

  // Filter gallery items
  const filteredItems = filter === 'all'
    ? schoolData.gallery
    : schoolData.gallery.filter(item => item.category === filter);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (lightboxIndex === null) return;
    
    let newIndex = direction === 'prev' ? lightboxIndex - 1 : lightboxIndex + 1;
    
    if (newIndex < 0) {
      newIndex = filteredItems.length - 1;
    } else if (newIndex >= filteredItems.length) {
      newIndex = 0;
    }
    
    setLightboxIndex(newIndex);
  };

  return (
    <section id="gallery" className="py-24 relative overflow-hidden bg-slate-900 text-white">
      {/* Decorative vectors */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.08),transparent)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-slate-800" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-primary bg-primary/20 border border-primary/20 uppercase">
            Gallery
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
            Memories From Our School Life
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed">
            A visual showcase of our cultural programs, sports activities, campus infrastructure, and daily academic life.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setFilter(cat.id);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-sans font-semibold transition-colors duration-200 ${
                filter === cat.id
                  ? 'bg-primary text-white'
                  : 'bg-slate-800/60 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* CSS Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 w-full">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => openLightbox(index)}
                className="break-inside-avoid relative overflow-hidden rounded-school border border-slate-800 bg-slate-800/40 backdrop-blur-md cursor-pointer group shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300"
              >
                {/* Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto object-cover rounded-school group-hover:scale-[1.03] transition-transform duration-500"
                />
                
                {/* Glassy Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="space-y-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center space-x-1.5 text-xs text-secondary font-semibold uppercase tracking-wider">
                      <Layers size={12} />
                      <span>{item.category}</span>
                    </div>
                    <h3 className="font-display font-bold text-base text-white flex items-center justify-between">
                      <span>{item.title}</span>
                      <Eye size={18} className="text-primary-light" />
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-black/95 backdrop-blur-md p-4 sm:p-8"
          >
            {/* Lightbox Topbar */}
            <div className="flex items-center justify-between text-white relative z-10">
              <span className="font-sans text-xs sm:text-sm font-semibold text-slate-400">
                Photo {lightboxIndex + 1} of {filteredItems.length} — Category:{' '}
                <span className="text-secondary capitalize">
                  {filteredItems[lightboxIndex].category}
                </span>
              </span>
              <button
                onClick={closeLightbox}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Lightbox Main Stage */}
            <div className="flex-grow flex items-center justify-between relative max-w-5xl mx-auto w-full">
              {/* Prev Button */}
              <button
                onClick={() => navigateLightbox('prev')}
                className="absolute left-4 z-20 p-3 rounded-full bg-slate-900/60 border border-slate-800/80 text-white hover:bg-primary transition-all duration-200 cursor-pointer hidden sm:flex"
                aria-label="Previous"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Main Image Frame */}
              <div className="w-full flex items-center justify-center p-4">
                <motion.div
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="max-h-[70vh] relative shadow-2xl rounded-2xl overflow-hidden border border-slate-800"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={filteredItems[lightboxIndex].url}
                    alt={filteredItems[lightboxIndex].title}
                    className="max-w-full max-h-[70vh] object-contain rounded-2xl"
                  />
                </motion.div>
              </div>

              {/* Next Button */}
              <button
                onClick={() => navigateLightbox('next')}
                className="absolute right-4 z-20 p-3 rounded-full bg-slate-900/60 border border-slate-800/80 text-white hover:bg-primary transition-all duration-200 cursor-pointer hidden sm:flex"
                aria-label="Next"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Lightbox Bottom Caption */}
            <div className="text-center pb-4 relative z-10 max-w-2xl mx-auto space-y-4">
              <h4 className="font-display font-extrabold text-lg sm:text-xl text-white">
                {filteredItems[lightboxIndex].title}
              </h4>
              
              {/* Mobile Arrows */}
              <div className="flex justify-center space-x-6 sm:hidden">
                <button
                  onClick={() => navigateLightbox('prev')}
                  className="p-3 rounded-full bg-slate-900 border border-slate-800 text-white flex items-center justify-center cursor-pointer"
                  aria-label="Previous"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => navigateLightbox('next')}
                  className="p-3 rounded-full bg-slate-900 border border-slate-800 text-white flex items-center justify-center cursor-pointer"
                  aria-label="Next"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
