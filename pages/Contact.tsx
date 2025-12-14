import React, { useState } from 'react';
import { APP_PAGES, CUSTOMER_SERVICE_PHONE, DISPLAY_PHONE, SUPPORT_EMAIL } from '../constants';
import { SEO } from '../components/SEO';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend.
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you shortly.');
    setFormData({ name: '', email: '', subject: '', message: '' }); // Clear form
  };

  return (
    <>
      <SEO
        title={APP_PAGES.CONTACT.titleTemplate}
        description={APP_PAGES.CONTACT.descriptionTemplate}
      />

      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-blue-800 mb-6 leading-tight">
            Contact McAfee Customer Service
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            Reach out to our friendly USA-based support team for any McAfee-related inquiries or technical assistance.
            We're here to help!
          </p>
          <a
            href={`tel:${CUSTOMER_SERVICE_PHONE}`}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-lg inline-flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            Call Us Directly: {DISPLAY_PHONE}
          </a>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold text-blue-800 mb-8">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 text-lg font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-lg"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 text-lg font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-lg"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-gray-700 text-lg font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-lg"
                  placeholder="Topic of your inquiry"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 text-lg font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-lg"
                  placeholder="Please describe your issue or question"
                  required
                ></textarea>
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition duration-300 transform hover:scale-105 text-xl"
                >
                  Submit Message
                </button>
              </div>
            </form>
          </div>

          {/* Contact Details & Map */}
          <div>
            <h2 className="text-3xl font-bold text-blue-800 mb-8">Our Contact Information</h2>
            <div className="bg-gray-50 p-6 rounded-lg shadow-md mb-8">
              <p className="text-lg text-gray-700 mb-4">
                We're available 24/7 to provide assistance. Whether it's a quick question or a complex technical issue,
                our team is ready to help.
              </p>
              <p className="text-xl text-blue-800 font-semibold mb-2">
                Phone: <a href={`tel:${CUSTOMER_SERVICE_PHONE}`} className="text-green-600 hover:underline">{DISPLAY_PHONE}</a>
              </p>
              <p className="text-xl text-blue-800 font-semibold mb-2">
                Email: <a href={`mailto:${SUPPORT_EMAIL}`} className="text-blue-600 hover:underline">{SUPPORT_EMAIL}</a>
              </p>
              <p className="text-xl text-blue-800 font-semibold">
                Address: 123 Support Ave, Anytown, CA 90210, USA
              </p>
            </div>

            {/* Placeholder Map */}
            <h3 className="text-2xl font-bold text-blue-800 mb-4">Find Us on the Map</h3>
            <div className="w-full h-80 bg-gray-200 rounded-lg overflow-hidden shadow-md flex items-center justify-center text-gray-500">
              <img
                src="https://picsum.photos/800/600?random=35"
                alt="Placeholder map showing a generic location"
                className="w-full h-full object-cover"
              />
              <p className="absolute text-xl font-medium">Map Placeholder</p>
            </div>
            <p className="text-sm text-gray-500 mt-2 text-center">
              *Physical location for representational purposes only. All support is provided remotely.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};