import { motion } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "The staff was friendly and helpful, and the property was clean and comfortable.",
    author: "Guest Review",
    source: "Google"
  },
  {
    quote: "A quiet and serene place with a welcoming atmosphere.",
    author: "Guest Review",
    source: "Tripadvisor"
  },
  {
    quote: "Reasonable prices, helpful staff, and a convenient location.",
    author: "Guest Review",
    source: "Trip.com"
  },
  {
    quote: "The rooms were spacious and clean, and the breakfast offered a good variety.",
    author: "Guest Review",
    source: "Verified Guest"
  }
];

const ratings = [
  { platform: "Google", score: "3.8/5", count: "207 reviews" },
  { platform: "Tripadvisor", score: "4.1/5", count: "12 reviews" },
  { platform: "Trip.com", score: "3.0/5", count: "42 reviews" },
  { platform: "Verified", score: "7.4/10", count: "61 reviews" }
];

const highlights = [
  { name: "Cleanliness", score: "8.4/10" },
  { name: "Staff & Service", score: "8.6/10" },
  { name: "Amenities", score: "8.0/10" },
  { name: "Property Conditions", score: "8.4/10" }
];

export function GuestExperience() {
  return (
    <section id="reviews" className="section-padding bg-gradient-to-b from-[#FAF7F2] via-[#F3EDE2] to-[#FAF7F2] text-[#1C1410] dark:from-[#2B1E17] dark:via-[#1E130D] dark:to-[#140C08] dark:text-[#FDFBF7] border-y border-amber-900/10 dark:border-gold-500/20 relative overflow-hidden transition-colors duration-300">
      {/* Background Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-gold-500/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <SectionHeading 
          title="Feel at Home in Addis Ababa" 
          subtitle="Guest Experiences"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white border border-amber-900/15 dark:bg-gradient-to-br dark:from-[#35261E] dark:via-[#261A13] dark:to-[#1B110B] dark:border-gold-500/20 p-8 md:p-10 rounded-xl hover:border-gold-500/60 hover:shadow-xl dark:hover:shadow-[0_10px_35px_rgba(212,175,55,0.25)] dark:hover:from-[#3E2D24] dark:hover:to-[#22160F] hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="flex text-[#D4AF37] mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="font-serif text-xl md:text-2xl leading-relaxed mb-8 italic text-[#1C1410] dark:text-[#FDFBF7]">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center justify-between border-t border-amber-900/15 dark:border-gold-500/20 pt-6">
                <span className="font-medium tracking-wide uppercase text-sm text-[#4A3B32] dark:text-[#FDFBF7]/80">{testimonial.author}</span>
                <span className="text-xs text-[#8C6D15] dark:text-gold-400 bg-amber-500/10 dark:bg-gold-500/10 border border-amber-500/30 dark:border-gold-500/30 px-3 py-1 rounded-full font-medium">{testimonial.source}</span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 pt-16 border-t border-amber-900/15 dark:border-gold-500/20 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h4 className="font-serif text-2xl mb-8 text-[#1C1410] dark:text-[#FDFBF7]">Ratings Overview</h4>
            <div className="grid grid-cols-2 gap-6">
              {ratings.map((rating, idx) => (
                <div key={idx} className="bg-white border border-amber-900/15 dark:bg-gradient-to-br dark:from-[#30211A] dark:to-[#1E130D] p-6 dark:border-gold-500/20 rounded-xl hover:border-gold-500/60 hover:shadow-xl dark:hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] hover:-translate-y-1 transition-all duration-300">
                  <div className="text-3xl font-serif text-[#967417] dark:text-gold-gradient font-bold mb-1">{rating.score}</div>
                  <div className="text-sm font-medium tracking-wide text-[#1C1410] dark:text-[#FDFBF7]">{rating.platform}</div>
                  <div className="text-xs text-[#6E5D53] dark:text-[#FDFBF7]/60 mt-1">{rating.count}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-2xl mb-8 text-[#1C1410] dark:text-[#FDFBF7]">Guest Feedback Highlights</h4>
            <div className="space-y-6">
              {highlights.map((highlight, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium tracking-wide text-[#1C1410] dark:text-[#FDFBF7]">{highlight.name}</span>
                    <span className="text-[#967417] dark:text-gold-gradient font-serif font-bold">{highlight.score}</span>
                  </div>
                  <div className="h-1.5 w-full bg-amber-900/10 dark:bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(parseFloat(highlight.score.split('/')[0]) / 10) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]"
                    />
                  </div>
                </div>
              ))}
              <p className="text-xs text-[#6E5D53] dark:text-[#FDFBF7]/50 mt-4 italic">*Scores based on verified review sources.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
