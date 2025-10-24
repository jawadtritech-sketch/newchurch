import React from "react";
import { motion } from "framer-motion";

const staff = [
  { id: 1, name: "Jessica Miller", designation: "Ministry Leader", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887" },
  { id: 2, name: "Michael Clark", designation: "Outreach Director", image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887" },
  { id: 3, name: "Daniel Garcia", designation: "Youth Coordinator", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887" },
  { id: 4, name: "Emily White", designation: "Care Ministry", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888" },
];

// --- FIX: Moved StaffCard component here, before it is used ---
const StaffCard = ({ name, designation, image }) => {
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.4 } },
  };

  const imageVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05, transition: { duration: 0.4 } },
  };

  return (
    <motion.div
      className="relative rounded-lg overflow-hidden shadow-lg"
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      <motion.img
        src={image}
        alt={name}
        className="w-full h-80 object-cover"
        variants={imageVariants}
      />
      <motion.div
        className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white"
        variants={overlayVariants}
        initial="hidden"
        animate="hidden"
        whileHover="visible"
      >
        <h3 className="text-2xl font-bold">{name}</h3>
        <p className="text-secondary font-medium mt-1">{designation}</p>
      </motion.div>
    </motion.div>
  );
};

const Staff = () => {
  return (
    <section className="py-20 bg-dark-bg">
      <div className="container mx-auto px-6 text-center">
        <p className="text-primary font-semibold mb-2">MEET THE FAITHFUL STAFF</p>
        <h2 className="text-4xl font-bold mb-4">Our Staff</h2>
        <p className="text-text-secondary max-w-2xl mx-auto mb-12">
          Our church is made up of hearts joined in Christ's love.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Now this will work correctly */}
          {staff.map((member) => (
            <StaffCard key={member.id} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Staff;