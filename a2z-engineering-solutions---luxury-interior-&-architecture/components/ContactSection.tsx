
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for form submission would go here
    console.log('Form Submitted:', formData);
    alert('Thank you for your interest. We will get back to you shortly.');
  };

  const services = [
    'Interior Design',
    'Exterior Design',
    'Architectural Planning',
    'Construction',
    'Estimation & Costing'
  ];

  return (
    <section id="contact" className="bg-luxury-blue py-24 md:py-32 lg:py-44 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-luxury-gold/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-32 items-start relative z-10">
        
        {/* Left Column: Text & Details */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 space-y-12"
        >
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-luxury-gold text-xs font-bold tracking-[0.4em] uppercase">
                Get In Touch
              </span>
              <div className="w-12 h-[1px] bg-luxury-gold mt-2"></div>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-text leading-tight">
              Let’s Build Something <br />
              <span className="italic font-normal text-luxury-gold">Exceptional Together</span>
            </h2>
            
            <p className="text-luxury-stone/80 font-sans text-lg leading-relaxed max-w-xl">
              Connect with A2Z Engineering Solutions for premium interior design, architecture, and construction services. Our team will guide you from concept to completion.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start space-x-6 group">
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20 rounded-sm group-hover:bg-luxury-gold group-hover:text-luxury-blue transition-all duration-500">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.3em] text-luxury-stone font-bold">Office Address</p>
                <p className="text-luxury-text text-lg">R2X4+JQC, Lucknow, Uttar Pradesh, India</p>
              </div>
            </div>

            <div className="flex items-start space-x-6 group">
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20 rounded-sm group-hover:bg-luxury-gold group-hover:text-luxury-blue transition-all duration-500">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.3em] text-luxury-stone font-bold">Contact Number</p>
                <a href="tel:+919454452770" className="text-luxury-text text-lg hover:text-luxury-gold transition-colors">+91 94544 52770</a>
              </div>
            </div>

            <div className="flex items-start space-x-6 group">
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20 rounded-sm group-hover:bg-luxury-gold group-hover:text-luxury-blue transition-all duration-500">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.3em] text-luxury-stone font-bold">Legacy</p>
                <p className="text-luxury-text text-lg">10+ Years of Industry Experience</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Form */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full lg:w-1/2 bg-[#2C3B4D] p-8 md:p-12 lg:p-16 shadow-2xl border border-luxury-gold/5"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-luxury-stone font-bold">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Your Name"
                  className="w-full bg-luxury-blue/30 border border-luxury-stone/10 px-4 py-4 text-luxury-text focus:outline-none focus:border-luxury-gold transition-all duration-300 placeholder:text-luxury-stone/30"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-luxury-stone font-bold">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  placeholder="+91 00000 00000"
                  className="w-full bg-luxury-blue/30 border border-luxury-stone/10 px-4 py-4 text-luxury-text focus:outline-none focus:border-luxury-gold transition-all duration-300 placeholder:text-luxury-stone/30"
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-luxury-stone font-bold">Email Address</label>
              <input 
                type="email" 
                required
                placeholder="your@email.com"
                className="w-full bg-luxury-blue/30 border border-luxury-stone/10 px-4 py-4 text-luxury-text focus:outline-none focus:border-luxury-gold transition-all duration-300 placeholder:text-luxury-stone/30"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-luxury-stone font-bold">Interested Service</label>
              <div className="relative">
                <select 
                  required
                  className="w-full bg-luxury-blue/30 border border-luxury-stone/10 px-4 py-4 text-luxury-text focus:outline-none focus:border-luxury-gold transition-all duration-300 appearance-none cursor-pointer"
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option value="" className="bg-luxury-blue">Select a service</option>
                  {services.map(s => (
                    <option key={s} value={s} className="bg-luxury-blue">{s}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-luxury-gold">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-luxury-stone font-bold">Your Message</label>
              <textarea 
                rows={4}
                placeholder="Tell us about your project..."
                className="w-full bg-luxury-blue/30 border border-luxury-stone/10 px-4 py-4 text-luxury-text focus:outline-none focus:border-luxury-gold transition-all duration-300 placeholder:text-luxury-stone/30 resize-none"
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <motion.button 
              whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(255,177,98,0.5)' }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-luxury-gold text-luxury-blue font-bold uppercase tracking-[0.2em] py-5 rounded-sm transition-all duration-300 shadow-xl"
            >
              Request Consultation
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
