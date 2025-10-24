import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// We can use motion directly with the Link component for a cleaner implementation
const MotionLink = motion(Link);

// Array of nav links for easier management
const navLinks = [
  { title: 'Home', href: '/' },
  { title: 'About', href: '/about' },
  { title: 'Sermons', href: '/sermons' },
  { title: 'Gallery', href: '/gallery' },
  { title: 'Events', href: '/events' },
  { title: 'Donation', href: '/donation' },
];

// Animation variants for the mobile menu container
const menuVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
  exit: { opacity: 0, y: -20 },
};

// Animation variants for each mobile menu link
const linkVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0 },
};

// SVG Icons for the menu button
const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8 text-yellow-400"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
  </svg>
);

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8 text-yellow-400"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-blue-900 text-yellow-400 shadow-lg sticky top-0 z-50 animate-headerFadeIn">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <motion.h1
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl font-extrabold tracking-wide drop-shadow-lg"
          whileHover={{ scale: 1.05 }}
        >
          {/* Changed to Link to go home */}
          <Link to="/" className="hover:text-yellow-300 transition-colors duration-300">
            Faithful
          </Link>
        </motion.h1>

        {/* --- DESKTOP NAVIGATION --- */}
        <nav className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link, index) => (
            <MotionLink
              key={link.title}
              to={link.href}
              className="hover:text-yellow-300 font-semibold transition-colors duration-200"
              whileHover={{ scale: 1.1 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              {link.title}
            </MotionLink>
          ))}
          
          {/* --- FIX: "Plan a Visit" button is now a styled MotionLink --- */}
          <MotionLink
            to="/plan-visit"
            className="ml-4 font-bold px-6 py-3 rounded-md text-center transition-transform transform shadow-md bg-yellow-400 text-blue-900 hover:bg-yellow-300"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + navLinks.length * 0.1 }}
          >
            Plan a Visit
          </MotionLink>
        </nav>

        {/* --- MOBILE MENU BUTTON (Hamburger) --- */}
        <div className="md:hidden">
          <button onClick={toggleMenu} aria-label="Toggle menu">
            {isOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* --- MOBILE MENU DRAWER --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
            className="absolute top-full left-0 w-full bg-blue-900 shadow-lg md:hidden z-40"
          >
            <div className="flex flex-col items-center space-y-6 py-8">
              {navLinks.map((link) => (
                <motion.div key={link.title} variants={linkVariants}>
                  <Link
                    to={link.href}
                    className="text-2xl hover:text-yellow-300 transition-colors duration-300"
                    onClick={() => setIsOpen(false)} // Close menu on link click
                  >
                    {link.title}
                  </Link>
                </motion.div>
              ))}
              {/* "Plan a Visit" button for mobile */}
              <motion.div variants={linkVariants}>
                <Link
                  to="/plan-visit"
                  className="text-2xl px-6 py-3 rounded-md bg-yellow-400 text-blue-900 hover:bg-yellow-300"
                  onClick={() => setIsOpen(false)}
                >
                  Plan a Visit
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;

