import { motion } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';
import { Wifi, Car, UtensilsCrossed, Baby, Activity, Clock, ShieldCheck, GlassWater } from 'lucide-react';

const amenityCategories = [
  {
    title: 'Internet & Connectivity',
    icon: Wifi,
    items: ['Free Wi-Fi in all rooms', 'Free wired internet in rooms', 'Wi-Fi in public areas']
  },
  {
    title: 'Parking & Transport',
    icon: Car,
    items: ['Free self-parking on site', '24-hour roundtrip airport shuttle', 'On-request shuttle service']
  },
  {
    title: 'Food & Drink',
    icon: UtensilsCrossed,
    items: ['Restaurant on site', 'Bar/lounge', 'Full breakfast included', 'In-room refrigerator']
  },
  {
    title: 'Family & Comfort',
    icon: Baby,
    items: ['Child-friendly environment', 'Separate in-room dining area', 'Living room options', 'Soundproofed rooms']
  },
  {
    title: 'Wellness & Leisure',
    icon: Activity,
    items: ['Sauna', 'TV in common areas', 'Garden & Picnic area', 'Terrace']
  },
  {
    title: 'Guest Services',
    icon: Clock,
    items: ['24-hour front desk', 'Daily housekeeping', 'Dry cleaning/laundry service', 'Tour and ticket assistance']
  },
  {
    title: 'Convenience',
    icon: ShieldCheck,
    items: ['ATM on site', 'Luggage storage', 'Safe at front desk', 'Elevator access']
  },
  {
    title: 'Events & Meetings',
    icon: GlassWater,
    items: ['Banquet hall', 'Meeting spaces', 'Celebration venues']
  }
];

export function Amenities() {
  return (
    <section id="amenities" className="section-padding bg-gradient-to-b from-[#FAF7F2] via-[#F3EDE2] to-[#FAF7F2] text-[#1C1410] dark:from-[#251912] dark:via-[#1E130D] dark:to-[#160E0A] dark:text-[#FDFBF7] relative overflow-hidden transition-colors duration-300">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-1/4 w-[700px] h-[700px] bg-gold-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <SectionHeading 
          title="Hotel Amenities & Facilities" 
          subtitle="Everything You Need"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mt-16">
          {amenityCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group flex flex-col bg-white border border-amber-900/15 dark:bg-gradient-to-br dark:from-[#35261F] dark:to-[#221712] dark:border-gold-500/20 p-6 rounded-xl hover:border-gold-500/60 hover:shadow-xl dark:hover:shadow-[0_10px_30px_rgba(212,175,55,0.25)] dark:hover:from-[#3E2D25] dark:hover:to-[#281A14] hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gold-500/15 dark:bg-gold-500/10 text-[#967417] dark:text-gold-400 flex items-center justify-center shrink-0 group-hover:bg-gold-500/25 dark:group-hover:bg-gold-500/20 group-hover:shadow-[0_0_12px_rgba(212,175,55,0.35)] transition-all duration-300">
                  <category.icon size={22} className="group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-lg font-serif font-medium text-[#1C1410] dark:text-[#FDFBF7]">{category.title}</h3>
              </div>
              <ul className="space-y-3 flex-1">
                {category.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[#4A3B32] dark:text-[#FDFBF7]/90 text-sm">
                    <span className="w-1.5 h-1.5 bg-[#967417] dark:bg-gold-400 rounded-full mt-2 shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
