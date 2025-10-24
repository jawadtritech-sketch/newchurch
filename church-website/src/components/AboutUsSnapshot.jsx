// src/components/AboutUsSnapshot.jsx

import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button'; // Assuming you still want a button 
import abouttry1 from '../assets/abouttry1.jpeg';
import pastorimg from '../assets/pastorimg.jpeg';

const AboutUsSnapshot = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: "easeOut" } },
  };

  return (
    <section className="py-20 bg-dark-bg text-text-primary">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Section: Image and Quote */}
        <div className="relative h-96 lg:h-auto overflow-hidden rounded-lg shadow-xl">
          <motion.img
            src={abouttry1} // Image of someone praying or in thought
            alt="Person in prayer"
            className="w-full h-full object-cover"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={imageVariants}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70"></div>
          <motion.blockquote
            className="absolute bottom-6 left-6 right-6 text-white text-2xl md:text-3xl italic font-serif leading-snug"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={textVariants}
          >
            "For where two or three are gathered in my name, there am I among them."
            <footer className="mt-4 text-lg font-sans not-italic text-secondary">- Matthew 18:20</footer>
          </motion.blockquote>
        </div>

        {/* Right Section: Text and Secondary Image */}
        <div className="space-y-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={textVariants}
          >
            <p className="text-secondary font-semibold uppercase tracking-wider mb-2">A BEACON FOR SPIRITUAL GROWTH</p>
            <h2 className="text-5xl font-extrabold leading-tight">
              Fostering faith and connection here
            </h2>
            <p className="mt-6 text-xl text-text-secondary leading-relaxed">
              Faithful is a vibrant community rooted in Christian values, caring for
              people and inspiring lives through worship, outreach, and education. We believe in building strong bonds,
              supporting each other, and making a positive impact in the world.
            </p>
            <div className="mt-8">
                <Button primary>Learn More About Us</Button>
            </div>
          </motion.div>
          <motion.img
            src={pastorimg} // Image of people studying Bible/community
            alt="Community studying together"
            className="w-full h-64 object-cover rounded-lg shadow-xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={imageVariants}
          />
        </div>
      </div>
    </section>
  );
};

export default AboutUsSnapshot;