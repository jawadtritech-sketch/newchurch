import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import herotry1 from '../assets/herotry1.jpeg';
const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-yellow-400 overflow-hidden">
      
      {/* 1. Dedicated Background Image Div */}
      <div
        className="absolute inset-0 z-[-1]" // Pushes this div to the very back
        style={{
          backgroundImage: `url(${herotry1})`, // Church prayers image
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>

      {/* 2. Overlay for readability */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* 3. Content */}
      <div className="relative z-10 text-center p-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-lg text-yellow-400"
        >
          Living faith through love
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl mb-8 drop-shadow-md text-yellow-200"
        >
          A beacon for spiritual growth and community.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button primary className="bg-yellow-400 text-black font-bold hover:bg-yellow-300">Get Started</Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;