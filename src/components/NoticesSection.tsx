'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Calendar, Megaphone, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { schoolData, NoticeItem } from '@/data/schoolData';

export default function NoticesSection() {
  const [filter, setFilter] = useState<string>('All');
  
  // Dynamic Month & Year state (initialized to live date on mount)
  const [currentMonth, setCurrentMonth] = useState<number>(2); // Fallback March (0-indexed: 2)
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [today, setToday] = useState<{ day: number; month: number; year: number } | null>(null);

  useEffect(() => {
    const now = new Date();
    setCurrentMonth(now.getMonth());
    setCurrentYear(now.getFullYear());
    setToday({
      day: now.getDate(),
      month: now.getMonth(),
      year: now.getFullYear(),
    });
  }, []);

  const handleJumpToToday = () => {
    const now = new Date();
    setCurrentMonth(now.getMonth());
    setCurrentYear(now.getFullYear());
  };

  const categories = ['All', 'Important', 'Exam', 'Event', 'Holiday', 'General'];

  const filteredNotices = filter === 'All'
    ? schoolData.notices
    : schoolData.notices.filter(notice => notice.category === filter);

  const getCategoryColor = (category: NoticeItem['category']) => {
    switch (category) {
      case 'Important': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'Exam': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'Event': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'Holiday': return 'bg-green-500/10 text-green-500 border-green-500/20';
      default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    }
  };

  const handlePrevMonth = () => {
    setCurrentMonth((prev) => {
      if (prev === 0) {
        setCurrentYear((yr) => yr - 1);
        return 11;
      }
      return prev - 1;
    });
  };

  const handleNextMonth = () => {
    setCurrentMonth((prev) => {
      if (prev === 11) {
        setCurrentYear((yr) => yr + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  const shortMonthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const activeMonthShort = shortMonthNames[currentMonth];
  const monthName = new Date(currentYear, currentMonth, 1).toLocaleString('default', { month: 'long' });

  // Native Date calculations for selected month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startDayOffset = new Date(currentYear, currentMonth, 1).getDay();
  
  // Dynamically map events to matching days in active month
  const eventDays: Record<number, { title: string; color: string }[]> = {};
  schoolData.events.forEach((event) => {
    const parts = event.date.trim().split(/\s+/);
    if (parts.length >= 2) {
      const dayNum = parseInt(parts[0], 10);
      const mStr = parts[1]; // e.g. "Mar" or "Apr"
      if (mStr === activeMonthShort) {
        if (!eventDays[dayNum]) {
          eventDays[dayNum] = [];
        }
        eventDays[dayNum].push({ title: event.title, color: event.color });
      }
    }
  });

  return (
    <section id="notices" className="py-24 relative overflow-hidden bg-white dark:bg-[#0d1426]/20">
      {/* Background patterns */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none z-0" />
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-secondary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-primary bg-primary/10 uppercase">
            Notice Board & Events
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-primary tracking-tight leading-tight">
            Announcements & Upcoming Activities
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-muted-text font-sans leading-relaxed">
            Keep track of physical exam schedules, parent-teacher reviews, holiday announcements, and school celebrations.
          </p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Notices Block */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-foreground flex items-center space-x-2">
                <Megaphone size={20} className="text-primary" />
                <span>Notice Board</span>
              </h3>
              
              {/* Category Filter Chips */}
              <div className="flex flex-wrap gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-colors duration-200 ${
                      filter === cat
                        ? 'bg-primary text-white'
                        : 'bg-card-bg border border-card-border text-muted-text hover:text-foreground hover:bg-primary/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Notices List */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              <AnimatePresence mode="wait">
                {filteredNotices.length > 0 ? (
                  filteredNotices.map((notice) => (
                    <motion.div
                      key={notice.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="p-5 rounded-school border border-card-border bg-card-bg backdrop-blur-md hover:shadow-premium transition-all duration-300 flex items-start gap-4"
                    >
                      {/* Date Block */}
                      <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary border border-primary/10 flex-shrink-0">
                        <span className="font-display font-extrabold text-lg leading-none">{notice.date}</span>
                        <span className="text-[10px] font-sans font-bold uppercase mt-1 leading-none">{notice.month}</span>
                      </div>

                      {/* Content */}
                      <div className="space-y-2 flex-grow">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display font-bold text-sm sm:text-base text-foreground leading-snug">
                            {notice.title}
                          </h4>
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase border ${getCategoryColor(notice.category)}`}>
                            {notice.category}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-muted-text font-sans leading-relaxed">
                          {notice.description}
                        </p>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12 text-sm text-muted-text font-sans">
                    No notices available for this category.
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Side: Interactive Calendar & Event Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-foreground flex items-center space-x-2">
                <Calendar size={20} className="text-primary" />
                <span>Event Calendar</span>
              </h3>
              <button
                type="button"
                onClick={handleJumpToToday}
                className="px-2.5 py-1 rounded-md border border-primary/20 bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors cursor-pointer"
              >
                Today
              </button>
            </div>

            {/* Calendar Widget */}
            <div className="p-6 rounded-school-lg border border-card-border bg-card-bg backdrop-blur-md shadow-premium">
              <div className="flex items-center justify-between border-b border-card-border pb-4 mb-4">
                <button 
                  type="button"
                  onClick={handlePrevMonth}
                  className="p-1.5 rounded-lg border border-card-border bg-background hover:bg-primary/5 text-muted-text hover:text-primary transition-colors cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <h4 className="font-display font-bold text-sm sm:text-base text-foreground flex items-center space-x-1.5">
                  <Sparkles size={14} className="text-secondary-dark dark:text-secondary" />
                  <span>{monthName} {currentYear}</span>
                </h4>
                <button 
                  type="button"
                  onClick={handleNextMonth}
                  className="p-1.5 rounded-lg border border-card-border bg-background hover:bg-primary/5 text-muted-text hover:text-primary transition-colors cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-y-2 gap-x-1 text-center font-sans text-xs">
                {/* Labels */}
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                  <div key={day} className="font-semibold text-slate-400 py-1">{day}</div>
                ))}

                {/* Blank slots */}
                {Array.from({ length: startDayOffset }).map((_, idx) => (
                  <div key={`blank-${idx}`} className="py-2" />
                ))}

                {/* Days */}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                  const day = idx + 1;
                  const isToday = today !== null &&
                    day === today.day &&
                    currentMonth === today.month &&
                    currentYear === today.year;
                  const eventInfo = eventDays[day];
                  return (
                    <div
                      key={day}
                      className={`relative py-2 flex items-center justify-center rounded-lg transition-colors cursor-pointer group ${
                        isToday
                          ? 'bg-primary text-white font-extrabold shadow-md ring-2 ring-primary/40'
                          : 'hover:bg-primary/5'
                      }`}
                      title={eventInfo?.map(e => e.title).join(', ')}
                    >
                      <span>{day}</span>
                      {eventInfo && eventInfo.length > 0 && (
                        <span 
                          className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${
                            isToday ? 'bg-white' : ''
                          }`} 
                          style={isToday ? {} : { backgroundColor: eventInfo[0].color }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* List of upcoming events */}
            <div className="p-5 rounded-school border border-card-border bg-card-bg/60 backdrop-blur-md space-y-4">
              <h4 className="font-display font-bold text-sm text-foreground">
                Upcoming School Calendar
              </h4>
              
              <div className="space-y-3">
                {schoolData.events.map((event) => (
                  <div key={event.id} className="flex items-center justify-between text-xs sm:text-sm font-sans">
                    <div className="flex items-center space-x-3">
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: event.color }} />
                      <span className="font-semibold text-foreground">{event.title}</span>
                    </div>
                    <span className="font-bold text-muted-text border border-card-border bg-background/50 px-2 py-0.5 rounded-md">
                      {event.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
