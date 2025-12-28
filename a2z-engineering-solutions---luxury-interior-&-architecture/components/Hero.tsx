
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row overflow-hidden">
      {/* Left Content Area */}
      <div className="w-full lg:w-[45%] bg-luxury-blue flex flex-col justify-center px-8 md:px-16 lg:px-24 py-32 lg:py-0 z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Tagline */}
          <motion.div variants={itemVariants} className="flex items-center space-x-4">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 48 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-[1px] bg-luxury-gold"
            ></motion.div>
            <span className="text-luxury-gold text-xs md:text-sm font-semibold tracking-[0.4em] uppercase">
              Interior • Architecture • Construction
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-7xl font-serif text-luxury-text leading-[1.1] md:leading-[1.15]">
            Designing Spaces <br />
            <span className="italic font-normal">That Define Your</span> <br />
            <span className="text-luxury-gold">Lifestyle.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p variants={itemVariants} className="text-luxury-stone font-sans text-base md:text-lg max-w-lg leading-relaxed font-light">
            Over 10 years of experience delivering premium interior, architectural, and construction solutions with trust and precision in Lucknow.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
            <motion.button 
              whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(255,177,98,0.5)' }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden bg-luxury-gold text-luxury-blue px-10 py-5 text-sm font-bold uppercase tracking-widest transition-all duration-500"
            >
              <span className="relative z-10 transition-colors duration-500 group-hover:text-luxury-gold text-luxury-blue">View Our Projects</span>
              <span className="absolute inset-0 bg-luxury-blue scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></span>
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="group relative border border-luxury-gold/50 px-10 py-5 text-sm font-bold uppercase tracking-widest transition-all duration-500 hover:border-luxury-gold hover:text-luxury-gold"
            >
              Get Free Consultation
            </motion.button>
          </motion.div>
          
          {/* Experience Badge */}
          <motion.div variants={itemVariants} className="pt-8 flex items-center space-x-10">
            <div>
              <p className="text-3xl font-serif text-luxury-gold">10+</p>
              <p className="text-[10px] uppercase tracking-widest text-luxury-stone font-medium">Years Experience</p>
            </div>
            <div className="h-10 w-[1px] bg-luxury-stone/20"></div>
            <div>
              <p className="text-3xl font-serif text-luxury-gold">500+</p>
              <p className="text-[10px] uppercase tracking-widest text-luxury-stone font-medium">Projects Delivered</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Right Image Area */}
      <div className="relative w-full lg:w-[55%] h-[50vh] lg:h-screen overflow-hidden">
        {/* Background Image with Animation */}
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <motion.img
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1600"
            alt="Luxury Interior Architecture"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Overlay Gradients */}
        <div className="absolute inset-0 custom-gradient pointer-events-none"></div>
        <div className="absolute inset-0 bg-luxury-blue/20 pointer-events-none"></div>

        {/* Location Info (Floating Desktop) */}
        <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="absolute bottom-12 right-12 hidden lg:block z-20 text-right"
        >
            <p className="text-luxury-gold font-serif text-2xl italic">Lucknow</p>
            <p className="text-luxury-text/60 text-[10px] uppercase tracking-[0.3em] font-light">Uttar Pradesh, India</p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 lg:hidden"
      >
        <span className="text-luxury-gold/50 text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-[1px] h-12 bg-gradient-to-b from-luxury-gold/50 to-transparent"
        ></motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
