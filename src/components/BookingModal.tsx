import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Calendar, Users, Bed, Mail, Phone, User, MessageSquare } from 'lucide-react';
import { Button } from './ui/Button';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom?: string;
}

export function BookingModal({ isOpen, onClose, selectedRoom }: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    checkin: '',
    checkout: '',
    guests: '1 Guest',
    room: selectedRoom || 'Standard Deluxe Room',
    requests: '',
  });

  React.useEffect(() => {
    if (selectedRoom) {
      setFormData(prev => ({ ...prev, room: selectedRoom }));
    }
  }, [selectedRoom]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone Number is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.checkin) newErrors.checkin = 'Check-in date is required';
    if (!formData.checkout) newErrors.checkout = 'Check-out date is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      checkin: '',
      checkout: '',
      guests: '1 Guest',
      room: 'Standard Deluxe Room',
      requests: '',
    });
    setErrors({});
    onClose();
  };

  const handleReturnHome = () => {
    handleReset();
    const homeEl = document.querySelector('#home');
    if (homeEl) {
      homeEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white text-[#1C1410] border border-amber-900/15 shadow-2xl dark:bg-gradient-to-br dark:from-[#2F2119] dark:via-[#241912] dark:to-[#180E09] dark:border-gold-500/35 dark:text-[#FDFBF7] rounded-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col my-auto transition-colors duration-300"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-amber-900/10 dark:border-gold-500/20 bg-amber-50/50 dark:bg-[#241912]/80">
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#8C6D15] dark:text-gold-400 uppercase block mb-1">
                  Miracle Hotel Addis Ababa
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#1C1410] dark:text-[#FDFBF7]">
                  {isSubmitted ? 'Reservation Confirmed' : 'Book Your Deluxe Stay'}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#4A3B32] dark:text-[#FDFBF7]/80 hover:text-[#1C1410] dark:hover:text-[#FDFBF7] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 overflow-y-auto">
              {isSubmitted ? (
                <div className="text-center py-6 space-y-6">
                  <div className="w-20 h-20 bg-amber-500/10 border border-amber-500/30 text-[#967417] dark:text-gold-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={48} />
                  </div>
                  <div>
                    <h4 className="font-serif text-3xl text-[#1C1410] dark:text-[#FDFBF7] mb-3">
                      ✅ Booking Request Sent Successfully
                    </h4>
                    <p className="text-[#4A3B32] dark:text-[#FDFBF7]/90 max-w-md mx-auto leading-relaxed text-base">
                      Thank you for choosing <strong>Miracle Hotel Addis Ababa</strong>. We have received your booking request for <strong>{formData.room}</strong>.
                    </p>
                    <p className="text-sm text-[#8C6D15] dark:text-gold-400 font-medium mt-2">
                      Our reservation team will contact you shortly to confirm your reservation.
                    </p>
                  </div>

                  <div className="bg-amber-50/60 border border-amber-900/15 dark:bg-[#1F1510] dark:border-gold-500/25 p-5 rounded-xl text-left max-w-md mx-auto space-y-2 text-sm">
                    <div className="flex justify-between border-b border-amber-900/10 dark:border-gold-500/15 pb-2">
                      <span className="text-[#4A3B32] dark:text-[#FDFBF7]/70">Guest Name:</span>
                      <span className="font-medium text-[#1C1410] dark:text-[#FDFBF7]">{formData.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-amber-900/10 dark:border-gold-500/15 pb-2">
                      <span className="text-[#4A3B32] dark:text-[#FDFBF7]/70">Dates:</span>
                      <span className="font-medium text-[#1C1410] dark:text-[#FDFBF7]">{formData.checkin} to {formData.checkout}</span>
                    </div>
                    <div className="flex justify-between border-b border-amber-900/10 dark:border-gold-500/15 pb-2">
                      <span className="text-[#4A3B32] dark:text-[#FDFBF7]/70">Guests:</span>
                      <span className="font-medium text-[#1C1410] dark:text-[#FDFBF7]">{formData.guests}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#4A3B32] dark:text-[#FDFBF7]/70">Phone:</span>
                      <span className="font-medium text-[#1C1410] dark:text-[#FDFBF7]">{formData.phone}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <Button onClick={handleReturnHome} className="w-full sm:w-auto">
                      Return Home
                    </Button>
                    <Button variant="outline" onClick={handleReset} className="w-full sm:w-auto">
                      Close Window
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2 flex items-center gap-2">
                        <User size={16} className="text-[#967417] dark:text-gold-400" /> Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg transition-colors bg-white text-[#1C1410] placeholder-[#8C7A70] dark:bg-[#1E130D] dark:text-[#FDFBF7] dark:placeholder-[#FDFBF7]/50 ${
                          errors.name ? 'border-red-500' : 'border-amber-900/20 dark:border-gold-500/30 focus:border-gold-500'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2 flex items-center gap-2">
                        <Phone size={16} className="text-[#967417] dark:text-gold-400" /> Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg transition-colors bg-white text-[#1C1410] placeholder-[#8C7A70] dark:bg-[#1E130D] dark:text-[#FDFBF7] dark:placeholder-[#FDFBF7]/50 ${
                          errors.phone ? 'border-red-500' : 'border-amber-900/20 dark:border-gold-500/30 focus:border-gold-500'
                        }`}
                        placeholder="+251 91 234 5678"
                      />
                      {errors.phone && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2 flex items-center gap-2">
                      <Mail size={16} className="text-[#967417] dark:text-gold-400" /> Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg transition-colors bg-white text-[#1C1410] placeholder-[#8C7A70] dark:bg-[#1E130D] dark:text-[#FDFBF7] dark:placeholder-[#FDFBF7]/50 ${
                        errors.email ? 'border-red-500' : 'border-amber-900/20 dark:border-gold-500/30 focus:border-gold-500'
                      }`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.email}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="checkin" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2 flex items-center gap-2">
                        <Calendar size={16} className="text-[#967417] dark:text-gold-400" /> Check-in Date *
                      </label>
                      <input
                        type="date"
                        id="checkin"
                        value={formData.checkin}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg transition-colors bg-white text-[#1C1410] dark:bg-[#1E130D] dark:text-[#FDFBF7] [color-scheme:light] dark:[color-scheme:dark] ${
                          errors.checkin ? 'border-red-500' : 'border-amber-900/20 dark:border-gold-500/30 focus:border-gold-500'
                        }`}
                      />
                      {errors.checkin && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.checkin}</p>}
                    </div>

                    <div>
                      <label htmlFor="checkout" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2 flex items-center gap-2">
                        <Calendar size={16} className="text-[#967417] dark:text-gold-400" /> Check-out Date *
                      </label>
                      <input
                        type="date"
                        id="checkout"
                        value={formData.checkout}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg transition-colors bg-white text-[#1C1410] dark:bg-[#1E130D] dark:text-[#FDFBF7] [color-scheme:light] dark:[color-scheme:dark] ${
                          errors.checkout ? 'border-red-500' : 'border-amber-900/20 dark:border-gold-500/30 focus:border-gold-500'
                        }`}
                      />
                      {errors.checkout && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.checkout}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="guests" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2 flex items-center gap-2">
                        <Users size={16} className="text-[#967417] dark:text-gold-400" /> Number of Guests
                      </label>
                      <select
                        id="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-amber-900/20 dark:border-gold-500/30 rounded-lg transition-colors bg-white text-[#1C1410] dark:bg-[#1E130D] dark:text-[#FDFBF7]"
                      >
                        <option className="bg-white text-[#1C1410] dark:bg-[#1E130D] dark:text-[#FDFBF7]">1 Guest</option>
                        <option className="bg-white text-[#1C1410] dark:bg-[#1E130D] dark:text-[#FDFBF7]">2 Guests</option>
                        <option className="bg-white text-[#1C1410] dark:bg-[#1E130D] dark:text-[#FDFBF7]">3 Guests</option>
                        <option className="bg-white text-[#1C1410] dark:bg-[#1E130D] dark:text-[#FDFBF7]">4+ Guests</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="room" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2 flex items-center gap-2">
                        <Bed size={16} className="text-[#967417] dark:text-gold-400" /> Room Type
                      </label>
                      <select
                        id="room"
                        value={formData.room}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-amber-900/20 dark:border-gold-500/30 rounded-lg transition-colors bg-white text-[#1C1410] dark:bg-[#1E130D] dark:text-[#FDFBF7]"
                      >
                        <option className="bg-white text-[#1C1410] dark:bg-[#1E130D] dark:text-[#FDFBF7]">Standard Deluxe Room</option>
                        <option className="bg-white text-[#1C1410] dark:bg-[#1E130D] dark:text-[#FDFBF7]">Executive Suite</option>
                        <option className="bg-white text-[#1C1410] dark:bg-[#1E130D] dark:text-[#FDFBF7]">Family Suite</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="requests" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2 flex items-center gap-2">
                      <MessageSquare size={16} className="text-[#967417] dark:text-gold-400" /> Special Requests
                    </label>
                    <textarea
                      id="requests"
                      rows={3}
                      value={formData.requests}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-amber-900/20 dark:border-gold-500/30 rounded-lg transition-colors bg-white text-[#1C1410] placeholder-[#8C7A70] dark:bg-[#1E130D] dark:text-[#FDFBF7] dark:placeholder-[#FDFBF7]/50"
                      placeholder="Airport pick up time, dietary needs, extra pillows..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Submit Reservation Request
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
