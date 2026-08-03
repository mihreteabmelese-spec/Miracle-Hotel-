import { motion } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';
import { Button } from './ui/Button';

const rooms = [
  {
    name: 'Standard Deluxe Room',
    description: 'A comfortable and welcoming space ideal for short stays and business travelers.',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop',
    amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge'],
  },
  {
    name: 'Executive Suite',
    description: 'Spacious accommodation with a separate living area, perfect for longer stays or added comfort.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop',
    amenities: ['Living Area', 'Premium Wi-Fi', 'City View', 'Room Service'],
  },
  {
    name: 'Family Suite',
    description: 'Designed for families or groups, offering generous space and child-friendly amenities.',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974&auto=format&fit=crop',
    amenities: ['Multiple Beds', 'Dining Area', 'Soundproofed', 'Free Breakfast'],
  }
];

interface RoomsProps {
  onOpenBookingModal?: (roomType?: string) => void;
}

export function Rooms({ onOpenBookingModal }: RoomsProps) {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookRoom = (roomName: string) => {
    if (onOpenBookingModal) {
      onOpenBookingModal(roomName);
    } else {
      scrollTo('#booking');
    }
  };

  return (
    <section id="rooms" className="section-padding bg-gradient-to-b from-[#F5F0E6] via-[#FAF7F2] to-[#F5F0E6] text-[#1C1410] dark:from-[#231711] dark:via-[#1F1510] dark:to-[#170F0A] dark:text-[#FDFBF7] relative overflow-hidden transition-colors duration-300">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <SectionHeading 
          title="Accommodation" 
          subtitle="Your Personal Retreat"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mt-16">
          {rooms.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white border border-amber-900/15 dark:bg-gradient-to-br dark:from-[#35261F] dark:to-[#221712] dark:border-gold-500/20 rounded-xl group overflow-hidden shadow-lg hover:border-gold-500/60 hover:shadow-2xl dark:hover:shadow-[0_10px_35px_rgba(212,175,55,0.25)] dark:hover:from-[#3E2D25] dark:hover:to-[#281A14] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-serif text-[#1C1410] dark:text-[#FDFBF7] mb-3">{room.name}</h3>
                  <p className="text-[#4A3B32] dark:text-[#FDFBF7]/90 mb-6 text-sm leading-relaxed">
                    {room.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-y-3 mb-8">
                    {room.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#4A3B32] dark:text-[#FDFBF7]/90 font-medium uppercase tracking-wider">
                        <div className="w-1.5 h-1.5 bg-[#967417] dark:bg-gold-400 rounded-full"></div>
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button variant="outline" className="w-full group-hover:bg-gold-500 group-hover:text-dark group-hover:border-gold-500 transition-all duration-300" onClick={() => handleBookRoom(room.name)}>
                  Book This Room
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
