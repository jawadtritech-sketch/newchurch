import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

// Animation variants for the container (the list)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // Time delay between each child animating in
    },
  },
};

// Animation variants for each item in the list
const itemVariants = {
  hidden: { opacity: 0, x: -50 }, // Start off-screen to the left
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } },
};

// --- FIX: Moved EventItem component here, before it is used ---
const EventItem = ({ date, title, image }) => (
  <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center bg-dark-bg p-4 rounded-lg shadow-sm gap-6 border-l-4 border-primary transition-all hover:shadow-xl hover:border-secondary">
    <img src={image} alt={title} className="w-full md:w-32 h-32 object-cover rounded-md" />
    <div className="flex-grow text-center md:text-left">
      <p className="text-text-secondary text-sm mb-1">{date}</p>
      <h3 className="text-2xl font-semibold text-text-primary">{title}</h3>
    </div>
    <Button>Read More</Button>
  </motion.div>
);

const Events = () => {
  return (
    <section className="bg-blue-900 text-yellow-400 py-12 animate-fadeIn">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-6 text-yellow-300">Upcoming Events</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <li className="bg-yellow-100 text-blue-900 rounded-lg shadow-lg p-6 transition-transform transform hover:scale-105 animate-fadeInUp">
            <h3 className="text-2xl font-bold mb-2">Sunday Worship</h3>
            <p className="mb-2">Every Sunday at 10:00 AM</p>
            <span className="inline-block bg-blue-900 text-yellow-100 px-3 py-1 rounded-full text-sm">Main Hall</span>
          </li>
          <li className="bg-yellow-100 text-blue-900 rounded-lg shadow-lg p-6 transition-transform transform hover:scale-105 animate-fadeInUp">
            <h3 className="text-2xl font-bold mb-2">Bible Study</h3>
            <p className="mb-2">Wednesdays at 7:00 PM</p>
            <span className="inline-block bg-blue-900 text-yellow-100 px-3 py-1 rounded-full text-sm">Room 2</span>
          </li>
          <li className="bg-yellow-100 text-blue-900 rounded-lg shadow-lg p-6 transition-transform transform hover:scale-105 animate-fadeInUp">
            <h3 className="text-2xl font-bold mb-2">Community Outreach</h3>
            <p className="mb-2">First Saturday of the month</p>
            <span className="inline-block bg-blue-900 text-yellow-100 px-3 py-1 rounded-full text-sm">Local Park</span>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Events;