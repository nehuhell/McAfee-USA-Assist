import React from 'react';
import { NavLink } from 'react-router-dom';
import { APP_PAGES, CUSTOMER_SERVICE_PHONE, DISPLAY_PHONE } from '../constants';
import { SEO } from '../components/SEO';

export const About: React.FC = () => {
  return (
    <>
      <SEO
        title={APP_PAGES.ABOUT.titleTemplate}
        description={APP_PAGES.ABOUT.descriptionTemplate}
      />

      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center lg:space-x-12">
            <div className="lg:w-1/2 mb-10 lg:mb-0">
              <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-6 leading-tight">
                About McAfee Customer Service USA
              </h1>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                At McAfee Customer Service USA, our mission is to provide unparalleled support,
                ensuring your McAfee products run seamlessly and your digital security remains robust.
                We understand the complexities of cybersecurity and are dedicated to simplifying
                your experience with expert, friendly assistance.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Our team of highly-trained technicians is based in the USA, offering a deep understanding
                of your needs and a commitment to resolving any technical challenge you face.
                From installation glitches to complex malware removal, we are your reliable partner
                in maintaining a secure online environment.
              </p>
              <NavLink
                to={APP_PAGES.SERVICES.path}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-lg"
              >
                Explore Our Services
              </NavLink>
            </div>
            <div className="lg:w-1/2">
              <img
                src="https://picsum.photos/800/600?random=15"
                alt="Our USA-based customer service team providing support"
                className="rounded-xl shadow-2xl object-cover w-full h-auto max-h-[450px]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-8">
            Why Choose Our USA-Based Support?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-6 bg-gray-50 rounded-lg shadow-md">
              <img
                src="https://picsum.photos/60/60?random=16"
                alt="Expert technicians icon"
                className="w-12 h-12 mx-auto mb-4 rounded-full"
              />
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Expert Technicians</h3>
              <p className="text-gray-600">
                Our specialists possess in-depth knowledge of all McAfee products,
                providing accurate and effective solutions.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg shadow-md">
              <img
                src="https://picsum.photos/60/60?random=17"
                alt="Fast and reliable support icon"
                className="w-12 h-12 mx-auto mb-4 rounded-full"
              />
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Fast & Reliable</h3>
              <p className="text-gray-600">
                We pride ourselves on quick response times and efficient resolution,
                minimizing your downtime.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg shadow-md">
              <img
                src="https://picsum.photos/60/60?random=18"
                alt="Customer satisfaction icon"
                className="w-12 h-12 mx-auto mb-4 rounded-full"
              />
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Customer-Centric</h3>
              <p className="text-gray-600">
                Your satisfaction is our priority. We offer personalized support tailored
                to your specific needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-800 text-white py-16 md:py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready for Hassle-Free McAfee Support?
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            Connect with our friendly USA-based team today and get the help you need.
          </p>
          <a
            href={`tel:${CUSTOMER_SERVICE_PHONE}`}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-10 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-xl"
          >
            Call Us Today: {DISPLAY_PHONE}
          </a>
        </div>
      </section>
    </>
  );
};