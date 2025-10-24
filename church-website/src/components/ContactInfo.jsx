import React from 'react';

const ContactCard = ({ icon, title, line1, line2 }) => (
  <div className="bg-white p-8 rounded-lg border border-gray-200 text-center transition-all hover:shadow-xl hover:-translate-y-1">
    <div className="text-secondary text-3xl mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-text-primary mb-2">{title}</h3>
    <p className="text-text-secondary">{line1}</p>
    <p className="text-text-secondary font-semibold">{line2}</p>
  </div>
);

const ContactInfo = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6 text-center">
        <div className="bg-blue-900 text-yellow-400 p-8 rounded-lg shadow-lg animate-fadeIn">
          <h2 className="text-3xl font-bold mb-4 text-yellow-300">Contact Information</h2>
          <ul className="space-y-2">
            <li className="text-yellow-200">Phone: (123) 456-7890</li>
            <li className="text-yellow-200">Email: info@church.com</li>
            <li className="text-yellow-200">Address: 123 Church St, City</li>
          </ul>
        </div>
        <h2 className="text-4xl font-bold mb-4">Looking for support? Let us help!</h2>
        <p className="text-text-secondary max-w-2xl mx-auto mb-12">
          At Faithful, we welcome your questions and love to connect with you.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <ContactCard icon="✉️" title="Our contact email" line1="Our caring staff is here to help you!" line2="info@faithful.com" />
          <ContactCard icon="📞" title="Give us a call" line1="Mon - Fri from 9am to 17pm" line2="+1-840-841-2569" />
          <ContactCard icon="📍" title="Come see us" line1="Stop by our church in Atlanta!" line2="View on Google Maps" />
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;