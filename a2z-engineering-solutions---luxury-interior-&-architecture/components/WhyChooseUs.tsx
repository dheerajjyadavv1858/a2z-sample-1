
import React, { useState, useEffect } from 'react';
import { motion, useSpring, useTransform, animate } from 'framer-motion';

const CountUp: React.FC<{ value: string; label: string; index: number }> = ({ value, label, index }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const numericValue = parseInt(value);
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    const controls = animate(0, numericValue, {
      duration: 2,
      delay: 0.5 + index * 0.1,
      onUpdate(value) {
        setDisplayValue(Math.floor(value));
      },
    });
    return () => controls.stop();
  }, [numericValue, index]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="text-center lg:text-left"
    >
      <div className="relative inline-block lg:block">
        <span className="text-5xl md:text-6xl font-serif text-luxury-gold block mb-3">
          {displayValue}{suffix}
        </span>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: 48 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
          className="h-[2px] bg-luxury-terracotta mx-auto lg:ml-0 mb-4"
        ></motion.div>
      </div>
      <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase text-luxury-stone">
        {/* Fix: use 'label' prop instead of undefined 'counter' */}
        {label}
      </span>
    </motion.div>
  );
};

// Re-defining internal interface for component to fix missing reference
const counterData = [
  { value: "10+", label: "Years Experience" },
  { value: "150+", label: "Projects Completed" },
  { value: "100+", label: "Happy Clients" },
  { value: "100%", label: "Quality Focus" }
];

const WhyChooseUs: React.FC = () => {
  const points = [
    {
      title: "10+ Years Experience",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "End-to-End Management",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      title: "High-Quality Materials",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-1.947 3.42 3.42 0 016.438 0 3.42 3.42 0 001.946 1.947 3.42 3.42 0 010 6.438 3.42 3.42 0 00-1.947 1.946 3.42 3.42 0 01-6.437 0 3.42 3.42 0 00-1.947-1.946 3.42 3.42 0 010-6.438z" />
        </svg>
      )
    },
    {
      title: "Transparent Pricing",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )
    },
    {
      title: "On-Time Delivery",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
        </svg>
      )
    }
  ];

  return (
    <section id="why-choose-us" className="bg-luxury-blue py-24 md:py-32 lg:py-44 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Part 1: Content + Image */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32 mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full lg:w-1/2"
          >
            <div className="mb-8">
              <span className="text-luxury-gold text-xs font-bold tracking-[0.4em] uppercase block mb-4">
                Why Choose Us
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-luxury-text leading-tight mb-8">
                Trusted for Quality, <br />
                <span className="italic font-normal text-luxury-gold">Design & Execution</span>
              </h2>
              <p className="text-luxury-stone/80 font-sans text-base leading-relaxed max-w-lg mb-12">
                With over a decade of hands-on experience, A2Z Engineering Solutions delivers design-driven, technically sound, and well-executed projects. We focus on quality, transparency, and long-term value.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
              {points.map((point, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  className="flex items-center space-x-3 group"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="flex-shrink-0 w-8 h-8 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold group-hover:bg-luxury-gold group-hover:text-luxury-blue transition-all duration-300"
                  >
                    {point.icon}
                  </motion.div>
                  <span className="text-sm font-medium tracking-wide text-luxury-text group-hover:text-luxury-gold transition-colors">
                    {point.title}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative"
          >
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="aspect-square relative overflow-hidden group shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" 
                alt="Architectural Abstract"
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-luxury-blue/40 mix-blend-multiply"></div>
              {/* Decorative Corners with reveal animation */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 }}
                className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-luxury-gold/30 -translate-y-4 translate-x-4"
              ></motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-0 left-0 w-24 h-24 border-b-2 border-l-2 border-luxury-gold/30 translate-y-4 -translate-x-4"
              ></motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Part 2: Trust Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 border-t border-luxury-stone/10 pt-16">
          {counterData.map((counter, index) => (
            <CountUp key={index} value={counter.value} label={counter.label} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
