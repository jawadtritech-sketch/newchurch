import React from 'react';
import { motion } from 'framer-motion';

// Mock data for the gallery
const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070',
    alt: 'Community group studying together',
    span: 'md:col-span-2 md:row-span-2', // Large square
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1510257850069-b3a1a681335b?q=80&w=2070',
    alt: 'Person praying in church',
    span: 'md:col-span-1',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1594394393934-a9d551cbf5ac?q=80&w=2070',
    alt: 'Worship service with hands raised',
    span: 'md:col-span-1',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1579203411213-642a1204e579?q=80&w=2070',
    alt: 'Community dinner event',
    span: 'md:col-span-2',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1522854972-230c14406188?q=80&w=2070',
    alt: 'Serving food at an outreach event',
    span: 'md:col-span-2',
  },
];

// Animation for the container (stagger effect)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Animation for each image (fade in up)
const itemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 50 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const GalleryPage = () => {
  return (
    <section className="min-h-screen py-20 px-4 bg-dark-bg">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-extrabold mb-4 text-text-primary">Community Gallery</h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Moments of faith, fellowship, and service from our church family.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {galleryImages.map((image) => (
            <motion.div
              key={image.id}
              variants={itemVariants}
              className={`rounded-lg shadow-lg overflow-hidden ${image.span}`}
              whileHover={{ scale: 1.03, zIndex: 10, filter: 'brightness(80%)' }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default GalleryPage;