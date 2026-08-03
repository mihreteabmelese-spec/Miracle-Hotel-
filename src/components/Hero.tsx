import { motion } from 'motion/react';
import { Button } from './ui/Button';

interface HeroProps {
  onOpenBookingModal?: () => void;
}

export function Hero({ onOpenBookingModal }: HeroProps) {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookClick = () => {
    if (onOpenBookingModal) {
      onOpenBookingModal();
    } else {
      scrollTo('#booking');
    }
  };

  return (
    <section id="home" className="relative h-[100dvh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://res.cloudinary.com/z2zsqkap/image/upload/v1785784611/ChatGPT_Image_Aug_3_2026_10_09_05_PM_2_t7lxzn.png" 
          alt="Miracle Hotel Addis Ababa" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="container-custom relative z-10 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 md:mb-8 text-balance mx-auto max-w-4xl">
            Stay in the Heart of Addis Ababa
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Experience warm Ethiopian hospitality with modern comfort and exceptional service.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              onClick={handleBookClick} 
              className="w-full sm:w-auto shadow-lg shadow-gold-500/20"
              style={{ borderRadius: '23px' }}
            >
              Book Your Stay
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => scrollTo('#about')} 
              className="w-full sm:w-auto border-gold-400/80 text-gold-400 hover:bg-gold-500 hover:text-[#1C1410]"
              style={{ borderRadius: '26px' }}
            >
              Explore the Hotel
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        onClick={() => scrollTo('#about')}
      >
        <span className="text-xs uppercase tracking-widest text-white/70">Scroll</span>
        <div className="w-[1px] h-12 bg-white/30 overflow-hidden relative">
          <motion.div 
            className="w-full h-1/2 bg-white absolute top-0"
            animate={{ top: ['-50%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
