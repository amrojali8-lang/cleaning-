import React, { useState, useEffect } from 'react';
import { X, Check, Calculator, Calendar, Smile, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BookingSubmission } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function BookingModal({ isOpen, onClose, initialService = '' }: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: initialService || 'residential',
    homeSize: 'medium', // small, medium, large, estate
    frequency: 'bi-weekly', // single, weekly, bi-weekly, monthly
    preferredDate: '',
    notes: '',
  });

  const [estimatedPrice, setEstimatedPrice] = useState(150);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissions, setSubmissions] = useState<BookingSubmission[]>([]);

  // Calculate pricing based on options
  useEffect(() => {
    let base = 100; // Base rate

    // Service tier
    if (formData.serviceType === 'deep') base = 160;
    if (formData.serviceType === 'commercial') base = 250;

    // Home size multiplier
    let sizeMultiplier = 1;
    if (formData.homeSize === 'small') sizeMultiplier = 0.8;
    if (formData.homeSize === 'large') sizeMultiplier = 1.4;
    if (formData.homeSize === 'estate') sizeMultiplier = 2.0;

    // Frequency discount
    let frequencyDiscount = 1; // standard
    if (formData.frequency === 'weekly') frequencyDiscount = 0.82; // 18% off
    if (formData.frequency === 'bi-weekly') frequencyDiscount = 0.88; // 12% off
    if (formData.frequency === 'monthly') frequencyDiscount = 0.93; // 7% off

    const total = Math.round(base * sizeMultiplier * frequencyDiscount);
    setEstimatedPrice(total);
  }, [formData.serviceType, formData.homeSize, formData.frequency]);

  // Handle service type pre-fill when opening
  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, serviceType: initialService }));
    }
  }, [initialService]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newSubmission: BookingSubmission = {
      id: `booking-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      serviceType: formData.serviceType,
      homeSize: formData.homeSize,
      frequency: formData.frequency,
      preferredDate: formData.preferredDate || new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
      notes: formData.notes,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    const updated = [newSubmission, ...submissions];
    setSubmissions(updated);
    localStorage.setItem('a1ecoclean_bookings', JSON.stringify(updated));

    setIsSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      serviceType: 'residential',
      homeSize: 'medium',
      frequency: 'bi-weekly',
      preferredDate: '',
      notes: '',
    });
    setIsSubmitted(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-navy/40 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl z-10 text-slate-800"
          id="booking-modal-container"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-sky-100 bg-sky-50 px-6 py-4">
            <div className="flex items-center gap-2">
              <Calculator className="h-[22px] w-[22px] text-sky-600" />
              <h2 className="text-xl font-bold font-sans text-navy">Get Your Free Live Estimate</h2>
            </div>
            <button
              id="close-booking-modal"
              onClick={onClose}
              className="rounded-full p-1.5 text-slate-400 hover:bg-sky-100 hover:text-navy transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[80vh]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {/* Personal Info */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-navy text-sm uppercase tracking-wider">Contact Info</h3>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1" htmlFor="name">Full Name *</label>
                    <input
                      required
                      type="text"
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1" htmlFor="email">Email Address *</label>
                    <input
                      required
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1" htmlFor="phone">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 000-0000"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1" htmlFor="preferredDate">Preferred Date</label>
                    <input
                      type="date"
                      name="preferredDate"
                      id="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Service Specs */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-navy text-sm uppercase tracking-wider">Service Requirements</h3>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1" htmlFor="serviceType">Type of Cleaning</label>
                    <select
                      name="serviceType"
                      id="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all font-sans"
                    >
                      <option value="residential">Residential Cleaning</option>
                      <option value="deep">Deep & Detailed Cleaning</option>
                      <option value="commercial">Commercial/Office Cleaning</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1" htmlFor="homeSize">Estimated Home/Office Size</label>
                    <select
                      name="homeSize"
                      id="homeSize"
                      value={formData.homeSize}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all font-sans"
                    >
                      <option value="small">Small (Apartment / Under 1,000 sq ft)</option>
                      <option value="medium">Medium (Standard House / 1,000-2,000 sq ft)</option>
                      <option value="large">Large (Large Family Home / 2,000-3,500 sq ft)</option>
                      <option value="estate">Estate (Premium Estate / Over 3,500 sq ft)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1" htmlFor="frequency">Service Frequency</label>
                    <select
                      name="frequency"
                      id="frequency"
                      value={formData.frequency}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all font-sans"
                    >
                      <option value="single">One-Time / As-Needed</option>
                      <option value="weekly">Weekly Cleaning (18% Savings!)</option>
                      <option value="bi-weekly">Bi-Weekly Cleaning (12% Savings!)</option>
                      <option value="monthly">Monthly Custom (7% Savings!)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1" htmlFor="notes">Special Requirements</label>
                    <textarea
                      name="notes"
                      id="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Note down pet details, key entry guides, etc..."
                      rows={2}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all font-sans resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Estimate Calculation Banner */}
              <div className="bg-sky-50 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between border border-sky-100 gap-4 mb-6">
                <div>
                  <span className="text-xs text-sky-700 font-semibold tracking-wide uppercase block">Calculated Instant Estimate</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-3xl font-extrabold text-navy font-sans">${estimatedPrice}</span>
                    <span className="text-xs text-slate-500 font-medium font-sans">/ billing run</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-0.5">*Estimate based on regional averages. Taxes and specific additions are evaluated on arrival.</span>
                </div>
                <div className="flex flex-col gap-1.5 w-full sm:w-auto">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold">
                    <Shield className="h-3.5 w-3.5" />
                    <span>Satisfaction Guaranteed</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Check className="h-3.5 w-3.5 text-sky-500" />
                    <span>Eco-friendly supplies included</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-2 text-sm shadow-md shadow-sky-100 hover:shadow-lg transition-all"
                >
                  Request Quotation
                </button>
              </div>
            </form>
          ) : (
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="p-8 text-center flex flex-col items-center justify-center"
            >
              <div className="h-16 w-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-4 border border-emerald-100">
                <Smile className="h-10 w-10 animate-bounce" />
              </div>
              <h3 className="text-2xl font-bold font-sans text-navy mb-2">Quote Request Received!</h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
                Thank you for reaching out to <strong>A1&nbsp;&nbsp;EcoClean</strong>. We have saved your quotation request.
                Our team will call or email you within a few business hours to finalize key times.
              </p>
              
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 w-full max-w-sm text-left mb-6">
                <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-2">Booking Summary</div>
                <div className="text-sm space-y-1.5">
                  <div className="flex justify-between"><span className="text-slate-400">Client:</span><span className="font-semibold text-navy font-sans">{formData.name}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Cleaning Type:</span><span className="font-semibold capitalize text-navy font-sans">{formData.serviceType}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Home Size:</span><span className="font-semibold capitalize text-navy font-sans">{formData.homeSize}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Preferred Date:</span><span className="font-semibold text-navy font-sans">{formData.preferredDate || 'Next Available'}</span></div>
                  <hr className="border-dashed border-slate-200 my-1.5" />
                  <div className="flex justify-between items-baseline"><span className="text-slate-400">Calculated Rate:</span><span className="text-lg font-bold text-sky-600 font-sans">${estimatedPrice}</span></div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50 transition-colors"
                >
                  New Booking
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg bg-navy hover:bg-navy/95 text-white font-semibold px-6 py-2 text-sm shadow-md transition-all"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
