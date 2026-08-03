import { motion } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';
import { Button } from './ui/Button';
import { MapPin, Phone, Mail } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-[#1C1410] via-[#241913] to-[#180E09] text-[#FDFBF7] relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <SectionHeading 
          title="We're Ready to Welcome You" 
          subtitle="Contact Us"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group p-8 bg-gradient-to-br from-[#35261F] to-[#221712] border border-gold-500/20 rounded-xl hover:border-gold-500/60 hover:shadow-[0_10px_30px_rgba(212,175,55,0.25)] hover:from-[#3E2D25] hover:to-[#281A14] hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-gold-400 group-hover:bg-gold-500/20 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300">
              <MapPin size={24} className="group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h4 className="font-serif text-xl text-[#FDFBF7] mb-3">Address</h4>
            <p className="text-[#FDFBF7]/90 text-sm leading-relaxed mb-6">
              Miracle Hotel Addis Ababa<br />
              Gabon St, Kirkos, Addis Ababa, Ethiopia
            </p>
            <a href="https://www.google.com/maps/search/?api=1&query=Miracle+Hotel+Gabon+St+Addis+Ababa+Ethiopia" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm" className="w-full">Open in Maps</Button>
            </a>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group p-8 bg-gradient-to-br from-[#35261F] to-[#221712] border border-gold-500/20 rounded-xl hover:border-gold-500/60 hover:shadow-[0_10px_30px_rgba(212,175,55,0.25)] hover:from-[#3E2D25] hover:to-[#281A14] hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-gold-400 group-hover:bg-gold-500/20 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300">
              <Phone size={24} className="group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h4 className="font-serif text-xl text-[#FDFBF7] mb-3">Phone</h4>
            <p className="text-[#FDFBF7]/90 text-sm leading-relaxed mb-6">
              24-hour front desk available for reservations and inquiries.
            </p>
            <a href="tel:0974014629">
              <Button variant="outline" size="sm" className="w-full font-serif text-lg tracking-wide">097 401 4629</Button>
            </a>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group p-8 bg-gradient-to-br from-[#35261F] to-[#221712] border border-gold-500/20 rounded-xl hover:border-gold-500/60 hover:shadow-[0_10px_30px_rgba(212,175,55,0.25)] hover:from-[#3E2D25] hover:to-[#281A14] hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-gold-400 group-hover:bg-gold-500/20 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300">
              <Mail size={24} className="group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h4 className="font-serif text-xl text-[#FDFBF7] mb-3">Email</h4>
            <p className="text-[#FDFBF7]/90 text-sm leading-relaxed mb-6">
              Send us an email for special requests or event planning.
            </p>
            <a href="mailto:w.mihreteabmelese@gmail.com">
              <Button variant="outline" size="sm" className="w-full">Contact Us</Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
