import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const ServiceCard = ({ image, title, description }) => (
  <motion.div 
    variants={itemVariants}
    className="bg-yellow-100 text-blue-900 p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 transition-transform duration-300 text-center flex flex-col items-center"
  >
    {/* --- CHANGE START --- */}
    {/* Removed rounded-full, border, and fixed aspect ratio container */}
    <div className="w-full h-48 mb-4 overflow-hidden rounded-md"> {/* Rectangular container with rounded corners */}
      <img src={image} alt={title} className="w-full h-full object-cover" /> {/* Image covers the full container */}
    </div>
    {/* --- CHANGE END --- */}
    <h3 className="text-xl font-bold text-blue-900 mb-2">{title}</h3>
    <p className="text-blue-900 text-sm">{description}</p>
  </motion.div>
);

const Services = () => {
  return (
    <section className="py-20 bg-blue-900 text-yellow-400 animate-fadeIn">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4 text-yellow-300">Growing together in faith each week</h2>
        <p className="text-yellow-400 max-w-2xl mx-auto mb-12">
          We are devoted to uplifting lives by offering heartfelt worship, supportive outreach, and spiritual education.
        </p>
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <ServiceCard 
            image="https://images.unsplash.com/photo-1579203411213-642a1204e579?q=80&w=2070" 
            title="Sunday Worship" 
            description="Join us each week for uplifting worship, music, and prayer." 
          />
          <ServiceCard 
            image="https://images.unsplash.com/photo-1522854972-230c14406188?q=80&w=2070" 
            title="Outreach Programs" 
            description="Serving others through food drives, local support, and education." 
          />
          <ServiceCard 
            image="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070" 
            title="Faith Formation" 
            description="We offer Bible studies, classes, and groups for all ages." 
          />
          <ServiceCard 
            image="https://images.unsplash.com/photo-1540306159-00f7d5400d72?q=80&w=2070" 
            title="Community Support" 
            description="We nurture spiritual growth and community through caring programs." 
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

