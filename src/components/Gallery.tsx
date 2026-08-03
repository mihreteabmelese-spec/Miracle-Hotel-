import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';
import { X, ZoomIn } from 'lucide-react';

const galleryImages = [
  { id: 1, src: 'https://res.cloudinary.com/z2zsqkap/image/upload/v1785784611/ChatGPT_Image_Aug_3_2026_10_09_05_PM_2_t7lxzn.png', category: 'Hotel', alt: 'Hotel Exterior' },
  { id: 2, src: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop', category: 'Rooms', alt: 'Standard Room' },
  { id: 3, src: 'https://res.cloudinary.com/z2zsqkap/image/upload/v1785782597/download_12_arqrta.jpg', category: 'Rooms', alt: 'City View from Room' },
  { id: 4, src: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974&auto=format&fit=crop', category: 'Lobby', alt: 'Reception' },
  { id: 5, src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop', category: 'Rooms', alt: 'Suite' },
  { id: 6, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop', category: 'Restaurant', alt: 'Breakfast' },
];

const categories = ['All', 'Hotel', 'Rooms', 'Restaurant', 'Lobby'];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="section-padding bg-gradient-to-b from-[#FAF7F2] via-[#F3EDE2] to-[#FAF7F2] text-[#1C1410] dark:from-[#1F1611] dark:via-[#281D17] dark:to-[#1C1410] dark:text-[#FDFBF7] border-b border-amber-900/10 dark:border-gold-500/20 relative overflow-hidden transition-colors duration-300">
      {/* Ambient Radial Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gold-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <SectionHeading 
          title="Gallery" 
          subtitle="Explore Miracle Hotel"
        />
        
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 text-sm font-medium transition-all duration-300 rounded-lg cursor-pointer ${
                activeCategory === category 
                  ? 'bg-gradient-to-r from-[#D4AF37] via-[#E2C258] to-[#C29F2F] text-[#1C1410] font-bold shadow-[0_0_20px_rgba(212,175,55,0.4)]' 
                  : 'bg-white border border-amber-900/15 text-[#3D3028] hover:border-gold-500/60 hover:text-[#8C6D15] hover:bg-amber-50/50 dark:bg-[#2A1E18]/80 dark:border-gold-500/20 dark:text-[#FDFBF7]/80 dark:hover:text-gold-400 dark:hover:bg-[#35261F]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <AnimatePresence>
            {filteredImages.map((image) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-[4/3] overflow-hidden rounded-xl group cursor-pointer bg-white border border-amber-900/15 dark:bg-[#271C17] dark:border-gold-500/20 hover:border-gold-500/60 hover:shadow-xl dark:hover:shadow-[0_8px_30px_rgba(212,175,55,0.25)] transition-all duration-300"
                onClick={() => setSelectedImage(image.src)}
              >
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                  <div className="p-3 bg-gold-500/20 border border-gold-500/40 rounded-full text-gold-400">
                    <ZoomIn size={26} />
                  </div>
                  <span className="text-xs font-semibold tracking-widest uppercase text-white bg-black/60 px-3 py-1 rounded-full border border-gold-500/30">
                    {image.alt}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={selectedImage} 
              alt="Gallery Preview" 
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
