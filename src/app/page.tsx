import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import AcademicsSection from '@/components/AcademicsSection';
import AdmissionSection from '@/components/AdmissionSection';
import NoticesSection from '@/components/NoticesSection';
import GallerySection from '@/components/GallerySection';
import EventGallerySection from '@/components/EventGallerySection';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <WhyChooseUs />
        <AcademicsSection />
        <AdmissionSection />
        <NoticesSection />
        <GallerySection />
        <EventGallerySection />
        <TestimonialsCarousel />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
