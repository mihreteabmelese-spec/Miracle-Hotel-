import { motion } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';
import { Button } from './ui/Button';

export function Booking() {
  return (
    <section id="booking" className="section-padding bg-[#FAF7F2] dark:bg-[#281f10] text-[#1C1410] dark:text-[#FDFBF7] relative overflow-hidden transition-colors duration-300">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-500/5 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <div className="max-w-5xl mx-auto bg-white border border-amber-900/15 shadow-2xl dark:bg-gradient-to-br dark:from-[#2E2018] dark:to-[#1B110B] dark:border-gold-500/25 rounded-2xl flex flex-col lg:flex-row overflow-hidden">
          
          {/* Info Side with Espresso & Champagne Gradient */}
          <div className="bg-gradient-to-br from-[#2F2119] via-[#221711] to-[#160D08] text-white border-b lg:border-b-0 lg:border-r border-gold-500/20 p-10 lg:p-16 lg:w-2/5 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-serif mb-6 leading-tight text-white">
                Your Stay in <span className="text-gold-gradient font-semibold">Addis Ababa</span> Starts Here
              </h3>
              <p className="text-white/80 leading-relaxed mb-12">
                Plan your stay at Miracle Hotel Addis Ababa and experience warm hospitality, comfortable accommodation, and convenient access to the city.
              </p>
              
              <div className="space-y-6">
                <div>
                  <span className="block text-xs uppercase tracking-widest text-gold-500/80 mb-1 font-semibold">Call Us Directly</span>
                  <a href="tel:0974014629" className="text-xl md:text-2xl font-serif text-gold-gradient hover:brightness-125 transition-all">
                    097 401 4629
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Form Side */}
          <div className="p-10 lg:p-16 lg:w-3/5 bg-[#FAF7F2] dark:bg-gradient-to-br dark:from-[#291B14] dark:to-[#1E130D]">
            <h4 className="text-2xl font-serif text-[#1C1410] dark:text-[#FDFBF7] mb-8">Booking Inquiry</h4>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2">Full Name</label>
                  <input type="text" id="name" className="w-full px-4 py-3 border border-amber-900/20 dark:border-gold-500/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors bg-white text-[#1C1410] placeholder-[#8C7A70] dark:bg-[#20140D] dark:text-[#FDFBF7] dark:placeholder-[#FDFBF7]/50 rounded-lg" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2">Phone Number</label>
                  <input type="tel" id="phone" className="w-full px-4 py-3 border border-amber-900/20 dark:border-gold-500/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors bg-white text-[#1C1410] placeholder-[#8C7A70] dark:bg-[#20140D] dark:text-[#FDFBF7] dark:placeholder-[#FDFBF7]/50 rounded-lg" placeholder="+251 ..." />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2">Email Address</label>
                <input type="email" id="email" className="w-full px-4 py-3 border border-amber-900/20 dark:border-gold-500/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors bg-white text-[#1C1410] placeholder-[#8C7A70] dark:bg-[#20140D] dark:text-[#FDFBF7] dark:placeholder-[#FDFBF7]/50 rounded-lg" placeholder="john@example.com" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="checkin" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2">Check-in Date</label>
                  <input type="date" id="checkin" className="w-full px-4 py-3 border border-amber-900/20 dark:border-gold-500/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors bg-white text-[#1C1410] dark:bg-[#20140D] dark:text-[#FDFBF7] rounded-lg [color-scheme:light] dark:[color-scheme:dark]" />
                </div>
                <div>
                  <label htmlFor="checkout" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2">Check-out Date</label>
                  <input type="date" id="checkout" className="w-full px-4 py-3 border border-amber-900/20 dark:border-gold-500/30 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 transition-colors bg-white text-[#1C1410] dark:bg-[#20140D] dark:text-[#FDFBF7] rounded-lg [color-scheme:light] dark:[color-scheme:dark]" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="guests" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2">Number of Guests</label>
                  <select id="guests" className="w-full px-4 py-3 border border-amber-900/20 dark:border-gold-500/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors bg-white text-[#1C1410] dark:bg-[#20140D] dark:text-[#FDFBF7] rounded-lg">
                    <option className="bg-white text-[#1C1410] dark:bg-[#20140D] dark:text-[#FDFBF7]">1 Guest</option>
                    <option className="bg-white text-[#1C1410] dark:bg-[#20140D] dark:text-[#FDFBF7]">2 Guests</option>
                    <option className="bg-white text-[#1C1410] dark:bg-[#20140D] dark:text-[#FDFBF7]">3 Guests</option>
                    <option className="bg-white text-[#1C1410] dark:bg-[#20140D] dark:text-[#FDFBF7]">4+ Guests</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="room" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2">Room Type</label>
                  <select id="room" className="w-full px-4 py-3 border border-amber-900/20 dark:border-gold-500/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors bg-white text-[#1C1410] dark:bg-[#20140D] dark:text-[#FDFBF7] rounded-lg">
                    <option className="bg-white text-[#1C1410] dark:bg-[#20140D] dark:text-[#FDFBF7]">Standard Deluxe Room</option>
                    <option className="bg-white text-[#1C1410] dark:bg-[#20140D] dark:text-[#FDFBF7]">Executive Suite</option>
                    <option className="bg-white text-[#1C1410] dark:bg-[#20140D] dark:text-[#FDFBF7]">Family Suite</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label htmlFor="requests" className="block text-sm font-medium text-[#1C1410] dark:text-[#FDFBF7] mb-2">Special Requests</label>
                <textarea id="requests" rows={3} className="w-full px-4 py-3 border border-amber-900/20 dark:border-gold-500/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors bg-white text-[#1C1410] placeholder-[#8C7A70] dark:bg-[#20140D] dark:text-[#FDFBF7] dark:placeholder-[#FDFBF7]/50 rounded-lg" placeholder="Any special requirements..."></textarea>
              </div>
              
              <Button type="submit" className="w-full pt-4" style={{ borderRadius: '25px' }}>
                Send Booking Request
              </Button>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
