import { motion } from 'motion/react';
import { Button } from './ui/Button';

export function Airport() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="airport" className="py-20 md:py-28 bg-gradient-to-b from-[#FAF7F2] via-[#F3EDE2] to-[#FAF7F2] text-[#1C1410] dark:from-[#241913] dark:via-[#1E130D] dark:to-[#170E09] dark:text-[#FDFBF7] text-center px-6 relative overflow-hidden border-y border-amber-900/10 dark:border-gold-500/20 transition-colors duration-300">
      {/* Ambient Radial Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gold-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6 text-balance text-[#1C1410] dark:text-[#FDFBF7]"
        >
          A Convenient Start to Your <span className="text-[#967417] dark:text-gold-gradient font-bold">Addis Ababa Journey</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-[#4A3B32] dark:text-[#FDFBF7]/90 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Miracle Hotel is located approximately 3.68 km from Addis Ababa Bole International Airport. Airport shuttle service may be available by scheduled times or on request. Guests should contact the hotel before arrival to confirm arrangements.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Button variant="primary" onClick={() => scrollTo('#contact')} style={{ borderRadius: '22px' }}>
            Contact the Hotel
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
