import { motion } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';
import { Button } from './ui/Button';

export function About() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="section-padding bg-gradient-to-b from-[#FAF7F2] via-[#F3EDE2] to-[#FAF7F2] text-[#1C1410] dark:from-[#251912] dark:via-[#1F1510] dark:to-[#170F0A] dark:text-[#FDFBF7] relative overflow-hidden transition-colors duration-300">
      {/* Ambient Lighting Glow */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="aspect-[4/5] md:aspect-square lg:aspect-[4/5] overflow-hidden rounded-xl border border-amber-900/15 dark:border-gold-500/20 shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974&auto=format&fit=crop" 
                alt="Miracle Hotel Lobby" 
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
              className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-10 bg-white/95 border border-amber-900/15 dark:bg-gradient-to-br dark:from-[#35261E] dark:to-[#221610] dark:border-gold-500/30 p-6 md:p-8 shadow-2xl rounded-xl max-w-xs hidden sm:block"
            >
              <p className="font-serif text-xl md:text-2xl text-[#1C1410] dark:text-[#FDFBF7] italic">
                "A welcoming place for travelers seeking comfortable accommodation."
              </p>
            </motion.div>
          </div>
          
          <div className="order-1 lg:order-2">
            <SectionHeading 
              title="Welcome to Miracle Hotel Addis Ababa" 
              subtitle="Our Story"
              align="left"
              className="mb-8"
            />
            
            <div className="space-y-6 text-[#4A3B32] dark:text-[#FDFBF7]/90 text-lg leading-relaxed">
              <p>
                Miracle Hotel Addis Ababa is located in Kirkos, Addis Ababa, on Gabon Street. The hotel is positioned in a convenient part of the city and is approximately 3.68 km from Addis Ababa Bole International Airport.
              </p>
              <p>
                We provide a 24-hour front desk to assist guests throughout their stay, from check-in to check-out and whenever assistance is needed.
              </p>
              <p>
                Our hotel is a welcoming place for travelers seeking comfortable accommodation, convenient city access, friendly hospitality, and dining options. Whether you are here for business or travel destinations, we offer a calm environment and practical amenities to support your stay.
              </p>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10"
            >
              <Button onClick={() => scrollTo('#amenities')} style={{ borderRadius: '22px' }}>Discover Our Amenities</Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
