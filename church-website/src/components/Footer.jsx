import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-yellow-400 py-8 animate-fadeIn">
      <div className="container mx-auto px-6 py-12">
        {/* Added grid-cols-1 for a clean mobile stack */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold mb-4 text-yellow-300">Faithful</h3>
            <p className="text-gray-400 max-w-md">
              A church family devoted to worship, prayer, and service. We welcome all to share in God's love and walk together in faith.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-yellow-300">Links</h4>
            <ul className="space-y-2 text-gray-400">
              {/* Added smooth transitions and new links */}
              <li><Link to="/" className="hover:text-yellow-300 transition-colors duration-300">Home</Link></li>
              <li><Link to="/about" className="hover:text-yellow-300 transition-colors duration-300">About Us</Link></li>
              <li><Link to="/sermons" className="hover:text-yellow-300 transition-colors duration-300">Sermons</Link></li>
              <li><Link to="/events" className="hover:text-yellow-300 transition-colors duration-300">Events</Link></li>
              <li><Link to="/gallery" className="hover:text-yellow-300 transition-colors duration-300">Gallery</Link></li>
              <li><Link to="/donation" className="hover:text-yellow-300 transition-colors duration-300">Donation</Link></li>
              <li><Link to="/plan-visit" className="hover:text-yellow-300 transition-colors duration-300">Plan a Visit</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-yellow-300">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>info@faithful.com</li>
              <li>1234 Harmony Lane,</li>
              <li>Atlanta, GA 30309</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500">
          <p className="text-yellow-300">&copy; {new Date().getFullYear()} Faithful. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

