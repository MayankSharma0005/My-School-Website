'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, AlertCircle, Check } from 'lucide-react';
import { schoolData } from '@/data/schoolData';

interface ContactFormInputs {
  name: string;
  phone: string;
  email: string;
  inquiryType: string;
  message: string;
}

export default function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInputs>();

  const onSubmit = async (data: ContactFormInputs) => {
    // Simulate minor delay for validation animation
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // Construct structured WhatsApp message
    const message = `*NEW CONTACT INQUIRY - N.S. ACADEMY*
----------------------------------
*Contact Details:*
• Name: ${data.name}
• Phone: ${data.phone}
• Email: ${data.email}
• Subject: ${data.inquiryType}

*Message:*
"${data.message}"
----------------------------------
Submitted via Website Contact Form.`;

    const whatsappNumber = '919711616553'; // Contact office number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Redirect to WhatsApp in a new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setIsSubmitted(true);
    reset();
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-background">
      {/* Decorative vectors */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none z-0" />
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-primary bg-primary/10 uppercase">
            Contact Us
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-primary tracking-tight leading-tight">
            We&apos;d Love to Hear From You
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-muted-text font-sans leading-relaxed">
            Have questions about admission guidelines, fee structures, transport loops, or events? Get in touch with us.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Contact details & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Address Box */}
              <div className="p-5 rounded-school border border-card-border bg-card-bg backdrop-blur-md flex items-start space-x-3">
                <MapPin className="text-primary mt-1 flex-shrink-0" size={18} />
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-xs sm:text-sm text-foreground">Address</h4>
                  <p className="text-xs text-muted-text leading-relaxed font-sans">
                    {schoolData.contact.address}
                    <br />
                    {schoolData.contact.cityStateZip}
                  </p>
                </div>
              </div>

              {/* Office Numbers */}
              <div className="p-5 rounded-school border border-card-border bg-card-bg backdrop-blur-md flex items-start space-x-3">
                <Phone className="text-primary mt-1 flex-shrink-0" size={18} />
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-xs sm:text-sm text-foreground">Phone Office</h4>
                  <p className="text-xs text-muted-text font-sans">
                    <a href={`tel:${schoolData.contact.phoneOffice}`} className="hover:text-primary transition-colors block">
                      {schoolData.contact.phoneOffice}
                    </a>
                    <a href={`tel:${schoolData.contact.phoneAdmission}`} className="hover:text-primary transition-colors block mt-0.5">
                      {schoolData.contact.phoneAdmission}
                    </a>
                  </p>
                </div>
              </div>

              {/* Email Address */}
              <div className="p-5 rounded-school border border-card-border bg-card-bg backdrop-blur-md flex items-start space-x-3">
                <Mail className="text-primary mt-1 flex-shrink-0" size={18} />
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-xs sm:text-sm text-foreground">Email Office</h4>
                  <p className="text-xs text-muted-text font-sans truncate">
                    <a href={`mailto:${schoolData.contact.email}`} className="hover:text-primary transition-colors block">
                      {schoolData.contact.email}
                    </a>
                  </p>
                </div>
              </div>

              {/* Office Hours */}
              <div className="p-5 rounded-school border border-card-border bg-card-bg backdrop-blur-md flex items-start space-x-3">
                <Clock className="text-primary mt-1 flex-shrink-0" size={18} />
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-xs sm:text-sm text-foreground">Office Hours</h4>
                  <div className="text-[10px] text-muted-text font-sans leading-normal">
                    <p>{schoolData.contact.officeHoursWeekdays.split(': ')[1]}</p>
                    <p className="mt-0.5">Sat: {schoolData.contact.officeHoursSaturday.split(': ')[1]}</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Google Map Box */}
            <div className="relative">
              <div className="absolute -inset-2 bg-gradient-to-tr from-primary/5 to-secondary/5 rounded-school-lg blur-sm pointer-events-none" />
              <div className="relative rounded-school-lg border border-card-border overflow-hidden shadow-md aspect-[16/9] w-full">
                <iframe
                  src={schoolData.contact.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="N.S. Academy Google Map Location"
                />
              </div>
            </div>
          </div>

          {/* Right Side: Form Card */}
          <div className="lg:col-span-7 relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-secondary/10 rounded-school-lg blur-lg pointer-events-none" />
            <div className="relative p-6 sm:p-10 rounded-school-lg border border-card-border bg-card-bg backdrop-blur-md shadow-premium">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="contact-form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="space-y-2 mb-8">
                      <h3 className="font-display font-extrabold text-2xl text-foreground">
                        Send Us a Message
                      </h3>
                      <p className="text-xs text-muted-text font-sans">
                        Have queries? Fill the form below and we will get back to you inside 24 hours.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                      {/* Name & Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-foreground font-sans">Your Name</label>
                          <input
                            type="text"
                            placeholder="Your full name"
                            {...register('name', { required: 'Name is required' })}
                            className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors ${
                              errors.name ? 'border-red-500' : 'border-card-border'
                            }`}
                          />
                          {errors.name && (
                            <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                              <AlertCircle size={10} />
                              <span>{errors.name.message}</span>
                            </span>
                          )}
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-foreground font-sans">Phone Number</label>
                          <input
                            type="tel"
                            placeholder="+91 XXXXX XXXXX"
                            {...register('phone', {
                              required: 'Phone number is required',
                              pattern: {
                                value: /^[0-9+\s-]{10,15}$/,
                                message: 'Invalid phone format',
                              },
                            })}
                            className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors ${
                              errors.phone ? 'border-red-500' : 'border-card-border'
                            }`}
                          />
                          {errors.phone && (
                            <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                              <AlertCircle size={10} />
                              <span>{errors.phone.message}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Email */}
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-foreground font-sans">Email Address</label>
                        <input
                          type="email"
                          placeholder="your@email.com"
                          {...register('email', {
                            required: 'Email address is required',
                            pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: 'Invalid email address',
                            },
                          })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors ${
                            errors.email ? 'border-red-500' : 'border-card-border'
                          }`}
                        />
                        {errors.email && (
                          <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                            <AlertCircle size={10} />
                            <span>{errors.email.message}</span>
                          </span>
                        )}
                      </div>

                      {/* Subject inquiry type */}
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-foreground font-sans">Inquiry Subject</label>
                        <select
                          {...register('inquiryType', { required: 'Please select a topic' })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors ${
                            errors.inquiryType ? 'border-red-500' : 'border-card-border'
                          }`}
                        >
                          <option value="">Select a topic</option>
                          <option value="Admission Inquiry">Admission Inquiry</option>
                          <option value="Fee Structure">Fee Structure</option>
                          <option value="Academic Query">Academic Query</option>
                          <option value="Complaint / Suggestion">Complaint / Suggestion</option>
                          <option value="Event Information">Event Information</option>
                          <option value="Other">Other</option>
                        </select>
                        {errors.inquiryType && (
                          <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                            <AlertCircle size={10} />
                            <span>{errors.inquiryType.message}</span>
                          </span>
                        )}
                      </div>

                      {/* Message text */}
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-foreground font-sans">Your Message</label>
                        <textarea
                          placeholder="Write your message here..."
                          rows={4}
                          {...register('message', { required: 'Message body is required' })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors resize-none ${
                            errors.message ? 'border-red-500' : 'border-card-border'
                          }`}
                        />
                        {errors.message && (
                          <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                            <AlertCircle size={10} />
                            <span>{errors.message.message}</span>
                          </span>
                        )}
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 px-6 rounded-xl bg-primary text-white font-sans font-bold text-sm hover:bg-primary-dark transition-colors duration-200 flex items-center justify-center space-x-2 cursor-pointer shadow-md disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        ) : (
                          <>
                            <span>Send Message Inquiry</span>
                            <Send size={14} />
                          </>
                        )}
                      </button>
                    </form>

                    {/* Quick Instagram link footer inside form card */}
                    <div className="mt-6 pt-6 border-t border-card-border/60 flex items-center justify-center">
                      <a
                        href={schoolData.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-gradient-to-tr from-pink-500/10 to-purple-500/10 border border-pink-500/20 hover:from-pink-500/20 hover:to-purple-500/20 text-foreground font-sans text-xs font-bold transition-all duration-300"
                      >
                        <svg className="w-3.5 h-3.5 fill-current text-pink-500 animate-pulse" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                        <span>Follow Us on Instagram</span>
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-12 px-4 space-y-6 flex flex-col items-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-950/40 text-green-500 flex items-center justify-center shadow-inner animate-bounce">
                      <Check size={32} strokeWidth={3} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display font-extrabold text-2xl text-foreground">
                        Inquiry Received!
                      </h3>
                      <p className="text-sm text-muted-text font-sans leading-relaxed max-w-sm">
                        Thank you for reaching out. Your message has been logged. An officer from our office desk will contact you via email or phone within **24 hours** to address your questions.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl border border-card-border bg-card-bg hover:bg-primary/5 text-xs font-bold text-foreground font-sans transition-colors duration-200"
                    >
                      Send Another Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
