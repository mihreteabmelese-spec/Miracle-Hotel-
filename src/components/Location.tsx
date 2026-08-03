import { motion } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';
import { Button } from './ui/Button';
import { MapPin, Plane, Navigation2, ExternalLink } from 'lucide-react';

export function Location() {
  const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=Miracle+Hotel+Gabon+St+Addis+Ababa+Ethiopia";
  const mapsSearchUrl = "https://www.google.com/maps/search/?api=1&query=Miracle+Hotel+Gabon+St+Addis+Ababa+Ethiopia";

  return (
    <section id="location" className="section-padding bg-gradient-to-b from-[#FAF7F2] via-[#F3EDE2] to-[#FAF7F2] text-[#1C1410] dark:from-[#1C120C] dark:via-[#241812] dark:to-[#170E09] dark:text-[#FDFBF7] relative overflow-hidden transition-colors duration-300">
      {/* Ambient Lighting Glow */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[650px] h-[650px] bg-gold-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <SectionHeading 
              title="Well Connected in Addis Ababa" 
              subtitle="Location"
              align="left"
              className="mb-8"
            />
            
            <div className="space-y-6 text-[#4A3B32] dark:text-[#FDFBF7]/90 text-lg leading-relaxed mb-10">
              <p>
                Located in the vibrant district of Kirkos, Miracle Hotel provides convenient access to Addis Ababa's major business areas, public facilities, and leisure destinations.
              </p>
              
              <ul className="space-y-6 mt-8">
                <li className="group flex items-start gap-4 p-4 rounded-xl bg-white border border-amber-900/15 dark:bg-gradient-to-br dark:from-[#35261F] dark:to-[#221712] dark:border-gold-500/20 hover:border-gold-500/60 hover:shadow-xl dark:hover:shadow-[0_10px_30px_rgba(212,175,55,0.25)] dark:hover:from-[#3E2D25] dark:hover:to-[#281A14] hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-10 bg-gold-500/15 dark:bg-gold-500/10 rounded-full flex items-center justify-center shrink-0 mt-1 text-[#967417] dark:text-gold-400 group-hover:bg-gold-500/25 dark:group-hover:bg-gold-500/20 group-hover:shadow-[0_0_12px_rgba(212,175,55,0.35)] transition-all duration-300">
                    <MapPin size={20} className="group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#1C1410] dark:text-[#FDFBF7] text-base">Address</h4>
                    <p className="text-sm text-[#4A3B32] dark:text-[#FDFBF7]/90 mt-1">Gabon St, Kirkos, Addis Ababa, Ethiopia</p>
                  </div>
                </li>
                <li className="group flex items-start gap-4 p-4 rounded-xl bg-white border border-amber-900/15 dark:bg-gradient-to-br dark:from-[#35261F] dark:to-[#221712] dark:border-gold-500/20 hover:border-gold-500/60 hover:shadow-xl dark:hover:shadow-[0_10px_30px_rgba(212,175,55,0.25)] dark:hover:from-[#3E2D25] dark:hover:to-[#281A14] hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-10 bg-gold-500/15 dark:bg-gold-500/10 rounded-full flex items-center justify-center shrink-0 mt-1 text-[#967417] dark:text-gold-400 group-hover:bg-gold-500/25 dark:group-hover:bg-gold-500/20 group-hover:shadow-[0_0_12px_rgba(212,175,55,0.35)] transition-all duration-300">
                    <Plane size={20} className="group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#1C1410] dark:text-[#FDFBF7] text-base">Proximity to Airport</h4>
                    <p className="text-sm text-[#4A3B32] dark:text-[#FDFBF7]/90 mt-1">Approximately 3.68 km from Addis Ababa Bole International Airport.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                <Button className="gap-2" style={{ borderRadius: '20px' }}>
                  <Navigation2 size={18} />
                  Get Directions
                </Button>
              </a>
              <a href={mapsSearchUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="gap-2" style={{ borderRadius: '19px' }}>
                  <ExternalLink size={18} />
                  Open in Google Maps
                </Button>
              </a>
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[420px] lg:h-[500px] w-full bg-white dark:bg-gradient-to-br dark:from-[#2B1E17] dark:to-[#1A110C] rounded-2xl overflow-hidden shadow-2xl relative group border border-amber-900/15 dark:border-gold-500/25 hover:border-gold-500/60 transition-all duration-300"
          >
            {/* Embedded Google Map */}
            <iframe
              title="Miracle Hotel Addis Ababa Map"
              src="https://maps.google.com/maps?q=Miracle%20Hotel%20Gabon%20St%20Addis%20Ababa%20Ethiopia&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
