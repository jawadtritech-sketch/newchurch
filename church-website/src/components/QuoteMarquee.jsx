// src/components/QuoteMarquee.jsx

import React from 'react';

const SeparatorIcon = () => (
  <svg
    className="w-12 h-12 mx-8 text-primary"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    ></path>
  </svg>
);

// We define the content once to keep the code clean
const MarqueeContent = () => (
  <div className="flex-shrink-0 flex items-center justify-around animate-marquee">
    <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-wider">
      LIVE WITH PURPOSE. LOVE WITH GRACE. SERVE WITH JOY.
    </h2>
    <SeparatorIcon />
  </div>
);

const QuoteMarquee = () => {
  return (
    <section className="py-12 bg-secondary text-dark-bg">
      <div className="relative flex overflow-x-hidden">
        {/* Render the content twice for a seamless loop */}
        <MarqueeContent />
        <MarqueeContent />
      </div>
    </section>
  );
};

export default QuoteMarquee;