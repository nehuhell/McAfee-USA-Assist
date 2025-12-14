import React from 'react';
import { NavLink } from 'react-router-dom';
import { CUSTOMER_SERVICE_PHONE, DISPLAY_PHONE, SUPPORT_EMAIL, NAVIGATION_ITEMS } from '../constants';
import { SocialLinks } from './SocialLinks';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-800 text-white py-10 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-bold mb-4">McAfee Support</h3>
          <p className="text-blue-200 text-sm">
            Your trusted partner for all McAfee product support needs.
            Dedicated to providing fast, reliable, and expert assistance across the USA.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {NAVIGATION_ITEMS.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className="text-blue-200 hover:text-white transition-colors duration-200 text-sm"
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-xl font-bold mb-4">Contact Us</h3>
          <p className="text-blue-200 text-sm mb-2">
            Phone: <a href={`tel:${CUSTOMER_SERVICE_PHONE}`} className="hover:underline">{DISPLAY_PHONE}</a>
          </p>
          <p className="text-blue-200 text-sm mb-2">
            Email: <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:underline">{SUPPORT_EMAIL}</a>
          </p>
          <p className="text-blue-200 text-sm">
            Address: 123 Support Ave, Anytown, CA 90210, USA
          </p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-bold mb-4">Follow Us</h3>
          <SocialLinks />
        </div>
      </div>

      <div className="border-t border-blue-700 mt-8 pt-8 text-center text-blue-300 text-sm">
        &copy; {currentYear} McAfee Customer Service USA. All rights reserved.
      </div>
    </footer>
  );
};