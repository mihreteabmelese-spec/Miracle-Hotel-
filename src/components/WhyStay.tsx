import { motion } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';
import { MapPin, BedDouble, Utensils, HeartHandshake, Calendar, Coffee } from 'lucide-react';

const reasons = [
  {
    title: 'Prime Location',
    description: 'Conveniently located in Addis Ababa, with access to major city destinations, business areas, public facilities, and transportation connections.',
    icon: MapPin,
  },
  {
    title: 'Comfortable Accommodation',
    description: 'Comfortable rooms designed to provide guests with a relaxing place to rest after a day of business, travel, or exploring the city.',
    icon: BedDouble,
  },
  {
    title: 'Dining',
    description: 'Guests can enjoy food and drinks at the hotel\'s restaurant and bar, offering both local and international flavors.',
    icon: Utensils,
  },
  {
    title: 'Helpful Facilities',
    description: 'We offer practical amenities designed to support both short and extended stays in maximum comfort.',
    icon: Coffee,
  },
  {
    title: 'Warm Hospitality',
    description: 'A welcoming team and 24-hour front desk support guests throughout their stay with genuine Ethiopian warmth.',
    icon: HeartHandshake,
  },
  {
    title: 'Event & Meeting Potential',
    description: 'Showcasing spaces suitable for meetings, conferences, celebrations, or special occasions for our business guests.',
    icon: Calendar,
  },
];

export function WhyStay() {
  return (
    <section id="why-stay" className="section-padding bg-gradient-to-b from-[#F5F0E6] via-[#FAF7F2] to-[#F5F0E6] text-[#1C1410] dark:from-[#1C130E] dark:via-[#241913] dark:to-[#170F0A] dark:text-[#FDFBF7] relative overflow-hidden transition-colors duration-300">
      {/* Ambient Radial Golden Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <SectionHeading 
          title="Why Stay at Miracle Hotel" 
          subtitle="The Miracle Experience"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mt-16">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white border border-amber-900/15 dark:bg-gradient-to-br dark:from-[#382820] dark:to-[#241913] dark:border-gold-500/20 rounded-xl p-8 md:p-10 shadow-md hover:border-gold-500/60 hover:shadow-xl dark:hover:shadow-[0_10px_30px_rgba(212,175,55,0.25)] dark:hover:from-[#402E25] dark:hover:to-[#2B1B14] hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gold-500/15 dark:bg-gold-500/10 rounded-full flex items-center justify-center mb-6 text-[#967417] dark:text-gold-400 group-hover:bg-gold-500/25 dark:group-hover:bg-gold-500/20 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300">
                <reason.icon size={24} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-serif text-[#1C1410] dark:text-[#FDFBF7] mb-4">{reason.title}</h3>
              <p className="text-[#4A3B32] dark:text-[#FDFBF7]/90 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
