
import React from 'react';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  title: string;
  description: string;
  index: number;
  icon: React.ReactNode;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, index, icon }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -10 }}
      className="group relative bg-[#23303d] p-8 lg:p-12 border border-luxury-gold/5 hover:border-luxury-gold/30 transition-all duration-500 flex flex-col h-full overflow-hidden"
    >
      {/* Icon Area */}
      <motion.div 
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="mb-8 text-luxury-gold group-hover:text-luxury-terracotta transition-colors duration-500"
      >
        <div className="w-12 h-12 flex items-center justify-center bg-luxury-blue/30 rounded-sm">
          {icon}
        </div>
      </motion.div>

      {/* Content */}
      <h3 className="text-2xl font-serif text-luxury-text mb-4 group-hover:text-luxury-gold transition-colors duration-500">
        {title}
      </h3>
      <p className="text-luxury-stone/80 font-sans text-sm leading-relaxed mb-8 flex-grow">
        {description}
      </p>

      {/* Decorative Line & Arrow */}
      <div className="flex items-center justify-between pt-4 border-t border-luxury-stone/10 group-hover:border-luxury-gold/20 transition-all">
        <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-stone font-semibold group-hover:text-luxury-gold">
          Learn More
        </span>
        <svg 
          className="w-5 h-5 text-luxury-gold transform group-hover:translate-x-2 transition-transform duration-500" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>

      {/* Drawing Line Animation on Hover */}
      <motion.div 
        initial={{ width: 0 }}
        whileHover={{ width: '100%' }}
        className="absolute bottom-0 left-0 h-[2px] bg-luxury-gold"
      ></motion.div>
    </motion.div>
  );
};

const ServicesSection: React.FC = () => {
  const services = [
    {
      title: "Interior Design",
      description: "Luxury residential and commercial interiors designed with functionality, comfort, and timeless aesthetics.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    {
      title: "Exterior Design",
      description: "Modern and elegant exterior designs that enhance elevation, identity, and long-term architectural value.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      title: "Architectural Planning",
      description: "Smart space planning and architectural solutions that balance creativity and structural precision.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 20l-5.447-2.724A2 2 0 013 15.488V5.512a2 2 0 011.553-1.788L9 2m6 18l5.447-2.724A2 2 0 0021 15.488V5.512a2 2 0 00-1.553-1.788L15 2m-6 18V2m6 18V2M9 2l6 18" />
        </svg>
      )
    },
    {
      title: "Construction",
      description: "End-to-end construction services with rigorous quality control, adherence to timelines, and transparency.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Estimation & Costing",
      description: "Accurate project estimation and budgeting to ensure financial clarity and total investment confidence.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="bg-luxury-blue py-24 md:py-32 lg:py-40 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-6"
          >
            <span className="text-luxury-gold text-xs font-semibold tracking-[0.4em] uppercase">
              Our Services
            </span>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="h-[1px] bg-luxury-gold mx-auto mt-2"
            ></motion.div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-text"
          >
            Complete Design & <br className="hidden md:block" />
            <span className="italic font-normal text-luxury-gold">Construction</span> Solutions
          </motion.h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
          {services.map((service, index) => (
            <ServiceCard 
              key={index} 
              index={index} 
              title={service.title} 
              description={service.description}
              icon={service.icon}
            />
          ))}
          
          {/* Decorative Call-to-Action Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col justify-center items-center p-8 lg:p-12 bg-luxury-gold text-luxury-blue text-center group cursor-pointer relative overflow-hidden"
          >
            <h3 className="text-3xl font-serif mb-6 leading-tight relative z-10">
              Ready to start your dream project?
            </h3>
            <p className="text-luxury-blue/80 text-sm font-medium mb-8 relative z-10">
              Consult with our experts for a personalized engineering solution.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-luxury-blue text-luxury-gold uppercase text-xs font-bold tracking-[0.2em] relative z-10 shadow-xl"
            >
              Get Consultation
            </motion.button>
            {/* Background design */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-blue/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 border border-luxury-blue/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
