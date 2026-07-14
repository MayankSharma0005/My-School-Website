'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ClipboardList, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';
import { schoolData } from '@/data/schoolData';

interface AdmissionFormInputs {
  firstName: string;
  lastName: string;
  dob: string;
  gender: string;
  applyingClass: string;
  fatherName: string;
  motherName: string;
  phone: string;
  email: string;
  address: string;
  previousSchool?: string;
}

export default function AdmissionSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdmissionFormInputs>();

  const onSubmit = async (data: AdmissionFormInputs) => {
    // Simulate minor delay for validation animation
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // Construct structured WhatsApp message
    const message = `*NEW ADMISSION INQUIRY - N.S. ACADEMY*
----------------------------------
*Student Details:*
• Name: ${data.firstName} ${data.lastName}
• DOB: ${data.dob}
• Gender: ${data.gender}
• Class Applying For: ${data.applyingClass}

*Parent Details:*
• Father's Name: ${data.fatherName}
• Mother's Name: ${data.motherName}
• Phone: ${data.phone}
• Email: ${data.email}
• Address: ${data.address}
${data.previousSchool ? `• Previous School: ${data.previousSchool}` : ''}
----------------------------------
Submitted via Website Admission Form.`;

    const whatsappNumber = '919711616553'; // Admissions phone number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Redirect to WhatsApp in a new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setIsSubmitted(true);
    reset();
  };

  return (
    <section id="admissions" className="py-24 relative overflow-hidden bg-background">
      {/* Decorative vectors */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none z-0" />
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[450px] h-[450px] bg-secondary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Information & Timeline */}
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-primary bg-primary/10 uppercase">
                Admissions 2026–27
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-primary tracking-tight leading-tight">
                Begin Your Child&apos;s Journey With Us
              </h2>
              <div className="w-12 h-1 bg-primary rounded-full" />
              <p className="text-sm sm:text-base text-muted-text font-sans leading-relaxed">
                Admissions are currently open for Grades Nursery through VIII. Join the N.S. Academy family and set your child on the path to excellence.
              </p>
            </div>

            {/* Timeline */}
            <div className="space-y-6">
              <h3 className="font-display font-bold text-lg text-foreground flex items-center space-x-2">
                <ClipboardList size={20} className="text-primary" />
                <span>Admission Process Timeline</span>
              </h3>
              
              <div className="relative pl-8 space-y-8 border-l border-slate-200 dark:border-slate-800 ml-3 py-2">
                {schoolData.admissionSteps.map((step) => (
                  <div key={step.step} className="relative group">
                    {/* Circle Indicator */}
                    <div className="absolute -left-[45px] top-0 w-8 h-8 rounded-full border-2 border-primary bg-background text-primary flex items-center justify-center font-display text-sm font-extrabold group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                      {step.step}
                    </div>
                    
                    {/* Timeline Content */}
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors duration-200">
                        {step.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-muted-text font-sans leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Required Documents */}
            <div className="p-6 rounded-school border border-card-border bg-card-bg/60 backdrop-blur-md space-y-4">
              <h3 className="font-display font-bold text-base text-foreground flex items-center space-x-2">
                <CheckCircle2 size={18} className="text-secondary-dark dark:text-secondary" />
                <span>Required Certificates & Documents</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans text-xs sm:text-sm text-muted-text">
                {schoolData.requiredDocuments.map((doc, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <Check size={16} className="text-secondary-dark dark:text-secondary mt-0.5 flex-shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Side: Form Card */}
          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-secondary/10 rounded-school-lg blur-lg pointer-events-none" />
            <div className="relative p-6 sm:p-10 rounded-school-lg border border-card-border bg-card-bg backdrop-blur-md shadow-premium">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="space-y-2 mb-8">
                      <h3 className="font-display font-extrabold text-2xl text-foreground">
                        Online Admission Form
                      </h3>
                      <p className="text-xs text-muted-text font-sans">
                        Please fill in the application form carefully. We will contact you within 2 working days.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                      {/* Name fields */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-foreground font-sans">First Name</label>
                          <input
                            type="text"
                            placeholder="Student's first name"
                            {...register('firstName', { required: 'First name is required' })}
                            className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors ${
                              errors.firstName ? 'border-red-500' : 'border-card-border'
                            }`}
                          />
                          {errors.firstName && (
                            <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                              <AlertCircle size={10} />
                              <span>{errors.firstName.message}</span>
                            </span>
                          )}
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-foreground font-sans">Last Name</label>
                          <input
                            type="text"
                            placeholder="Student's last name"
                            {...register('lastName', { required: 'Last name is required' })}
                            className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors ${
                              errors.lastName ? 'border-red-500' : 'border-card-border'
                            }`}
                          />
                          {errors.lastName && (
                            <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                              <AlertCircle size={10} />
                              <span>{errors.lastName.message}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* DOB & Gender */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-foreground font-sans">Date of Birth</label>
                          <input
                            type="date"
                            {...register('dob', { required: 'Date of birth is required' })}
                            className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors ${
                              errors.dob ? 'border-red-500' : 'border-card-border'
                            }`}
                          />
                          {errors.dob && (
                            <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                              <AlertCircle size={10} />
                              <span>{errors.dob.message}</span>
                            </span>
                          )}
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-foreground font-sans">Gender</label>
                          <select
                            {...register('gender', { required: 'Gender selection is required' })}
                            className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors ${
                              errors.gender ? 'border-red-500' : 'border-card-border'
                            }`}
                          >
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                          {errors.gender && (
                            <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                              <AlertCircle size={10} />
                              <span>{errors.gender.message}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Applying Class */}
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-foreground font-sans">Applying for Class</label>
                        <select
                          {...register('applyingClass', { required: 'Class selection is required' })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors ${
                            errors.applyingClass ? 'border-red-500' : 'border-card-border'
                          }`}
                        >
                          <option value="">Select Class</option>
                          <option value="Nursery">Nursery</option>
                          <option value="KG">KG</option>
                          <option value="Class I">Class I</option>
                          <option value="Class II">Class II</option>
                          <option value="Class III">Class III</option>
                          <option value="Class IV">Class IV</option>
                          <option value="Class V">Class V</option>
                          <option value="Class VI">Class VI</option>
                          <option value="Class VII">Class VII</option>
                          <option value="Class VIII">Class VIII</option>
                        </select>
                        {errors.applyingClass && (
                          <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                            <AlertCircle size={10} />
                            <span>{errors.applyingClass.message}</span>
                          </span>
                        )}
                      </div>

                      {/* Father & Mother names */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-foreground font-sans">Father&apos;s Name</label>
                          <input
                            type="text"
                            placeholder="Father's full name"
                            {...register('fatherName', { required: 'Father name is required' })}
                            className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors ${
                              errors.fatherName ? 'border-red-500' : 'border-card-border'
                            }`}
                          />
                          {errors.fatherName && (
                            <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                              <AlertCircle size={10} />
                              <span>{errors.fatherName.message}</span>
                            </span>
                          )}
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-foreground font-sans">Mother&apos;s Name</label>
                          <input
                            type="text"
                            placeholder="Mother's full name"
                            {...register('motherName', { required: 'Mother name is required' })}
                            className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors ${
                              errors.motherName ? 'border-red-500' : 'border-card-border'
                            }`}
                          />
                          {errors.motherName && (
                            <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                              <AlertCircle size={10} />
                              <span>{errors.motherName.message}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Phone & Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-foreground font-sans">Contact Number</label>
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
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-foreground font-sans">Email Address</label>
                          <input
                            type="email"
                            placeholder="guardian@email.com"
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
                      </div>

                      {/* Address */}
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-foreground font-sans">Residential Address</label>
                        <textarea
                          placeholder="Complete local address with Pin Code"
                          rows={3}
                          {...register('address', { required: 'Residential address is required' })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors resize-none ${
                            errors.address ? 'border-red-500' : 'border-card-border'
                          }`}
                        />
                        {errors.address && (
                          <span className="text-[10px] text-red-500 flex items-center space-x-1 mt-1 font-sans font-medium">
                            <AlertCircle size={10} />
                            <span>{errors.address.message}</span>
                          </span>
                        )}
                      </div>

                      {/* Previous School */}
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-foreground font-sans">Previous School & City (Optional)</label>
                        <input
                          type="text"
                          placeholder="Name of previous school"
                          {...register('previousSchool')}
                          className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-background/50 text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 px-6 rounded-xl bg-primary text-white font-sans font-bold text-sm hover:bg-primary-dark transition-colors duration-200 flex items-center justify-center space-x-2 cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        ) : (
                          <>
                            <span>Submit Application Form</span>
                            <ChevronRight size={16} />
                          </>
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-12 px-4 space-y-6 flex flex-col items-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-950/40 text-green-500 flex items-center justify-center shadow-inner">
                      <Check size={32} strokeWidth={3} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display font-extrabold text-2xl text-foreground">
                        Application Submitted!
                      </h3>
                      <p className="text-sm text-muted-text font-sans leading-relaxed max-w-sm">
                        Thank you for applying. Your inquiry has been registered. Our admissions desk will review your details and contact you via phone or email within **2 working days** to schedule the physical document verification and assessment.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl border border-card-border bg-card-bg hover:bg-primary/5 text-xs font-bold text-foreground font-sans transition-colors duration-200"
                    >
                      Fill Another Form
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
