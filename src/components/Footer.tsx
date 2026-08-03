import { Mail, Phone, MapPin, Code, MessageCircle, Send, Facebook, Instagram, ExternalLink, ArrowUp, Calendar, Clock, ShieldCheck } from 'lucide-react';

export function Footer() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'About', href: '#about' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Dining', href: '#dining' },
    { name: 'Location', href: '#location' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#281C15] via-[#1E130D] to-[#120B07] text-white dark:text-[#FDFBF7] pt-20 pb-12 border-t border-gold-500/20 relative overflow-hidden">
      {/* Background Ambient Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gold-500/5 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="container-custom relative z-10">
        
        {/* Web Developer Contact Banner */}
        <div className="border border-gold-500/25 rounded-[24px] p-6 md:p-10 bg-gradient-to-br from-[#33241B] via-[#241912] to-[#180E09] mb-16 shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 border border-gold-500/40 text-gold-500 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase bg-gold-500/10 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                <Code size={14} />
                <span>Web Development Team</span>
              </div>
              <h3 className="font-serif text-3xl md:text-4xl text-white dark:text-[#FDFBF7] mb-3">
                Contact Developer
              </h3>
              <p className="text-white/70 dark:text-[#FDFBF7]/70 text-base">
                Developed by{' '}
                <a 
                  href="https://mihreteab-portfolio.horizonweb.workers.dev/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-gold-gradient font-semibold border-b border-gold-500/60 pb-0.5 hover:border-gold-400 transition-colors"
                >
                  Mihreteab
                </a>{' '}
                from{' '}
                <a 
                  href="https://horizonweb.horizonweb.workers.dev/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-gold-gradient font-semibold border-b border-gold-500/60 pb-0.5 hover:border-gold-400 transition-colors"
                >
                  Horizon Web Development
                </a>.
              </p>
            </div>
            <a 
              href="https://horizonweb.horizonweb.workers.dev/"
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] via-[#E2C258] to-[#C29F2F] text-[#1C1410] font-bold px-7 py-3.5 rounded-full hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] transition-all duration-300 text-sm tracking-wide shrink-0 hover:-translate-y-0.5"
            >
              HORIZON WEB
              <ExternalLink size={18} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <a 
              href="tel:+251713861428" 
              className="group flex items-center gap-4 bg-gradient-to-br from-[#281B14] to-[#1A110B] border border-gold-500/20 p-4 rounded-xl hover:border-gold-500 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:from-[#35261D] hover:to-[#22160F] hover:-translate-y-1 transition-all duration-300 min-w-0"
            >
              <div className="w-10 h-10 bg-gold-500/10 text-gold-500 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-gold-500/20 group-hover:shadow-[0_0_12px_rgba(212,175,55,0.35)] transition-all duration-300">
                <Phone size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-gold-400/90 dark:text-gold-400 text-[10px] font-bold tracking-widest uppercase mb-0.5 truncate">📞 Phone</div>
                <div className="text-white dark:text-[#FDFBF7] text-[13px] font-medium truncate">+251 713 861 428</div>
              </div>
            </a>

            <a 
              href="https://wa.me/251940214828" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-4 bg-gradient-to-br from-[#281B14] to-[#1A110B] border border-gold-500/20 p-4 rounded-xl hover:border-gold-500 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:from-[#35261D] hover:to-[#22160F] hover:-translate-y-1 transition-all duration-300 min-w-0"
            >
              <div className="w-10 h-10 bg-gold-500/10 text-gold-500 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-gold-500/20 group-hover:shadow-[0_0_12px_rgba(212,175,55,0.35)] transition-all duration-300">
                <MessageCircle size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-gold-400/90 dark:text-gold-400 text-[10px] font-bold tracking-widest uppercase mb-0.5 truncate">💬 WhatsApp</div>
                <div className="text-white dark:text-[#FDFBF7] text-[13px] font-medium truncate">0940214828</div>
              </div>
            </a>

            <a 
              href="https://t.me/Horizon_web" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-4 bg-gradient-to-br from-[#281B14] to-[#1A110B] border border-gold-500/20 p-4 rounded-xl hover:border-gold-500 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:from-[#35261D] hover:to-[#22160F] hover:-translate-y-1 transition-all duration-300 min-w-0"
            >
              <div className="w-10 h-10 bg-gold-500/10 text-gold-500 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-gold-500/20 group-hover:shadow-[0_0_12px_rgba(212,175,55,0.35)] transition-all duration-300">
                <Send size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-gold-400/90 dark:text-gold-400 text-[10px] font-bold tracking-widest uppercase mb-0.5 truncate">✈️ Telegram</div>
                <div className="text-white dark:text-[#FDFBF7] text-[13px] font-medium truncate">@Horizon_web</div>
              </div>
            </a>

            <a 
              href="mailto:w.mihreteabmelese@gmail.com" 
              className="group flex items-center gap-4 bg-gradient-to-br from-[#281B14] to-[#1A110B] border border-gold-500/20 p-4 rounded-xl hover:border-gold-500 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:from-[#35261D] hover:to-[#22160F] hover:-translate-y-1 transition-all duration-300 min-w-0"
              title="w.mihreteabmelese@gmail.com"
            >
              <div className="w-10 h-10 bg-gold-500/10 text-gold-500 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-gold-500/20 group-hover:shadow-[0_0_12px_rgba(212,175,55,0.35)] transition-all duration-300">
                <Mail size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-gold-400/90 dark:text-gold-400 text-[10px] font-bold tracking-widest uppercase mb-0.5 truncate">✉ Email</div>
                <div className="text-white dark:text-[#FDFBF7] text-[12px] font-medium truncate">w.mihreteabmelese@gmail.com</div>
              </div>
            </a>

            <a 
              href="https://web.facebook.com/profile.php?id=61591783391481" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-4 bg-gradient-to-br from-[#281B14] to-[#1A110B] border border-gold-500/20 p-4 rounded-xl hover:border-gold-500 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:from-[#35261D] hover:to-[#22160F] hover:-translate-y-1 transition-all duration-300 min-w-0"
            >
              <div className="w-10 h-10 bg-gold-500/10 text-gold-500 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-gold-500/20 group-hover:shadow-[0_0_12px_rgba(212,175,55,0.35)] transition-all duration-300">
                <Facebook size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-gold-400/90 dark:text-gold-400 text-[10px] font-bold tracking-widest uppercase mb-0.5 truncate">📘 Facebook</div>
                <div className="text-white dark:text-[#FDFBF7] text-[13px] font-medium truncate">Horizon Web</div>
              </div>
            </a>

            <a 
              href="https://www.instagram.com/horizonwebdevelopment/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-4 bg-gradient-to-br from-[#281B14] to-[#1A110B] border border-gold-500/20 p-4 rounded-xl hover:border-gold-500 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:from-[#35261D] hover:to-[#22160F] hover:-translate-y-1 transition-all duration-300 min-w-0"
            >
              <div className="w-10 h-10 bg-gold-500/10 text-gold-500 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-gold-500/20 group-hover:shadow-[0_0_12px_rgba(212,175,55,0.35)] transition-all duration-300">
                <Instagram size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-gold-400/90 dark:text-gold-400 text-[10px] font-bold tracking-widest uppercase mb-0.5 truncate">📸 Instagram</div>
                <div className="text-white dark:text-[#FDFBF7] text-[12px] font-medium truncate">@horizonwebdevelopment</div>
              </div>
            </a>

            <a 
              href="https://horizonweb.horizonweb.workers.dev/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-4 bg-gradient-to-br from-[#281B14] to-[#1A110B] border border-gold-500/20 p-4 rounded-xl hover:border-gold-500 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:from-[#35261D] hover:to-[#22160F] hover:-translate-y-1 transition-all duration-300 min-w-0"
            >
              <div className="w-10 h-10 bg-gold-500/10 text-gold-500 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-gold-500/20 group-hover:shadow-[0_0_12px_rgba(212,175,55,0.35)] transition-all duration-300">
                <ExternalLink size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-gold-400/90 dark:text-gold-400 text-[10px] font-bold tracking-widest uppercase mb-0.5 truncate">🌐 Agency</div>
                <div className="text-white dark:text-[#FDFBF7] text-[13px] font-medium truncate">Horizon Web</div>
              </div>
            </a>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          
          {/* Brand & Overview Column */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <span className="text-gold-500 font-bold tracking-widest text-xs uppercase block mb-1">Addis Ababa, Ethiopia</span>
              <h3 className="font-serif text-3xl font-semibold text-white dark:text-[#FDFBF7]">Miracle Hotel</h3>
            </div>
            <p className="text-sm text-white/70 dark:text-[#FDFBF7]/70 leading-relaxed max-w-sm">
              Experience warm Ethiopian hospitality, executive comfort, and personalized service. Perfectly located on Gabon St in Kirkos, minutes away from Bole International Airport.
            </p>
            <div className="pt-2">
              <button
                onClick={() => scrollTo('#booking')}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] via-[#E2C258] to-[#C29F2F] hover:brightness-110 text-[#1C1410] font-semibold px-6 py-3 rounded-full transition-all duration-300 text-sm shadow-[0_0_20px_rgba(212,175,55,0.35)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] cursor-pointer"
              >
                <Calendar size={16} />
                Reserve Your Stay
              </button>
            </div>
          </div>
          
          {/* Quick Navigation Column */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-medium mb-6 tracking-wide text-gold-500 border-b border-gold-500/20 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70 dark:text-[#FDFBF7]/70">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(item.href); }}
                    className="hover:text-gold-500 transition-colors inline-block py-0.5 cursor-pointer"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Hotel Services Column */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-medium mb-6 tracking-wide text-gold-500 border-b border-gold-500/20 pb-2">
              Guest Services
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70 dark:text-[#FDFBF7]/70">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60"></span>
                <span>Executive & Deluxe Suites</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60"></span>
                <span>Traditional & International Dining</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60"></span>
                <span>Free 24/7 Airport Shuttle</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60"></span>
                <span>Complimentary High-Speed Wi-Fi</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60"></span>
                <span>Secure On-Site Parking</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60"></span>
                <span>Laundry & Valet Service</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60"></span>
                <span>24-Hour Reception Desk</span>
              </li>
            </ul>
          </div>
          
          {/* Direct Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-medium mb-6 tracking-wide text-gold-500 border-b border-gold-500/20 pb-2">
              Location & Contact
            </h4>
            <ul className="space-y-4 text-sm text-white/70 dark:text-[#FDFBF7]/70">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold-500 shrink-0 mt-1" />
                <span className="leading-snug">
                  <strong className="text-white dark:text-[#FDFBF7] block font-medium">Miracle Hotel</strong>
                  Gabon St, Kirkos Sub-City,<br />
                  Addis Ababa, Ethiopia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold-500 shrink-0" />
                <div>
                  <span className="text-xs text-white/50 block">Direct Reservation</span>
                  <a href="tel:0974014629" className="text-white dark:text-[#FDFBF7] font-serif text-base hover:text-gold-500 transition-colors">
                    097 401 4629
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-gold-500 shrink-0" />
                <div>
                  <span className="text-xs text-white/50 block">Check-in / Check-out</span>
                  <span className="text-white dark:text-[#FDFBF7] text-xs">24/7 Front Desk Available</span>
                </div>
              </li>
            </ul>
          </div>
          
        </div>

        {/* Legal & Bottom Bar */}
        <div className="pt-8 border-t border-white/10 dark:border-gold-500/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50 dark:text-[#FDFBF7]/50">
          <p>© 2026 Miracle Hotel Addis Ababa. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-white/70">
              <ShieldCheck size={14} className="text-gold-500" />
              Best Rate Guarantee
            </span>
            <button onClick={() => scrollTo('#home')} className="hover:text-gold-500 transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <button onClick={() => scrollTo('#home')} className="hover:text-gold-500 transition-colors cursor-pointer">
              Terms of Stay
            </button>
            <button 
              onClick={() => scrollTo('#home')}
              className="inline-flex items-center gap-1 text-gold-500 hover:text-gold-400 font-semibold transition-colors ml-2 cursor-pointer"
            >
              <ArrowUp size={14} />
              Top
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
