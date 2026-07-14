'use client';

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { schoolData, TestimonialItem } from '@/data/schoolData';

export default function TestimonialsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  // Autoplay Logic
  useEffect(() => {
    if (!emblaApi) return;
    const intervalId = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);
    return () => clearInterval(intervalId);
  }, [emblaApi]);

  const getRoleColor = (role: TestimonialItem['role']) => {
    switch (role) {
      case 'Parent': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'Student': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      default: return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
    }
  };

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-blue-50/50 to-white dark:from-slate-900/20 dark:to-transparent">
      {/* Decorative vector grid */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none z-0" />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-primary bg-primary/10 uppercase">
            Testimonials
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-primary tracking-tight leading-tight">
            What Our Community Says
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-muted-text font-sans leading-relaxed">
            Read direct feedback and reviews from parents, current students, and our graduated alumni.
          </p>
        </div>

        {/* Carousel Viewport */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Big Quote Icon background */}
          <div className="absolute -top-10 -left-10 text-primary/5 pointer-events-none hidden sm:block">
            <Quote size={120} strokeWidth={3} />
          </div>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {schoolData.testimonials.map((item) => (
                <div key={item.id} className="flex-[0_0_100%] min-w-0 px-4 sm:px-8">
                  <div className="p-8 sm:p-12 rounded-school-lg border border-card-border bg-card-bg backdrop-blur-md shadow-premium relative space-y-6">
                    
                    {/* Stars and Role Badge */}
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-1 text-secondary">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} size={16} fill="currentColor" />
                        ))}
                      </div>
                      <span className={`inline-flex px-3 py-0.5 rounded-full text-xs font-sans font-bold uppercase border ${getRoleColor(item.role)}`}>
                        {item.role}
                      </span>
                    </div>

                    {/* Review text */}
                    <p className="text-base sm:text-lg italic text-muted-text font-sans leading-relaxed">
                      &ldquo;{item.feedback}&rdquo;
                    </p>

                    {/* Reviewer signature */}
                    <div className="pt-2 border-t border-card-border/60">
                      <h4 className="font-display font-extrabold text-sm sm:text-base text-foreground">
                        {item.name}
                      </h4>
                      <p className="text-xs text-muted-text font-medium mt-0.5">
                        Verified {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Left Arrow Button */}
          <button
            onClick={scrollPrev}
            className="absolute -left-4 sm:-left-16 top-1/2 -translate-y-1/2 p-3 rounded-full bg-card-bg border border-card-border text-foreground hover:bg-primary hover:text-white transition-all duration-300 shadow-md cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={scrollNext}
            className="absolute -right-4 sm:-right-16 top-1/2 -translate-y-1/2 p-3 rounded-full bg-card-bg border border-card-border text-foreground hover:bg-primary hover:text-white transition-all duration-300 shadow-md cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Index Dots */}
        <div className="flex justify-center space-x-2 mt-8">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === selectedIndex ? 'bg-primary w-6' : 'bg-slate-300 dark:bg-slate-700'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
