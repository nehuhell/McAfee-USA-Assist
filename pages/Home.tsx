import React from 'react';
import { NavLink } from 'react-router-dom';
import { APP_PAGES, CUSTOMER_SERVICE_PHONE, DISPLAY_PHONE, SERVICES_DATA } from '../constants';
import { SEO } from '../components/SEO';

export const Home: React.FC = () => {
  return (
    <>
      <SEO
        title={APP_PAGES.HOME.titleTemplate}
        description={APP_PAGES.HOME.descriptionTemplate}
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16 md:py-24 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Your Trusted McAfee Customer Service Partner in the USA
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            Experience unparalleled support for all your McAfee product needs. From installation to troubleshooting,
            our USA-based experts are here to help, 24/7.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={`tel:${CUSTOMER_SERVICE_PHONE}`}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-lg"
            >
              Call Now: {DISPLAY_PHONE}
            </a>
            <NavLink
              to={APP_PAGES.CONTACT.path}
              className="bg-white hover:bg-gray-100 text-blue-800 font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-lg"
            >
              Get Online Support
            </NavLink>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-8">
            Solving Your McAfee Issues, Seamlessly
          </h2>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            At McAfee Customer Service USA, we understand the importance of keeping your digital life secure.
            Our dedicated team provides expert assistance for a wide range of McAfee-related challenges,
            ensuring your software works perfectly and your peace of mind is protected.
            With our prompt and reliable support, you can focus on what matters most.
            <br className="hidden md:block" /> For immediate help, don't hesitate to <a href={`tel:${CUSTOMER_SERVICE_PHONE}`} className="text-green-600 hover:underline font-semibold">call us at {DISPLAY_PHONE}</a>.
          </p>
        </div>
      </section>

      {/* Common Issues Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 text-center mb-12">
            Common Issues We Resolve
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.slice(0, 6).map((service, index) => (
              <div
                key={service.slug}
                className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1"
              >
                <img
                  src={`https://picsum.photos/60/60?random=${index + 1}`}
                  alt={`${service.title} icon`}
                  className="w-12 h-12 mb-4 rounded-full mx-auto"
                />
                <h3 className="text-xl font-semibold text-blue-800 mb-3 text-center">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {service.description}
                </p>
                <div className="mt-6 text-center">
                  <NavLink
                    to={`${APP_PAGES.SERVICES.path}#${service.slug}`}
                    className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200 inline-flex items-center"
                    aria-label={`Learn more about ${service.title}`}
                  >
                    Learn More
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <NavLink
              to={APP_PAGES.SERVICES.path}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-lg"
            >
              View All Services
            </NavLink>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-800 text-white py-16 md:py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Immediate Assistance?
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            Don't let McAfee issues disrupt your day. Our expert technicians are ready to provide instant support.
          </p>
          <a
            href={`tel:${CUSTOMER_SERVICE_PHONE}`}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-10 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-xl"
          >
            Call McAfee Support: {DISPLAY_PHONE}
          </a>
        </div>
      </section>
    </>
  );
};