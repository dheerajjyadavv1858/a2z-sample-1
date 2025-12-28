
import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  spanClass: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Lucknow Royal Residence",
    category: "Interior Design",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200",
    spanClass: "md:col-span-8 md:row-span-2 aspect-[16/10] md:aspect-auto"
  },
  {
    id: 2,
    title: "The Minimalist Loft",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1600607687940-4e2a09695d51?auto=format&fit=crop&q=80&w=800",
    spanClass: "md:col-span-4 md:row-span-1 aspect-square md:aspect-auto"
  },
  {
    id: 3,
    title: "Corporate Skyline Office",
    category: "Commercial Interior",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    spanClass: "md:col-span-4 md:row-span-1 aspect-square md:aspect-auto"
  },
  {
    id: 4,
    title: "Gomti Nagar Villa",
    category: "Exterior & Elevation",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000",
    spanClass: "md:col-span-6 md:row-span-1 aspect-[4/3] md:aspect-auto"
  },
  {
    id: 5,
    title: "Heritage Hotel Renovation",
    category: "Construction",
    image: "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&q=80&w=1000",
    spanClass: "md:col-span-6 md:row-span-1 aspect-[4/3] md:aspect-auto"
  }
];

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
      className={`relative group overflow-hidden cursor-none ${project.spanClass}`}
    >
      {/* Image Container */}
      <div className="w-full h-full overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        />
      </div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-blue via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-500"></div>

      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
        <span className="text-luxury-gold text-xs font-semibold tracking-[0.3em] uppercase mb-2">
          {project.category}
        </span>
        <h3 className="text-2xl md:text-3xl font-serif text-luxury-text mb-4">
          {project.title}
        </h3>
        <div className="flex items-center space-x-2 text-luxury-text/60 group-hover:text-luxury-gold transition-colors duration-300">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold">View Project</span>
          <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
      
      {/* Custom Hover Border Effect */}
      <div className="absolute inset-4 border border-luxury-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
    </motion.div>
  );
};

const PortfolioSection: React.FC = () => {
  return (
    <section id="projects" className="bg-luxury-beige py-24 md:py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 md:mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block mb-4"
            >
              <span className="text-luxury-terracotta text-xs font-bold tracking-[0.4em] uppercase">
                Featured Projects
              </span>
              <div className="w-12 h-[1px] bg-luxury-gold mt-2"></div>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-blue leading-tight"
            >
              Crafted Spaces, <br />
              <span className="italic font-normal text-luxury-terracotta">Real Results</span>
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-luxury-blue/60 font-sans text-base md:text-lg max-w-sm lg:text-right"
          >
            A selection of our recent interior, architectural, and construction projects across Lucknow and beyond.
          </motion.p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-3 gap-4 lg:gap-8 h-auto md:h-[1200px]">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-16 md:mt-24 text-center">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center space-x-6 text-luxury-blue"
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] group-hover:text-luxury-gold transition-colors">
              Explore All Projects
            </span>
            <div className="w-16 h-[1px] bg-luxury-blue group-hover:bg-luxury-gold group-hover:w-24 transition-all duration-500"></div>
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
