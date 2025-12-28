
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Testimonial {
  id: number;
  text: string;
  author: string;
  project: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    text: "A2Z Engineering Solutions transformed our space beautifully. The quality, professionalism, and attention to detail exceeded our expectations.",
    author: "Rajesh Malhotra",
    project: "Lucknow Residential Interior"
  },
  {
    id: 2,
    text: "From planning to execution, the entire process was smooth and transparent. Highly recommended for premium interior and construction work.",
    author: "Dr. Ananya Singh",
    project: "Modern Clinic Architecture"
  },
  {
    id: 3,
    text: "The team's expertise in technical design and on-ground execution is unmatched in Lucknow. They delivered exactly what they promised, on time.",
    author: "Vikram Sethi",
    project: "Luxury Villa Construction"
  }
];

const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="bg-luxury-beige py-24 md:py-32 lg:py-44 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className="text-luxury-terracotta text-xs font-bold tracking-[0.4em] uppercase">
              Testimonials
            </span>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-2"></div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-blue"
          >
            What Our <span className="italic font-normal text-luxury-terracotta">Clients Say</span>
          </motion.h2>
        </div>

        {/* Slider Container */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="bg-luxury-stone/10 p-10 md:p-16 lg:p-20 relative text-center shadow-sm"
            >
              {/* Quote Icon */}
              <div className="absolute top-10 left-1/2 -translate-x-1/2 opacity-10">
                <svg width="80" height="60" viewBox="0 0 80 60" fill="currentColor" className="text-luxury-terracotta">
                  <path d="M22.8571 0C10.2857 0 0 10.2857 0 22.8571V60H34.2857V25.7143H11.4286C11.4286 19.4286 16.5714 14.2857 22.8571 14.2857V0ZM68.5714 0C56 0 45.7143 10.2857 45.7143 22.8571V60H80V25.7143H57.1429C57.1429 19.4286 62.2857 14.2857 68.5714 14.2857V0Z" />
                </svg>
              </div>

              <blockquote className="relative z-10">
                <p className="text-xl md:text-2xl lg:text-3xl font-serif text-luxury-blue leading-relaxed italic mb-10">
                  "{testimonials[currentIndex].text}"
                </p>
                
                <footer className="space-y-2">
                  <p className="text-luxury-blue font-sans font-bold uppercase tracking-[0.2em] text-sm">
                    {testimonials[currentIndex].author}
                  </p>
                  <p className="text-luxury-terracotta font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium">
                    {testimonials[currentIndex].project}
                  </p>
                </footer>
              </blockquote>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="flex justify-center items-center space-x-12 mt-12">
            <button 
              onClick={prevTestimonial}
              className="group p-4 rounded-full border border-luxury-blue/10 hover:border-luxury-gold transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5 text-luxury-blue group-hover:text-luxury-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            {/* Dots */}
            <div className="flex space-x-3">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                    currentIndex === idx ? 'bg-luxury-gold w-8' : 'bg-luxury-blue/20'
                  }`}
                />
              ))}
            </div>

            <button 
              onClick={nextTestimonial}
              className="group p-4 rounded-full border border-luxury-blue/10 hover:border-luxury-gold transition-all duration-300"
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5 text-luxury-blue group-hover:text-luxury-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-luxury-stone/5 to-transparent pointer-events-none -z-0"></div>
    </section>
  );
};

export default TestimonialsSection;
