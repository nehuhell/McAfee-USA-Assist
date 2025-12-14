import React, { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { APP_PAGES, CUSTOMER_SERVICE_PHONE, DISPLAY_PHONE, SERVICES_DATA } from '../constants';
import { SEO } from '../components/SEO';

export const Services: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    // Scroll to section if hash exists
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <>
      <SEO
        title={APP_PAGES.SERVICES.titleTemplate}
        description={APP_PAGES.SERVICES.descriptionTemplate}
      />

      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-700 to-blue-900 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Our Comprehensive McAfee Support Services
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            We provide expert assistance for every aspect of your McAfee experience.
            From initial setup to advanced troubleshooting, our USA-based team has you covered.
          </p>
          <a
            href={`tel:${CUSTOMER_SERVICE_PHONE}`}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-lg"
          >
            Get Support Now: {DISPLAY_PHONE}
          </a>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 text-center mb-12">
            How We Can Help You
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {SERVICES_DATA.map((service, index) => (
              <div
                key={service.slug}
                id={service.slug}
                className="bg-white p-8 rounded-lg shadow-xl hover:shadow-2xl transition-shadow duration-300 flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8"
              >
                <div className="flex-shrink-0 w-full md:w-auto text-center md:text-left">
                  <img
                    src={`https://picsum.photos/100/100?random=${index + 20}`}
                    alt={`${service.title} icon`}
                    className="w-24 h-24 mx-auto md:mx-0 rounded-full border-4 border-blue-100 p-1"
                    loading="lazy"
                  />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-blue-800 mb-4 text-center md:text-left">
                    {service.title}
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-6 text-center md:text-left">
                    {service.description}
                  </p>
                  <div className="text-center md:text-left">
                    <a
                      href={`tel:${CUSTOMER_SERVICE_PHONE}`}
                      className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-full shadow-md transition duration-300 transform hover:scale-105"
                      aria-label={`Call us for ${service.title}`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                      Call {DISPLAY_PHONE}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-20 bg-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Benefits of Choosing Our Support
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="p-6 bg-blue-700 rounded-lg shadow-md">
              <img
                src="https://picsum.photos/60/60?random=27"
                alt="Quick Resolution icon"
                className="w-12 h-12 mx-auto mb-4 rounded-full"
              />
              <h3 className="text-xl font-semibold mb-3">Quick Resolution</h3>
              <p className="text-blue-100">
                Minimizing your downtime with efficient troubleshooting.
              </p>
            </div>
            <div className="p-6 bg-blue-700 rounded-lg shadow-md">
              <img
                src="https://picsum.photos/60/60?random=28"
                alt="Expert Guidance icon"
                className="w-12 h-12 mx-auto mb-4 rounded-full"
              />
              <h3 className="text-xl font-semibold mb-3">Expert Guidance</h3>
              <p className="text-blue-100">
                Leverage our technicians' deep McAfee product knowledge.
              </p>
            </div>
            <div className="p-6 bg-blue-700 rounded-lg shadow-md">
              <img
                src="https://picsum.photos/60/60?random=29"
                alt="USA-Based Support icon"
                className="w-12 h-12 mx-auto mb-4 rounded-full"
              />
              <h3 className="text-xl font-semibold mb-3">USA-Based Support</h3>
              <p className="text-blue-100">
                Direct access to local experts who understand your needs.
              </p>
            </div>
            <div className="p-6 bg-blue-700 rounded-lg shadow-md">
              <img
                src="https://picsum.photos/60/60?random=30"
                alt="24/7 Availability icon"
                className="w-12 h-12 mx-auto mb-4 rounded-full"
              />
              <h3 className="text-xl font-semibold mb-3">24/7 Availability</h3>
              <p className="text-blue-100">
                Help is always just a phone call away, any time, any day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-gradient-to-r from-green-500 to-green-700 text-white py-16 md:py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Resolve Your McAfee Issues?
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            Our friendly and professional support team is standing by to assist you.
          </p>
          <a
            href={`tel:${CUSTOMER_SERVICE_PHONE}`}
            className="bg-blue-800 hover:bg-blue-900 text-white font-bold py-4 px-10 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-xl"
          >
            Call Us Today: {DISPLAY_PHONE}
          </a>
        </div>
      </section>
    </>
  );
};