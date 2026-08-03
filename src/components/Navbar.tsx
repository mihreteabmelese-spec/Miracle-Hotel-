import { useState, useEffect } from 'react';
import { Menu, X, Code, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/Button';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenBookingModal: () => void;
  onOpenDeveloperModal: () => void;
}

const links = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'Rooms', href: '#rooms', id: 'rooms' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Amenities', href: '#amenities', id: 'amenities' },
  { name: 'Dining', href: '#dining', id: 'dining' },
  { name: 'Location', href: '#location', id: 'location' },
  { name: 'Reviews', href: '#reviews', id: 'reviews' },
  { name: 'Gallery', href: '#gallery', id: 'gallery' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar({ onOpenBookingModal, onOpenDeveloperModal }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sectionIds = ['home', 'rooms', 'about', 'amenities', 'dining', 'location', 'reviews', 'gallery', 'booking', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#FAF7F2]/95 dark:bg-[#271C17]/95 backdrop-blur-md shadow-lg border-b border-amber-900/10 dark:border-gold-500/20 py-3 md:py-4' 
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5 md:py-6'
        }`}
      >
        <div className="container-custom flex items-center justify-between">
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
            className={`font-serif text-2xl md:text-3xl font-semibold tracking-wide transition-colors ${
              isScrolled 
                ? 'text-[#1C1410] dark:text-[#F9F6EE] hover:text-[#967417] dark:hover:text-gold-400' 
                : 'text-[#F9F6EE] hover:text-gold-400'
            }`}
          >
            Miracle Hotel
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-5">
            <ul className="flex items-center gap-2 xl:gap-4">
              {links.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                      className={`text-xs xl:text-sm font-medium tracking-wide transition-all relative py-1 ${
                        isActive
                          ? 'text-[#967417] dark:text-gold-400 font-semibold'
                          : isScrolled
                            ? 'text-[#2C2018] hover:text-[#967417] dark:text-[#F9F6EE]/90 dark:hover:text-gold-400'
                            : 'text-[#F9F6EE]/90 hover:text-gold-400'
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <motion.span 
                          layoutId="activeNavIndicator"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
              <li>
                <button
                  onClick={onOpenDeveloperModal}
                  className={`text-xs xl:text-sm font-medium tracking-wide transition-colors flex items-center gap-1.5 px-2.5 py-1 rounded-full border cursor-pointer ${
                    isScrolled
                      ? 'border-amber-800/40 text-[#8C6D15] hover:bg-amber-800/10 dark:border-gold-400/50 dark:text-gold-400 dark:hover:bg-gold-500/20'
                      : 'border-gold-400/50 text-gold-400 hover:bg-gold-500/20'
                  }`}
                >
                  <Code size={13} />
                  <span>Developer</span>
                </button>
              </li>
            </ul>

            <div className={`flex items-center gap-2 xl:gap-3 pl-3 border-l ${isScrolled ? 'border-amber-900/20 dark:border-white/20' : 'border-white/20'}`}>
              <button
                onClick={toggleTheme}
                className={`w-9 h-9 rounded-full border transition-all duration-300 cursor-pointer flex items-center justify-center shrink-0 ${
                  isScrolled 
                    ? 'border-amber-800/30 text-[#1C1410] hover:bg-amber-900/10 dark:border-gold-400/50 dark:text-gold-400 dark:hover:bg-gold-500/20' 
                    : 'border-white/30 text-[#F9F6EE] hover:bg-white/10'
                }`}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={theme}
                    initial={{ y: -6, opacity: 0, rotate: -60 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 6, opacity: 0, rotate: 60 }}
                    transition={{ duration: 0.15 }}
                  >
                    {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
                  </motion.div>
                </AnimatePresence>
              </button>

              <Button 
                variant="primary" 
                size="sm"
                onClick={onOpenBookingModal}
                className="text-xs xl:text-sm"
              >
                Book Now
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full border transition-all duration-300 cursor-pointer flex items-center justify-center ${
                isScrolled 
                  ? 'border-amber-800/30 text-[#1C1410] hover:bg-amber-900/10 dark:border-gold-400/50 dark:text-gold-400 dark:hover:bg-gold-500/20' 
                  : 'border-white/30 text-[#F9F6EE] hover:bg-white/10'
              }`}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button 
              className={`p-2.5 -mr-2 rounded-full transition-colors cursor-pointer ${
                isScrolled ? 'text-[#1C1410] dark:text-[#F9F6EE] hover:bg-black/5 dark:hover:bg-white/10' : 'text-[#F9F6EE] hover:bg-white/10'
              }`}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-[#FAF7F2] text-[#1C1410] dark:bg-[#271C17] dark:text-[#F9F6EE] flex flex-col h-full w-full overflow-hidden transition-colors duration-300"
          >
            <div className="flex items-center justify-between p-6 border-b border-black/10 dark:border-white/10">
              <span className="font-serif text-2xl font-semibold text-[#1C1410] dark:text-[#F9F6EE]">Miracle Hotel</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleTheme}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[#1C1410] dark:text-[#F9F6EE] bg-black/5 dark:bg-white/10 active:scale-95 transition-all cursor-pointer"
                  title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <button 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[#1C1410] dark:text-[#F9F6EE] bg-black/5 dark:bg-white/10 active:scale-95 transition-all cursor-pointer z-50"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={26} />
                </button>
              </div>
            </div>
            
            <div className="flex-1 flex flex-col justify-between px-8 py-8 overflow-y-auto">
              <ul className="flex flex-col gap-5 text-center my-auto">
                {links.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      onClick={(e) => { 
                        e.preventDefault(); 
                        setMobileMenuOpen(false);
                        scrollTo(link.href); 
                      }}
                      className={`text-xl font-serif block py-1 transition-colors ${
                        activeSection === link.id
                          ? 'text-[#967417] dark:text-gold-400 font-semibold'
                          : 'text-[#1C1410] dark:text-[#F9F6EE] hover:text-[#967417] dark:hover:text-gold-400'
                      }`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenDeveloperModal();
                    }}
                    className="text-lg font-serif text-[#967417] dark:text-gold-500 hover:text-gold-400 transition-colors inline-flex items-center gap-2 py-2 cursor-pointer"
                  >
                    <Code size={18} />
                    Contact Developer
                  </button>
                </li>
              </ul>
              
              <div className="mt-8 text-center space-y-4 pt-4 border-t border-black/10 dark:border-white/10">
                <Button 
                  className="w-full max-w-xs mx-auto" 
                  size="lg"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBookingModal();
                  }}
                >
                  Book Your Stay
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
