import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Phone, MessageCircle, Send, Mail, Facebook, Instagram, Globe, User } from 'lucide-react';

interface DeveloperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DeveloperModal({ isOpen, onClose }: DeveloperModalProps) {
  const contactLinks = [
    {
      label: 'Website',
      value: 'Horizon Web',
      icon: Globe,
      href: 'https://horizonweb.horizonweb.workers.dev/',
    },
    {
      label: 'Mihreteab Portfolio',
      value: 'Mihreteab Portfolio',
      icon: User,
      href: 'https://mihreteab-portfolio.horizonweb.workers.dev/',
    },
    {
      label: 'Phone',
      value: '+251713861428',
      icon: Phone,
      href: 'tel:+251713861428',
    },
    {
      label: 'WhatsApp',
      value: '0940214828',
      icon: MessageCircle,
      href: 'https://wa.me/251940214828',
    },
    {
      label: 'Telegram',
      value: '@Horizon_web',
      icon: Send,
      href: 'https://t.me/Horizon_web',
    },
    {
      label: 'Email',
      value: 'w.mihreteabmelese@gmail.com',
      icon: Mail,
      href: 'mailto:w.mihreteabmelese@gmail.com',
    },
    {
      label: 'Facebook',
      value: 'Horizon Web Development',
      icon: Facebook,
      href: 'https://web.facebook.com/profile.php?id=61591783391481',
    },
    {
      label: 'Instagram',
      value: '@horizonwebdevelopment',
      icon: Instagram,
      href: 'https://www.instagram.com/horizonwebdevelopment/',
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="developer" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-3xl bg-white text-[#1C1410] border border-amber-900/15 shadow-2xl dark:bg-gradient-to-br dark:from-[#2D2019] dark:via-[#221712] dark:to-[#180E09] dark:border-gold-500/35 dark:text-white rounded-2xl overflow-hidden z-10 my-auto p-6 sm:p-10 transition-colors duration-300"
          >
            {/* Ambient Radial Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

            {/* Header */}
            <div className="flex items-start justify-between border-b border-amber-900/10 dark:border-gold-500/20 pb-6 mb-8 relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 border border-amber-500/30 dark:border-gold-500/40 text-[#8C6D15] dark:text-gold-500 text-xs font-bold px-3 py-1 rounded-full mb-3 tracking-widest uppercase bg-amber-500/10 dark:bg-gold-500/10">
                  <span>Web Development Team</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#1C1410] dark:text-white font-medium">
                  Contact Developer
                </h3>
                <p className="text-[#4A3B32] dark:text-white/70 text-base mt-2">
                  Designed & Developed by{' '}
                  <a
                    href="https://mihreteab-portfolio.horizonweb.workers.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#967417] dark:text-gold-gradient font-semibold border-b border-amber-500/50 dark:border-gold-500/50 pb-0.5"
                  >
                    Mihreteab
                  </a>{' '}
                  at{' '}
                  <a
                    href="https://horizonweb.horizonweb.workers.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#967417] dark:text-gold-gradient font-semibold border-b border-amber-500/50 dark:border-gold-500/50 pb-0.5 inline-flex items-center gap-1"
                  >
                    Horizon Web Development <ExternalLink size={14} />
                  </a>
                </p>
              </div>

              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#4A3B32] dark:text-white/70 hover:text-[#1C1410] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>
            </div>

            {/* Grid of contact links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
              {contactLinks.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 bg-amber-50/60 border border-amber-900/15 dark:bg-gradient-to-br dark:from-[#281B14] dark:to-[#1A110B] dark:border-gold-500/20 p-4 rounded-xl hover:border-gold-500 hover:shadow-lg dark:hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] dark:hover:from-[#35261D] dark:hover:to-[#22160F] hover:-translate-y-1 transition-all duration-300 group min-w-0"
                >
                  <div className="w-11 h-11 bg-gold-500/15 dark:bg-gold-500/10 text-[#967417] dark:text-gold-500 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-gold-500/25 dark:group-hover:bg-gold-500/20 group-hover:scale-105 transition-all duration-300">
                    <item.icon size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[#8C6D15] dark:text-gold-400/90 text-[11px] font-bold tracking-widest uppercase truncate">
                      {item.label}
                    </div>
                    <div className="text-[#1C1410] dark:text-white text-sm font-medium truncate group-hover:text-[#967417] dark:group-hover:text-gold-400 transition-colors">
                      {item.value}
                    </div>
                  </div>
                  <ExternalLink size={16} className="text-amber-900/40 dark:text-white/30 group-hover:text-[#967417] dark:group-hover:text-gold-500 shrink-0 transition-colors" />
                </a>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-amber-900/10 dark:border-gold-500/20 text-center relative z-10">
              <a
                href="https://horizonweb.horizonweb.workers.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] via-[#E2C258] to-[#C29F2F] text-[#1C1410] font-bold px-8 py-3.5 rounded-full hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] transition-all duration-300 text-sm tracking-wider uppercase hover:-translate-y-0.5"
              >
                Visit Horizon Web
                <ExternalLink size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
