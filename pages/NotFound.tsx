import React from 'react';
import { NavLink } from 'react-router-dom';
import { APP_PAGES, CUSTOMER_SERVICE_PHONE, DISPLAY_PHONE } from '../constants';
import { SEO } from '../components/SEO';

export const NotFound: React.FC = () => {
  return (
    <section className="min-h-[calc(100vh-theme(spacing.32))] flex items-center justify-center bg-gray-50 py-16 px-4">
      <SEO
        title={`Page Not Found (404) | McAfee Customer Service ${DISPLAY_PHONE}`}
        description="The page you requested could not be found on McAfee Customer Service website. Please check the URL or navigate back to the homepage."
      />
      <div className="text-center p-8 bg-white rounded-lg shadow-xl max-w-md w-full">
        <h1 className="text-6xl font-extrabold text-blue-800 mb-4">404</h1>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Page Not Found</h2>
        <p className="text-lg text-gray-700 mb-8">
          Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
        </p>
        <NavLink
          to={APP_PAGES.HOME.path}
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-lg"
        >
          Go to Homepage
        </NavLink>
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-md text-gray-700 mb-4">
            If you need immediate assistance, please call us:
          </p>
          <a
            href={`tel:${CUSTOMER_SERVICE_PHONE}`}
            className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-full shadow-md transition duration-300 transform hover:scale-105 text-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            Call {DISPLAY_PHONE}
          </a>
        </div>
      </div>
    </section>
  );
};