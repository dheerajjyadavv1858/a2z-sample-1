
import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const quickLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    'Interior Design',
    'Exterior Design',
    'Architecture',
    'Construction',
    'Estimation'
  ];

  return (
    <footer className="bg-luxury-blue pt-24 pb-12 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Top Border Drawing Animation */}
      <motion.div 
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: '100%', opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="absolute top-0 left-0 h-[1px] bg-luxury-gold/20"
      ></motion.div>

      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20"
        >
          
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-8">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="flex flex-col group cursor-pointer w-fit"
            >
              <span className="text-luxury-gold text-3xl font-bold tracking-tighter transition-colors duration-300">
                A2Z
              </span>
              <span className="text-luxury-text text-xs font-light tracking-[0.25em] uppercase -mt-1 opacity-80">
                Engineering Solutions
              </span>
            </motion.div>
            <p className="text-luxury-stone text-sm leading-relaxed max-w-xs font-light tracking-wide">
              Designing and building premium spaces with trust, precision, and over a decade of hands-on experience in Lucknow.
            </p>
            <div className="flex space-x-5">
              {['facebook', 'instagram', 'linkedin', 'twitter'].map((social) => (
                <motion.a 
                  key={social}
                  href={`#${social}`} 
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-8 h-8 rounded-full border border-luxury-stone/20 flex items-center justify-center text-luxury-stone hover:text-luxury-gold hover:border-luxury-gold transition-all duration-300"
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-1.5 h-1.5 bg-current rounded-full"></div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-luxury-text font-serif text-lg tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-luxury-stone/70 text-sm hover:text-luxury-gold transition-colors duration-300 flex items-center group"
                  >
                    <motion.span 
                      whileHover={{ width: 12 }}
                      className="w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-3 mr-0 group-hover:mr-2"
                    ></motion.span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-luxury-text font-serif text-lg tracking-wider uppercase">Services</h4>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service}>
                  <a 
                    href="#services" 
                    className="text-luxury-stone/70 text-sm hover:text-luxury-gold transition-colors duration-300 flex items-center group"
                  >
                    <motion.span 
                      whileHover={{ width: 12 }}
                      className="w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-3 mr-0 group-hover:mr-2"
                    ></motion.span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-4 space-y-8">
            <h4 className="text-luxury-text font-serif text-lg tracking-wider uppercase">Contact Info</h4>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <svg className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-luxury-stone text-sm leading-relaxed">
                  R2X4+JQC, Lucknow,<br />Uttar Pradesh, India
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <svg className="w-5 h-5 text-luxury-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+919454452770" className="text-luxury-stone text-sm hover:text-luxury-gold transition-colors font-medium">
                  +91 94544 52770
                </a>
              </div>
              <div className="pt-4 border-t border-luxury-stone/10">
                <div className="flex items-center space-x-3">
                  <motion.span 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-2xl font-serif text-luxury-gold"
                  >10+</motion.span>
                  <span className="text-[10px] uppercase tracking-widest text-luxury-stone/60">Years of Luxury<br />Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-luxury-gold/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-luxury-stone/40 text-[10px] uppercase tracking-widest text-center md:text-left">
            © 2025 A2Z Engineering Solutions. Crafted with Precision in Lucknow.
          </p>
          <div className="flex space-x-8">
            <a href="#privacy" className="text-luxury-stone/40 text-[10px] uppercase tracking-widest hover:text-luxury-gold transition-colors">Privacy Policy</a>
            <a href="#terms" className="text-luxury-stone/40 text-[10px] uppercase tracking-widest hover:text-luxury-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
