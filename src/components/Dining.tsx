import { motion } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';

export function Dining() {
  return (
    <section id="dining" className="section-padding bg-gradient-to-b from-[#FAF7F2] via-[#F3EDE2] to-[#FAF7F2] text-[#1C1410] dark:from-[#251912] dark:via-[#1F1510] dark:to-[#170F0A] dark:text-[#FDFBF7] relative overflow-hidden transition-colors duration-300">
      {/* Ambient Lighting Glow */}
      <div className="absolute top-1/3 right-10 w-[650px] h-[650px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="aspect-[4/5] lg:aspect-auto lg:h-[600px] overflow-hidden rounded-xl border border-amber-900/15 dark:border-gold-500/20 shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1974&auto=format&fit=crop" 
                alt="Miracle Hotel Dining" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute top-10 -right-6 md:top-20 md:-right-10 bg-white/95 border border-amber-900/15 dark:bg-gradient-to-br dark:from-[#35261E] dark:to-[#231711] dark:border-gold-500/25 p-6 shadow-2xl rounded-xl hidden md:block"
            >
              <img 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop" 
                alt="Delicious Breakfast" 
                loading="lazy"
                decoding="async"
                className="w-48 h-48 object-cover rounded-lg border border-amber-900/10 dark:border-gold-500/20"
              />
            </motion.div>
          </div>
          
          <div className="order-1 lg:order-2">
            <SectionHeading 
              title="Culinary Experiences" 
              subtitle="Dining & Bar"
              align="left"
              className="mb-8"
            />
            
            <div className="space-y-6 text-[#4A3B32] dark:text-[#FDFBF7]/90 text-lg leading-relaxed">
              <p>
                From a satisfying breakfast to flavorful dining and relaxed moments at the bar, Miracle Hotel offers guests convenient food and drink options throughout their stay.
              </p>
              
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-serif text-xl text-[#1C1410] dark:text-[#FDFBF7] mb-3">Restaurant</h4>
                  <p className="text-sm text-[#4A3B32] dark:text-[#FDFBF7]/90">Enjoy our fresh, delicious breakfast offering a variety of choices to start your day right. Experience authentic local Ethiopian flavors and select international dining options in a clean, welcoming environment.</p>
                </div>
                <div>
                  <h4 className="font-serif text-xl text-[#1C1410] dark:text-[#FDFBF7] mb-3">Bar & Lounge</h4>
                  <p className="text-sm text-[#4A3B32] dark:text-[#FDFBF7]/90">Unwind after a day of business or exploration in our comfortable bar and lounge. The perfect setting for a quiet evening drink or casual meetings.</p>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-amber-900/15 dark:border-gold-500/20">
                <h4 className="font-serif text-xl text-[#1C1410] dark:text-[#FDFBF7] mb-4">Breakfast Hours</h4>
                <ul className="space-y-2 text-sm font-medium text-[#4A3B32] dark:text-[#FDFBF7]/90">
                  <li className="flex justify-between max-w-xs">
                    <span>Monday – Friday</span>
                    <span className="text-[#967417] dark:text-gold-400 font-bold">7:00 AM – 9:00 AM</span>
                  </li>
                  <li className="flex justify-between max-w-xs">
                    <span>Weekends</span>
                    <span className="text-[#967417] dark:text-gold-400 font-bold">7:00 AM – 10:00 AM</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
