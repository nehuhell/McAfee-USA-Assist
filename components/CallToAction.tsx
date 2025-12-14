import React from 'react';
import { CUSTOMER_SERVICE_PHONE, DISPLAY_PHONE } from '../constants';

export const CallToAction: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 md:bottom-4 md:right-4 z-40 p-4 md:p-0 flex justify-center md:justify-end">
      <a
        href={`tel:${CUSTOMER_SERVICE_PHONE}`}
        className="flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-xl text-lg transition-colors duration-300 transform hover:scale-105
                   md:py-4 md:px-8 md:text-xl"
        aria-label={`Call McAfee Customer Service at ${DISPLAY_PHONE}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 mr-3" viewBox="0 0 20 20" fill="currentColor">
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
        </svg>
        Call Now: {DISPLAY_PHONE}
      </a>
    </div>
  );
};