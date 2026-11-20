'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, ChevronLeft, ChevronRight, FolderOpen, Image as ImageIcon,
  Video, CalendarDays, ArrowLeft, Play, Download,
} from 'lucide-react';
import { schoolData, EventAlbum, MediaItem } from '@/data/schoolData';

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────
function isYouTube(url: string) {
  return url.includes('youtube.com/embed') || url.includes('youtu.be');
}

// ─────────────────────────────────────────────────────────────────────────────
// Lightbox
// ─────────────────────────────────────────────────────────────────────────────
function Lightbox({
  items,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  items: MediaItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const item = items[index];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex flex-col bg-black/95 backdrop-blur-md p-4 sm:p-8"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <span className="text-slate-400 text-xs sm:text-sm font-sans">
          {index + 1} / {items.length} —{' '}
          <span className="text-white capitalize">{item.title}</span>
        </span>
        <div className="flex items-center space-x-2">
          {/* Download button — only for non-YouTube items */}
          {!isYouTube(item.url) && (
            <a
              href={item.url}
              download
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-primary/20 border border-primary/40 text-primary hover:bg-primary hover:text-white transition-colors text-xs font-semibold cursor-pointer"
              title="Download"
            >
              <Download size={15} />
              <span className="hidden sm:inline">Download</span>
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Main stage */}
      <div className="flex-grow flex items-center justify-center relative">
        {/* Prev */}
        <button
          type="button"
          onClick={onPrev}
          className="absolute left-0 sm:left-4 z-20 p-3 rounded-full bg-slate-900/70 border border-slate-800 text-white hover:bg-primary transition-colors cursor-pointer hidden sm:flex"
          aria-label="Previous"
        >
          <ChevronLeft size={24} />
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="max-h-[72vh] w-full flex items-center justify-center"
          >
            {item.type === 'video' ? (
              isYouTube(item.url) ? (
                <iframe
                  src={item.url}
                  title={item.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full max-w-3xl aspect-video rounded-2xl border border-slate-800"
                />
              ) : (
                // eslint-disable-next-line jsx-a11y/media-has-caption
                <video
                  src={item.url}
                  controls
                  className="max-h-[72vh] max-w-full rounded-2xl border border-slate-800 shadow-2xl"
                />
              )
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.url}
                alt={item.title}
                className="max-h-[72vh] max-w-full object-contain rounded-2xl shadow-2xl border border-slate-800"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Next */}
        <button
          type="button"
          onClick={onNext}
          className="absolute right-0 sm:right-4 z-20 p-3 rounded-full bg-slate-900/70 border border-slate-800 text-white hover:bg-primary transition-colors cursor-pointer hidden sm:flex"
          aria-label="Next"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Mobile arrows */}
      <div className="flex justify-center space-x-6 sm:hidden pt-4 shrink-0">
        <button type="button" onClick={onPrev} className="p-3 rounded-full bg-slate-900 border border-slate-800 text-white cursor-pointer" aria-label="Previous">
          <ChevronLeft size={18} />
        </button>
        <button type="button" onClick={onNext} className="p-3 rounded-full bg-slate-900 border border-slate-800 text-white cursor-pointer" aria-label="Next">
          <ChevronRight size={18} />
        </button>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Album Grid Card
// ─────────────────────────────────────────────────────────────────────────────
function AlbumCard({ album, onClick }: { album: EventAlbum; onClick: () => void }) {
  const photoCount = album.media.filter(m => m.type === 'image').length;
  const videoCount = album.media.filter(m => m.type === 'video').length;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className="cursor-pointer group relative rounded-2xl overflow-hidden border border-slate-700/60 bg-slate-800/50 shadow-md hover:shadow-2xl hover:border-primary/50 transition-all duration-300"
    >
      {/* Cover image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={album.coverUrl}
        alt={album.eventName}
        loading="lazy"
        className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

      {/* Folder tag */}
      <div
        className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-white text-[10px] font-bold tracking-wider uppercase flex items-center space-x-1 shadow-md"
        style={{ backgroundColor: album.folderColor + 'dd' }}
      >
        <FolderOpen size={11} />
        <span>{album.folder}</span>
      </div>

      {/* Media count badge */}
      <div className="absolute top-3 right-3 flex space-x-1">
        {photoCount > 0 && (
          <span className="flex items-center space-x-1 px-2 py-0.5 rounded-lg bg-black/60 text-white text-[10px] font-semibold">
            <ImageIcon size={10} />
            <span>{photoCount}</span>
          </span>
        )}
        {videoCount > 0 && (
          <span className="flex items-center space-x-1 px-2 py-0.5 rounded-lg bg-black/60 text-yellow-400 text-[10px] font-semibold">
            <Video size={10} />
            <span>{videoCount}</span>
          </span>
        )}
      </div>

      {/* Bottom caption */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="font-display font-bold text-sm text-white leading-snug line-clamp-2">
          {album.eventName}
        </h3>
        <div className="flex items-center space-x-1 mt-1">
          <CalendarDays size={11} className="text-slate-400" />
          <span className="text-slate-400 text-[11px]">{album.date}</span>
        </div>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Album Detail View (inside-album media grid)
// ─────────────────────────────────────────────────────────────────────────────
function AlbumDetailView({
  album,
  onBack,
}: {
  album: EventAlbum;
  onBack: () => void;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const navigate = (dir: 'prev' | 'next') => {
    if (lightboxIndex === null) return;
    const len = album.media.length;
    setLightboxIndex(dir === 'prev'
      ? (lightboxIndex - 1 + len) % len
      : (lightboxIndex + 1) % len);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.3 }}
    >
      {/* Back button + album title */}
      <div className="flex items-center justify-between mb-8 gap-3 flex-wrap">
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700 text-xs font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>All Albums</span>
          </button>
          <div>
            <h3 className="font-display font-bold text-lg text-white leading-tight">
              {album.eventName}
            </h3>
            <div className="flex items-center space-x-2 mt-0.5">
              <span
                className="px-2 py-0.5 rounded-md text-white text-[10px] font-bold uppercase"
                style={{ backgroundColor: album.folderColor + 'cc' }}
              >
                {album.folder}
              </span>
              <span className="text-slate-500 text-xs">{album.date}</span>
              <span className="text-slate-600 text-xs">·</span>
              <span className="text-slate-500 text-xs">{album.media.length} items</span>
            </div>
          </div>
        </div>

        {/* Download All — only works for local/self-hosted files */}
        <div className="flex items-center space-x-2">
          <span className="text-slate-500 text-xs hidden sm:inline">Download individual files from lightbox →</span>
          <a
            href={album.coverUrl}
            download
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-primary/20 border border-primary/40 text-primary hover:bg-primary hover:text-white text-xs font-semibold transition-colors cursor-pointer"
            title="Download cover photo"
          >
            <Download size={14} />
            <span>Cover Photo</span>
          </a>
        </div>
      </div>

      {/* Media grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {album.media.map((item, idx) => (
          <div
            key={item.id}
            className="break-inside-avoid relative overflow-hidden rounded-xl border border-slate-700/60 bg-slate-800/60 group hover:border-primary/40 hover:shadow-xl transition-all duration-300"
          >
            {/* Clickable media area */}
            <div
              onClick={() => setLightboxIndex(idx)}
              className="cursor-pointer"
            >
              {item.type === 'video' ? (
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.thumbnail || item.url.replace('/embed/', '/vi/').replace('?', '/hqdefault.jpg?')}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/30 transition-colors duration-300">
                    <div className="p-3 rounded-full bg-primary/90 text-white shadow-lg">
                      <Play size={22} fill="white" />
                    </div>
                  </div>
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              )}
            </div>

            {/* Bottom action bar — title + download */}
            <div className="flex items-center justify-between px-3 py-2 bg-slate-900/80 border-t border-slate-700/50">
              <p className="text-slate-300 text-xs font-medium truncate flex-1 mr-2">
                {item.title}
              </p>
              <div className="flex items-center space-x-1 shrink-0">
                {item.type === 'video' && (
                  <span className="flex items-center space-x-0.5 text-yellow-400 text-[10px] font-bold mr-1">
                    <Video size={10} />
                    <span>Video</span>
                  </span>
                )}
                {!isYouTube(item.url) && (
                  <a
                    href={item.url}
                    download
                    onClick={e => e.stopPropagation()}
                    className="p-1.5 rounded-lg bg-primary/15 hover:bg-primary text-primary hover:text-white transition-colors cursor-pointer"
                    title="Download"
                    aria-label="Download"
                  >
                    <Download size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            items={album.media}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onPrev={() => navigate('prev')}
            onNext={() => navigate('next')}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Section
// ─────────────────────────────────────────────────────────────────────────────
export default function EventGallerySection() {
  const [activeFolder, setActiveFolder] = useState<string>('All');
  const [openAlbum, setOpenAlbum] = useState<EventAlbum | null>(null);

  const albums = schoolData.eventAlbums;

  // Build unique folder list
  const folders = useMemo(() => {
    const unique = Array.from(new Set(albums.map(a => a.folder)));
    return ['All', ...unique];
  }, [albums]);

  const filtered = activeFolder === 'All'
    ? albums
    : albums.filter(a => a.folder === activeFolder);

  return (
    <section id="event-gallery" className="py-24 relative overflow-hidden bg-slate-900 text-white">
      {/* Decorative */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.07),transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-slate-800" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-primary bg-primary/20 border border-primary/20 uppercase">
            Event Albums
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
            Class-Wise Photo & Video Albums
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed">
            Browse school event memories organised by class. Click any album to view photos and videos from that event.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {openAlbum ? (
            <AlbumDetailView
              key="detail"
              album={openAlbum}
              onBack={() => setOpenAlbum(null)}
            />
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Folder Filter Tabs */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
                {folders.map(folder => (
                  <button
                    key={folder}
                    type="button"
                    onClick={() => setActiveFolder(folder)}
                    className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                      activeFolder === folder
                        ? 'bg-primary text-white shadow-md'
                        : 'bg-slate-800/60 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <FolderOpen size={13} />
                    <span>{folder}</span>
                  </button>
                ))}
              </div>

              {/* Albums Grid */}
              {filtered.length === 0 ? (
                <div className="text-center py-16 text-slate-500 text-sm">
                  No albums found in this folder yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filtered.map(album => (
                    <AlbumCard
                      key={album.id}
                      album={album}
                      onClick={() => setOpenAlbum(album)}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
