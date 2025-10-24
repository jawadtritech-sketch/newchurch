import React from 'react';

const Button = ({ children, primary = false, className = '' }) => {
  const baseStyle = 'px-6 py-3 rounded-md font-semibold text-center transition-transform transform hover:scale-105 shadow-md';
  const primaryStyle = 'bg-primary text-white hover:bg-primary-dark';
  const secondaryStyle = 'bg-secondary text-white hover:opacity-90';

  return (
    <a href="#" className={`${baseStyle} ${primary ? primaryStyle : secondaryStyle} ${className}`}>
      {children}
    </a>
  );
};

export default Button;