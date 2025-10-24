import React from 'react';
import { motion } from 'framer-motion';

// Mock data for the sermons
const sermons = [
  {
    id: 1,
    title: 'The Power of Forgiveness',
    speaker: 'Pastor John Doe',
    date: 'Oct 20, 2025',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070',
  },
  {
    id: 2,
    title: 'Living with Purpose',
    speaker: 'Pastor Jane Smith',
    date: 'Oct 13, 2025',
    image: 'https://images.unsplash.com/photo-1594394393934-a9d551cbf5ac?q=80&w=2070',
  },
  {
    id: 3,
    title: 'A Foundation of Faith',
    speaker: 'Pastor John Doe',
    date: 'Oct 6, 2025',
    image: 'https://images.unsplash.com/photo-1510257850069-b3a1a681335b?q=80&w=2070',
  }
];

// Animation for the container (stagger effect)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// Animation for each card (fade in up)
const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

// A sub-component for the sermon card
const SermonCard = ({ title, speaker, date, image }) => (
  <motion.div
    variants={itemVariants}
    className="bg-light-bg rounded-lg shadow-lg overflow-hidden flex flex-col"
  >
    <img src={image} alt={title} className="w-full h-48 object-cover" />
    <div className="p-6 flex flex-col flex-grow">
      <p className="text-sm text-secondary font-semibold uppercase">{speaker}</p>
      <h3 className="text-2xl font-bold text-text-primary mt-2 mb-3">{title}</h3>
      <p className="text-text-secondary mb-6 flex-grow">{date}</p>
      <div className="flex space-x-4">
        <a href="#" className="flex-1 text-center bg-primary text-white py-2 px-4 rounded font-semibold hover:bg-primary-dark transition-colors">
          Watch Now
        </a>
        <a href="#" className="flex-1 text-center bg-gray-700 text-text-primary py-2 px-4 rounded font-semibold hover:bg-gray-600 transition-colors">
          Listen
        </a>
      </div>
    </div>
  </motion.div>
);

const SermonsPage = () => {
  return (
    <section className="min-h-screen py-20 px-4 bg-dark-bg">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-extrabold mb-4 text-text-primary">Latest Sermons</h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Find encouragement and inspiration from our weekly messages.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {sermons.map((sermon) => (
            <SermonCard
              key={sermon.id}
              title={sermon.title}
              speaker={sermon.speaker}
              date={sermon.date}
              image={sermon.image}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SermonsPage;
