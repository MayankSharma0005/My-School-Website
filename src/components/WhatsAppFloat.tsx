'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function WhatsAppFloat() {
  const number = '919711616553'; // Admissions WhatsApp contact from original site
  const message = encodeURIComponent('Hello! I would like to know more about N.S. Academy admissions.');
  const url = `https://wa.me/${number}?text=${message}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:shadow-[#25D366]/30 hover:scale-105 cursor-pointer select-none"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      whileHover={{ y: -3 }}
    >
      {/* Pulse Beacon Effect */}
      <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping pointer-events-none" />

      {/* WhatsApp SVG Icon */}
      <svg className="w-7 h-7 fill-current relative z-10" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.517 2.266 2.27 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.66.986 3.288 1.48 4.888 1.48 5.539 0 10.046-4.51 10.049-10.05.002-2.684-1.043-5.207-2.946-7.11C16.726 1.57 14.2 .526 11.52.524c-5.542 0-10.048 4.509-10.052 10.05-.001 1.838.487 3.633 1.414 5.216L1.838 22.24l6.577-1.722c-1.637.954-3.32 1.344-4.838 1.344zM16.513 13.9c-.272-.136-1.614-.796-1.863-.887-.25-.091-.43-.136-.61.136-.18.272-.7.887-.859 1.068-.159.182-.318.205-.59.069-.272-.136-1.15-.424-2.19-1.353-.809-.722-1.355-1.614-1.514-1.886-.159-.271-.017-.419.119-.554.122-.122.272-.318.408-.477.136-.159.182-.272.272-.454.09-.181.045-.341-.022-.477-.068-.136-.61-1.47-.836-2.014-.22-.53-.44-.454-.61-.463-.159-.009-.34-.009-.523-.009s-.477.068-.727.34c-.25.272-.954.932-.954 2.27 0 1.34.977 2.635 1.113 2.817.136.182 1.922 2.934 4.66 4.113 1.554.668 2.505.864 3.398.73.992-.15 1.614-.682 1.841-1.34.228-.659.228-1.228.16-1.34-.069-.113-.25-.181-.523-.318z" />
      </svg>
    </motion.a>
  );
}
