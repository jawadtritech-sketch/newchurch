// src/components/HeroSlider.jsx

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button'; // Assuming you still want a button here

const slides = [
  {
    image: 'https://wallpapercave.com/wp/wp11306307.jpg', // Group in discussion/community
    title: 'Join our Faithful family and grow with us now',
    description: 'Experience true fellowship and find your purpose in a supportive environment.',
    buttonText: 'Join Community',
    buttonLink: '/about',
  },
  {
    image: 'https://img.freepik.com/free-photo/people-holding-hands-praying-together_53876-138119.jpg', // Worship service / hands raised
    title: 'Experience uplifting worship and powerful messages',
    description: 'Connect with God through inspiring music and sermons every Sunday.',
    buttonText: 'View Services',
    buttonLink: '/events',
  },
  {
    image: 'https://wallpapercave.com/wp/wp11306307.jpg', // Outreach/helping hands
    title: 'Make a difference with us in the community',
    description: 'Engage in outreach programs that bring hope and support to those in need.',
    buttonText: 'Get Involved',
    buttonLink: '/donation',
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000); // Change slide every 7 seconds

    return () => clearInterval(timer); // Cleanup on unmount
  }, []);

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    exit: { opacity: 0, y: -30, transition: { duration: 0.6, ease: "easeIn" } },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
      <AnimatePresence>
        <motion.img
          key={slides[currentSlide].image} // Key is crucial for AnimatePresence
          src={slides[currentSlide].image}
          alt={slides[currentSlide].title}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-black opacity-60"></div> {/* Dark overlay */}

      <div className="relative z-10 text-center p-4 max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.h1
            key={slides[currentSlide].title} // Key for AnimatePresence
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={textVariants}
            className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-lg leading-tight"
          >
            {slides[currentSlide].title}
          </motion.h1>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.p
            key={slides[currentSlide].description} // Key for AnimatePresence
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={textVariants}
            transition={{ delay: 0.2 }} // Delay description slightly
            className="text-xl md:text-2xl mb-8 drop-shadow-md max-w-3xl mx-auto"
          >
            {slides[currentSlide].description}
          </motion.p>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={slides[currentSlide].buttonText} // Key for AnimatePresence
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={textVariants}
            transition={{ delay: 0.4 }} // Delay button slightly
          >
            <Button primary href={slides[currentSlide].buttonLink}>
              {slides[currentSlide].buttonText}
            </Button>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default HeroSlider;