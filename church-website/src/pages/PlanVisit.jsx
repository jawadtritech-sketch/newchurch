import React from 'react';
import { motion } from 'framer-motion';

const PlanVisit = () => (
  <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-blue-900 text-yellow-400 py-12 px-4">
    <div className="md:w-1/2 w-full flex flex-col items-start justify-center mb-8 md:mb-0 md:pr-12">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold mb-6 text-yellow-300"
      >
        Plan a Visit
      </motion.h2>
      <p className="text-lg text-yellow-200 mb-4">We'd love to welcome you! Fill out the form and we'll help you plan your visit to our church.</p>
      <ul className="text-yellow-100 space-y-2">
        <li>✔ Friendly greeters</li>
        <li>✔ Reserved seating</li>
        <li>✔ Guided tour</li>
        <li>✔ Meet our staff</li>
      </ul>
    </div>
    <motion.form
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="md:w-1/2 w-full bg-yellow-100 text-blue-900 p-8 rounded-lg shadow-lg flex flex-col"
    >
      <h3 className="text-2xl font-bold mb-4 text-blue-900">Visitor Information</h3>
      <label className="mb-2 font-semibold" htmlFor="name">Name</label>
      <input className="mb-4 p-3 rounded bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400" type="text" id="name" name="name" required />
      <label className="mb-2 font-semibold" htmlFor="email">Email</label>
      <input className="mb-4 p-3 rounded bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400" type="email" id="email" name="email" required />
      <label className="mb-2 font-semibold" htmlFor="date">Preferred Visit Date</label>
      <input className="mb-4 p-3 rounded bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400" type="date" id="date" name="date" required />
      <label className="mb-2 font-semibold" htmlFor="message">Message</label>
      <textarea className="mb-6 p-3 rounded bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400" id="message" name="message" rows="4" placeholder="Anything we should know?" />
      <button type="submit" className="bg-yellow-400 text-blue-900 font-bold py-3 px-6 rounded hover:bg-yellow-300 transition-colors duration-200">Submit</button>
    </motion.form>
  </section>
);

export default PlanVisit;
