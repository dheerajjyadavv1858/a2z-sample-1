
import React from 'react';
import { motion } from 'framer-motion';

const AboutSection: React.FC = () => {
  const trustPoints = [
    {
      title: "Experienced & Skilled Team",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: "End-to-End Project Execution",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      )
    },
    {
      title: "Premium Quality Materials",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
        </svg>
      )
    },
    {
      title: "Transparent Cost Estimation",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <section id="about" className="relative bg-luxury-beige py-24 md:py-32 lg:py-44 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        
        {/* Left Side: Text Content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="w-full lg:w-1/2 space-y-10 order-2 lg:order-1"
        >
          <div className="space-y-4">
            <motion.div variants={textVariants} className="inline-block">
              <span className="text-luxury-blue/60 text-xs font-semibold tracking-[0.3em] uppercase">
                About A2Z Engineering Solutions
              </span>
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: 48 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-[2px] bg-luxury-gold mt-2"
              ></motion.div>
            </motion.div>
            
            <motion.h2 variants={textVariants} className="text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-blue leading-tight">
              10+ Years of Designing <br />
              <span className="italic font-normal text-luxury-terracotta">& Building</span> Spaces That Last
            </motion.h2>
          </div>

          <motion.p variants={textVariants} className="text-luxury-blue/80 font-sans text-lg leading-relaxed max-w-xl font-light italic">
            "At A2Z Engineering Solutions, we bring together design sensibility, technical expertise, and on-ground execution."
          </motion.p>
          
          <motion.p variants={textVariants} className="text-luxury-blue/70 font-sans text-base leading-relaxed max-w-xl">
            For over a decade, we have delivered high-quality interior, architectural, and construction projects with precision, transparency, and trust. Our Lucknow-based studio is dedicated to transforming visions into architectural milestones.
          </motion.p>

          {/* Trust Points Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6">
            {trustPoints.map((point, idx) => (
              <motion.div 
                key={idx}
                variants={textVariants}
                className="flex items-start space-x-4 group"
              >
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-sm bg-luxury-blue/5 text-luxury-terracotta group-hover:bg-luxury-terracotta group-hover:text-luxury-beige transition-all duration-500">
                  {point.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="text-luxury-blue font-serif text-sm md:text-base font-semibold uppercase tracking-wider group-hover:text-luxury-terracotta transition-colors duration-300">
                    {point.title}
                  </h4>
                  <div className="w-0 h-[1px] bg-luxury-gold group-hover:w-full transition-all duration-500"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Imagery and Experience Badge */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full lg:w-1/2 relative order-1 lg:order-2"
        >
          {/* Main Image Reveal with Scale */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative z-10 aspect-[4/5] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
          >
            <img 
              src="https://images.unsplash.com/photo-1503387762-592dea58ec23?auto=format&fit=crop&q=80&w=1200" 
              alt="Architectural Planning"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-luxury-blue/10 mix-blend-multiply"></div>
          </motion.div>

          {/* Experience Badge */}
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, type: "spring", stiffness: 50 }}
            className="absolute -bottom-10 -left-10 md:-left-20 z-20 bg-luxury-blue p-8 md:p-12 shadow-2xl border border-luxury-gold/20"
          >
            <div className="text-center space-y-2">
              <span className="block text-5xl md:text-7xl font-serif text-luxury-gold leading-none">
                10+
              </span>
              <span className="block text-luxury-beige text-[10px] md:text-xs font-semibold tracking-[0.4em] uppercase">
                Years of <br /> Excellence
              </span>
            </div>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute -top-10 -right-10 w-40 h-40 border border-luxury-terracotta/20 -z-0"
          ></motion.div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-luxury-gold/5 -z-0 translate-x-4 translate-y-4"></div>
        </motion.div>
      </div>

      {/* Decorative Text in background */}
      <motion.div 
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 0.03, x: 0 }}
        transition={{ duration: 2 }}
        className="absolute top-20 right-0 opacity-[0.03] select-none pointer-events-none hidden lg:block"
      >
        <span className="text-[20rem] font-serif text-luxury-blue leading-none -tracking-tighter">
          A2Z
        </span>
      </motion.div>
    </section>
  );
};

export default AboutSection;
